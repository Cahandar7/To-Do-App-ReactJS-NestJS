import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongoose';

@Schema({ versionKey: false })
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  isCompleted: boolean;

  @Prop({ required: true })
  userId: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
