import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ksmchappals.com';

  const routes = [
    '',
    '/shop',
    '/category/men',
    '/category/women',
    '/category/kids',
    '/category/shoes',
    '/category/bags',
    '/category/accessories',
    '/category/rainwear',
    '/wholesale',
    '/about',
    '/contact',
    '/cart',
    '/login',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
