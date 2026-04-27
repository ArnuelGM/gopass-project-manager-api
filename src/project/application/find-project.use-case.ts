import { ProjectRepository } from '../domain/project.repository';

export class FindProjectsUseCase {
  constructor(private readonly projectRepository: ProjectRepository) {}

  async findAll() {
    return this.projectRepository.findAll();
  }

  async findOne(id: string) {
    return this.projectRepository.findById(id);
  }
}