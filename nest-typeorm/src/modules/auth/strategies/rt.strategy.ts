// AtStrategy와 비슷하지만, 리프레시 토큰은 원본을 검증 로직에서 활용할 수 있도록
// passReqToCallback 옵션을 추가하는 것이 포인트입니다.

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Request } from 'express';

import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersEntity } from 'src/modules/users/entities';

@Injectable()
export class RtStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(
        @InjectRepository(UsersEntity)
        private readonly usersRepository: Repository<UsersEntity>,
        configService: ConfigService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: configService.get<string>('JWT_REFRESH_SECRET'),
            passReqToCallback: true, // 요청 객체(req) validate로 넘겨줌
        });
    }

    validate(req: Request, payload: any) {
        // 헤더에서 Bearer를 제외한 순수 토큰 문자열 추출
        const refreshToken = req.get('authorization').replace('Bearer', '').trim();

        // 1. 유저가 실제 DB에 존재하는지 체크
        const user = this.usersRepository.findOne({
            where: {
                id: payload.id,
                email: payload.email,
            },
        });
        if (!user) throw new UnauthorizedException('유효하지 않은 사용자입니다.');

        // 2. 페이로드와 함께 토큰 원본을 반환하여 서비스에서 DB와 비교할 수 있게 함
        return {
            ...payload,
            refreshToken,
        };
    }
}
