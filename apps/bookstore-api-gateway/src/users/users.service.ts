import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(@Inject('USERS_CLIENT') private client: ClientProxy) {}

  create(user: UserDto) {
    return this.client.emit('users.create', user);
  }

  update(id: number, user: UserDto) {
    return this.client.emit('users.update', { id, user });
  }

  delete(id: number) {
    return this.client.emit('users.delete', { id });
  }

  findOne(id: number) {
    return this.client.emit('users.findOne', { id });
  }

  findAll(offset: number, limit: number) {
    return this.client.send({ cmd: 'users.findAll' }, { offset, limit });
  }
}
