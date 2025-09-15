import { User } from '../entities/users.js';
import UserRepository from '../repositories/user.repository.js';
import jwt from 'jsonwebtoken';

export default class UserService {
  userRepository;
  constructor() {
    this.userRepository = new UserRepository();
  }

  async findById(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  update(id: string, email: string) {
    if (!id || !email) {
      throw new Error("Name isn't defined");
    }
    return this.userRepository.update(id, email);
  }

  async save(user: User) {
    const jwtSecret = process.env.JWT_SECRET || '';
    await this.userRepository.save(user);
    const accessToken = jwt.sign({ email: user.email }, jwtSecret, {
      expiresIn: '1h',
    });
    return accessToken;
  }

  async delete(id: string) {
    if (!id) {
      throw new Error("Id isn't defined");
    }
    await this.userRepository.delete({ id });
  }
}
