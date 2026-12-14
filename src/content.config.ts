import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    readTime: z.string().default('5 min'),
    tags: z.array(z.string()).default([]),
    /** Optional share image (PNG/JPEG, 1200x630) under /public. Falls back to /og-default.png. */
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
