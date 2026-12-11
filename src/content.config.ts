// Content collections: typed models for the Markdown files in src/content/.
// Think of each schema as a C# record with data annotations. If a Markdown
// file is missing a required field or has the wrong type, `npm run build`
// fails with a validation error, the same way a model binding error would.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experience = defineCollection({
  loader: glob({ base: './src/content/experience', pattern: '**/*.md' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    /** Display text, e.g. "2021" or "Jun 2021". */
    start: z.string().optional(),
    /** Leave out for a current role; shown as "Present". */
    end: z.string().optional(),
    location: z.string().optional(),
    highlights: z.array(z.string()).min(1),
    /** Lower numbers show first (newest first). */
    order: z.number(),
    /** Software roles are shown in full; earlier careers are listed compactly. */
    kind: z.enum(['software', 'earlier']).default('software'),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ base: './src/content/caseStudies', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One line, shown on the card. */
      summary: z.string(),
      /** Industry or context, kept generic (no client names). */
      context: z.string(),
      role: z.string(),
      stack: z.array(z.string()).min(1),
      outcome: z.string(),
      order: z.number(),
      /** Drafts show in `npm run dev` but are left out of the production build. */
      draft: z.boolean().default(false),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

export const collections = { experience, caseStudies };
