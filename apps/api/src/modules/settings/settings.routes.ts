import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../lib/prisma.js';
import { authenticateAdmin } from '../../middleware/auth.js';

export const settingsRouter = Router();

settingsRouter.get('/storefront', async (_req, res) => {
  const settings = await prisma.storefrontSettings.findFirst();
  res.json(settings);
});

settingsRouter.put('/storefront', authenticateAdmin, async (req, res) => {
  const schema = z.object({
    primaryColor: z.string().optional(),
    fontFamily: z.string().optional(),
    logoUrl: z.string().url().optional(),
    facebookPixelId: z.string().optional(),
    ga4MeasurementId: z.string().optional(),
    trackingEnabled: z.boolean().optional()
  });
  const payload = schema.parse(req.body);
  const settings = await prisma.storefrontSettings.upsert({
    where: { id: 'default' },
    create: { id: 'default', ...payload },
    update: payload
  });
  res.json(settings);
});
