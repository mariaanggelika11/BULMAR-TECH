import { z } from 'zod';

export const contactProductIds = [
  'general',
  'mirth-connect',
  'plan-your-wedding',
  'scan-driver-license',
  'autoid',
  'dana-keluarga',
  'sainora',
] as const;

export const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().max(254).pipe(z.email()),
    product: z.enum(contactProductIds),
    message: z.string().trim().min(20).max(5_000),
    website: z.string().max(200).default(''),
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;
