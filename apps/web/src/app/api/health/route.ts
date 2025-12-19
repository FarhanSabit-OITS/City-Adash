import { NextResponse } from 'next/server';

export async function GET() {
  // Simple health from BFF layer
  return NextResponse.json({ ok: true, service: 'web-bff' });
}
