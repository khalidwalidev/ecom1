import { Router } from 'express';
import { prisma } from '../../lib/prisma.js';

export const catalogRouter = Router();

catalogRouter.get('/products', async (_req, res) => {
  const products = await prisma.product.findMany({
    include: { categories: true, variants: true, brand: true }
  });
  res.json(products);
});

catalogRouter.get('/products/:slug', async (req, res) => {
  const product = await prisma.product.findFirst({
    where: { slug: req.params.slug },
    include: { categories: true, variants: true, brand: true }
  });
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});
