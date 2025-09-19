import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from './swagger';
import { GlobalValidationPipe } from './common/pipes/validation.pipe';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import * as cookieParser from 'cookie-parser';




async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(GlobalValidationPipe);
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.use(cookieParser());
  

  app.useGlobalFilters(
    new HttpExceptionFilter(),
    new AllExceptionsFilter(),
  );


  setupSwagger(app);
  app.enableCors({
    origin: true, // or use ['http://localhost:4200'] if you’re using a frontend
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log('🔥 ComboBite API running at http://localhost:3000/api');
}
bootstrap();
