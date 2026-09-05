import type { MetadataRoute } from 'next';

const SITE = 'https://auraon.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/support`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
