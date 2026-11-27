import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import {
  ArrowRight,
  ArrowUpRight,
  MoveRight,
  Check,
  Workflow,
  ChevronRight,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { products } from '@/content/products';
import { ProductIndex } from '@/components/products/product-index';
import { ProductSymbol } from '@/components/products/product-symbol';
import { ConceptPreview } from '@/components/products/concept-preview';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Home' });
  return pageMetadata(
    locale,
    '',
    locale === 'id'
      ? 'Bulmar Tech — Perangkat lunak untuk pekerjaan dan keseharian'
      : 'Bulmar Tech — Software for work and everyday life',
    t('intro'),
  );
}
export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('Home');
  const c = await getTranslations('Common');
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
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="status-dot" />
              {t('eyebrow')}
            </span>
            <h1>
              {t('titleA')}
              <br />
              <span>{t('titleB')}</span>
            </h1>
            <p className="hero-intro">{t('intro')}</p>
            <div className="hero-actions">
              <Link href="/products" className="button button-primary">
                {t('heroCta')}
                <ArrowRight size={18} />
              </Link>
              <Link href="/about" className="text-link hero-secondary">
                {t('heroSecondary')}
                <ArrowUpRight size={17} />
              </Link>
            </div>
            <span className="hero-footnote mono">
              BULMAR TECH /{' '}
              {locale === 'id'
                ? 'PERANGKAT LUNAK TERARAH'
                : 'PURPOSEFUL SOFTWARE'}
            </span>
          </div>
          <div className="hero-showcase">
            <div className="showcase-topline">
              <span className="mono">{t('featured')}</span>
              <span className="mono">06 / SAINORA</span>
            </div>
            <div className="hero-image-frame">
              <div className="browser-bar">
                <div>
                  <i />
                  <i />
                  <i />
                </div>
                <span>sainora.bulmar.tech</span>
                <ArrowUpRight size={12} />
              </div>
              <div className="hero-image-crop">
                <Image
                  src="/products/sainora/overview.webp"
                  alt={
                    locale === 'id'
                      ? 'Ringkasan proyek Sainora dengan data proyek contoh'
                      : 'Sainora project overview using illustrative project data'
                  }
                  width={1440}
                  height={1705}
                  priority
                  sizes="(max-width: 768px) 90vw, 600px"
                />
              </div>
            </div>
            <div className="hero-caption">
              <span className="showcase-line" />
              <div>
                <strong>{t('heroCaption')}</strong>
                <p>{t('heroNote')}</p>
              </div>
              <Link
                href="/products/sainora"
                aria-label={`${c('details')}: Sainora`}
              >
                <ArrowUpRight size={22} />
              </Link>
            </div>
            <div className="showcase-grid" aria-hidden="true" />
          </div>
        </div>
        <div className="container hero-rail">
          <span>{t('rail')}</span>
          <div>
            {[
              locale === 'id' ? 'Integrasi' : 'Integration',
              locale === 'id' ? 'Dokumen' : 'Documents',
              locale === 'id' ? 'Keuangan' : 'Finance',
              locale === 'id' ? 'Perencanaan' : 'Planning',
              locale === 'id' ? 'Konstruksi' : 'Construction',
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <span className="rail-arrow" aria-hidden="true">
            ↓
          </span>
        </div>
      </section>
      <section className="section product-collection" id="product-collection">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">01 / {t('indexEyebrow')}</span>
              <h2 className="preserve-lines">{t('indexTitle')}</h2>
            </div>
            <p>{t('indexIntro')}</p>
          </div>
          <ProductIndex items={items} locale={locale} />
          <div className="collection-end">
            <span className="mono">BULMAR / 01—06</span>
            <Link className="text-link" href="/products">
              {c('allProducts')}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="integration-section">
        <div className="container integration-grid">
          <div>
            <span className="eyebrow">02 / {t('integrationEyebrow')}</span>
            <h2>{t('integrationTitle')}</h2>
            <p>{t('integrationText')}</p>
            <Link
              href="/products/mirth-connect"
              className="text-link light-link"
            >
              {t('integrationLink')}
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="integration-visual">
            <div className="integration-flow">
              <div>
                <span className="mono">01</span>
                <span>{t('source')}</span>
                <span className="flow-chip mono">JSON</span>
              </div>
              <ChevronRight aria-hidden="true" />
              <div className="transform-node">
                <Workflow size={26} />
                <span>{t('transform')}</span>
                <span className="flow-chip mono">FIELD MAPPING</span>
              </div>
              <ChevronRight aria-hidden="true" />
              <div>
                <span className="mono">03</span>
                <span>{t('destination')}</span>
                <span className="flow-chip mono">JSON</span>
              </div>
            </div>
            <div className="code-mapping">
              <code>
                <span>input</span>
                <br />
                {'{'}
                <br />
                &nbsp; {'"source_id": '}
                <em>{'"DEMO-001"'}</em>
                <br />
                {'}'}
              </code>
              <MoveRight size={24} aria-hidden="true" />
              <code>
                <span>output</span>
                <br />
                {'{'}
                <br />
                &nbsp; {'"reference": '}
                <em>{'"DEMO-001"'}</em>
                <br />
                {'}'}
              </code>
            </div>
            <p className="technical-caption mono">{t('integrationCaption')}</p>
          </div>
        </div>
      </section>
      <section className="section life-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">03 / {t('lifeEyebrow')}</span>
              <h2>{t('lifeTitle')}</h2>
            </div>
          </div>
          <div className="life-products">
            {(['plan-your-wedding', 'dana-keluarga'] as const).map((slug) => {
              const p = products.find((p) => p.slug === slug)!;
              return (
                <article
                  key={slug}
                  className={`life-product accent-${p.accent}`}
                >
                  <div className="life-product-visual">
                    <ConceptPreview symbol={p.symbol} locale={locale} />
                  </div>
                  <div className="life-product-copy">
                    <span className="eyebrow">{p.category[locale]}</span>
                    <h3>{p.name}</h3>
                    <p>
                      {slug === 'plan-your-wedding'
                        ? t('weddingText')
                        : t('financeText')}
                    </p>
                    <Link href={`/products/${p.slug}`} className="text-link">
                      {c('details')}
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section comparison-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">04 / {t('compareEyebrow')}</span>
              <h2 className="preserve-lines">{t('compareTitle')}</h2>
            </div>
            <p>{t('compareText')}</p>
          </div>
          <div className="comparison-grid">
            {(['scan-driver-license', 'autoid'] as const).map((slug, i) => {
              const p = products.find((p) => p.slug === slug)!;
              return (
                <article
                  key={slug}
                  className={`comparison-product accent-${p.accent}`}
                >
                  <div className="comparison-title">
                    <ProductSymbol symbol={p.symbol} accent={p.accent} />
                    <h3>{p.name}</h3>
                    <span className="mono">0{i + 1}</span>
                  </div>
                  <div className="comparison-document" aria-hidden="true">
                    <div
                      className={`document-outline ${i === 1 ? 'document-back' : ''}`}
                    >
                      <span className="mono">
                        {i === 0 ? 'FRONT / OCR' : 'BACK / PDF417'}
                      </span>
                      {i === 0 ? (
                        <div className="document-front-art">
                          <div />
                          <span>
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                        </div>
                      ) : (
                        <div className="barcode-pattern" />
                      )}
                      <span className="document-label">
                        {locale === 'id'
                          ? 'ILUSTRASI DOKUMEN'
                          : 'DOCUMENT ILLUSTRATION'}
                      </span>
                    </div>
                  </div>
                  <span className="eyebrow">
                    {i === 0 ? t('front') : t('back')}
                  </span>
                  <h4>{i === 0 ? t('frontMethod') : t('backMethod')}</h4>
                  <p>{i === 0 ? t('frontNote') : t('backNote')}</p>
                  <Link className="text-link" href={`/products/${slug}`}>
                    {c('details')}
                    <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="comparison-disclaimer">
            <Check size={16} aria-hidden="true" />
            {t('compareDisclaimer')}
          </p>
        </div>
      </section>
      <section className="section approach-section">
        <div className="container approach-grid">
          <div>
            <span className="eyebrow">05 / {t('approachEyebrow')}</span>
            <h2 className="preserve-lines">{t('approachTitle')}</h2>
            <p>{t('approachIntro')}</p>
            <Link href="/about" className="text-link">
              {c('readMore')}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="principles">
            {[1, 2, 3].map((i) => (
              <div className="principle" key={i}>
                <span className="mono">0{i}</span>
                <div>
                  <h3>{t(`principle${i}`)}</h3>
                  <p>{t(`principle${i}Text`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="closing-section">
        <div className="container closing-grid">
          <div>
            <span className="eyebrow">{t('closingEyebrow')}</span>
            <h2 className="preserve-lines">{t('closingTitle')}</h2>
            <p>{t('closingText')}</p>
          </div>
          <Link href="/products" className="button button-white">
            {t('heroCta')}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </>
  );
}
