import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UserModule } from '../user/user.module';
import { SurveyModule } from '../survey/survey.module';
import { TaskModule } from '../task/task.module';

@Module({
    imports: [
        // 환경 변수 설정 (.env 파일 사용)
        // ConfigModule을 글로벌하게 설정하여 환경 변수를 읽을 준비를 합니다.
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        // 몽고DB - 클라우드 Altas 연결 설정
        // MongooseModule.forRootAsync()를 사용하여 비동적적으로 URI를 구성합니다.
        MongooseModule.forRootAsync({
            imports: [ConfigModule], // ConfigModule에 의존한다고 명시
            useFactory: (configService: ConfigService) => ({
                // factory 함수로 동적 URI 생성
                uri: `mongodb+srv://${configService.get('DB_USERNAME')}:${configService.get('DB_PASSWORD')}@${configService.get('DB_HOST_CLUSTER')}/${configService.get('DB_NAME')}`,
            }),
            inject: [ConfigService], // ConfigService를 useFactory 함수에 주입
        }),
        UserModule,
        SurveyModule,
        TaskModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
