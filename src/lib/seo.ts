import type { Metadata } from 'next';
import type { Locale } from '@/i18n/routing';
import { parseSiteUrl } from '@/lib/schemas/site';
export const siteUrl = parseSiteUrl(process.env.SITE_URL);
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const canonical = `${siteUrl}/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/en${path}`,
        id: `${siteUrl}/id${path}`,
        'x-default': `${siteUrl}/en${path}`,
      },
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonical,
      siteName: 'Bulmar Tech',
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: locale === 'id' ? 'en_US' : 'id_ID',
      images: [
        {
          url: `${siteUrl}/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
