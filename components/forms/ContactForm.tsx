'use client';

import { useState } from 'react';
import { Field } from './Field';
import { Button } from '@/components/ui/Button';
import { contactSchema, type ContactInput } from '@/lib/validation/contact';
import styles from './ContactForm.module.css';

interface ContactFormProps {
  topic?: 'general' | 'demo' | 'partner';
}

const TOPICS: Record<NonNullable<ContactFormProps['topic']>, string> = {
  general: 'Allgemeine Anfrage',
  demo: 'Demo-Anfrage',
  partner: 'Partnerschaft',
};

export function ContactForm({ topic = 'general' }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data: ContactInput = {
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      company: String(form.get('company') ?? ''),
      message: String(form.get('message') ?? ''),
      topic: topic,
    };

    const parsed = contactSchema.safeParse(data);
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
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      event.currentTarget.reset();
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <p className={styles.topicLabel}>{TOPICS[topic]}</p>
      <Field name="name" label="Name" required autoComplete="name" error={errors.name} />
      <Field name="email" label="E-Mail" type="email" required autoComplete="email" error={errors.email} />
      <Field name="company" label="Unternehmen (optional)" autoComplete="organization" />
      <Field name="message" label="Nachricht" required as="textarea" error={errors.message} />
      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Wird gesendet…' : 'Anfrage senden'}
      </Button>
      {status === 'success' && (
        <p className={styles.success} role="status">
          ✓ Danke! Wir melden uns innerhalb von 24 h bei dir.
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