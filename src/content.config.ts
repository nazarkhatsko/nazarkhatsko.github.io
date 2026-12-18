import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every .md file in src/content/posts becomes a post at /posts/<file-name>.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Every .md file in src/content/projects becomes a project page at /projects/<file-name>.
// `image` is one screenshot: a path in /public (e.g. "/images/slova.jpg") or a full URL.
// `icon` is the app's square logo, shown next to the title: a path in /public or a full URL.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    repo: z.url(),
    website: z.url().optional(),
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    icon: z.string().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, projects };
