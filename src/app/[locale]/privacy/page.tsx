import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/seo';
import { privacyPolicy, policyUpdatedAt } from '@/content/company/policies';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const policy = privacyPolicy[locale];
  return pageMetadata(
    locale,
    '/privacy',
    `${policy.title} | Bulmar Tech`,
    policy.description,
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  const policy = privacyPolicy[locale];
  const nav = await getTranslations({ locale, namespace: 'Nav' });
  const updated = new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${policyUpdatedAt}T00:00:00Z`));

  return (
    <>
      <section className="container page-intro">
        <p className="eyebrow">Bulmar Tech</p>
        <h1>{policy.title}</h1>
        <p>{policy.intro}</p>
        <p className="muted mono">
          {policy.updatedLabel}:{' '}
          <time dateTime={policyUpdatedAt}>{updated}</time>
        </p>
      </section>
      <div className="container section policy-layout">
        <aside>
          <nav className="policy-nav" aria-label={policy.contentsLabel}>
            <p className="eyebrow">{policy.contentsLabel}</p>
            {policy.sections.map((section) => (
              <a href={`#${section.id}`} key={section.id}>
                {section.title}
              </a>
            ))}
          </nav>
        </aside>
        <div className="content-prose">
          {policy.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="policy-section"
            >
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <div className="policy-links">
            <Link className="text-link" href="/contact">
              {nav('contact')}
              <ArrowRight size={18} />
            </Link>
            <Link className="text-link" href="/terms">
              {locale === 'id' ? 'Ketentuan penggunaan' : 'Terms of use'}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
