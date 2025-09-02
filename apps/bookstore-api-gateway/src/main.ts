import { NestFactory } from '@nestjs/core';
import { BookstoreApiGatewayModule } from './bookstore-api-gateway.module';
import { HttpExceptionFilter } from './errors/exceptions';

async function bootstrap() {
  const app = await NestFactory.create(BookstoreApiGatewayModule);

  app.useGlobalFilters(new HttpExceptionFilter());

  await app.listen(process.env.port ?? 3000);
}
bootstrap();
