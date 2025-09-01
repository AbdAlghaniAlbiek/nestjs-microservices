import { Module } from '@nestjs/common';
// import { BookstoreApiGatewayController } from './bookstore-api-gateway.controller';
// import { BookstoreApiGatewayUsersService } from './bookstore-api-gateway.service';
import { UsersModule } from './users/users.module';
import { BooksModule } from './books/books.module';

@Module({
  imports: [UsersModule, BooksModule],
  // controllers: [BookstoreApiGatewayController],
  // providers: [BookstoreApiGatewayUsersService],
})
export class BookstoreApiGatewayModule {}
