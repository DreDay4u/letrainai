import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Collections mirror the legacy Keystatic schemas exactly (field names,
// optionality). Frontmatter shapes in the migrated .mdx files are unchanged.

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  // strict: unknown frontmatter keys fail the build (typo protection for
  // editor-authored content) — runbook Phase 3 gate.
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      publishedAt: z.coerce.date(),
      coverImage: z.string().optional(),
    })
    .strict(),
});

const caseStudies = defineCollection({
  loader: glob({ base: './src/content/case-studies', pattern: '**/*.{md,mdx}' }),
  schema: z
    .object({
      title: z.string(),
      industry: z.string(),
      companySize: z.string(),
      challenge: z.string(),
      result: z.string(),
      isIllustrative: z.boolean().default(true),
    })
    .strict(),
});

// One file per service in src/content/services/. Adding a file adds it to the
// homepage, /services and the sitemap, and gives it its own page.
const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '*.md' }),
  schema: z
    .object({
      name: z.string(),
      summary: z.string(),
      order: z.number().default(99),
      art: z.enum(['reply', 'review', 'return']).default('reply'),
      problem: z.string(),
      outcome: z.string(),
      demo: z.string(),
      includes: z.array(z.string()),
      youDo: z.array(z.string()).default([]),
      limits: z.array(z.string()).default([]),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      // Leave out until the price is decided; nothing is shown without it.
      price: z.string().optional(),
      draft: z.boolean().default(false),
    })
    .strict(),
});

export const collections = { posts, caseStudies, services };
