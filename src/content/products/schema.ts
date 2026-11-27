import { z } from 'zod';

const localizedText = z.object({
  en: z.string().min(1),
  id: z.string().min(1),
});
const item = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});
const copy = z.object({
  tagline: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  audience: z.string().min(1),
  problem: z.string().min(1),
  features: z.array(item).min(1),
  steps: z.array(item).min(1),
  useCase: item,
  limitations: z.array(z.string().min(1)).min(1),
  faqs: z
    .array(z.object({ question: z.string().min(1), answer: z.string().min(1) }))
    .min(1),
  seo: z.object({ title: z.string().min(1), description: z.string().min(1) }),
});

export const productSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  category: localizedText,
  applicationUrl: z.url(),
  publicationStatus: z.enum(['draft', 'published']),
  updatedAt: z.iso.date().optional(),
  releaseId: z.string().optional(),
  productStatus: z.enum(['development', 'beta', 'available']).optional(),
  accent: z.enum(['blue', 'rose', 'teal', 'amber', 'violet', 'orange']),
  symbol: z.enum([
    'connect',
    'wedding',
    'scan',
    'autoid',
    'finance',
    'construction',
  ]),
  logo: z.string().optional(),
  screenshots: z.array(
    z.object({
      src: z.string().startsWith('/'),
      alt: localizedText,
      caption: localizedText,
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    }),
  ),
  content: z.object({ en: copy, id: copy }),
});

export type Product = z.infer<typeof productSchema>;
