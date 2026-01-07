import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// data: 데코레이터 인자 (예: @GetCurrentUser('id') 에서 'id')
// context: 현재 실행 컨텍스트 (HTTP 요청 객체에 접근 가능)
export const GetCurrentUser = createParamDecorator((data: string | undefined, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest();

    // 만약 인자로 특정 키(id, email 등)를 넘겼다면 그 값만 반환
    if (data) {
        return request.user[data];
    }

    // 인자가 없으면 Passport가 req.user에 담아준 객체 전체를 반환
    return request.user;
});
