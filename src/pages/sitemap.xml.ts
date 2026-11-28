import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const lastModified = '2026-11-28';
  const paths = [
    { path: '', priority: '1.0' },
    { path: 'about/', priority: '0.8' },
    { path: 'contact/', priority: '0.8' },
  ];
  const urls = paths
    .map(({ path, priority }) => `  <url>
    <loc>${new URL(`${base}${path}`, site).href}</loc>
    <lastmod>${lastModified}</lastmod>
    <priority>${priority}</priority>
  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
