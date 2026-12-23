// Generated so that the sitemap address comes from `site` in astro.config.mjs
// and is not written out a second time.
import type { APIContext } from 'astro';

export function GET(context: APIContext) {
  if (!context.site) throw new Error('Set `site` in astro.config.mjs.');
  const sitemap = new URL('sitemap-index.xml', context.site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
