import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';

import { UsersController, UserProfilesController } from './controllers';
import { UsersService, UserProfilesService } from './services';
import { UsersEntity, UserProfilesEntity } from './entities';

@Module({
    imports: [TypeOrmModule.forFeature([UsersEntity, UserProfilesEntity])],
    controllers: [UsersController, UserProfilesController],
    providers: [JwtService, UsersService, UserProfilesService],
})
export class UsersModule {}
