import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { UserDto } from './dto/user.dto';

@Controller('users')
export class UsersController {
  constructor(private service: UsersService) {}

  @EventPattern('users.create')
  create(@Payload() user: UserDto) {
    return this.service.create(user);
  }

  @EventPattern('users.update')
  update(@Payload() data: { user: UserDto; id: number }) {
    return this.service.update(data.id, data.user);
  }

  @EventPattern('users.delete')
  delete(@Payload() id: number) {
    return this.service.delete(id);
  }

  @EventPattern('users.findOne')
  findOne(@Payload() id: number) {
    return this.service.findOne(id);
  }

  @EventPattern('users.findAll')
  findAll(@Payload() data: { limit: number; offset: number }) {
    return this.service.findAll(data.offset, data.limit);
  }
}
