// app/api/waitlist/route.ts
// POST /api/waitlist

import { NextResponse } from 'next/server';
import { waitlistSchema } from '@/lib/validation/waitlist';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 422 });
  }

  console.log(`[waitlist] role=${parsed.data.role} from=${parsed.data.email} city=${parsed.data.city}`);
  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}