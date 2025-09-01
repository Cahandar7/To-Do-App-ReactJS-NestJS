import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create_task_dto';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Task } from './schema/task_schema';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<Task>) {}

  async findAll(userId: string): Promise<Task[]> {
    return this.taskModel.find({ userId }).exec();
  }

  async findOne(id: string, userId: string): Promise<Task> {
    const task = await this.taskModel.findOne({ _id: id, userId }).exec();
    if (!task) {
      throw new HttpException('Task Not Found', HttpStatus.NOT_FOUND);
    }
    return task;
  }

  async create(taskData: CreateTaskDto, userId: string): Promise<Task> {
    const task = {
      title: taskData.title,
      isCompleted: false,
      userId,
    };

    const createdTask = new this.taskModel(task);
    return createdTask.save();
  }

  async update(
    id: string,
    taskData: Partial<CreateTaskDto>,
    userId: string,
  ): Promise<any> {
    const updatedTask = await this.taskModel
      .findOneAndUpdate({ _id: id, userId }, taskData, { new: true })
      .exec();

    if (!updatedTask) {
      throw new HttpException('Task Not Found', HttpStatus.NOT_FOUND);
    }
    return {
      message: `Task with ID ${id} was updated successfully`,
      task: updatedTask,
    };
  }

  async remove(id: string, userId: string): Promise<any> {
    const deletedTask = await this.taskModel
      .findOneAndDelete({ _id: id, userId })
      .exec();

    if (!deletedTask) {
      throw new HttpException('Task Not Found', HttpStatus.NOT_FOUND);
    }
    return { message: `Task with ID ${id} was deleted successfully` };
  }
}
