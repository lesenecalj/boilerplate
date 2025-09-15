import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { NextFunction, Request, RequestHandler, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

type ClassConstructor<T> = new (...args: any[]) => T;

export function validateBody<T extends Object>(dto: ClassConstructor<T>) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const dtoObj = plainToInstance(dto, req.body);
    console.log({ dtoObj });
    const errors = await validate(dtoObj, { whitelist: true, forbidNonWhitelisted: true });
    if (errors.length) {
      const details = errors.map(e => ({
        property: e.property,
        constraints: e.constraints
      }));
      return res.status(400).json({ error: 'Validation failed', details });
    }
    (req as any).validated = dtoObj;
    next();
  };
}


export function validateBodyUser(req: Request, res: Response, next: NextFunction) {
  const { email } = req.body;
  if (!email) {
    throw new Error('Body is wrong');
  }
  next();
}

export function validateUserIdParam(req: Request, res: Response, next: NextFunction) {
  const { id } = req.params;
  if (!id) {
    throw new Error('Input is wrong');
  }
  next();
}

export const authToken: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
  if (!token) return res.status(401).json({ error: 'Missing bearer token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || '') as JwtPayload | string;
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Token is invalid' });
  }
};

