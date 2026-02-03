import { Router } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma.js';
import { authenticateAdmin } from '../../middleware/auth.js';
import { CourierService } from '../courier/courier.service.js';

export const adminRouter = Router();
const courierService = new CourierService();

adminRouter.post('/login', async (req, res) => {
  const schema = z.object({ email: z.string().email(), password: z.string().min(6) });
  const { email, password } = schema.parse(req.body);
  const admin = await prisma.adminUser.findUnique({ where: { email } });
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  req.session.adminId = admin.id;
  req.session.adminEmail = admin.email;
  return res.json({ message: 'Logged in' });
});

adminRouter.post('/logout', authenticateAdmin, (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out' });
  });
});

adminRouter.post('/orders/:orderId/steadfast', authenticateAdmin, async (req, res) => {
  const schema = z.object({
    recipientName: z.string(),
    recipientPhone: z.string(),
    recipientAddress: z.string()
  });
  const payload = schema.parse(req.body);
  const parcel = await courierService.createSteadfastParcel({
    orderId: req.params.orderId,
    ...payload
  });
  await prisma.order.update({
    where: { id: req.params.orderId },
    data: { trackingCode: parcel.trackingCode }
  });
  res.json(parcel);
});

adminRouter.post('/orders/:orderId/sync', authenticateAdmin, async (req, res) => {
  const order = await prisma.order.findUnique({ where: { id: req.params.orderId } });
  if (!order?.trackingCode) {
    return res.status(404).json({ message: 'Tracking code missing' });
  }
  const status = await courierService.fetchSteadfastStatus(order.trackingCode);
  await prisma.order.update({
    where: { id: req.params.orderId },
    data: { deliveryStatus: status.status }
  });
  res.json(status);
});
