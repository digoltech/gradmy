import type { APIRoute } from 'astro';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { SITE_PAGES, canonicalUrl } from '../data/seo';

function lastModFor(filePath: string): string {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', filePath], {
      encoding: 'utf8',
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch {
    // fall back to filesystem mtime
  }
  return fs.statSync(filePath).mtime.toISOString().slice(0, 10);
}

export const GET: APIRoute = () => {
  const urls = SITE_PAGES.map(({ path, file }) => {
    const loc = canonicalUrl(path);
    const lastmod = lastModFor(file);
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
