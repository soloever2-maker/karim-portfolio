import type { MetadataRoute } from 'next';
import { published } from '@/data/projects';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    ...published.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, changeFrequency: 'yearly' as const, priority: 0.7 })),
  ];
}
