import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';
import { AppController } from '@app/app.controller';
import { AppService } from '@app/app.service';
import { envSchema } from '@app/env.schema';
import { getConfigOptions } from '@app/common/config/env.config';
import { UiService } from '@app/ui.service';
import { HealthModule } from '@app/common/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot(getConfigOptions(envSchema)),
    ServeStaticModule.forRootAsync({
      useClass: UiService,
    }),
    HealthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
