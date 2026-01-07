import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './modules/app/app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // 💡 CORS 활성화 및 설정
    app.enableCors({
        origin: 'http://localhost:3000', // 👈 요청을 허용할 프런트엔드의 Origin 주소 명시
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // 허용할 HTTP 메서드
        credentials: true, // 쿠키/인증 헤더(Authorization)를 요청에 포함 허용
    });

    const config = new DocumentBuilder()
        .setTitle('설문조사 플랫폼 - 도파마켓')
        .setDescription('설문조사 - 백엔드 API 문서')
        .setVersion('1.0')
        .addTag('도파마켓')
        .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, documentFactory);

    await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
