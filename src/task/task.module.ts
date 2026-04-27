import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskSchema } from './infrastructure/persistence/task.schema';
import { TaskController } from './infrastructure/http/task.controller';
import { TypeOrmTaskRepository } from './infrastructure/persistence/typeorm-task.repository';
import { CreateTaskUseCase } from './application/create-task.use-case';
import { UpdateTaskUseCase } from './application/update-task.use-case';
import { FindTasksUseCase } from './application/find-tasks.use-case';
import { DeleteTaskUseCase } from './application/delete-task.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([TaskSchema])],
  controllers: [TaskController],
  providers: [
    {
      provide: 'TaskRepository',
      useClass: TypeOrmTaskRepository,
    },
    {
      provide: CreateTaskUseCase,
      inject: ['TaskRepository'],
      useFactory: (repo: TypeOrmTaskRepository) => new CreateTaskUseCase(repo),
    },
    {
      provide: UpdateTaskUseCase,
      inject: ['TaskRepository'],
      useFactory: (repo: TypeOrmTaskRepository) => new UpdateTaskUseCase(repo),
    },
    {
      provide: FindTasksUseCase,
      inject: ['TaskRepository'],
      useFactory: (repo: TypeOrmTaskRepository) => new FindTasksUseCase(repo),
    },
    {
      provide: DeleteTaskUseCase,
      inject: ['TaskRepository'],
      useFactory: (repo: TypeOrmTaskRepository) => new DeleteTaskUseCase(repo),
    },
  ],
})
export class TaskModule {}