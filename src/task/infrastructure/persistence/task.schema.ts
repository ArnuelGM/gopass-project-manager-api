import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TaskPriority, TaskStatus } from '../../domain/task.entity';
import { ProjectSchema } from '../../../project/infrastructure/persistence/project.schema'

@Entity('tasks')
export class TaskSchema {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.TODO })
  status: TaskStatus;

  @Column({ type: 'enum', enum: TaskPriority, default: TaskPriority.MEDIUM })
  priority: TaskPriority;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  finishDate: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  finishedAt: Date | null;

  @Column()
  projectId: string;

  @ManyToOne(() => ProjectSchema, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' })
  project: ProjectSchema;
}