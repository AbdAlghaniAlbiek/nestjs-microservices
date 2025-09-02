import { Controller, Get, UseFilters } from '@nestjs/common';
import { BooksService } from './books.service';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { BookDto } from './dto/book.dto';
import { ExceptionFilter } from 'shared/errors/exceptoin-filter';

@UseFilters(new ExceptionFilter())
@Controller()
export class BooksController {
  constructor(private service: BooksService) {}

  @MessagePattern('books.create')
  create(@Payload() book: BookDto) {
    return this.service.create(book);
  }

  @MessagePattern('books.update')
  update(@Payload() data: { book: BookDto; id: number }) {
    return this.service.update(data.id, data.book);
  }

  @MessagePattern('books.delete')
  delete(@Payload() data: { id: number }) {
    return this.service.delete(data.id);
  }

  @MessagePattern('books.findOne')
  findOne(@Payload() data: { id: number }) {
    return this.service.findOne(data.id);
  }

  @MessagePattern('books.findAll')
  findAll(@Payload() data: { limit: number; offset: number }) {
    console.log('checke here 2');
    return this.service.findAll(data.offset, data.limit);
  }
}
