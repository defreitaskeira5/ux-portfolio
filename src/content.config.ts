import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project and language: src/content/projects/en/<slug>.md and es/<slug>.md.
// Adding a project = adding one file per language; the Work page and routes update themselves.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    // Manual order on the Work page (lowest first), per portfolio-structure.md.
    order: z.number(),
    // Small discipline labels, never Academic / Professional / Personal.
    disciplines: z.array(z.string()),
    year: z.string(),
    period: z.string().optional(),
    summary: z.string(),
    // Shown at the top of the case study.
    role: z.string().optional(),
    context: z.string().optional(),
    // Cover image for the Work tile and the Home feature, with a description for screen readers.
    cover: image().optional(),
    coverAlt: z.string().optional(),
    // Which part of the cover stays visible when it is cropped, e.g. "center top".
    coverPosition: z.string().default('center'),
    // A placeholder project shows a marked tile but has no case-study page yet.
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { projects };
