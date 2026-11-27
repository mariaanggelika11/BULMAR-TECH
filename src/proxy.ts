import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';
const intl = createMiddleware(routing);
export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (pathname === '/')
    return NextResponse.redirect(new URL('/en', request.url), 308);
  const first = pathname.split('/')[1];
  // Reject unsupported locales before pages or metadata can index localized data.
  if (
    first &&
    !routing.locales.includes(first as 'en' | 'id') &&
    /^[a-z]{2}(?:-[A-Z]{2})?$/.test(first)
  )
    return NextResponse.rewrite(new URL('/en/not-found', request.url), {
      status: 404,
    });
  return intl(request);
}
export const config = { matcher: ['/((?!api|_next|releases|.*\\..*).*)'] };
