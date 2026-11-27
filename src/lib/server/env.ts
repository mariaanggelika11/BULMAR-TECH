import 'server-only';

import { z } from 'zod';
import { parseSiteUrl } from '@/lib/schemas/site';

const smtpSchema = z.object({
  host: z.string().trim().min(1).max(253),
  port: z.coerce.number().int().min(1).max(65_535),
  secure: z.enum(['true', 'false']).transform((value) => value === 'true'),
  user: z.string().min(1),
  password: z.string().min(1),
  from: z.email().max(254),
  to: z.email().max(254),
});

export function getSiteOrigin(): string | null {
  try {
    return parseSiteUrl(process.env.SITE_URL);
  } catch {
    return null;
  }
}

export function getPrivateSMTPConfig() {
  if (process.env.CONTACT_ENABLED !== 'true' || !getSiteOrigin()) return null;

  const result = smtpSchema.safeParse({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || '587',
    secure: process.env.SMTP_SECURE || 'false',
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
    from: process.env.CONTACT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL,
  });

  return result.success ? result.data : null;
}

export function getContactConfig(): {
  enabled: boolean;
  publicEmail: string | null;
} {
  const publicEmail = z
    .email()
    .max(254)
    .safeParse(process.env.PUBLIC_CONTACT_EMAIL);
  return {
    enabled: getPrivateSMTPConfig() !== null,
    publicEmail: publicEmail.success ? publicEmail.data : null,
  };
}
