import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('task')
export class TaskController {
    constructor(private readonly taskService: TaskService) {}

    // 조회 - 전체
    @Get()
    getTasks() {
        return this.taskService.getTasks();
    }

    // 조회 - 단건
    @Get(':id')
    getTask(@Param('id') taskId: string) {
        return this.taskService.getTask(taskId);
    }

    // 생성 - 할 일
    @Post()
    createTask(@Body() body: CreateTaskDto) {
        this.taskService.createTask(body);
    }

    // 수정 - 할 일
    @Patch(':id')
    updateTask(@Param('id') taskId: string, @Body() body: UpdateTaskDto) {
        return this.taskService.updateTask(taskId, body);
    }

    // 삭제 - 할 일
    @Delete(':id')
    removeTask(@Param('id') taskId: string) {
        return this.taskService.removeTask(taskId);
    }
}
