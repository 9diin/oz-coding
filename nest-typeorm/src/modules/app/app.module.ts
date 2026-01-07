import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { dbConfig } from 'src/config/db.config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
// 외부 모듈
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';

import { JwtService } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AtGuard } from '../auth/guards/at.guard';
import { RtGuard } from '../auth/guards/rt.guard';

@Module({
    imports: [
        // 1. ConfigModule을 가장 먼저 로드합니다.
        ConfigModule.forRoot({
            isGlobal: true, // true로 설정하면 다른 모듈에서 별도로 이 모듈을 import 하지 않아도 됩니다.
            // 현재 NODE_ENV 값에 따라 읽어올 파일 경로를 결정합니다.
            envFilePath: `.env/${process.env.NODE_ENV}.env`,
        }),
        // 2. 이후 TypeModule에서 ConfigService를 주입받아 사용합니다.
        TypeOrmModule.forRootAsync({
            // imports: [ConfigModule], // 환경 변수 모듈 사용 선언 => isGlobal: true 덕분에 생략 가능
            inject: [ConfigService], // 의존성 주입
            useFactory: dbConfig,
        }),
        AuthModule,
        UsersModule,
    ],
    controllers: [AppController],
    providers: [
        AppService,
        JwtService,
        {
            provide: APP_GUARD,
            useClass: AtGuard, // 서버 전체에서 AtGuard 적용
        },
    ],
})
export class AppModule {}
