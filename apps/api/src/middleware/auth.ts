import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface AuthRequest extends Request {
  user?: { id: string; email: string; role: 'customer' | 'admin' };
}

export function authenticateCustomer(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'Missing access token' });
  }
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as {
      sub: string;
      email: string;
      role: 'customer' | 'admin';
    };
    if (payload.role !== 'customer') {
      return res.status(403).json({ message: 'Invalid role' });
    }
    req.user = { id: payload.sub, email: payload.email, role: payload.role };
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid access token' });
  }
}

export function authenticateAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (!req.session?.adminId) {
    return res.status(401).json({ message: 'Admin session required' });
  }
  req.user = { id: req.session.adminId, email: req.session.adminEmail, role: 'admin' };
  return next();
}
