import { ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class AtGuard extends AuthGuard('jwt') {
    constructor(private reflector: Reflector) {
        super();
    }

    canActivate(context: ExecutionContext) {
        // 1. @Public() 데코레이터가 붙어 있는지 확인
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        // 2. Public 경로라면 인증 없이 통과
        if (isPublic) return true;

        // 3. 아니라면 부모 클래스의 JWT 인증 로직(AtStrategy) 수행
        return super.canActivate(context);
    }
}
