import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { createValidationException } from './common/utils/validation-errors.util';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule, {
      bufferLogs: false,
    });
    const configService = app.get(ConfigService);

    app.enableCors();
    app.setGlobalPrefix('api-posts');
    app.useGlobalFilters(new GlobalExceptionFilter());
    app.enableShutdownHooks();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        stopAtFirstError: true,

        exceptionFactory: createValidationException,
      }),
    );

    const port = configService.get<number>('port') || 3000;

    await app.listen(port);
    const url = await app.getUrl();

    console.log('[INFO] [Bootstrap]', `Application is running on: ${url}/api-posts`);
  } catch (error) {
    console.error('[ERROR] [Bootstrap]', 'Failed to bootstrap application', error);
    process.exit(1);
  }
}

void (async () => {
  await bootstrap();
})();
