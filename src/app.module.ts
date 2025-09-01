import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TaskModule } from './tasks/tasks_module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ClassBaseMiddleware } from './middlewares/ClassBaseMiddleware';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TaskModule,
    ConfigModule.forRoot({ cache: true }),
    MongooseModule.forRoot(
      'mongodb+srv://cahandar:cahandar777@nestjs.cu9rjvy.mongodb.net/taskCRUD',
    ),
    AuthModule,
    UsersModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ClassBaseMiddleware).forRoutes('*');
  }
}
