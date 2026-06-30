'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Field } from '@/components/forms/Field';
import { Button } from '@/components/ui/Button';
import { registerSchema, type RegisterInput } from '@/lib/validation/auth';
import styles from './AuthForm.module.css';

export function RegisterForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const role = form.get('role') === 'vermieter' ? 'vermieter' : 'mieter';
    const accept = form.get('accept') === 'on';

    const data: RegisterInput = {
      email: String(form.get('email') ?? ''),
      password: String(form.get('password') ?? ''),
      confirm: String(form.get('confirm') ?? ''),
      firstName: String(form.get('firstName') ?? ''),
      lastName: String(form.get('lastName') ?? ''),
      role,
      accept,
    };

    const parsed = registerSchema.safeParse(data);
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
      // TODO Phase 2: echte Convex-Action aufrufen
      // await convex.mutation('auth:register', parsed.data);
      await new Promise((r) => setTimeout(r, 600));
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.successBox}>
        <span className="eyebrow">Willkommen</span>
        <h2>Bitte bestätige deine E-Mail.</h2>
        <p>
          Wir haben dir einen Bestätigungslink geschickt. Sobald du ihn angeklickt hast, ist dein
          Konto aktiv.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <Field name="firstName" label="Vorname" required autoComplete="given-name" error={errors.firstName} />
      <Field name="lastName" label="Nachname" required autoComplete="family-name" error={errors.lastName} />
      <Field name="email" label="E-Mail" type="email" required autoComplete="email" error={errors.email} />
      <Field name="password" label="Passwort" type="password" required autoComplete="new-password" hint="Mindestens 8 Zeichen." error={errors.password} />
      <Field name="confirm" label="Passwort bestätigen" type="password" required autoComplete="new-password" error={errors.confirm} />

      <fieldset className={styles.role}>
        <legend>Ich bin</legend>
        <label>
          <input type="radio" name="role" value="mieter" defaultChecked />
          Mieter:in
        </label>
        <label>
          <input type="radio" name="role" value="vermieter" />
          Vermieter:in
        </label>
      </fieldset>

      <label className={styles.accept}>
        <input type="checkbox" name="accept" />
        <span>
          Ich akzeptiere die <Link href="/legal/agb">AGB</Link> und die{' '}
          <Link href="/legal/datenschutz">Datenschutzerklärung</Link>.
        </span>
      </label>
      {errors.accept && <p className={styles.error}>{errors.accept}</p>}

      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Wird registriert…' : 'Konto erstellen'}
      </Button>
      {status === 'error' && (
        <p className={styles.error} role="alert">
          Registrierung fehlgeschlagen. Bitte erneut versuchen.
        </p>
      )}

      <p className={styles.switch}>
        Bereits ein Konto? <Link href="/auth/login">Anmelden</Link>
      </p>
    </form>
  );
}