import { getTranslations } from 'next-intl/server';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { getContactConfig } from '@/lib/server/env';
import { ContactForm } from '@/components/contact/contact-form';
import { products } from '@/content/products';
import { ProductSymbol } from '@/components/products/product-symbol';
import { pageMetadata } from '@/lib/seo';
import { contactProductIds } from '@/lib/schemas/contact';
import type { Locale } from '@/i18n/routing';
import { whatsappContact } from '@/content/company/contact';
export const dynamic = 'force-dynamic';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Contact' });
  return pageMetadata(
    locale,
    '/contact',
    `${locale === 'id' ? 'Kontak' : 'Contact'} | Bulmar Tech`,
    t('intro'),
  );
}
export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ product?: string }>;
}) {
  const { locale } = await params;
  const { product } = await searchParams;
  const initialProduct =
    contactProductIds.find((p) => p === product) || 'general';
  const t = await getTranslations('Contact');
  const c = await getTranslations('Common');
  const config = getContactConfig();
  return (
    <div className="container contact-page">
      <div className="page-intro">
        <span className="eyebrow">{t('eyebrow')}</span>
        <h1 className="preserve-lines">{t('title')}</h1>
        <p>{t('intro')}</p>
      </div>
      <div className="contact-layout">
        <div className="contact-main">
          <div className="contact-unavailable whatsapp-contact">
            <MessageCircle size={32} strokeWidth={1.5} aria-hidden="true" />
            <h2>{t('whatsappTitle')}</h2>
            <p>{t('whatsappDescription')}</p>
            <a
              className="button button-primary"
              href={whatsappContact.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <span>{whatsappContact.displayNumber}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            {config.publicEmail && (
              <a className="text-link" href={`mailto:${config.publicEmail}`}>
                <Mail size={18} aria-hidden="true" />
                {config.publicEmail}
              </a>
            )}
          </div>
          {config.enabled && (
            <ContactForm
              options={products.map((p) => ({ id: p.id, name: p.name }))}
              initialProduct={initialProduct}
            />
          )}
        </div>
        <aside className="contact-products">
          <span className="eyebrow">{c('allProducts')}</span>
          {products.map((p) => (
            <a
              href={p.applicationUrl}
              key={p.id}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ProductSymbol symbol={p.symbol} accent={p.accent} />
              <div>
                <strong>{p.name}</strong>
                <span>{p.category[locale]}</span>
              </div>
              <ArrowUpRight size={17} />
            </a>
          ))}
          {config.enabled && config.publicEmail && (
            <div className="direct-email">
              <span className="eyebrow">{t('emailTitle')}</span>
              <a href={`mailto:${config.publicEmail}`}>
                {config.publicEmail}
                <ArrowUpRight size={16} />
              </a>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
