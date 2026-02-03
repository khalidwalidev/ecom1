import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Admin123!', 10);
  const admin = await prisma.adminUser.upsert({
    where: { email: 'admin@ecom.local' },
    update: {},
    create: {
      email: 'admin@ecom.local',
      passwordHash,
      role: 'super_admin'
    }
  });

  const brand = await prisma.brand.upsert({
    where: { slug: 'luna' },
    update: {},
    create: { name: 'Luna', slug: 'luna' }
  });

  const category = await prisma.category.upsert({
    where: { slug: 'new-arrivals' },
    update: {},
    create: { name: 'New Arrivals', slug: 'new-arrivals' }
  });

  await prisma.product.upsert({
    where: { slug: 'aurora-sneaker' },
    update: {},
    create: {
      name: 'Aurora Sneaker',
      slug: 'aurora-sneaker',
      sku: 'SNK-001',
      price: 89.99,
      stock: 42,
      brandId: brand.id,
      categories: { connect: { id: category.id } },
      images: {
        create: {
          url: 'https://placehold.co/600x600/png',
          altText: 'Aurora Sneaker'
        }
      },
      variants: {
        create: [
          { name: 'Size 40', sku: 'SNK-001-40', price: 89.99, stock: 10 },
          { name: 'Size 41', sku: 'SNK-001-41', price: 89.99, stock: 12 }
        ]
      }
    }
  });

  await prisma.storefrontSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      primaryColor: '#111827',
      fontFamily: 'Inter',
      logoUrl: '/logo.svg',
      trackingEnabled: false
    }
  });

  console.log('Seed complete', { admin: admin.email });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
