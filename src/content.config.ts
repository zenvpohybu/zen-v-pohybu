import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Akce: src/content/events/<jazyk>/<slug>.md  (spravováno přes Decap CMS na /admin)
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    location: z.string(),
    image: z.string().optional(),
    excerpt: z.string(),
    signup: z.boolean().default(true),
  }),
});

export const collections = { events };
