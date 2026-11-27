import localFont from 'next/font/local';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import '@/styles/globals.css';
import { siteUrl } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const dynamicParams = false;
const manrope = localFont({
  src: '../../../public/fonts/manrope-variable.ttf',
  variable: '--font-manrope',
  display: 'swap',
  weight: '200 800',
});
const mono = localFont({
  src: '../../../public/fonts/ibm-plex-mono-regular.ttf',
  variable: '--font-plex',
  display: 'swap',
  weight: '400',
  preload: false,
});
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${mono.variable}`}
    >
      <body id="top">
        <StructuredData
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            name: 'Bulmar Tech',
            url: siteUrl,
            inLanguage: ['en', 'id'],
          }}
        />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
