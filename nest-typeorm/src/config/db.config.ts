import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const dbConfig = (
    configService: ConfigService,
): TypeOrmModuleOptions => ({
    type: 'postgres',
    host: configService.get<string>('DB_HOST'),
    port: parseInt(configService.get<string>('DB_PORT'), 10) || 5432,
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_NAME'),
    // 엔티티 자동 로드 옵션 사용을 권장 (AppModule 설정과 병행)
    autoLoadEntities: true,
    // 환경별 안전장치: synchronize: configService.get<string>('NODE_ENV') !== 'production' 설정을 통해,
    // 배포 환경에서 실수로 DB 스키마가 변경되거나 데이터가 유실되는 사고를 원천 봉쇄했습니다.
    synchronize: configService.get<string>('NODE_ENV') !== 'production',
    logging: configService.get<string>('NODE_ENV') === 'development',
});
