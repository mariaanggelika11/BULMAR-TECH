import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { products, getProduct } from '@/content/products';
import { ProductSymbol } from '@/components/products/product-symbol';
import { ConceptPreview } from '@/components/products/concept-preview';
import { Gallery } from '@/components/products/gallery';
import { Accordion } from '@/components/ui/accordion';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import type { Locale } from '@/i18n/routing';
import { danaKeluargaDownloadUrl } from '@/content/releases/distribution';
type Props = { params: Promise<{ locale: Locale; slug: string }> };
export function generateStaticParams() {
  return products
    .filter((p) => p.publicationStatus === 'published')
    .map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  return pageMetadata(
    locale,
    `/products/${slug}`,
    p.content[locale].seo.title,
    p.content[locale].seo.description,
  );
}
export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const copy = p.content[locale];
  const c = await getTranslations('Common');
  const n = await getTranslations('Nav');
  const shot = p.screenshots[0];
  return (
    <div className={`product-detail accent-${p.accent}`}>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: p.name,
          url: `${siteUrl}/${locale}/products/${p.slug}`,
          inLanguage: locale,
          description: copy.summary,
          about: {
            '@type': 'SoftwareApplication',
            name: p.name,
            url: p.applicationUrl,
            applicationCategory: p.category.en,
            description: copy.summary,
          },
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: c('home'),
                item: `${siteUrl}/${locale}`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: n('products'),
                item: `${siteUrl}/${locale}/products`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: p.name,
                item: `${siteUrl}/${locale}/products/${p.slug}`,
              },
            ],
          },
        }}
      />
      <div className="container">
        <Breadcrumb
          label={locale === 'id' ? 'Jejak navigasi' : 'Breadcrumb'}
          items={[
            { label: c('home'), href: '/' },
            { label: n('products'), href: '/products' },
            { label: p.name },
          ]}
        />
        <section className="product-hero">
          <div className="product-hero-copy">
            <div className="product-identity">
              <ProductSymbol symbol={p.symbol} accent={p.accent} />
              <span className="eyebrow">{p.category[locale]}</span>
              {p.productStatus && (
                <span className="product-status">
                  <span />
                  {c(p.productStatus)}
                </span>
              )}
            </div>
            <h1>{p.name}</h1>
            <p className="product-tagline">{copy.tagline}</p>
            <p className="product-summary">{copy.summary}</p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={p.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c('openApp')}
                <ArrowUpRight size={18} />
              </a>
              {p.id === 'dana-keluarga' ? (
                <a
                  href={danaKeluargaDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {c('download')}
                  <ArrowUpRight size={17} />
                </a>
              ) : (
                <a className="text-link" href="#workflow">
                  {c('workflow')}
                  <ArrowRight size={17} />
                </a>
              )}
            </div>
            <p className="app-domain mono">
              {new URL(p.applicationUrl).hostname}
              <ArrowUpRight size={12} />
            </p>
          </div>
          <figure className="product-hero-preview">
            <div className="product-preview-inner">
              {shot ? (
                <Image
                  src={shot.src}
                  alt={shot.alt[locale]}
                  width={shot.width}
                  height={shot.height}
                  priority
                  sizes="(max-width: 900px) 90vw, 650px"
                />
              ) : (
                <ConceptPreview symbol={p.symbol} locale={locale} />
              )}
            </div>
            <figcaption>
              {shot ? shot.caption[locale] : c('concept')}
            </figcaption>
          </figure>
        </section>
      </div>
      <div className="product-jump-nav">
        <div className="container">
          <span>{p.name}</span>
          <nav
            aria-label={
              locale === 'id'
                ? 'Bagian halaman produk'
                : 'Product page sections'
            }
          >
            {[
              ['overview', c('overview')],
              ['features', c('features')],
              ['workflow', c('workflow')],
              ...(p.screenshots.length ? [['gallery', c('gallery')]] : []),
              ['faq', 'FAQ'],
            ].map(([id, label]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
          <a
            href={p.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jump-app"
          >
            {c('openApp')}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="container">
        <section className="detail-section overview-section" id="overview">
          <div>
            <span className="eyebrow">01 / {c('overview')}</span>
            <h2>{copy.useCase.title}</h2>
          </div>
          <div className="overview-copy">
            <p className="lead">{copy.description}</p>
            <p>{copy.problem}</p>
            <div className="audience-box">
              <span className="eyebrow">{c('audience')}</span>
              <p>{copy.audience}</p>
            </div>
          </div>
        </section>
        <section className="detail-section features-section" id="features">
          <div>
            <span className="eyebrow">02 / {c('features')}</span>
            <h2>{c('features')}</h2>
          </div>
          <div className="feature-grid">
            {copy.features.map((f, i) => (
              <article className="feature-item" key={f.title}>
                <span className="feature-check">
                  <Check size={16} />
                </span>
                <span className="mono feature-number">0{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section className="workflow-section" id="workflow">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">03 / {c('workflow')}</span>
              <h2>{c('workflow')}</h2>
            </div>
            <p>{copy.useCase.description}</p>
          </div>
          <ol className="workflow-steps">
            {copy.steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-number mono">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {p.screenshots.length > 0 && (
        <section className="section gallery-section" id="gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">04 / {c('gallery')}</span>
                <h2>{c('gallery')}</h2>
              </div>
              <p>{c('screenshot')}</p>
            </div>
            <Gallery
              images={p.screenshots.map((s) => ({
                ...s,
                alt: s.alt[locale],
                caption: s.caption[locale],
              }))}
            />
          </div>
        </section>
      )}
      <div className="container">
        <section className="detail-section limitations-section">
          <div>
            <span className="eyebrow">
              <Info size={16} />
              {c('limitations')}
            </span>
            <h2>{c('limitations')}</h2>
          </div>
          <ul>
            {copy.limitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
        <section className="detail-section faq-section" id="faq">
          <div>
            <span className="eyebrow">FAQ / {p.name}</span>
            <h2>{c('faq')}</h2>
          </div>
          <Accordion items={copy.faqs} />
        </section>
        <section className="product-final">
          <div>
            <span className="eyebrow">{p.category[locale]}</span>
            <h2>{p.name}</h2>
            <p>{copy.summary}</p>
          </div>
          <div>
            <a
              className="button button-primary"
              href={p.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c('openApp')}
              <ArrowUpRight size={18} />
            </a>
            <Link href="/contact" className="text-link">
              {c('contact')}
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
        <section className="related-section">
          <div className="related-heading">
            <h2>{c('related')}</h2>
            <Link href="/products" className="text-link">
              {c('allProducts')}
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="related-products">
            {products
              .filter((other) => other.id !== p.id)
              .slice(0, 3)
              .map((other) => (
                <Link key={other.id} href={`/products/${other.slug}`}>
                  <ProductSymbol symbol={other.symbol} accent={other.accent} />
                  <div>
                    <span className="eyebrow">{other.category[locale]}</span>
                    <strong>{other.name}</strong>
                  </div>
                  <ArrowUpRight size={19} />
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
