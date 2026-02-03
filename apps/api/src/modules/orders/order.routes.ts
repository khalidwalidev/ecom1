import { Router } from 'express';
import { prisma } from '../../lib/prisma.js';
import { authenticateCustomer } from '../../middleware/auth.js';

export const orderRouter = Router();

orderRouter.get('/me', authenticateCustomer, async (req, res) => {
  const orders = await prisma.order.findMany({ where: { customerId: req.user?.id } });
  res.json(orders);
});
