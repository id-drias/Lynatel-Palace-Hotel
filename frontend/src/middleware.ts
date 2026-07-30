import createMiddleware from 'next-intl/middleware';

import { routing } from '@/lib/i18n/navigation';

export default createMiddleware(routing);

export const config = {
  // Run on everything except static assets and API routes.
  matcher: ['/((?!api|_next|_vercel|.*\..*).*)'],
};
