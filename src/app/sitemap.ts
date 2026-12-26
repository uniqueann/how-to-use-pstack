import type { MetadataRoute } from 'next';
import { LAST_UPDATED, SITE_URL } from '@/lib/site';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = new Date(`${LAST_UPDATED}T00:00:00.000Z`);

  for (const lang of ['zh', 'en'] as const) {
    entries.push({
      url: `${SITE_URL}/${lang}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    });

    for (const page of source.getPages(lang)) {
      const slug = page.slugs.join('/');
      entries.push({
        url: `${SITE_URL}/${lang}/docs/${slug ? `${slug}/` : ''}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: slug === '' ? 0.9 : 0.7,
      });
    }
  }

  return entries;
}
