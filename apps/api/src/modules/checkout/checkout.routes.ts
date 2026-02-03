import { Router } from 'express';
import { z } from 'zod';
import { OrderService } from '../orders/order.service.js';
import { PaymentService } from '../payments/payment.service.js';

export const checkoutRouter = Router();
const orderService = new OrderService();
const paymentService = new PaymentService();

checkoutRouter.post('/session', async (req, res) => {
  const schema = z.object({
    customerId: z.string().min(1),
    total: z.number().positive(),
    currency: z.string().default('BDT')
  });
  const payload = schema.parse(req.body);
  const order = await orderService.createOrder(payload.customerId, payload);
  const session = await orderService.initiatePayment(order.id, payload.total);
  res.json({ orderId: order.id, session });
});

checkoutRouter.post('/bkash/execute', async (req, res) => {
  const schema = z.object({ paymentId: z.string().min(1) });
  const { paymentId } = schema.parse(req.body);
  const verification = await paymentService.verifyBkashPayment(paymentId);
  res.json(verification);
});

checkoutRouter.post('/bkash/webhook', async (req, res) => {
  res.json({ received: true, payload: req.body });
});
