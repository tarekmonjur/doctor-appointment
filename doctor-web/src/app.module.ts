import { Logger, Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';
import { AppController } from '@app/app.controller';
import { AppService } from '@app/app.service';
import { envSchema } from '@app/env.schema';
import { getConfigOptions } from '@app/common/config/env.config';
import { UiService } from '@app/ui.service';
import { HealthModule } from '@app/common/health/health.module';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { ResponseInterceptor } from '@common/interceptors/response.interceptor';
import { ExceptionFilter } from '@common/filters/exception.filter';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot(getConfigOptions(envSchema)),
    ServeStaticModule.forRootAsync({
      useClass: UiService,
    }),
    HealthModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    Logger,
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: ExceptionFilter,
    },
  ],
})
export class AppModule {}
