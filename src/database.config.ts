import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ProjectSchema } from './project/infrastructure/persistence/project.schema';
import { TaskSchema } from './task/infrastructure/persistence/task.schema';

export const getDatabaseConfig = (): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '5432', 10) || 5432,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [ProjectSchema, TaskSchema],
  synchronize: process.env.NODE_ENV !== 'production', // Only for development/testing as per challenge context
  logging: true,
});