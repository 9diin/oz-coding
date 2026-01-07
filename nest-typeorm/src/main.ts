import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './modules/app/app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    const config = new DocumentBuilder()
        .setTitle('밍고(Mingo) API')
        .setDescription(
            '밍고(Mingo) 온라인 교육 협업 플랫폼의 백엔드 API 문서입니다.',
        )
        .setVersion('1.0')
        .addTag('')
        .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, documentFactory);

    await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
