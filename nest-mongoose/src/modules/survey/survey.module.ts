import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { SurveyController } from './survey.controller';
import { SurveyService } from './survey.service';
import { SurveyScore, SurveyScoreSchema } from './schema/survey.schema';

@Module({
    imports: [
        // MongooseModule.forFeature를 사용하여 현재 모듈에 스키마 등록
        MongooseModule.forFeature([
            { name: SurveyScore.name, schema: SurveyScoreSchema },
        ]),
    ],
    controllers: [SurveyController],
    providers: [SurveyService],
})
export class SurveyModule {}
