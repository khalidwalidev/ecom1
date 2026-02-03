import { env } from '../../config/env.js';

export interface ParcelPayload {
  orderId: string;
  recipientName: string;
  recipientPhone: string;
  recipientAddress: string;
  cashCollectionAmount?: number;
}

export interface ParcelResponse {
  trackingCode: string;
  status: string;
}

export class CourierService {
  async createSteadfastParcel(payload: ParcelPayload): Promise<ParcelResponse> {
    if (!env.STEADFAST_API_KEY) {
      throw new Error('Steadfast credentials missing');
    }
    return {
      trackingCode: `SF-${payload.orderId}`,
      status: 'created'
    };
  }

  async fetchSteadfastStatus(trackingCode: string): Promise<{ status: string; raw: Record<string, unknown> }> {
    return { status: 'in_transit', raw: { trackingCode } };
  }
}
