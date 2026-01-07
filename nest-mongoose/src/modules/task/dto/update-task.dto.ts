import { IsDate, IsOptional, IsString } from 'class-validator';

export class UpdateTaskDto {
    @IsOptional()
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    task: string;

    @IsOptional()
    @IsDate()
    startDate: Date;

    @IsOptional()
    @IsDate()
    dueDate: Date;
}
