'use client';

import { useState } from 'react';
import { Field } from './Field';
import { Button } from '@/components/ui/Button';
import { waitlistSchema, type WaitlistInput } from '@/lib/validation/waitlist';
import styles from './AuthForm.module.css';

type Variant = 'inline' | 'card';

interface WaitlistFormProps {
  variant?: Variant;
}

const ROLE_OPTIONS: Array<{ value: WaitlistInput['role']; label: string }> = [
  { value: 'mieter', label: 'Mieter:in' },
  { value: 'vermieter', label: 'Vermieter:in' },
  { value: 'hausverwaltung', label: 'Hausverwaltung' },
];

function formValue(form: FormData, key: string): string {
  const v = form.get(key);
  if (typeof v === 'string') return v;
  return '';
}

/**
 * Wartelisten-Formular. Phase 1: loggt nur (mock).
 * Phase 3: Convex-Mutation + Resend-Bestätigung (siehe Brain #53).
 */
export function WaitlistForm({ variant = 'inline' }: WaitlistFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedRole, setSelectedRole] = useState<WaitlistInput['role']>('mieter');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data: WaitlistInput = {
      email: formValue(form, 'email'),
      role: selectedRole,
      firstName: formValue(form, 'firstName'),
      company: formValue(form, 'company'),
      city: formValue(form, 'city'),
    };

    const parsed = waitlistSchema.safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        next[String(issue.path[0])] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus('submitting');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      event.currentTarget.reset();
      setSelectedRole('mieter');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <fieldset className={styles.role}>
        <legend>Ich bin</legend>
        {ROLE_OPTIONS.map((opt) => (
          <label key={opt.value}>
            <input
              type="radio"
              name="role"
              value={opt.value}
              checked={selectedRole === opt.value}
              onChange={() => setSelectedRole(opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </fieldset>

      <Field name="email" label="E-Mail" type="email" required autoComplete="email" error={errors.email} />

      {variant === 'card' && (
        <>
          <Field name="firstName" label="Vorname (optional)" autoComplete="given-name" />
          <Field name="company" label="Unternehmen (optional)" autoComplete="organization" />
          <Field name="city" label="Stadt (optional)" autoComplete="address-level2" />
        </>
      )}

      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Wird eingetragen…' : 'Auf die Warteliste'}
      </Button>

      <p className={styles.accept}>
        Mit dem Absenden stimmst du der Verarbeitung deiner Daten gemäß unserer{' '}
        <a href="/legal/datenschutz">Datenschutzerklärung</a> zu.
      </p>

      {status === 'success' && (
        <p className={styles.error} role="status" style={{ background: 'rgba(42,157,114,0.1)', color: 'var(--emerald-700)' }}>
          ✓ Du bist auf der Warteliste. Wir benachrichtigen dich, sobald es losgeht.
        </p>
      )}
      {status === 'error' && (
        <p className={styles.error} role="alert">
          Da ist etwas schiefgegangen. Bitte versuche es erneut oder schreibe direkt an{' '}
          <a href="mailto:kontakt@kautionskauz.com">kontakt@kautionskauz.com</a>.
        </p>
      )}
    </form>
  );
}