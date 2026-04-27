import { Controller, Post, Body, Get, Param, Patch, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { CreateTaskUseCase, type CreateTaskDto } from '../../application/create-task.use-case';
import { UpdateTaskUseCase, type UpdateTaskDto } from '../../application/update-task.use-case';
import { FindTasksUseCase } from '../../application/find-tasks.use-case';
import { DeleteTaskUseCase } from '../../application/delete-task.use-case';

@Controller('tasks')
export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly findTasksUseCase: FindTasksUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  @Post()
  async create(@Body() body: CreateTaskDto) {
    return this.createTaskUseCase.execute(body);
  }

  @Get('project/:projectId')
  async findByProject(@Param('projectId') projectId: string) {
    return this.findTasksUseCase.findAllByProject(projectId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.findTasksUseCase.findById(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: UpdateTaskDto) {
    return this.updateTaskUseCase.execute(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    return this.deleteTaskUseCase.execute(id);
  }
}