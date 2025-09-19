// src/swagger.ts

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('ComboBite API 🍔')
    .setDescription('Custom Combo Food Delivery App API documentation')
    .setVersion('1.0')
    .addBearerAuth() // For JWT Auth
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
}
