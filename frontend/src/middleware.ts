import createMiddleware from 'next-intl/middleware';

import { routing } from '@/lib/i18n/navigation';

export default createMiddleware(routing);

export const config = {
  // Run on everything except static assets and API routes.
  // The backslash must be escaped: in a JS string '\.' collapses to '.', which
  // turned the lookahead into `.*..*` and excluded every path of length >= 1 —
  // so unlocalised deep links like /gallery 404'd instead of redirecting.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
