import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UsersEntity } from './users-entity';

@Entity('user_profiles')
export class UserProfilesEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    nickname: string;

    @Column()
    biography: string;

    // ========== 테이블 조인 ==========

    @OneToOne(() => UsersEntity)
    user: UsersEntity;
}
