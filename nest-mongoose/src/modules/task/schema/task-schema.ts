import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export enum TaskStatus {
    TODO = '시작 전',
    IN_PROGRESS = '진행 중',
    DONE = '완료',
}

@Schema()
export class Task extends Document {
    // @Prop() - 명일('25. 12. 18 진행)
    // userId:

    @Prop()
    title: string;

    @Prop()
    task: string;

    @Prop({
        type: String,
        enum: Object.values(TaskStatus),
        default: TaskStatus.TODO,
    })
    status: TaskStatus.TODO; // 시작 전, 진행 중, 완료

    @Prop()
    startDate: Date;

    @Prop()
    dueDate: Date;

    @Prop({ default: Date.now })
    createdAt: Date;

    @Prop({ default: Date.now })
    updatedAt: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
