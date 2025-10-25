import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';
import * as dotenv from 'dotenv';

async function bootstrap() {
  dotenv.config(); // Load environment variables from .env

  const app = await NestFactory.create(AppModule);

  // Security middleware
  app.use(helmet());

  // Global input validation for all DTOs
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Enable CORS for your React frontend
  app.enableCors({
    origin: 'http://localhost:5173', // React app (Vite default)
    credentials: true,
  });

  const port = process.env.PORT || 5000;
  await app.listen(port);

  console.log(`🚀 Blog API running on http://localhost:${port}`);
}
bootstrap();
