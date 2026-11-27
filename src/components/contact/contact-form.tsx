'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { useTranslations } from 'next-intl';
import {
  ArrowUpRight,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { contactSchema } from '@/lib/schemas/contact';
import { Link } from '@/i18n/navigation';
type FormInput = z.input<typeof contactSchema>;
type FormOutput = z.output<typeof contactSchema>;
export function ContactForm({
  options,
  initialProduct = 'general',
}: {
  options: { id: string; name: string }[];
  initialProduct?: FormInput['product'];
}) {
  const t = useTranslations('Contact');
  const [result, setResult] = useState<
    'accepted' | 'failed' | 'unavailable' | 'invalid' | 'limited' | null
  >(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      product: initialProduct,
      message: '',
      website: '',
    },
  });
  async function submit(data: FormOutput) {
    setResult(null);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 40_000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const body = await response.json().catch(() => ({ status: 'failed' }));
      if (response.status === 202 && body.status === 'accepted') {
        setResult('accepted');
        reset();
      } else if (response.status === 429) setResult('limited');
      else if (response.status === 503) setResult('unavailable');
      else if (response.status === 400) setResult('invalid');
      else setResult('failed');
    } catch {
      setResult('failed');
    } finally {
      clearTimeout(timer);
    }
  }
  return (
    <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
      <fieldset disabled={isSubmitting}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="contact-name">
              {t('name')} <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              autoComplete="name"
              maxLength={100}
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              {...register('name')}
            />
            {errors.name && (
              <span className="field-error" id="name-error">
                {t('requiredName')}
              </span>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">
              {t('email')} <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              maxLength={254}
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
            />
            {errors.email && (
              <span className="field-error" id="email-error">
                {t('requiredEmail')}
              </span>
            )}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="contact-product">{t('product')}</label>
          <select
            id="contact-product"
            {...register('product')}
            aria-invalid={!!errors.product}
          >
            <option value="general">{t('general')}</option>
            {options.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {errors.product && (
            <span className="field-error">{t('requiredProduct')}</span>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">
            {t('message')} <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={7}
            minLength={20}
            maxLength={5000}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={`message-hint${errors.message ? ' message-error' : ''}`}
            {...register('message')}
          />
          <span className="field-hint" id="message-hint">
            {t('messageHint')}
          </span>
          {errors.message && (
            <span className="field-error" id="message-error">
              {t('requiredMessage')}
            </span>
          )}
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="contact-website">{t('website')}</label>
          <input
            id="contact-website"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>
        <div className="form-submit">
          <button
            type="submit"
            className="button button-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <LoaderCircle size={18} className="loading-spinner" />
                {t('sending')}
              </>
            ) : (
              <>
                {t('send')}
                <ArrowUpRight size={18} />
              </>
            )}
          </button>
          <p>
            {t('privacy')} <Link href="/privacy">{t('privacyLink')}</Link>.
          </p>
        </div>
      </fieldset>
      {result && (
        <div
          role={result === 'accepted' ? 'status' : 'alert'}
          className={`form-result ${result === 'accepted' ? 'form-success' : 'form-failure'}`}
        >
          {result === 'accepted' ? (
            <CheckCircle2 size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
          <p>{t(result)}</p>
        </div>
      )}
    </form>
  );
}
