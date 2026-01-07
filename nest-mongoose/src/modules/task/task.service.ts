import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Task } from './schema/task-schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
    constructor(
        @InjectModel(Task.name)
        private readonly taskModel: Model<Task>,
    ) {}

    // 조회 - 전체
    async getTasks() {
        return await this.taskModel.find({}).exec();
    }

    // 조회 - 단건
    async getTask(taskId: string) {
        const task = await this.taskModel.findById(taskId).exec();

        // 데이터가 없을 경우, 클라이언트에게 명확한 에러 응답을 보냄
        if (!task) {
            throw new NotFoundException(
                '해당 아이디와 관련된 테스크를 찾을 수 없습니다.',
            );
        }
        return task;
    }

    // 생성 - 할 일
    async createTask(payload: CreateTaskDto) {
        // 새로운 문서를 생성할 때는 모델 인스턴스를 만들고, .save()를 호출합니다.
        const newTask = new this.taskModel(payload);
        return await newTask.save();
    }

    // 수정 - 할 일
    async updateTask(taskId: string, payload: UpdateTaskDto) {
        // { new: true } 옵션을 주면 수정 전 데이터가 아닌 "수정 후" 데이터를 반환합니다.
        const updatedTask = await this.taskModel.findOneAndUpdate(
            {
                _id: taskId,
            },
            payload,
            { new: true },
        );

        if (!updatedTask) {
            throw new NotFoundException('수정할 테스크를 찾을 수 없습니다.');
        }
        return updatedTask;
    }

    // 삭제 - 할 일
    async removeTask(taskId: string) {
        const result = await this.taskModel
            .deleteOne({
                _id: taskId,
            })
            .exec();

        // deleteCount가 0이면 삭제된 데이터가 없다는 뜻입니다.
        if (result.deletedCount === 0) {
            throw new NotFoundException('삭제할 테스크를 찾을 수 없습니다.');
        }

        return { message: '테스크 삭제를 성공하였습니다.', id: taskId };
    }
}
