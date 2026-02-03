import { Router } from 'express';
import { checkoutRouter } from './modules/checkout/checkout.routes.js';
import { adminRouter } from './modules/admin/admin.routes.js';
import { catalogRouter } from './modules/catalog/catalog.routes.js';
import { orderRouter } from './modules/orders/order.routes.js';
import { settingsRouter } from './modules/settings/settings.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';

export const apiRouter = Router();

apiRouter.use('/checkout', checkoutRouter);
apiRouter.use('/admin', adminRouter);
apiRouter.use('/catalog', catalogRouter);
apiRouter.use('/orders', orderRouter);
apiRouter.use('/settings', settingsRouter);
apiRouter.use('/auth', authRouter);
