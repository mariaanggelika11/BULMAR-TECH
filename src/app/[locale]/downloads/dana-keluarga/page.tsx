import { ArrowLeft, ArrowUpRight, Download, Smartphone } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { getPublishedRelease, releaseSchema } from '@/content/releases';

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
      ? 'Periksa ketersediaan release Android Dana Keluarga, informasi berkas resmi, dan panduan pemasangan. Aplikasi web tetap tersedia.'
      : 'Check Android release availability for Dana Keluarga, official file information, and installation instructions. Web access remains available.',
  );
}

export default async function DanaKeluargaDownloadPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Downloads' });
  const common = await getTranslations({ locale, namespace: 'Common' });
  const published = getPublishedRelease('dana-keluarga');
  const release = published ? releaseSchema.parse(published) : undefined;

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
          {release?.downloadUrl ? (
            <>
              <dl className="release-details">
                <div>
                  <dt>{locale === 'id' ? 'Versi' : 'Version'}</dt>
                  <dd>
                    {release.version} ({release.versionCode})
                  </dd>
                </div>
                <div>
                  <dt>
                    {locale === 'id' ? 'Tanggal release' : 'Release date'}
                  </dt>
                  <dd>
                    {new Intl.DateTimeFormat(
                      locale === 'id' ? 'id-ID' : 'en-GB',
                      {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        timeZone: 'UTC',
                      },
                    ).format(new Date(`${release.releaseDate}T00:00:00Z`))}
                  </dd>
                </div>
                <div>
                  <dt>{locale === 'id' ? 'Persyaratan' : 'Requirements'}</dt>
                  <dd>{release.minAndroid}</dd>
                </div>
                <div>
                  <dt>{locale === 'id' ? 'Ukuran berkas' : 'File size'}</dt>
                  <dd>
                    {new Intl.NumberFormat(locale).format(release.sizeBytes)}{' '}
                    {locale === 'id' ? 'byte' : 'bytes'}
                  </dd>
                </div>
                <div>
                  <dt>{locale === 'id' ? 'Identitas paket' : 'Package ID'}</dt>
                  <dd className="mono">{release.packageId}</dd>
                </div>
                <div>
                  <dt>SHA-256</dt>
                  <dd className="mono checksum">{release.sha256}</dd>
                </div>
              </dl>
              <div className="release-notes">
                <h3>{locale === 'id' ? 'Catatan release' : 'Release notes'}</h3>
                <ul>
                  {release.notes[locale].map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
              <a
                href={release.downloadUrl}
                download
                className="button button-primary"
              >
                {common('download')}
                <Download size={18} />
              </a>
            </>
          ) : (
            <div className="download-state">
              <h3>{t('unavailable')}</h3>
              <p className="muted">{t('unavailableNote')}</p>
            </div>
          )}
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
      </section>

      <section className="container section about-grid">
        <div className="section-heading">
          <p className="eyebrow">
            {locale === 'id'
              ? 'Ketika release tersedia'
              : 'When a release is available'}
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
