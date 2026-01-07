import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { Public } from 'src/modules/auth/decorators/public.decorator';
import { UsersService } from '../services';
import { SignInDto, SignUpDto } from '../dto';
import { GetCurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { RtGuard } from 'src/modules/auth/guards/rt.guard';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    // 일반 회원가입
    @Public()
    @Post('sign-up')
    @UsePipes(new ValidationPipe())
    async signUp(@Body() body: SignUpDto) {
        return await this.usersService.signUp(body);
    }

    // 일반 로그인
    @Public()
    @Post('sign-in')
    @UsePipes(new ValidationPipe())
    async signIn(@Body() body: SignInDto) {
        return await this.usersService.signIn(body);
    }

    // 토큰 갱신
    // 토큰 갱신(refreshTokens)은 언제 사용하는가?
    // - 일반 요청: 프런트엔드가 Access Token을 헤더에 담아 API를 호출합니다.
    // - 401 Unauthorized: 서버에서 Access Token이 만료되었다는 에러를 보냅니다.
    // - 갱신 시도: 프런트엔드는 즉시 저장해둔 refreshToken을 사용하여 /users/refresh or /auth/refresh API 호출
    @Public()
    @UseGuards(RtGuard) // RtGuard(리프레시 전용)는 필수!
    @Post('refresh')
    refresh(@GetCurrentUser('sub') userId: string, @GetCurrentUser('refreshToken') refreshToken: string) {
        return this.usersService.refreshTokens(userId, refreshToken);
    }

    @Get(':id')
    getUser(@Param('id', ParseIntPipe) id: number) {
        return `포스트맨 - 토큰 갱신 테스트! : ${id}번 유저`;
    }
}
