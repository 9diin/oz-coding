import { ConflictException, ForbiddenException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { SignInDto, SignUpDto } from '../dto';
import { UsersEntity } from '../entities';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(UsersEntity)
        private readonly usersRepository: Repository<UsersEntity>,
        // 트랜잭션을 제어하기 위해 DataSource 주입
        private readonly dataSource: DataSource,
        private readonly jwtService: JwtService,
        private configService: ConfigService,
    ) {}

    // 회원가입 - 일반
    async signUp(payload: SignUpDto) {
        const { email, password, ...rest } = payload;

        // 1. 유저 중복 체크
        const isExist = await this.usersRepository.findOne({
            where: { email },
        });

        // 2. 존재하면 Exception 발생
        if (isExist) throw new ConflictException('이미 가입된 계정입니다.');

        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. 트랜잭션 시작
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // 4. 유저 생성
            const newUser = this.usersRepository.create({
                email,
                password: hashedPassword,
                ...rest,
            });
            // 5. DB 저장
            await queryRunner.manager.save(newUser);

            // [추가 기능] 여기서 프로필 생성 등 다른 로직이 들어와도
            // 하나라도 실패하면 아래 catch에서 롤백됩니다.

            // 6. 모든 작업 성공 시 실제 DB에 반영 (Confirm)
            await queryRunner.commitTransaction();

            return { message: '회원가입이 성공적으로 완료되었습니다.' };
        } catch (error) {
            // 7. 에러 발생 시 진행했던 모든 DB 작업을 취소
            await queryRunner.rollbackTransaction();

            // 만약 Custom Exception이라면 그대로 던지고, 아니면 InternalServerError
            if (error instanceof ConflictException) throw error;
            throw new InternalServerErrorException('회원가입 처리 중 서버 에러가 발생했습니다.');
        } finally {
            // 8. 트랜잭션과 상관없이 DB 연결은 반드시 해제
            await queryRunner.release();
        }
    }

    // 로그인 - 일반
    async signIn(payload: SignInDto) {
        // 1. 이메일로 유저 찾기 (사용자 존재 여부 확인)
        const user = await this.usersRepository.findOne({
            where: { email: payload.email },
        });
        if (!user) throw new ForbiddenException('이메일 또는 비밀번호가 일치하지 않습니다.');

        // 2. bcrypt.compare()로 비밀번호 비교 (비밀번호 일치 여부 확인 - 입력값 vs DB 해시값)
        const passwordMatches = await bcrypt.compare(payload.password, user.password);
        if (!passwordMatches) throw new ForbiddenException('이메일 또는 비밀번호가 일치하지 않습니다.');

        // 3. 성공 시 JWT 발급 등의 로직 진행
        // 주의 사항: 토큰에 비밀번호를 담으면 안된다.
        // Access Token & Refresh Token 생성
        const tokens = await this.generateToken(user.id, user.email);

        // 4. 트랜잭션 시작 (DB 수정을 위해)
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // 4. Refresh Token을 해싱하여 DB에 저장 (보안 강화)
            const hashedRefreshToken = await bcrypt.hash(tokens.refreshToken, 10);
            // 중요: queryRunner.manager를 사용하여 트랜잭션 안에서 업데이트 진행
            // DB에 리프레시 토큰을 해시하여 업데이트
            await queryRunner.manager.update(UsersEntity, user.id, {
                refreshToken: hashedRefreshToken,
            });

            // 모든 작업 성공 시 커밋
            await queryRunner.commitTransaction();
            return tokens; // => Access Token과 Refresh Token이 담겨 있는 상태
        } catch (error) {
            // 에러 시 롤백
            await queryRunner.rollbackTransaction();
            throw new InternalServerErrorException('로그인 처리 중 에러가 발생했습니다.');
        } finally {
            // 연결 해제
            await queryRunner.release();
        }
    }

    // 토큰 생성 공통 함수
    async generateToken(userId: string, email: string) {
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(
                { sub: userId, email },
                {
                    secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
                    expiresIn: '60s', // Access Token은 짧게
                },
            ),
            this.jwtService.signAsync(
                { sub: userId, email },
                {
                    secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
                    expiresIn: '7d', // Refresh Token은 길게
                },
            ),
        ]);

        return { accessToken, refreshToken };
    }

    // 토큰 갱신 (Refresh Tokens)
    async refreshTokens(userId: string, refreshToken: string) {
        // 1. 유저 존재 및 로그아웃 여부 체크 (트랜잭션 밖에서 조회)
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (!user || !user.refreshToken) throw new ForbiddenException('Access Denied');

        // 2. 전달받은 RT와 DB의 해시값 비교
        const rtMatches = await bcrypt.compare(refreshToken, user.refreshToken);
        if (!rtMatches) throw new ForbiddenException('Access Denied');

        // 3. 새로운 토큰 세트 생성 (AccessToken, RefreshToken)
        const tokens = await this.generateToken(user.id, user.email);

        // 4. 트랜잭션 시작 (DB 업데이트를 위해)
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // 5. 새로운 Refresh Token 해싱
            const hashedRefreshToken = await bcrypt.hash(tokens.refreshToken, 10);

            // 6. DB에 새로운 RT 해시 업데이트 (Rotation)
            await queryRunner.manager.update(UsersEntity, user.id, {
                refreshToken: hashedRefreshToken,
            });

            // 7. 성공 시 실제 DB 반영
            await queryRunner.commitTransaction();

            // 8. 새로운 토큰 세트 반환
            return tokens;
        } catch (error) {
            // 에러 발생 시 모든 작업 취소
            await queryRunner.rollbackTransaction();
            throw new InternalServerErrorException('토큰 갱신 처리 중 에러가 발생했습니다.');
        } finally {
            // DB 연결 해제
            await queryRunner.release();
        }
    }
}
