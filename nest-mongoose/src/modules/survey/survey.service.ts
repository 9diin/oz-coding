import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { SurveyScore } from './schema/survey.schema';
import { SubmitSurveyDto } from './dto';

// 💡 1. 챕터와 성향 값을 매핑하는 객체를 정의합니다.
const PERSONALITY_MAP: { [key: string]: string } = {
    chapterOne: '행동 실행 성향',
    chapterTwo: '목표 유지 성향',
    chapterThree: '집중 유형 & 환경 영향',
    chapterFour: '감정 기반 행동 패턴',
    chapterFive: '실행 장애 요인 파악',
    chapterSix: '성장 의지 & 루틴 수용도',
    // 실제 성향에 맞게 나머지 chapterThree ~ chapterSix의 값을 채워주세요.
};

@Injectable()
export class SurveyService {
    constructor(
        @InjectModel(SurveyScore.name)
        private readonly surveyScoreModel: Model<SurveyScore>,
    ) {}

    private findPersonalType(payload: SubmitSurveyDto): string {
        // 챕터 점수 필드명을 명시적으로 정의합니다.
        const chapterFields: Array<keyof SubmitSurveyDto> = [
            'chapterOne',
            'chapterTwo',
            'chapterThree',
            'chapterFour',
            'chapterFive',
            'chapterSix',
        ];

        let maxScore = -1;
        let highestChapterField: string = ''; // 가장 높은 점수를 가진 필드명 (예: 'chapterOne')

        // 정의된 챕터 필드만 순회하며 최대값을 찾습니다.
        for (const fieldName of chapterFields) {
            const score = payload[fieldName] as number;

            if (score > maxScore) {
                maxScore = score;
                highestChapterField = fieldName;
            }
        }

        // 2. 가장 높은 점수의 필드명(highestChapterField)을 성향 값으로 매핑합니다.
        if (highestChapterField && PERSONALITY_MAP[highestChapterField]) {
            return PERSONALITY_MAP[highestChapterField]; // 예: '행동 실행 성향'
        }

        // 예외 처리: 매핑되지 않은 필드명이거나, 모든 점수가 0 이하였을 경우
        // 여기서는 안전하게 기본 성향을 반환하거나 오류를 발생시킬 수 있습니다.
        return '미정 성향';
    }

    // 설문조사 제출
    async submit(payload: SubmitSurveyDto) {
        // 1. 개인 유형 (PersonalType) 결정
        const personalType = this.findPersonalType(payload);

        // 2. Mongoose 모델 객체 생성
        const surveyData = new this.surveyScoreModel({
            ...payload,
            personalType: personalType, // 계산된 개인 유형 추가
        });

        // 3. DB에 저장
        const result = await surveyData.save();

        // 저장된 결과 반환 (필요하다면 User 정보를 populate 할 수 있습니다.)
        return result;
    }

    // 설문조사 리스트 전체 조회
    async findAll() {
        return this.surveyScoreModel.find({}).exec();
    }
}
