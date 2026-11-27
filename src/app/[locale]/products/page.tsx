import { getTranslations } from 'next-intl/server';
import { Catalog } from '@/components/products/catalog';
import { products } from '@/content/products';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/i18n/routing';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Products' });
  return pageMetadata(
    locale,
    '/products',
    `${t('title')} | Bulmar Tech`,
    t('intro'),
  );
}
export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('Products');
  const items = products.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category[locale],
    summary: p.content[locale].summary,
    applicationUrl: p.applicationUrl,
    accent: p.accent,
    symbol: p.symbol,
    screenshot: p.screenshots[0]
      ? {
          ...p.screenshots[0],
          alt: p.screenshots[0].alt[locale],
          caption: p.screenshots[0].caption[locale],
        }
      : undefined,
  }));
  return (
    <div className="container catalog-page">
      <div className="page-intro">
        <span className="eyebrow">{t('eyebrow')}</span>
        <h1>{t('title')}</h1>
        <p>{t('intro')}</p>
      </div>
      <Catalog items={items} locale={locale} />
    </div>
  );
}
