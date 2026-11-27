import 'server-only';

export const MAX_CONTACT_BODY_BYTES = 16 * 1024;

export class ContactRequestError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: 'too_large' | 'invalid',
  ) {
    super(code);
  }
}

export function isAllowedOrigin(
  origin: string | null,
  siteOrigin: string | null,
): boolean {
  // Origin is exact: no substring, suffix, reflected host, or forwarded-header trust.
  return origin !== null && siteOrigin !== null && origin === siteOrigin;
}

export async function readContactBody(request: Request): Promise<unknown> {
  const declaredLength = request.headers.get('content-length');
  if (declaredLength !== null) {
    if (!/^\d+$/.test(declaredLength))
      throw new ContactRequestError(400, 'invalid');
    if (Number(declaredLength) > MAX_CONTACT_BODY_BYTES) {
      throw new ContactRequestError(413, 'too_large');
    }
  }

  if (!request.body) throw new ContactRequestError(400, 'invalid');

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_CONTACT_BODY_BYTES) {
        await reader.cancel();
        throw new ContactRequestError(413, 'too_large');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return JSON.parse(text) as unknown;
  } catch {
    throw new ContactRequestError(400, 'invalid');
  }
}
