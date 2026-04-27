import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectSchema } from './infrastructure/persistence/project.schema';
import { ProjectController } from './infrastructure/http/project.controller';
import { TypeOrmProjectRepository } from './infrastructure/persistence/typeorm-project.repository';
import { CreateProjectUseCase } from './application/create-project.use-case';
import { ProjectRepository } from './domain/project.repository';
import { UpdateProjectUseCase } from './application/update-project.use-case';
import { FindProjectsUseCase } from './application/find-project.use-case';
import { DeleteProjectUseCase } from './application/delete-project.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectSchema])],
  controllers: [ProjectController],
  providers: [
    {
      provide: 'ProjectRepository',
      useClass: TypeOrmProjectRepository,
    },
    {
      provide: CreateProjectUseCase,
      inject: ['ProjectRepository'],
      useFactory: (repo: ProjectRepository) => new CreateProjectUseCase(repo),
    },
    {
      provide: FindProjectsUseCase,
      inject: ['ProjectRepository'],
      useFactory: (repo: ProjectRepository) => new FindProjectsUseCase(repo),
    },
    {
      provide: UpdateProjectUseCase,
      inject: ['ProjectRepository'],
      useFactory: (repo: ProjectRepository) => new UpdateProjectUseCase(repo),
    },
    {
      provide: DeleteProjectUseCase,
      inject: ['ProjectRepository'],
      useFactory: (repo: ProjectRepository) => new DeleteProjectUseCase(repo),
    },
  ],
})
export class ProjectModule {}