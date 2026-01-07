import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { UsersEntity } from 'src/modules/users/entities';

interface JwtPayload {
    id: string;
    email: string;
}

export class AtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        @InjectRepository(UsersEntity)
        private readonly usersRepository: Repository<UsersEntity>,
        configService: ConfigService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            // configService를 통해 .env의 값을 안전하게 가져옴
            secretOrKey: configService.get<string>('JWT_ACCESS_SECRET'), // 실제 환경에서는 환경변수 사용
        });
    }

    // validate 함수의 역할
    // => 이 함수는 "토큰이 물리적으로 유효한 것을 넘어, 비즈니스 로직상으로도 유효한지" 최종 확인하는 곳
    async validate(payload: JwtPayload): Promise<UsersEntity> {
        // validate 함수가 리턴하는 값은 Passport가 request.user 객체에 자동으로 할당해 줍니다.
        // 그대로 리턴할 때: 토큰에 담긴 정보(id, email 등)만으로도 컨트롤러에서 로직을 수행하기 충분할 때 사용합니다.
        // DB 조회를 생략하므로 속도가 매우 빠릅니다.

        const user = await this.usersRepository.findOne({
            where: {
                id: payload.id,
                email: payload.email,
            },
        });

        if (!user) throw new UnauthorizedException('유효하지 않은 토큰입니다.');

        // 반환된 user 객체는 AtGuard를 거쳐 컨트롤러의 req.user에 담기게 됩니다.
        return user; // 검증 성공 시, req.user에 페이로드 저장
    }
}
