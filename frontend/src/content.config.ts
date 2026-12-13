import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/[!R]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    client: z.string(),
    services: z.string(),
    year: z.string(),
    category: z.string(),
    heroImage: z.string(),
    liveUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(999),
    challenge: z.object({
      intro: z.string(),
      detail: z.string(),
    }),
    process: z.array(
      z.object({
        step: z.string(),
        icon: z.enum(['search', 'design_services', 'code_blocks']),
        title: z.string(),
        description: z.string(),
      })
    ),
    impact: z.object({
      description: z.string(),
      metrics: z.array(
        z.object({
          value: z.string(),
          label: z.string(),
        })
      ),
    }),
    brief: z.array(z.string()),
  }),
});

export const collections = {
  projects: projectsCollection,
};
