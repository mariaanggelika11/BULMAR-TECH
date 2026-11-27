import { getTranslations, getLocale } from 'next-intl/server';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { products } from '@/content/products';
import { whatsappContact } from '@/content/company/contact';
export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations('Footer');
  const n = await getTranslations('Nav');
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="wordmark">
              <span className="brand-mark" aria-hidden="true">
                b<span>.</span>
              </span>
              bulmar<span className="wordmark-light">tech</span>
            </Link>
            <p className="preserve-lines">{t('tagline')}</p>
            <Link href="/products" className="text-link">
              {n('explore')}
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="footer-column">
            <span className="eyebrow">{t('products')}</span>
            {products.map((p) => (
              <Link key={p.id} href={`/products/${p.slug}`}>
                {p.name}
              </Link>
            ))}
          </div>
          <div className="footer-column">
            <span className="eyebrow">{t('explore')}</span>
            <Link href="/about">{n('about')}</Link>
            <Link href="/downloads">{n('downloads')}</Link>
            <Link href="/contact">
              {n('contact')}
              <ArrowUpRight size={13} />
            </Link>
            <a
              href={whatsappContact.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-column">
            <span className="eyebrow">{t('legal')}</span>
            <Link href="/privacy">{t('privacy')}</Link>
            <Link href="/terms">{t('terms')}</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} {t('copyright')}
          </span>
          <span>{t('note')}</span>
          <a
            href="#top"
            aria-label={locale === 'id' ? 'Kembali ke atas' : 'Back to top'}
          >
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
