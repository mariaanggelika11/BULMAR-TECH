import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/schemas/contact';
import { getContactConfig, getSiteOrigin } from '@/lib/server/env';
import {
  ContactRequestError,
  isAllowedOrigin,
  readContactBody,
} from '@/lib/server/contact-request';
import { sendContactMessage } from '@/lib/server/mail';

export const runtime = 'nodejs';

function response(
  status: string,
  httpStatus: number,
  errors?: Record<string, string[]>,
) {
  return NextResponse.json(
    { status, ...(errors ? { errors } : {}) },
    { status: httpStatus, headers: { 'Cache-Control': 'no-store' } },
  );
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request.headers.get('origin'), getSiteOrigin())) {
    return response('forbidden', 403);
  }

  if (!getContactConfig().enabled) return response('unavailable', 503);

  const contentType = request.headers
    .get('content-type')
    ?.split(';')[0]
    ?.trim()
    .toLowerCase();
  if (contentType !== 'application/json')
    return response('unsupported_media_type', 415);

  let body: unknown;
  try {
    body = await readContactBody(request);
  } catch (error) {
    if (error instanceof ContactRequestError)
      return response(error.code, error.status);
    return response('invalid', 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return response('invalid', 400, parsed.error.flatten().fieldErrors);
  }

  if (parsed.data.website.trim()) return response('spam', 400);

  try {
    const accepted = await sendContactMessage(parsed.data);
    return accepted ? response('accepted', 202) : response('failed', 502);
  } catch {
    // Do not retry: a timed-out SMTP transaction may already have been accepted.
    // Never log submitted messages, email addresses, credentials, or transport errors.
    return response('failed', 502);
  }
}
