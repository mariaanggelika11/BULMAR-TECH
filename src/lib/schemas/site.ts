import { z } from 'zod';

export const siteUrlSchema = z.url().superRefine((value, context) => {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    context.addIssue({ code: 'custom', message: 'Invalid site origin.' });
    return;
  }
  const isLocalhost = ['localhost', '127.0.0.1', '[::1]'].includes(
    url.hostname,
  );
  if (
    (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLocalhost)) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    value !== value.trim()
  ) {
    context.addIssue({
      code: 'custom',
      message:
        'Use an HTTPS origin without credentials, path, query, or fragment. Local HTTP is allowed only for development.',
    });
  }
});

export function parseSiteUrl(value: string | undefined): string {
  const result = siteUrlSchema.safeParse(value ?? 'https://bulmar.tech');
  if (!result.success) {
    // Do not reflect a configured URL: it might accidentally contain credentials.
    throw new Error(
      'Invalid SITE_URL. Configure a valid public HTTPS origin or a local HTTP development origin.',
    );
  }
  return new URL(result.data).origin;
}
