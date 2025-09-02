import { Controller, Get, UseFilters } from '@nestjs/common';
import { UsersService } from './users.service';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { UserDto } from './dto/user.dto';
import { ExceptionFilter } from '../errors/exceptoin-filter';

@Controller()
export class UsersController {
  constructor(private service: UsersService) {}

  @UseFilters(new ExceptionFilter())
  @MessagePattern({ cmd: 'users.create' })
  create(@Payload() user: UserDto) {
    return this.service.create(user);
  }

  @MessagePattern({ cmd: 'users.update' })
  update(@Payload() data: { user: UserDto; id: number }) {
    return this.service.update(data.id, data.user);
  }

  @MessagePattern({ cmd: 'users.delete' })
  delete(@Payload() id: number) {
    return this.service.delete(id);
  }

  @MessagePattern({ cmd: 'users.findOne' })
  findOne(@Payload() id: number) {
    return this.service.findOne(id);
  }

  @MessagePattern({ cmd: 'users.findAll' })
  findAll(@Payload() data: { limit: number; offset: number }) {
    return this.service.findAll(data.offset, data.limit);
  }
}
