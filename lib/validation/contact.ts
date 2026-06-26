// lib/validation/contact.ts
// Zod-Schema für das Kontaktformular. Wird sowohl im Client (Form-Validation)
// als auch im Server (API-Route) verwendet — eine Quelle der Wahrheit.

import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Bitte gib deinen Namen an.').max(80, 'Name zu lang.'),
  email: z.string().trim().email('Bitte eine gültige E-Mail-Adresse angeben.').max(160),
  company: z.string().trim().max(120).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Bitte schreibe mindestens 10 Zeichen.')
    .max(2000, 'Nachricht zu lang.'),
  topic: z.enum(['general', 'demo', 'partner']).default('general'),
});

export type ContactInput = z.infer<typeof contactSchema>;