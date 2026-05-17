import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo/config';
import { tools } from '@/lib/constants';

// This dynamically generates a sitemap.xml file for Google to crawl
export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Base URLs
  const routes = [
    '',
    '/tools',
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // 2. Dynamically add ALL tools to the sitemap automatically
  const toolRoutes = tools.map((tool) => ({
    url: `${siteConfig.url}${tool.href}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly' as const,
    priority: 0.9, // Give tools a very high priority!
  }));

  return [...routes, ...toolRoutes];
}
