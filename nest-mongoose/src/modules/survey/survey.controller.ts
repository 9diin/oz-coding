import {
    Body,
    Controller,
    Get,
    Post,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { SurveyService } from './survey.service';
import { SubmitSurveyDto } from './dto';

@Controller('survey')
export class SurveyController {
    constructor(private readonly surveyService: SurveyService) {}

    // 설문조사 제출
    @Post('submit')
    @UsePipes(new ValidationPipe())
    async submit(@Body() body: SubmitSurveyDto) {
        const res = await this.surveyService.submit(body);
        return res;
    }

    // 설문조사 리스트 전체 조회
    @Get()
    async findAll() {
        const res = await this.surveyService.findAll();
        return res;
    }
}
