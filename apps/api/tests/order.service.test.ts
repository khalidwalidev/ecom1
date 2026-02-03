import { OrderService } from '../src/modules/orders/order.service.js';

const prismaMock = {
  order: {
    create: jest.fn(),
    update: jest.fn()
  },
  paymentTransaction: {
    create: jest.fn(),
    updateMany: jest.fn()
  }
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

describe('OrderService', () => {
  it('creates an order', async () => {
    prismaMock.order.create.mockResolvedValue({ id: 'order-1' });
    const service = new OrderService();
    const order = await service.createOrder('customer-1', { total: 100, currency: 'BDT' });
    expect(order.id).toBe('order-1');
  });

  it('initiates a payment', async () => {
    prismaMock.paymentTransaction.create.mockResolvedValue({ id: 'txn-1' });
    const service = new OrderService();
    const session = await service.initiatePayment('order-1', 100);
    expect(session.paymentId).toBe('pay-1');
  });
});
