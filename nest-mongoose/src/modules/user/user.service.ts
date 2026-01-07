import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { User } from './schema/user.schema';
import { SignUpDto, SignInDto } from './dto';

@Injectable()
export class UserService {
    // @InjectModel로 User Model를 주입받는다.
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<User>,
    ) {}

    // 이메일 사용자 찾기
    async findUserByEmail(email: string) {
        return this.userModel.findOne({ email }).exec();
    }

    // 일반 회원가입
    async signUp(payload: SignUpDto) {
        const { email, password, ...rest } = payload;

        // 1. 이메일 중복 체크
        const existingUser = await this.findUserByEmail(email);

        if (existingUser) {
            // 이미 존재하는 이메일이라면 ConflictException 발생
            // HTTP 상태 코드 409 Conflilct에 매핑됩니다.
            throw new ConflictException('이미 사용 중인 이메일 주소입니다.');
        }

        // 2. 비밀번호 해싱
        const saltOrRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltOrRounds);

        // 3. 해싱된 비밀번호를 User Model 생성 및 저장
        const user = new this.userModel({
            email,
            password: hashedPassword,
            ...rest,
        });
        return user.save(); // save()는 몽고DB에 도큐먼트를 삽입
    }

    // 일반 로그인
    signIn(payload: SignInDto) {}
}
