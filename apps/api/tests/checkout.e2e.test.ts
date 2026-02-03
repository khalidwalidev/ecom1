import request from 'supertest';
import { app } from '../src/app.js';

const prismaMock = {
  order: { create: jest.fn() },
  paymentTransaction: { create: jest.fn() }
};

jest.mock('../src/lib/prisma.js', () => ({
  prisma: prismaMock
}));

jest.mock('../src/modules/payments/payment.service.js', () => ({
  PaymentService: class {
    async createBkashSession() {
      return { paymentId: 'pay-1', redirectUrl: 'https://bkash.local' };
    }
  }
}));

describe('Checkout API', () => {
  it('creates a checkout session', async () => {
    prismaMock.order.create.mockResolvedValue({ id: 'order-1' });
    prismaMock.paymentTransaction.create.mockResolvedValue({ id: 'txn-1' });

    const res = await request(app)
      .post('/api/checkout/session')
      .send({ customerId: 'customer-1', total: 1200, currency: 'BDT' });

    expect(res.status).toBe(200);
    expect(res.body.orderId).toBe('order-1');
  });
});
