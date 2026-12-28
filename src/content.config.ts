import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Fields shared by cards and Adventure Log entries (the "frontmatter" at the top of each .md file)
const entrySchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(), // path to a file in /public, e.g. "/images/cabin.jpg"
  imageCaption: z.string().optional(), // text shown under the image on the entry's page
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

// Every .md file in src/content/cards/ becomes a page at /cards/<file-name>/
const cards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cards' }),
  schema: entrySchema,
});

// Every .md file in src/content/blog/ becomes an Adventure Log entry at /blog/<file-name>/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: entrySchema.extend({
    // Where the map pin goes on the Adventure Log page, e.g. { lat: 42.07, lng: -113.71 }
    location: z.object({ lat: z.number(), lng: z.number() }).optional(),
    // For multi-stop trips: one map pin per stop (used instead of `location`).
    // `section` is the id of the heading the pin links to, e.g. "red-rocks" for "## Red Rocks".
    stops: z
      .array(
        z.object({
          name: z.string(),
          lat: z.number(),
          lng: z.number(),
          image: z.string().optional(), // falls back to the entry's main image
          section: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = { cards, blog };
