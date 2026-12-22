import type { MetadataRoute } from 'next';
import { published } from '@/data/projects';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/travel-website-design`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...published.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${siteUrl}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${siteUrl}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
