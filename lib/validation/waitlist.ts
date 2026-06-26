// lib/validation/waitlist.ts
// Waitlist-Schema für „400+ auf der Warteliste"-Marketing.
// Phase 1: Zod-Validierung lokal, Mock-Backend.
// Phase 3: Convex + Resend (siehe Brain #53).

import { z } from 'zod';

export const waitlistSchema = z.object({
  email: z.string().trim().email('Bitte eine gültige E-Mail-Adresse angeben.'),
  role: z.enum(['mieter', 'vermieter', 'hausverwaltung']).default('mieter'),
  firstName: z.string().trim().max(60).optional().default(''),
  company: z.string().trim().max(120).optional().default(''),
  city: z.string().trim().max(80).optional().default(''),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;