// app/api/health/route.ts
// Public healthcheck für Monitoring (z. B. UptimeRobot, Keep-Alive-Ring)

import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'kautionskauz',
    timestamp: new Date().toISOString(),
  });
}