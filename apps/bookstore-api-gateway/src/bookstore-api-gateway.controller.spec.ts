import { Test, TestingModule } from '@nestjs/testing';
import { BookstoreApiGatewayController } from './bookstore-api-gateway.controller';
import { BookstoreApiGatewayUsersService } from './bookstore-api-gateway.service';

describe('BookstoreApiGatewayController', () => {
  let bookstoreApiGatewayController: BookstoreApiGatewayController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [BookstoreApiGatewayController],
      providers: [BookstoreApiGatewayUsersService],
    }).compile();

    bookstoreApiGatewayController = app.get<BookstoreApiGatewayController>(
      BookstoreApiGatewayController,
    );
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(bookstoreApiGatewayController.getHello()).toBe('Hello World!');
    });
  });
});
