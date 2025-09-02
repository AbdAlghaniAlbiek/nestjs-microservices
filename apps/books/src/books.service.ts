import { BadRequestException, Injectable } from '@nestjs/common';
import { BookDto } from './dto/book.dto';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class BooksService {
  private books: BookDto[];

  constructor() {
    this.books = [
      {
        id: 1,
        title: 'Book Title 1',
        description:
          'lorem ipsum lorem ipsum  lorem ipsum lorem ipsum lorem ipsum lorem ipsum ',
      },
      {
        id: 2,
        title: 'Book Title 2',
        description:
          'lorem ipsum lorem ipsum  lorem ipsum lorem ipsum lorem ipsum lorem ipsum ',
      },
      {
        id: 3,
        title: 'Book Title 3',
        description:
          'lorem ipsum lorem ipsum  lorem ipsum lorem ipsum lorem ipsum lorem ipsum ',
      },
    ];
  }

  create(book: BookDto) {
    const isBookTitleExist = this.books.some((boo) => boo.title === book.title);
    if (isBookTitleExist) {
      throw new RpcException({
        message: `There is another book with same title`,
        status: 400,
      });
    }

    this.books.push(book);
    return book;
  }

  private checkBookExist(id: number) {
    const isBookExist = this.books.some((boo) => boo.id === id);
    if (!isBookExist) {
      throw new RpcException({
        status: 404,
        message: `user with id ${id} not exist`,
      });
    }
  }

  update(id: number, book: BookDto) {
    this.checkBookExist(id);

    const isbookTitleExist = this.books.some(
      (boo) => boo.title === book.title && boo.id !== id,
    );
    if (isbookTitleExist) {
      throw new RpcException({
        message: `There is another book with same title`,
        status: 400,
      });
    }

    this.books = this.books.map((boo) => {
      if (boo.id === id) {
        return { ...boo, ...book };
      } else {
        return boo;
      }
    });

    return book;
  }

  delete(id: number) {
    this.checkBookExist(id);

    const book = this.books.find((boo) => boo.id === id);
    this.books = this.books.filter((boo) => boo.id !== id);

    return book;
  }

  findOne(id: number) {
    this.checkBookExist(id);

    return this.books.find((usr) => usr.id === id);
  }

  findAll(offset: number, limit: number) {
    // const afterOffsetBooks = this.books.filter((boo) => boo.id > offset);
    // const filteredBooks: BookDto[] = [];

    // for (let i = 0; i < limit; i++) {
    //   filteredBooks.push(afterOffsetBooks[i]);
    // }

    // return filteredBooks;

    return this.books;
  }
}
