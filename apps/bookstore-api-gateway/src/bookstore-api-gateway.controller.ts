import { Controller, Get } from '@nestjs/common';
import { BookstoreApiGatewayUsersService } from './bookstore-api-gateway.service';

@Controller()
export class BookstoreApiGatewayController {
  constructor(
    private readonly bookstoreApiGatewayService: BookstoreApiGatewayUsersService,
  ) {}

  @Get()
  getHello(): string {
    return this.bookstoreApiGatewayService.getHello();
  }
}
