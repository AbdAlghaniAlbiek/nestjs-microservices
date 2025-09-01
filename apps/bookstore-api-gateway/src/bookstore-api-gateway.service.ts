import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class BookstoreApiGatewayUsersService {
  constructor(@Inject() private service: ClientProxy) {}

  create() {
    return 'Hello World!';
  }
}
