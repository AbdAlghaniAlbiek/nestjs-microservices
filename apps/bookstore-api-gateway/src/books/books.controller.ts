import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { BookDto } from './dto/book.dto';

@Controller('books')
export class BooksController {
  constructor(private service: BooksService) {}

  @Post('')
  create(@Body() book: BookDto) {
    return this.service.create(book);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() book: BookDto) {
    return this.service.update(id, book);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.delete(id);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.service.findOne(id);
  }

  @Get('')
  findAll(@Query('offset') offset: number, @Query('offset') limit: number) {
    return this.service.findAll(offset, limit);
  }
}
