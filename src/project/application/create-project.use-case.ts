import { Project } from '../domain/project.entity';
import { ProjectRepository } from '../domain/project.repository';

export class CreateProjectUseCase {
  constructor(private readonly projectRepository: ProjectRepository) {}

  async execute(name: string, description?: string): Promise<Project> {
    const project = new Project(
      crypto.randomUUID(),
      name,
      new Date(),
      description,
    );
    return this.projectRepository.save(project);
  }
}