import { CourierService } from '../src/modules/courier/courier.service.js';

process.env.STEADFAST_API_KEY = 'test-key';
process.env.STEADFAST_SECRET = 'test-secret';
process.env.STEADFAST_BASE_URL = 'https://steadfast.local';

describe('CourierService', () => {
  it('creates a parcel', async () => {
    const service = new CourierService();
    const result = await service.createSteadfastParcel({
      orderId: 'order-1',
      recipientName: 'Test',
      recipientPhone: '0123456789',
      recipientAddress: 'Dhaka'
    });
    expect(result.trackingCode).toContain('SF-');
  });

  it('fetches parcel status', async () => {
    const service = new CourierService();
    const status = await service.fetchSteadfastStatus('SF-123');
    expect(status.status).toBe('in_transit');
  });
});
