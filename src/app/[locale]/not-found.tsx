import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
export default async function NotFound() {
  const t = await getTranslations('NotFound');
  return (
    <div className="container error-page">
      <span className="eyebrow">404 / BULMAR TECH</span>
      <h1>{t('title')}</h1>
      <p>{t('text')}</p>
      <Link href="/" className="button button-primary">
        {t('action')}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
