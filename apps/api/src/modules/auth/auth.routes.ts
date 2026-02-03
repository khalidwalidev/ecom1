import { Router } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../lib/prisma.js';
import { env } from '../../config/env.js';

export const authRouter = Router();

const signTokens = (payload: { sub: string; email: string }) => {
  const accessToken = jwt.sign({ ...payload, role: 'customer' }, env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ ...payload, role: 'customer' }, env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

authRouter.post('/register', async (req, res) => {
  const schema = z.object({ email: z.string().email(), password: z.string().min(6), name: z.string().optional() });
  const payload = schema.parse(req.body);
  const passwordHash = await bcrypt.hash(payload.password, 10);
  const customer = await prisma.customer.create({
    data: { email: payload.email, passwordHash, name: payload.name }
  });
  const tokens = signTokens({ sub: customer.id, email: customer.email });
  res.json(tokens);
});

authRouter.post('/login', async (req, res) => {
  const schema = z.object({ email: z.string().email(), password: z.string().min(6) });
  const payload = schema.parse(req.body);
  const customer = await prisma.customer.findUnique({ where: { email: payload.email } });
  if (!customer || !(await bcrypt.compare(payload.password, customer.passwordHash))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const tokens = signTokens({ sub: customer.id, email: customer.email });
  return res.json(tokens);
});

authRouter.post('/refresh', async (req, res) => {
  const schema = z.object({ refreshToken: z.string().min(10) });
  const { refreshToken } = schema.parse(req.body);
  try {
    const payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { sub: string; email: string };
    const tokens = signTokens({ sub: payload.sub, email: payload.email });
    return res.json(tokens);
  } catch (error) {
    return res.status(401).json({ message: 'Invalid refresh token' });
  }
});
