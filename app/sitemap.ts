import type { MetadataRoute } from 'next';
import { cases, site } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ['', '/services/', '/case-studies/', '/about/', '/contact/'].map((p) => ({ url: `${site.url}${p || '/'}`, lastModified: now, priority: p === '' ? 1 : 0.8 }));
  const studies = cases.map((c) => ({ url: `${site.url}/case-studies/${c.id}/`, lastModified: now, priority: 0.6 }));
  return [...pages, ...studies];
}
