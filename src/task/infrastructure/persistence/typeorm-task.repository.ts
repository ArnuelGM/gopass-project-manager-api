import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskRepository } from '../../domain/task.repository';
import { Task, TaskPriority, TaskStatus } from '../../domain/task.entity';
import { TaskSchema } from './task.schema';

@Injectable()
export class TypeOrmTaskRepository implements TaskRepository {
  constructor(
    @InjectRepository(TaskSchema)
    private readonly repository: Repository<TaskSchema>,
  ) {}

  async findByProject(projectId: string): Promise<Task[]> {
    const entities = await this.repository.find({
      where: { projectId },
      order: {
        createdAt: 'DESC'
      }
    });
    return entities.map(this.mapToDomain);
  }

  async findById(id: string): Promise<Task | null> {
    const entity = await this.repository.findOneBy({ id });
    if (!entity) return null;
    return this.mapToDomain(entity);
  }

  async save(task: Task): Promise<Task> {
    const entity = this.repository.create(task);
    const saved = await this.repository.save(entity);
    return this.mapToDomain(saved);
  }

  async update(id: string, task: Partial<Task>): Promise<Task | null> {
    await this.repository.update(id, task);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private mapToDomain(entity: TaskSchema): Task {
    return new Task(
      entity.id,
      entity.projectId,
      entity.title,
      entity.description,
      entity.status as TaskStatus,
      entity.priority as TaskPriority,
      entity.createdAt,
      entity.finishDate,
      entity.finishedAt,
    );
  }
}