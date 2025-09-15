import 'reflect-metadata';
import { DataSource } from 'typeorm';
import {User} from './entities/users';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT || 5432),
  username: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'postgres',
  database: process.env.PGDATABASE || 'boilerplate',
  entities: [User],
  synchronize: true, // true for dev only; prefer migrations in real projects
  logging: false,
});