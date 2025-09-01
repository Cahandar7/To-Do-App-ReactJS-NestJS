import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { TasksService } from './tasks_service';
import { CreateTaskDto } from './dto/create_task_dto';
import { AuthGuard } from '../auth/auth.guard';
import type { Request } from 'express';

interface ExtendedRequest extends Request {
  user: {
    sub: string;
    username: string;
  };
}

@Controller('tasks')
@UseGuards(AuthGuard)
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  async getAll(@Req() req: ExtendedRequest) {
    return await this.tasksService.findAll(req.user.sub);
  }

  @Get(':id')
  async getOne(@Param('id') id: string, @Req() req: ExtendedRequest) {
    return await this.tasksService.findOne(id, req.user.sub);
  }

  @Post()
  async create(@Body() body: CreateTaskDto, @Req() req: ExtendedRequest) {
    return await this.tasksService.create(body, req.user.sub);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: Partial<CreateTaskDto>,
    @Req() req: ExtendedRequest,
  ) {
    return await this.tasksService.update(id, body, req.user.sub);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: ExtendedRequest) {
    return await this.tasksService.remove(id, req.user.sub);
  }
}
