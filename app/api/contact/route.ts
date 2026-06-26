// app/api/contact/route.ts
// POST /api/contact
// Validiert Body mit Zod, loggt serverseitig. Phase 1: keine echte Mail-Versendung.
// Phase 2: Convex-mutation "contact:submit" aufrufen + Resend für Antwort-Mail.

import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation/contact';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: parsed.error.issues },
      { status: 422 }
    );
  }

  const { name, email, topic, message } = parsed.data;
  // TODO Phase 2: echte Versendung via Resend + Convex-Storage
  console.log(`[contact] topic=${topic} from=${name} <${email}>: ${message}`);

  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}