import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserDto } from './dto/user.dto';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class UsersService {
  private users: UserDto[];

  constructor() {
    this.users = [
      {
        id: 1,
        email: 'user1@gmail.com',
        name: 'user1',
      },
      {
        id: 2,
        email: 'user2@gmail.com',
        name: 'user2',
      },
      {
        id: 3,
        email: 'user3@gmail.com',
        name: 'user3',
      },
    ];
  }

  create(user: UserDto) {
    const isUserEmailExist = this.users.some((usr) => usr.email === user.email);
    if (isUserEmailExist) {
      throw new RpcException({
        status: 400,
        message: `There is another user with same email`,
      });
    }

    this.users.push(user);
    return user;
  }

  private checkUserExist(id: number) {
    const isUserExist = this.users.some((usr) => usr.id === id);
    if (!isUserExist) {
      throw new RpcException({
        status: 404,
        message: `user with id ${id} not exist`,
      });
    }
  }

  update(id: number, user: UserDto) {
    this.checkUserExist(id);

    const isUserEmailExist = this.users.some(
      (usr) => usr.email === user.email && usr.id !== id,
    );
    if (isUserEmailExist) {
      throw new RpcException({
        status: 400,
        message: `There is another user with same email`,
      });
    }

    this.users = this.users.map((usr) => {
      if (usr.id === id) {
        return { ...usr, ...user };
      } else {
        return usr;
      }
    });

    return user;
  }

  delete(id: number) {
    this.checkUserExist(id);

    const user = this.users.find((usr) => usr.id === id);
    this.users = this.users.filter((usr) => usr.id !== id);

    return user;
  }

  findOne(id: number) {
    this.checkUserExist(id);

    return this.users.find((usr) => usr.id === id);
  }

  findAll(offset: number, limit: number) {
    // const afterOffsetUsers = this.users.filter((user) => user.id > offset);
    // const filteredUsers: UserDto[] = [];

    // for (let i = 0; i < limit; i++) {
    //   filteredUsers.push(afterOffsetUsers[i]);
    // }

    // return filteredUsers;
    return this.users;
  }
}
