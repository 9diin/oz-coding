import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserProfilesEntity } from './user-profiles.entity';

@Entity('users')
export class UsersEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'email', unique: true })
    email: string;

    @Column({ name: 'password' })
    password: string;

    @Column({ name: 'service_agreed', default: false })
    serviceAgreed: boolean;

    @Column({ name: 'privacy_agreed', default: false })
    privacyAgreed: boolean;

    @Column({ name: 'marketing_agreed', default: false })
    marketingAgreed: boolean;

    @Column({ name: 'refresh_token', nullable: true })
    refreshToken: string | null;

    // ========== 테이블 조인 ==========

    @OneToOne(() => UserProfilesEntity)
    profile: UserProfilesEntity;
}
