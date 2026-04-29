import { TaskRepository } from '../domain/task.repository';
import { Task, TaskPriority, TaskStatus } from '../domain/task.entity';

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  finishDate?: Date;
}

export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string, data: UpdateTaskDto): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new Error('Task not found');
    }

    task.update(data);
    
    const updatedTask = await this.taskRepository.update(id, task);
    if (!updatedTask) {
      throw new Error('Failed to update task');
    }

    return updatedTask;
  }
}