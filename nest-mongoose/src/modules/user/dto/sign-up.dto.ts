import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class SignUpDto {
    @ApiProperty({ description: '이메일' })
    @IsNotEmpty()
    @IsString()
    email: string;

    @ApiProperty({ description: '비밀번호' })
    @IsNotEmpty()
    @IsString()
    password: string;

    @ApiProperty({ description: '서비스이용약관동의 여부' })
    @IsNotEmpty()
    @IsBoolean()
    serviceTerms: boolean;

    @ApiProperty({ description: '개인정보처리방침동의 여부' })
    @IsNotEmpty()
    @IsBoolean()
    privacyTerms: boolean;

    @ApiProperty({ description: '마케팅및광고수신동의 여부' })
    @IsOptional()
    @IsBoolean()
    marketingTerms: boolean;
}
