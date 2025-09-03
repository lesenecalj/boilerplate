import 'reflect-metadata';
import { DataSource } from 'typeorm';
import UserSchema from './entities/users.js';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT || 5432),
  username: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'postgres',
  database: process.env.PGDATABASE || 'boilerplate',
  entities: [UserSchema],
  synchronize: true, // true for dev only; prefer migrations in real projects
  logging: false,
});