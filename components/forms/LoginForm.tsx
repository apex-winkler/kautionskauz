'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Field } from '@/components/forms/Field';
import { Button } from '@/components/ui/Button';
import { loginSchema, type LoginInput } from '@/lib/validation/auth';
import styles from './AuthForm.module.css';

export function LoginForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const data: LoginInput = {
      email: String(form.get('email') ?? ''),
      password: String(form.get('password') ?? ''),
    };

    const parsed = loginSchema.safeParse(data);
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
      // TODO Phase 2: echte Convex-Action
      await new Promise((r) => setTimeout(r, 600));
      setStatus('error'); // Phase 1 hat noch keinen Login-Backend
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <Field name="email" label="E-Mail" type="email" required autoComplete="email" error={errors.email} />
      <Field name="password" label="Passwort" type="password" required autoComplete="current-password" error={errors.password} />

      <div className={styles.meta}>
        <Link href="/auth/forgot" className={styles.forgot}>
          Passwort vergessen?
        </Link>
      </div>

      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Wird angemeldet…' : 'Anmelden'}
      </Button>

      {status === 'error' && (
        <p className={styles.error} role="alert">
          Login noch nicht verfügbar – Phase 1 hat nur Registration-Flow. Bald verfügbar.
        </p>
      )}

      <p className={styles.switch}>
        Noch kein Konto? <Link href="/auth/register">Registrieren</Link>
      </p>
    </form>
  );
}