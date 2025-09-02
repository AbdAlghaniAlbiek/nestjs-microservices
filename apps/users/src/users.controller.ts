import { Controller, Get, UseFilters } from '@nestjs/common';
import { UsersService } from './users.service';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { UserDto } from './dto/user.dto';
import { ExceptionFilter } from 'shared/errors/exceptoin-filter';

@UseFilters(new ExceptionFilter())
@Controller()
export class UsersController {
  constructor(private service: UsersService) {}

  @MessagePattern({ cmd: 'users.create' })
  create(@Payload() user: UserDto) {
    return this.service.create(user);
  }

  @MessagePattern({ cmd: 'users.update' })
  update(@Payload() data: { user: UserDto; id: number }) {
    return this.service.update(data.id, data.user);
  }

  @MessagePattern({ cmd: 'users.delete' })
  delete(@Payload() data: { id: number }) {
    return this.service.delete(data.id);
  }

  @MessagePattern({ cmd: 'users.findOne' })
  findOne(@Payload() data: { id: number }) {
    return this.service.findOne(data.id);
  }

  @MessagePattern({ cmd: 'users.findAll' })
  findAll(@Payload() data: { limit: number; offset: number }) {
    return this.service.findAll(data.offset, data.limit);
  }
}
