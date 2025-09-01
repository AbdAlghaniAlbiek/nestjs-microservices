import { Controller, Get } from '@nestjs/common';
import { BooksService } from './books.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { BookDto } from './dto/book.dto';

@Controller('books')
export class BooksController {
  constructor(private service: BooksService) {}

  @EventPattern('books.create')
  create(@Payload() user: BookDto) {
    return this.service.create(user);
  }

  @EventPattern('books.update')
  update(@Payload() data: { book: BookDto; id: number }) {
    return this.service.update(data.id, data.book);
  }

  @EventPattern('books.delete')
  delete(@Payload() id: number) {
    return this.service.delete(id);
  }

  @EventPattern('books.findOne')
  findOne(@Payload() id: number) {
    return this.service.findOne(id);
  }

  @EventPattern('books.findAll')
  findAll(@Payload() data: { limit: number; offset: number }) {
    return this.service.findAll(data.offset, data.limit);
  }
}
