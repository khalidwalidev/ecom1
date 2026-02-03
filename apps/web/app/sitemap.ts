import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://ecom1.local', lastModified: new Date() },
    { url: 'https://ecom1.local/products', lastModified: new Date() },
    { url: 'https://ecom1.local/cart', lastModified: new Date() },
    { url: 'https://ecom1.local/checkout', lastModified: new Date() }
  ];
}
