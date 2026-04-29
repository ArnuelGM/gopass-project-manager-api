import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectRepository } from '../../domain/project.repository';
import { Project } from '../../domain/project.entity';
import { ProjectSchema } from './project.schema';

@Injectable()
export class TypeOrmProjectRepository implements ProjectRepository {
  constructor(
    @InjectRepository(ProjectSchema)
    private readonly repository: Repository<ProjectSchema>,
  ) {}

  async findAll(): Promise<Project[]> {
    const entities = await this.repository.find({
      order: {
        createdAt: 'ASC'
      }
    });
    return entities.map(e => new Project(e.id, e.name, e.createdAt, e.description));
  }

  async findById(id: string): Promise<Project | null> {
    const entity = await this.repository.findOneBy({ id });
    if (!entity) return null;
    return new Project(entity.id, entity.name, entity.createdAt, entity.description);
  }

  async save(project: Project): Promise<Project> {
    const entity = this.repository.create(project);
    const saved = await this.repository.save(entity);
    return new Project(saved.id, saved.name, saved.createdAt, saved.description);
  }

  async update(id: string, data: Partial<Project>): Promise<Project | null> {
    await this.repository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}