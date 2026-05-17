import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo/config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'], // Prevent crawling internal APIs and build files
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
