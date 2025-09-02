import { HttpException, Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { BookDto } from './dto/book.dto';
import { catchError, throwError } from 'rxjs';

@Injectable()
export class BooksService {
  constructor(@Inject('BOOKS_CLIENT') private client: ClientProxy) {}

  create(book: BookDto) {
    return this.client.send({ cmd: 'books.create' }, book).pipe(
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

  update(id: number, book: BookDto) {
    return this.client.send({ cmd: 'books.update' }, { id, book }).pipe(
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
    return this.client.send({ cmd: 'books.delete' }, { id }).pipe(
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
    return this.client.send({ cmd: 'books.findOne' }, { id }).pipe(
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
    return this.client.send({ cmd: 'books.findAll' }, { offset, limit }).pipe(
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
