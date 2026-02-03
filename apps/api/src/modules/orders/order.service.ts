import { prisma } from '../../lib/prisma.js';
import { PaymentService } from '../payments/payment.service.js';

export class OrderService {
  private paymentService = new PaymentService();

  async createOrder(customerId: string, payload: { total: number; currency: string }) {
    const order = await prisma.order.create({
      data: {
        customerId,
        totalAmount: payload.total,
        currency: payload.currency,
        status: 'pending'
      }
    });
    return order;
  }

  async initiatePayment(orderId: string, amount: number) {
    const session = await this.paymentService.createBkashSession(orderId, amount);
    await prisma.paymentTransaction.create({
      data: {
        orderId,
        provider: 'bkash',
        status: 'initiated',
        providerPaymentId: session.paymentId
      }
    });
    return session;
  }

  async markOrderPaid(orderId: string, transactionId: string) {
    await prisma.order.update({
      where: { id: orderId },
      data: { status: 'confirmed', paidAt: new Date() }
    });
    await prisma.paymentTransaction.updateMany({
      where: { orderId },
      data: { status: 'paid', providerTransactionId: transactionId }
    });
  }
}
