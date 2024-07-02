import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from '@app/app.module';
import { VersioningType, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as dotenv from 'dotenv';
import multer from 'multer';

async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'error', 'warn'],
  });
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    // origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: false,
    optionsSuccessStatus: 204,
    allowedHeaders: 'Content-Type, Authorization',
  });
  app.setGlobalPrefix('api', { exclude: ['/health/(.*)', '/api/docs/(.*)'] });
  app.enableVersioning({
    type: VersioningType.URI,
    prefix: 'v',
  });

  // global validation enabled..
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Multer configurations..
  const storage = multer.memoryStorage();
  const upload = multer({ storage });
  app.use(upload.single('file'));

  let swaggerApiServer = `http://localhost:${process.env.PUBLISH_PORT || process.env.PORT}`;
  if (process.env.NODE_ENV === 'production') {
    swaggerApiServer = `http://dev.doctorappointment.com`;
  }

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Doctor Appointment Booking')
    .setDescription('Doctor Appointment Booking API description')
    .setVersion('1.0')
    .addServer(swaggerApiServer)
    .addTag('booking')
    .addTag('auth')
    .addTag('profile')
    .addTag('availability')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig, {
    extraModels: [],
  });
  SwaggerModule.setup('/api/docs', app, document, {
    customCss:
      '.topbar-wrapper a svg { visibility: hidden; }' +
      '.swagger-ui .topbar { display: none; }',
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const config = app.get(ConfigService);
  console.log(config);
  await app.listen(
    config.getOrThrow('PORT'),
    config.getOrThrow('HOSTNAME'),
    () => {
      console.log(
        `service listening on : ${config.getOrThrow('HOSTNAME')}:${config.getOrThrow('PORT')}}`,
      );
    },
  );
}
bootstrap();
