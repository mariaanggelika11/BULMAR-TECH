'use client';
import { useTranslations, useLocale } from 'next-intl';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
export function Header() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = [
    ['/products', t('products')],
    ['/about', t('about')],
    ['/downloads', t('downloads')],
  ];
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t('skip')}
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="wordmark">
            <span className="brand-mark" aria-hidden="true">
              b<span>.</span>
            </span>
            bulmar<span className="wordmark-light">tech</span>
          </Link>
          <nav
            aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'}
            className="desktop-nav"
          >
            {items.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div
              className="locale-switch"
              aria-label={locale === 'id' ? 'Bahasa' : 'Language'}
            >
              <Link
                href={pathname}
                locale="en"
                aria-label="EN — English"
                aria-current={locale === 'en' ? 'page' : undefined}
              >
                EN
              </Link>
              <span>/</span>
              <Link
                href={pathname}
                locale="id"
                aria-label="ID — Bahasa Indonesia"
                aria-current={locale === 'id' ? 'page' : undefined}
              >
                ID
              </Link>
            </div>
            <Link href="/contact" className="header-contact">
              {t('contact')}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button className="menu-button" aria-label={t('menu')}>
                  <Menu size={24} />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="dialog-overlay" />
                <Dialog.Content className="mobile-menu">
                  <Dialog.Title className="mobile-menu-title">
                    Bulmar Tech
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    {t('explore')}
                  </Dialog.Description>
                  <Dialog.Close className="menu-close" aria-label={t('close')}>
                    <X size={24} />
                  </Dialog.Close>
                  <nav>
                    {[...items, ['/contact', t('contact')]].map(
                      ([href, label]) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setOpen(false)}
                        >
                          {label}
                          <ArrowUpRight size={22} />
                        </Link>
                      ),
                    )}
                  </nav>
                  <p>
                    {locale === 'id'
                      ? 'Perangkat lunak untuk pekerjaan dan keseharian.'
                      : 'Software for work. And life.'}
                  </p>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
    </>
  );
}
