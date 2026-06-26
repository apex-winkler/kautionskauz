// lib/validation/auth.ts
// Auth-Schemas. Wird derzeit nur lokal validiert (Mock-Backend in Phase 1).
// Sobald echtes Backend mit Convex kommt, bleibt das Schema identisch.

import { z } from 'zod';

const passwordSchema = z
  .string()
  .min(8, 'Passwort muss mindestens 8 Zeichen haben.')
  .max(128, 'Passwort zu lang.');

export const registerSchema = z
  .object({
    email: z.string().trim().email('Bitte eine gültige E-Mail-Adresse angeben.'),
    password: passwordSchema,
    confirm: z.string(),
    firstName: z.string().trim().min(2, 'Vorname zu kurz.').max(60),
    lastName: z.string().trim().min(2, 'Nachname zu kurz.').max(60),
    role: z.enum(['mieter', 'vermieter']),
    accept: z.boolean({ message: 'Bitte stimme den AGB und der Datenschutzerklärung zu.' }),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'Passwörter stimmen nicht überein.',
    path: ['confirm'],
  })
  .refine((data) => data.accept === true, {
    message: 'Bitte stimme den AGB und der Datenschutzerklärung zu.',
    path: ['accept'],
  });

export const loginSchema = z.object({
  email: z.string().trim().email('Bitte eine gültige E-Mail-Adresse angeben.'),
  password: z.string().min(1, 'Bitte gib dein Passwort ein.'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;