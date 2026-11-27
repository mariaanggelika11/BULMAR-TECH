import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { products } from '@/content/products';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  return pageMetadata(
    locale,
    '/about',
    locale === 'id' ? 'Tentang Bulmar Tech' : 'About Bulmar Tech',
    t('intro'),
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  const home = await getTranslations({ locale, namespace: 'Home' });
  const common = await getTranslations({ locale, namespace: 'Common' });

  return (
    <>
      <section className="container page-intro">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h1 className="preserve-lines">{t('title')}</h1>
        <p>{t('intro')}</p>
      </section>

      <section className="container section about-grid">
        <div className="section-heading">
          <p className="eyebrow">
            {locale === 'id'
              ? 'Cara kami melihat produk'
              : 'How we think about products'}
          </p>
          <h2 className="preserve-lines">{t('sectionTitle')}</h2>
        </div>
        <div className="content-prose">
          <p>{t('text')}</p>
          <h3>{t('scopeTitle')}</h3>
          <p>{t('scopeText')}</p>
        </div>
      </section>

      <section className="container section">
        <div className="principles">
          {[1, 2, 3].map((number) => (
            <article className="principle" key={number}>
              <span className="mono muted">0{number}</span>
              <h3>{home(`principle${number}`)}</h3>
              <p>{home(`principle${number}Text`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section about-grid">
        <div className="section-heading">
          <p className="eyebrow">
            {locale === 'id'
              ? 'Pahami sebelum memilih'
              : 'Understand before you choose'}
          </p>
          <h2>{t('clarityTitle')}</h2>
        </div>
        <div className="content-prose">
          <p>{t('clarityText')}</p>
          <p>
            {locale === 'id'
              ? 'Produk integrasi menjelaskan alur pesan dan connector. Produk pembaca dokumen membedakan hasil ekstraksi dari verifikasi identitas. Produk pengelolaan keuangan dan proyek menjelaskan peran, pemeriksaan, serta batas pencatatannya.'
              : 'Integration products explain the message path and connectors. Document readers distinguish extraction from identity verification. Finance and project tools explain roles, review steps, and the limits of their records.'}
          </p>
          <Link className="text-link" href="/products">
            {t('next')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <p className="eyebrow">
            {locale === 'id'
              ? 'Satu identitas. Enam fokus.'
              : 'One identity. Six areas of focus.'}
          </p>
          <h2>{common('allProducts')}</h2>
        </div>
        <div className="about-product-list">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="about-product-link"
            >
              <span>
                <strong>{product.name}</strong>
                <span className="muted">{product.category[locale]}</span>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
