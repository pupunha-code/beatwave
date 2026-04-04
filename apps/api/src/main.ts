import express from 'express';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const allowedOrigins = [process.env.URL_FRONTEND, process.env.BETTER_AUTH_URL]
    .flatMap((origin) => origin?.split(',') ?? [])
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  const app = await NestFactory.create(AppModule, { bodyParser: false });

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : false,
    credentials: true,
  });

  await app.listen(process.env.PORT || 3000);
  console.log(`server is running on ${process.env.PORT}`);
}
bootstrap();
