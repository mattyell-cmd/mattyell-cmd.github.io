import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = z.object({
  title: z.string(),
  summary: z.string(),
  date: z.coerce.date(),
  draft: z.boolean().default(false),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: base.extend({
    kind: z.enum(['Research', 'Code', 'App']),
    // Which piece of paper goes with it: 0 to 34, see public/paper.
    piece: z.number().int().min(0).max(34),
    // Optional handwritten note beside the title.
    note: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

const blog = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/blog' }), schema: base });

export const collections = { work, blog };
