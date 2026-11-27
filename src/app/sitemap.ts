import type { MetadataRoute } from 'next';
import { products } from '@/content/products';
import { siteUrl } from '@/lib/seo';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/products',
    '/about',
    '/contact',
    '/downloads',
    '/downloads/dana-keluarga',
    '/privacy',
    '/terms',
    ...products
      .filter((p) => p.publicationStatus === 'published')
      .map((p) => `/products/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    (['en', 'id'] as const).map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: { en: `${siteUrl}/en${path}`, id: `${siteUrl}/id${path}` },
      },
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : path === '/products' ? 0.9 : 0.7,
    })),
  );
}
