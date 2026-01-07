import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AtStrategy } from './strategies/at.strategy';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { UsersEntity } from '../users/entities';
import { RtStrategy } from './strategies/rt.strategy';

// AuthModule의 역할: 인증 전반 관리
@Module({
    imports: [TypeOrmModule.forFeature([UsersEntity])],
    controllers: [AuthController],
    providers: [AtStrategy, RtStrategy, AuthService],
})
export class AuthModule {}
