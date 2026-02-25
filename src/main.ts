import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(__dirname, '..', 'public')); // Serve static files from public directory
  const config = new DocumentBuilder()
    .setTitle('Gateway Service API')
    .setDescription('Gateway Service API')
    .setVersion('1.0')
    .addTag('gateway-service')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const configService = app.get<ConfigService>(ConfigService);

  app.enableCors({
    origin: configService.get<string>('cors.origin'),
    methods: configService.get<string>('cors.methods'),
    preflightContinue: configService.get<boolean>('cors.preflightContinue'),
    optionsSuccessStatus: configService.get<number>(
      'cors.optionsSuccessStatus',
    ),
  });

  await app.listen(configService.get<number>('port'));
}
bootstrap();
