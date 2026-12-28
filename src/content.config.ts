import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// `npm run dev:fixtures` shows the writing templates with sample articles from
// fixtures/writing/. In every other mode the collection is the published
// articles in src/content/writing/, which may be empty.
const writingBase =
  import.meta.env.MODE === 'fixtures' ? './fixtures/writing' : './src/content/writing';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        // What the project does and why it exists, in a sentence or two.
        summary: z.string().max(280),
        // Position in the project grid, lowest first.
        order: z.number().int(),
        status: z.string().optional(),
        tech: z.array(z.string()).default([]),
        links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
        image: image().optional(),
        imageAlt: z.string().optional(),
        // The project's own logo, shown small on its card and larger on its
        // page. Optional. `dark` is the variant for dark backgrounds; without
        // it, `light` is used in both themes.
        logo: z.object({ light: image(), dark: image().optional() }).optional(),
        // True while the text is a stand-in. The production build refuses to
        // publish a page that is still provisional.
        provisional: z.boolean().default(false),
      })
      .refine((data) => !data.image || data.imageAlt !== undefined, {
        message: 'An image needs imageAlt.',
        path: ['imageAlt'],
      }),
});

// Everything in this collection is published. There is no draft flag:
// unpublished writing is kept out of this repository altogether.
const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: writingBase }),
  schema: z
    .object({
      title: z.string(),
      description: z.string().max(280),
      // Both dates are written by hand, not taken from Git history (D-008).
      published: z.date(),
      updated: z.date().optional(),
      // Slugs of related projects. Project pages list the articles that name them.
      projects: z.array(reference('projects')).default([]),
    })
    .refine((data) => !data.updated || data.updated >= data.published, {
      message: 'updated cannot be earlier than published.',
      path: ['updated'],
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(280),
    provisional: z.boolean().default(false),
  }),
});

export const collections = { projects, writing, pages };
