import express from 'express';
import {
  authToken,
  validateBody,
  validateBodyUser,
  validateUserIdParam,
} from './user.middleware.js';
import { CreateUserDto } from '../dtos/create.user.dto.js';
import { User } from '../entities/users.js';
import UserService from '../services/user.service.js';

const router = express.Router();
const userService = new UserService();

router.post('/login', validateBody(CreateUserDto), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const accessToken = await userService.save({ email, password } as User);
    return res.status(201).send({ accessToken });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authToken, validateUserIdParam, async (req, res) => {
  console.log('req.user:', req.user);
  const { id } = req.params;
  const user = await userService.findById(id);
  res.status(200).json(user);
});

router.put('/:id', validateUserIdParam, validateBodyUser, async (req, res) => {
  const { email } = req.body;
  const { id } = req.params;
  const user = await userService.update(id, email);
  res.json(user);
});

router.delete('/:id', validateUserIdParam, async (req, res) => {
  const { id } = req.params;
  await userService.delete(id);
  res.status(204).send();
});

export default router;
