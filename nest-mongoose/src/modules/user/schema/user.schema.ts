// Nest.js에서는 클래스 이름을 스키마 이름으로 사용합니다.

import { Prop, SchemaFactory, Schema } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class User extends Document {
    // 해당 필드가 필수임을 나타낸다.
    // 해당 필드 값이 유일해야 함을 나타낸다.
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, select: false })
    password: string;

    @Prop({ required: true })
    serviceTerms: boolean;

    @Prop({ required: true })
    privacyTerms: boolean;

    @Prop({ default: false })
    marketingTerms: boolean;

    @Prop({ default: Date.now }) // 기본값 설정
    createdAt: Date;

    @Prop({ default: Date.now }) // 기본값 설정
    updatedAt: Date;
}

// Mongoose에서 사용할 Schema 객체를 생성
export const UserSchema = SchemaFactory.createForClass(User);
