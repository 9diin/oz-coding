import {
    Body,
    Controller,
    Post,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { SignUpDto, SignInDto } from './dto';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    // 일반 회원가입
    @Post('sign-up')
    @UsePipes(new ValidationPipe())
    async signUp(@Body() body: SignUpDto) {
        const user = await this.userService.signUp(body);
        return user;
    }

    // 일반 로그인
    @Post('sign-in')
    @UsePipes(new ValidationPipe())
    signIn(@Body() body: SignInDto) {
        this.userService.signIn(body);
    }
}
