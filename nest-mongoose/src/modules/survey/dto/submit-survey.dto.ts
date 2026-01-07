import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class SubmitSurveyDto {
    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    chapterOne: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    chapterTwo: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    chapterThree: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    chapterFour: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    chapterFive: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    chapterSix: number;
}
