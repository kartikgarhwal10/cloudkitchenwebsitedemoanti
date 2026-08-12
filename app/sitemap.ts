import { MetadataRoute } from 'next';
import { initialCategories, initialProducts } from '@/lib/data/seed-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://urbantadka.com';

  const staticPages = [
    '',
    '/menu',
    '/offers',
    '/about',
    '/contact',
    '/faq',
    '/privacy',
    '/terms',
    '/refund-policy',
    '/delivery-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const categoryPages = initialCategories.map((c) => ({
    url: `${baseUrl}/menu/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const productPages = initialProducts.map((p) => ({
    url: `${baseUrl}/product/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
