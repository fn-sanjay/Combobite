import { ValidationPipe } from '@nestjs/common';

export const GlobalValidationPipe = new ValidationPipe({
  whitelist: true,               // Strip unknown properties
  forbidNonWhitelisted: true,    // Throw error if unknown props sent
  transform: true,               // Auto-transform payloads (e.g., string -> number)
  transformOptions: {
    enableImplicitConversion: true, // Needed for automatic type conversion
  },
});
