import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envValidation } from './config/env.validation';
import configuration from './config/configuration';

// Modules
import { DatabaseModule } from './infrastructure/database/database.module';
import { PostModule } from './modules/post/post.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema: envValidation,
    }),
    DatabaseModule,
    PostModule,
  ],
})
export class AppModule {}
