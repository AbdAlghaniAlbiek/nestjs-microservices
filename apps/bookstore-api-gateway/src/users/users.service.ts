import { HttpException, Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { UserDto } from './dto/user.dto';
import { catchError, throwError } from 'rxjs';

@Injectable()
export class UsersService {
  constructor(@Inject('USERS_CLIENT') private client: ClientProxy) {}

  create(user: UserDto) {
    return this.client.send({ cmd: 'users.create' }, user).pipe(
      catchError((err) => {
        return throwError(
          () =>
            new HttpException(
              err.message || 'Microservice error',
              err.status || 500,
            ),
        );
      }),
    );
  }

  update(id: number, user: UserDto) {
    return this.client.send({ cmd: 'users.update' }, { id, user }).pipe(
      catchError((err) => {
        return throwError(
          () =>
            new HttpException(
              err.message || 'Microservice error',
              err.status || 500,
            ),
        );
      }),
    );
  }

  delete(id: number) {
    return this.client.send({ cmd: 'users.delete' }, { id }).pipe(
      catchError((err) => {
        return throwError(
          () =>
            new HttpException(
              err.message || 'Microservice error',
              err.status || 500,
            ),
        );
      }),
    );
  }

  findOne(id: number) {
    return this.client.send({ cmd: 'users.findOne' }, { id }).pipe(
      catchError((err) => {
        return throwError(
          () =>
            new HttpException(
              err.message || 'Microservice error',
              err.status || 500,
            ),
        );
      }),
    );
  }

  findAll(offset: number, limit: number) {
    return this.client.send({ cmd: 'users.findAll' }, { offset, limit }).pipe(
      catchError((err) => {
        return throwError(
          () =>
            new HttpException(
              err.message || 'Microservice error',
              err.status || 500,
            ),
        );
      }),
    );
  }
}
