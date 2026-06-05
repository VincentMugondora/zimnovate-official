import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    client: z.string(),
    services: z.string(),
    year: z.string(),
    category: z.string(),
    heroImage: z.string(),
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
