import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Article = CollectionEntry<'writing'>;

/** Projects in grid order. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

let cached: Promise<Article[]> | undefined;

/**
 * Published articles, newest first.
 *
 * A build reads the collection once and reuses the result, because every page
 * asks whether any writing exists. The development server reads it afresh each
 * time, so a new or edited article shows up without a restart.
 */
export function getArticles(): Promise<Article[]> {
  if (cached && !import.meta.env.DEV) return cached;
  cached = getCollection('writing').then((entries) =>
    entries.sort((a, b) => b.data.published.getTime() - a.data.published.getTime()),
  );
  return cached;
}

/** Articles that name the given project in their frontmatter. */
export async function getArticlesAbout(projectId: string): Promise<Article[]> {
  const articles = await getArticles();
  return articles.filter((article) => article.data.projects.some((p) => p.id === projectId));
}

/** The Markdown behind a fixed page such as the homepage or About. */
export async function getPage(id: 'home' | 'about'): Promise<CollectionEntry<'pages'>> {
  const page = await getEntry('pages', id);
  if (!page) throw new Error(`src/content/pages/${id}.md is missing.`);
  return page;
}
