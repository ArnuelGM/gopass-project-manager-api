import { TaskRepository } from '../domain/task.repository';
import { Task } from '../domain/task.entity';

export class FindTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async findAllByProject(projectId: string): Promise<Task[]> {
    return this.taskRepository.findByProject(projectId);
  }

  async findById(id: string): Promise<Task | null> {
    return this.taskRepository.findById(id);
  }
}