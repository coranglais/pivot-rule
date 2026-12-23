// The RSS feed, at /rss.xml. Like the writing pages, it is produced only when
// at least one article is published, so there is never an empty feed.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles } from '../lib/content';
import { SITE } from '../site.config';

export async function getStaticPaths() {
  const articles = await getArticles();
  return articles.length > 0 ? [{ params: { feed: 'rss' } }] : [];
}

export async function GET(context: APIContext) {
  if (!context.site) throw new Error('Set `site` in astro.config.mjs.');
  const articles = await getArticles();
  return rss({
    title: SITE.name,
    description: `Writing by ${SITE.author}.`,
    site: context.site,
    trailingSlash: true,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.published,
      link: `/writing/${article.id}/`,
    })),
  });
}
