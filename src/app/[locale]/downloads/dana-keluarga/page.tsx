import { ArrowLeft, ArrowUpRight, Smartphone } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { danaKeluargaDownloadUrl } from '@/content/releases/distribution';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(
    locale,
    '/downloads/dana-keluarga',
    locale === 'id'
      ? 'Dana Keluarga untuk Android | Bulmar Tech'
      : 'Dana Keluarga for Android | Bulmar Tech',
    locale === 'id'
      ? 'Buka halaman unduhan resmi Dana Keluarga untuk Android dan pelajari panduan pemasangannya. Aplikasi web tetap tersedia.'
      : 'Open the official Dana Keluarga Android download page and read installation instructions. Web access remains available.',
  );
}

export default async function DanaKeluargaDownloadPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Downloads' });
  const common = await getTranslations({ locale, namespace: 'Common' });

  return (
    <>
      <section className="container page-intro">
        <Link href="/downloads" className="text-link">
          <ArrowLeft size={16} />
          {t('back')}
        </Link>
        <p className="eyebrow">{t('android')}</p>
        <h1>{t('detailTitle')}</h1>
        <p>{t('androidText')}</p>
      </section>

      <section className="container section about-grid">
        <div className="section-heading">
          <Smartphone size={36} strokeWidth={1.5} aria-hidden="true" />
          <h2>
            {locale === 'id' ? 'Akses aplikasi' : 'Access the application'}
          </h2>
          <p>
            {locale === 'id'
              ? 'Pilih akses yang tersedia untuk perangkat Anda.'
              : 'Choose the available access option for your device.'}
          </p>
        </div>
        <div>
          <div className="download-state">
            <h3>{t('externalTitle')}</h3>
            <p className="muted">{t('externalDescription')}</p>
          </div>
          <div className="download-actions">
            <a
              href={danaKeluargaDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              {t('externalAction')}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="https://danakeluarga.bulmar.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              {common('openApp')}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="container section about-grid">
        <div className="section-heading">
          <p className="eyebrow">
            {locale === 'id' ? 'Panduan Android' : 'Android guide'}
          </p>
          <h2>{t('guideTitle')}</h2>
        </div>
        <div className="content-prose">
          <ol className="installation-steps">
            {[1, 2, 3, 4, 5].map((step) => (
              <li key={step}>{t(`guide${step}`)}</li>
            ))}
          </ol>
          <p className="muted">{t('guideNote')}</p>
          <p>
            {locale === 'id'
              ? 'Jika pemasangan gagal, periksa ruang penyimpanan, versi Android, serta informasi berkas. Jangan menonaktifkan perlindungan perangkat atau menghapus data aplikasi lama hanya untuk memaksa pembaruan.'
              : 'If installation fails, check storage space, your Android version, and the file information. Do not disable device protection or delete existing application data just to force an update.'}
          </p>
          <Link className="text-link" href="/products/dana-keluarga">
            {locale === 'id'
              ? 'Pelajari Dana Keluarga'
              : 'Explore Dana Keluarga'}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
