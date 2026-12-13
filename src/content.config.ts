import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    deck: z.string(),
    date: z.string(),
    category: z.string(),
    role: z.string(),
    tools: z.array(z.string()),
    cover: z.string(),
    accent: z.string().optional(),
    featured: z.boolean().default(false),
    demo: z.string().optional(),
    github: z.string().optional()
  })
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.string(),
    readTime: z.string(),
    category: z.string(),
    cover: z.string(),
    featured: z.boolean().default(false)
  })
});

export const collections = { projects, blog };
