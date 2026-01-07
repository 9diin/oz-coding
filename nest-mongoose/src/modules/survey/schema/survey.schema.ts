import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class SurveyScore extends Document {
    // User 스키마 참조 - 테이블 Join과 동일한 개념
    // @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    // userId: Types.ObjectId;

    @Prop({ required: true }) // personalType은 반드시 계산되어 들어가야 하므로 required 추가
    personalType: string;

    @Prop({ required: true })
    chapterOne: number;

    @Prop({ required: true })
    chapterTwo: number;

    @Prop({ required: true })
    chapterThree: number;

    @Prop({ required: true })
    chapterFour: number;

    @Prop({ required: true })
    chapterFive: number;

    @Prop({ required: true })
    chapterSix: number;

    @Prop({ default: Date.now }) // 기본값 설정
    createdAt: Date;
}

export const SurveyScoreSchema = SchemaFactory.createForClass(SurveyScore);
