// lib/validation/newsletter.ts
// Newsletter-Schema. Bewusst schlank.

import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z.string().trim().email('Bitte eine gültige E-Mail-Adresse angeben.'),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;