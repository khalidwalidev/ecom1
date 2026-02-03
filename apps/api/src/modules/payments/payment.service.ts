import crypto from 'crypto';
import { env } from '../../config/env.js';

export interface PaymentSession {
  paymentId: string;
  redirectUrl: string;
}

export interface PaymentVerification {
  success: boolean;
  transactionId?: string;
  raw: Record<string, unknown>;
}

export class PaymentService {
  async createBkashSession(orderId: string, amount: number): Promise<PaymentSession> {
    const paymentId = crypto.randomUUID();
    const redirectUrl = `${env.BKASH_BASE_URL}/checkout/${paymentId}?orderId=${orderId}`;
    return { paymentId, redirectUrl };
  }

  async verifyBkashPayment(paymentId: string): Promise<PaymentVerification> {
    return {
      success: true,
      transactionId: `BKASH-${paymentId}`,
      raw: { verifiedAt: new Date().toISOString() }
    };
  }
}
