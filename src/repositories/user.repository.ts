import { AppDataSource } from '../data-source.js';
import { User } from '../entities/users.js';
import bcrypt from 'bcrypt';

export default class UserRepository {
  repo;

  constructor() {
    this.repo = AppDataSource.getRepository(User);
  }

  async findAll() {
    return this.repo.find({
      order: { created_at: 'DESC' }
    });
  }

  async findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  async update(id: string, email: string) {
    await this.repo.update({ id }, { email });
    const updated = await this.repo.findOne({
      where: { id },
      select: { id: true, email: true, created_at: true },
    });
    return updated;
  }

  async save(user: User) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(user.password, saltRounds);
    const saved = await this.repo.save({ ...user, password: hashedPassword });
    return {
      id: saved.id,
      email: saved.email,
      password: saved.password,
      created_at: saved.created_at,
    };
  }

  async delete(id: string) {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  }
}