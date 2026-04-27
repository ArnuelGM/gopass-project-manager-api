import { Project } from '../domain/project.entity';
import { ProjectRepository } from '../domain/project.repository';

export class CreateProjectUseCase {
  constructor(private readonly projectRepository: ProjectRepository) {}

  async execute(name: string, description: string): Promise<Project> {
    const project = new Project(
      crypto.randomUUID(),
      name,
      description,
      new Date(),
    );
    return this.projectRepository.save(project);
  }
}