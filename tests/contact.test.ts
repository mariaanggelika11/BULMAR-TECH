import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));
vi.mock('../src/lib/server/mail', () => ({ sendContactMessage: vi.fn() }));

import { contactSchema } from '../src/lib/schemas/contact';
import {
  ContactRequestError,
  isAllowedOrigin,
  MAX_CONTACT_BODY_BYTES,
  readContactBody,
} from '../src/lib/server/contact-request';
import { getContactConfig, getSiteOrigin } from '../src/lib/server/env';
import { sendContactMessage } from '../src/lib/server/mail';
import { POST } from '../src/app/api/contact/route';

const validContact = {
  name: 'A visitor',
  email: 'visitor@example.test',
  product: 'dana-keluarga',
  message: 'I would like to learn more about this application.',
  website: '',
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe('contact validation', () => {
  it('trims user input and accepts only known topics', () => {
    const result = contactSchema.parse({
      ...validContact,
      name: '  A visitor  ',
    });
    expect(result.name).toBe('A visitor');
    expect(
      contactSchema.safeParse({ ...validContact, product: 'custom-recipient' })
        .success,
    ).toBe(false);
  });

  it('rejects email header injection, overlong messages, and unknown fields', () => {
    expect(
      contactSchema.safeParse({
        ...validContact,
        email: 'a@example.test\r\nBcc: b@example.test',
      }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ ...validContact, message: 'a'.repeat(5_001) })
        .success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ ...validContact, to: 'other@example.test' })
        .success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ ...validContact, message: 'Too short' })
        .success,
    ).toBe(false);
  });
});

describe('exact origin allowlist', () => {
  it('accepts only the configured complete origin', () => {
    expect(isAllowedOrigin('https://bulmar.tech', 'https://bulmar.tech')).toBe(
      true,
    );
    for (const origin of [
      null,
      'null',
      'http://bulmar.tech',
      'https://bulmar.tech.attacker.test',
      'https://attacker.test/?bulmar.tech',
      'https://bulmar.tech:444',
      'https://bulmar.tech/path',
    ]) {
      expect(isAllowedOrigin(origin, 'https://bulmar.tech')).toBe(false);
    }
    expect(isAllowedOrigin('https://bulmar.tech', null)).toBe(false);
  });
});

describe('bounded request decoding', () => {
  it('parses a normal JSON body', async () => {
    const request = new Request('https://bulmar.tech/api/contact', {
      method: 'POST',
      body: JSON.stringify(validContact),
    });
    expect(await readContactBody(request)).toEqual(validContact);
  });

  it('rejects an oversized declared body before reading it', async () => {
    const request = new Request('https://bulmar.tech/api/contact', {
      method: 'POST',
      headers: { 'content-length': String(MAX_CONTACT_BODY_BYTES + 1) },
      body: '{}',
    });
    await expect(readContactBody(request)).rejects.toMatchObject({
      status: 413,
      code: 'too_large',
    });
  });

  it('enforces the byte limit without trusting Content-Length', async () => {
    const request = new Request('https://bulmar.tech/api/contact', {
      method: 'POST',
      body: JSON.stringify({ message: 'é'.repeat(MAX_CONTACT_BODY_BYTES / 2) }),
    });
    await expect(readContactBody(request)).rejects.toMatchObject({
      status: 413,
    });
  });

  it('rejects malformed JSON and incomplete UTF-8', async () => {
    const malformed = new Request('https://bulmar.tech/api/contact', {
      method: 'POST',
      body: '{',
    });
    await expect(readContactBody(malformed)).rejects.toBeInstanceOf(
      ContactRequestError,
    );
    const invalidUtf8 = new Request('https://bulmar.tech/api/contact', {
      method: 'POST',
      body: new Uint8Array([0xc3]),
    });
    await expect(readContactBody(invalidUtf8)).rejects.toMatchObject({
      status: 400,
    });
  });
});

describe('runtime contact availability', () => {
  it('does not expose an active form when SMTP configuration is absent', () => {
    vi.stubEnv('CONTACT_ENABLED', 'false');
    vi.stubEnv('PUBLIC_CONTACT_EMAIL', '');
    expect(getContactConfig()).toEqual({ enabled: false, publicEmail: null });

    vi.stubEnv('CONTACT_ENABLED', 'true');
    vi.stubEnv('SMTP_HOST', '');
    expect(getContactConfig().enabled).toBe(false);
  });

  it('only displays a separately approved public email address', () => {
    vi.stubEnv('CONTACT_ENABLED', 'false');
    vi.stubEnv('CONTACT_TO_EMAIL', 'internal@example.test');
    vi.stubEnv('PUBLIC_CONTACT_EMAIL', '');
    expect(getContactConfig().publicEmail).toBeNull();
    vi.stubEnv('PUBLIC_CONTACT_EMAIL', 'public@example.test');
    expect(getContactConfig().publicEmail).toBe('public@example.test');
  });

  it('rejects invalid deployment origins', () => {
    vi.stubEnv('SITE_URL', 'javascript:alert(1)');
    expect(getSiteOrigin()).toBeNull();
    vi.stubEnv('SITE_URL', 'https://user:password@bulmar.tech');
    expect(getSiteOrigin()).toBeNull();
    vi.stubEnv('SITE_URL', 'https://bulmar.tech/en');
    expect(getSiteOrigin()).toBeNull();
    vi.stubEnv('SITE_URL', 'http://localhost:3000');
    expect(getSiteOrigin()).toBe('http://localhost:3000');
  });
});

describe('contact delivery responses', () => {
  function enableTestTransport() {
    vi.stubEnv('SITE_URL', 'https://bulmar.tech');
    vi.stubEnv('CONTACT_ENABLED', 'true');
    vi.stubEnv('SMTP_HOST', 'smtp.example.test');
    vi.stubEnv('SMTP_PORT', '587');
    vi.stubEnv('SMTP_SECURE', 'false');
    vi.stubEnv('SMTP_USER', 'test-user');
    vi.stubEnv('SMTP_PASSWORD', 'test-secret');
    vi.stubEnv('CONTACT_FROM_EMAIL', 'sender@example.test');
    vi.stubEnv('CONTACT_TO_EMAIL', 'recipient@example.test');
  }

  function submission(
    body: unknown = validContact,
    origin = 'https://bulmar.tech',
  ) {
    return new Request('https://bulmar.tech/api/contact', {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  it('reports unconfigured delivery without attempting SMTP', async () => {
    vi.stubEnv('CONTACT_ENABLED', 'false');
    vi.stubEnv('SITE_URL', 'https://bulmar.tech');
    const response = await POST(submission());
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ status: 'unavailable' });
    expect(sendContactMessage).not.toHaveBeenCalled();
  });

  it('rejects a wrong origin and a honeypot without sending', async () => {
    enableTestTransport();
    const forbidden = await POST(
      submission(validContact, 'https://other.example.test'),
    );
    expect(forbidden.status).toBe(403);
    const spam = await POST(
      submission({ ...validContact, website: 'https://spam.example.test' }),
    );
    expect(spam.status).toBe(400);
    expect(await spam.json()).toEqual({ status: 'spam' });
    expect(sendContactMessage).not.toHaveBeenCalled();
  });

  it('reports acceptance only after SMTP acceptance', async () => {
    enableTestTransport();
    vi.mocked(sendContactMessage).mockResolvedValueOnce(true);
    const response = await POST(submission());
    expect(response.status).toBe(202);
    expect(await response.json()).toEqual({ status: 'accepted' });
    expect(sendContactMessage).toHaveBeenCalledOnce();
  });

  it('does not retry or disclose errors after SMTP failure', async () => {
    enableTestTransport();
    vi.mocked(sendContactMessage).mockRejectedValueOnce(
      new Error('private-provider-detail'),
    );
    const response = await POST(submission());
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ status: 'failed' });
    expect(sendContactMessage).toHaveBeenCalledOnce();
  });

  it('does not report success when the configured recipient was not accepted', async () => {
    enableTestTransport();
    vi.mocked(sendContactMessage).mockResolvedValueOnce(false);
    const response = await POST(submission());
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ status: 'failed' });
  });
});
