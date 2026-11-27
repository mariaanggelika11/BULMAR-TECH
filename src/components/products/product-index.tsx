'use client';
import * as Tabs from '@radix-ui/react-tabs';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { ProductSymbol, type SymbolName } from './product-symbol';
import { ConceptPreview } from './concept-preview';
export type IndexProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  applicationUrl: string;
  accent: string;
  symbol: SymbolName;
  screenshot?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
};
export function ProductIndex({
  items,
  locale,
}: {
  items: IndexProduct[];
  locale: Locale;
}) {
  const t = useTranslations('Common');
  return (
    <>
      <Tabs.Root
        defaultValue={items[0].id}
        orientation="vertical"
        className="product-index"
      >
        <Tabs.List aria-label="Product index" className="product-tab-list">
          {items.map((p, i) => (
            <Tabs.Trigger className="product-tab" value={p.id} key={p.id}>
              <span className="tab-number mono">0{i + 1}</span>
              <ProductSymbol symbol={p.symbol} accent={p.accent} />
              <span className="tab-info">
                <strong>{p.name}</strong>
                <span>{p.category}</span>
              </span>
              <ArrowUpRight className="tab-arrow" size={20} />
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <div className="product-panels">
          {items.map((p, i) => (
            <Tabs.Content
              value={p.id}
              key={p.id}
              className={`product-panel accent-${p.accent}`}
            >
              <div className="panel-visual">
                <div className="preview-meta">
                  <span className="mono">
                    BULMAR / {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{p.screenshot ? t('screenshot') : t('concept')}</span>
                </div>
                {p.screenshot ? (
                  <div className="index-image">
                    <Image
                      src={p.screenshot.src}
                      alt={p.screenshot.alt}
                      width={p.screenshot.width}
                      height={p.screenshot.height}
                      sizes="(max-width: 900px) 90vw, 620px"
                    />
                  </div>
                ) : (
                  <ConceptPreview symbol={p.symbol} locale={locale} />
                )}
              </div>
              <div className="panel-copy">
                <span className="eyebrow">{p.category}</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <div className="panel-links">
                  <Link className="text-link" href={`/products/${p.slug}`}>
                    {t('details')}
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    className="subtle-link"
                    href={p.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('openApp')}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>
      <div className="mobile-product-index">
        {items.map((p, i) => (
          <article className="mobile-product-item" key={p.id}>
            <div className="mobile-product-heading">
              <ProductSymbol symbol={p.symbol} accent={p.accent} />
              <span className="mono">
                0{i + 1} / {p.category}
              </span>
            </div>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <div className="panel-links">
              <Link href={`/products/${p.slug}`} className="text-link">
                {t('details')}
                <ArrowRight size={16} />
              </Link>
              <a
                href={p.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="subtle-link"
              >
                {t('openApp')}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
