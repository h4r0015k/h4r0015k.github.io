import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    displayDate: z.string().optional(),
    updatedDate: z.string().optional(),
    tag: z.string().default('APPLIED AI'),
    readTime: z.string().default('2 MIN READ'),
    keywords: z.array(z.string()).optional(),
    ogImage: z.string().optional(),
    ogImageAlt: z.string().optional(),
    about: z.object({
      name: z.string(),
      url: z.string(),
      codeRepository: z.string().optional(),
      applicationCategory: z.string().optional(),
    }).optional(),
  }),
});

export const collections = { notes };
