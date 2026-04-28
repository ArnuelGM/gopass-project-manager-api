import { Controller, Post, Body, Get, Param, Patch, Delete } from '@nestjs/common';
import { CreateProjectUseCase } from '../../application/create-project.use-case';
import { UpdateProjectUseCase } from '../../application/update-project.use-case';
import { FindProjectsUseCase } from '../../application/find-project.use-case';
import { DeleteProjectUseCase } from '../../application/delete-project.use-case';

@Controller('projects')
export class ProjectController {
  constructor(
    private readonly createProjectUseCase: CreateProjectUseCase,
    private readonly findProjectsUseCase: FindProjectsUseCase,
    private readonly updateProjectUseCase: UpdateProjectUseCase,
    private readonly deleteProjectUseCase: DeleteProjectUseCase
  ) {}

  @Post()
  async create(@Body() body: { name: string; description?: string }) {
    return this.createProjectUseCase.execute(body.name, body.description);
  }

  @Get()
  async findAll() {
    return this.findProjectsUseCase.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.findProjectsUseCase.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string, 
    @Body() body: { name?: string; description?: string }
  ) {
    return this.updateProjectUseCase.execute(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.deleteProjectUseCase.execute(id);
    return { message: 'Project deleted successfully' };
  }
}