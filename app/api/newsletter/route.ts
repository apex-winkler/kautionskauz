// app/api/newsletter/route.ts
// POST /api/newsletter

import { NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/validation/newsletter';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 422 });
  }

  console.log(`[newsletter] subscribed: ${parsed.data.email}`);
  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}