import { Controller, Get, Patch, Post, Put } from '@nestjs/common';
import { UserProfilesService } from '../services';

@Controller('users/:userId/profile')
export class UserProfilesController {
    constructor(private readonly userProfilesService: UserProfilesService) {}

    // 조회 - 프로필 정보
    @Get()
    getProfile() {
        this.userProfilesService.getProfile();
    }

    // 생성 - 프로필 정보
    @Post()
    createProfile() {
        this.userProfilesService.createProfile();
    }

    // 수정 - 프로필 정보
    @Patch()
    updateProfile() {
        this.userProfilesService.updateProfile();
    }
}
