'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { IndexProduct } from './product-index';
import { ProductSymbol } from './product-symbol';
import { ConceptPreview } from './concept-preview';
const groups = {
  all: [] as string[],
  work: ['mirth-connect', 'sainora'],
  life: ['plan-your-wedding', 'dana-keluarga'],
  document: ['scan-driver-license', 'autoid'],
};
export function Catalog({
  items,
  locale,
}: {
  items: IndexProduct[];
  locale: Locale;
}) {
  const [filter, setFilter] = useState<keyof typeof groups>('all');
  const t = useTranslations('Products');
  const c = useTranslations('Common');
  const visible =
    filter === 'all'
      ? items
      : items.filter((p) => groups[filter].includes(p.id));
  return (
    <>
      <div className="catalog-toolbar">
        <div
          className="catalog-filters"
          aria-label={locale === 'id' ? 'Filter produk' : 'Filter products'}
        >
          {(['all', 'work', 'life', 'document'] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {t(`filter${f[0].toUpperCase()}${f.slice(1)}`)}
            </button>
          ))}
        </div>
        <span className="mono catalog-count" aria-live="polite">
          {String(visible.length).padStart(2, '0')} {t('count')}
        </span>
      </div>
      <div className="catalog-grid">
        {visible.map((p) => (
          <article key={p.id} className={`catalog-product accent-${p.accent}`}>
            <Link href={`/products/${p.slug}`} className="catalog-visual">
              {p.screenshot ? (
                <Image
                  src={p.screenshot.src}
                  alt={p.screenshot.alt}
                  width={p.screenshot.width}
                  height={p.screenshot.height}
                  sizes="(max-width: 700px) 90vw, (max-width: 1024px) 45vw, 600px"
                />
              ) : (
                <ConceptPreview symbol={p.symbol} locale={locale} />
              )}
              <span className="sr-only">
                {t('view')}: {p.name}.{' '}
              </span>
              <span className="catalog-visual-label">
                {p.screenshot ? c('screenshot') : c('concept')}
              </span>
            </Link>
            <div className="catalog-product-body">
              <div className="catalog-title">
                <ProductSymbol symbol={p.symbol} accent={p.accent} />
                <span className="eyebrow">{p.category}</span>
              </div>
              <h2>
                <Link href={`/products/${p.slug}`}>{p.name}</Link>
              </h2>
              <p>{p.summary}</p>
              <div className="panel-links">
                <Link className="text-link" href={`/products/${p.slug}`}>
                  {t('view')}
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={p.applicationUrl}
                  className="subtle-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c('openApp')}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
