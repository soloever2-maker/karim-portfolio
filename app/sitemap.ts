import type { MetadataRoute } from 'next';
import { published } from '@/data/projects';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${siteUrl}/terms`, changeFrequency: 'yearly', priority: 0.2 },
    ...published.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, changeFrequency: 'yearly' as const, priority: 0.7 })),
  ];
}
