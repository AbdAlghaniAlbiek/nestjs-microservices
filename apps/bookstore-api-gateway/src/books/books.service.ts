import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { BookDto } from './dto/book.dto';

@Injectable()
export class BooksService {
  constructor(@Inject('BOOKS_CLIENT') private client: ClientProxy) {}

  create(book: BookDto) {
    return this.client.emit('books.create', book);
  }

  update(id: number, book: BookDto) {
    return this.client.emit('books.update', { id, book });
  }

  delete(id: number) {
    return this.client.emit('books.delete', { id });
  }

  findOne(id: number) {
    return this.client.emit('books.findOne', { id });
  }

  findAll(offset: number, limit: number) {
    return this.client.emit('books.findAll', { offset, limit });
  }
}
