import { ProjectRepository } from '../domain/project.repository';
import { Project } from '../domain/project.entity';

export class UpdateProjectUseCase {
  constructor(private readonly projectRepository: ProjectRepository) {}

  async execute(id: string, data: Partial<Project>): Promise<Project | null> {
    return this.projectRepository.update(id, data);
  }
}