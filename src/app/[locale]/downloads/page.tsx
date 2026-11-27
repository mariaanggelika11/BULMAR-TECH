import { ArrowRight, ArrowUpRight, Globe, Smartphone } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { products } from '@/content/products';
import { danaKeluargaDownloadUrl } from '@/content/releases/distribution';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Downloads' });
  return pageMetadata(
    locale,
    '/downloads',
    locale === 'id'
      ? 'Unduhan aplikasi | Bulmar Tech'
      : 'Application downloads | Bulmar Tech',
    t('intro'),
  );
}

export default async function DownloadsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Downloads' });
  const common = await getTranslations({ locale, namespace: 'Common' });

  return (
    <>
      <section className="container page-intro">
        <p className="eyebrow">{t('eyebrow')}</p>
        <h1>{t('title')}</h1>
        <p>{t('intro')}</p>
      </section>

      <section className="container section">
        <div className="download-panel">
          <div>
            <Smartphone size={32} strokeWidth={1.5} aria-hidden="true" />
            <p className="eyebrow">Android</p>
            <h2>{t('android')}</h2>
            <p>{t('androidText')}</p>
            <div className="download-state">
              <h3>{t('externalTitle')}</h3>
              <p className="muted">{t('externalDescription')}</p>
            </div>
            <div className="download-actions">
              <a
                className="button button-primary"
                href={danaKeluargaDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('externalAction')}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                className="button button-secondary"
                href="https://danakeluarga.bulmar.tech/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {common('openApp')}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <Link href="/downloads/dana-keluarga" className="text-link">
                {locale === 'id'
                  ? 'Informasi Android dan panduan instalasi'
                  : 'Android information and installation guide'}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="download-aside">
            <span className="mono">DANA KELUARGA</span>
            <h3>
              {locale === 'id'
                ? 'Kas keluarga. Selalu dalam jangkauan.'
                : 'Family cash. Within reach.'}
            </h3>
            <p>
              {locale === 'id'
                ? 'Ikuti kontribusi, pengajuan dana, dan catatan transaksi melalui aplikasi. Aktivitas yang terlihat mengikuti peran Anda dalam keluarga.'
                : 'Follow contributions, fund requests, and transaction records through the application. Your family role determines the activity you can see.'}
            </p>
            <Link className="text-link" href="/products/dana-keluarga">
              {common('details')}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <p className="eyebrow">
            <Globe size={15} aria-hidden="true" />{' '}
            {locale === 'id' ? 'Aplikasi web' : 'Web applications'}
          </p>
          <h2>{t('webTitle')}</h2>
          <p>{t('webText')}</p>
        </div>
        <div className="web-app-list">
          {products.map((product) => (
            <div className="web-app-row" key={product.id}>
              <div>
                <h3>{product.name}</h3>
                <p className="muted">{product.category[locale]}</p>
              </div>
              <a
                href={product.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                aria-label={`${common('openApp')}: ${product.name} (${common('external')})`}
              >
                {common('openApp')}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
