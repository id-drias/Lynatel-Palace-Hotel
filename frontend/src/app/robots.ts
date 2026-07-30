import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    // TODO: point at NEXT_PUBLIC_SITE_URL/sitemap.xml
  };
}
