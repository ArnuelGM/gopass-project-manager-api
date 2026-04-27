import { Task } from '../domain/task.entity';
import { TaskRepository } from '../domain/task.repository';

export interface CreateTaskDto {
  projectId: string;
  title: string;
  description?: string;
  finishDate?: Date;
}

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(data: CreateTaskDto): Promise<Task> {
    const { projectId, title, description, finishDate } = data;
    const task = Task.create(
      projectId,
      title,
      description,
      finishDate
    );
    return this.taskRepository.save(task);
  }
}