import { Module } from '@nestjs/common';
import { TasksController } from './tasks_controller';
import { TasksService } from './tasks_service';
import { MongooseModule } from '@nestjs/mongoose';
import { Task, TaskSchema } from './schema/task_schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Task.name, schema: TaskSchema },
    ]),
  ],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TaskModule {}
