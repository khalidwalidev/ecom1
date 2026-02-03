import { PaymentService } from '../src/modules/payments/payment.service.js';

describe('PaymentService', () => {
  it('creates a bkash payment session', async () => {
    const service = new PaymentService();
    const session = await service.createBkashSession('order-1', 1200);
    expect(session.paymentId).toBeDefined();
    expect(session.redirectUrl).toContain('order-1');
  });

  it('verifies a bkash payment', async () => {
    const service = new PaymentService();
    const result = await service.verifyBkashPayment('pay-123');
    expect(result.success).toBe(true);
    expect(result.transactionId).toContain('BKASH');
  });
});
