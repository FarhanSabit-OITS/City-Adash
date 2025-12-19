import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const period = searchParams.get('period') ?? '7d';

  // Placeholder: call upstream API via BFF
  // const base = process.env.UPSTREAM_API_URL || 'http://localhost:5000';
  // const res = await fetch(`${base}/api/analytics?period=${encodeURIComponent(period)}`, { cache: 'no-store' });
  // const data = await res.json();
  const data = {
    period,
    kpis: [
      { label: 'Open Tickets', value: 42 },
      { label: 'Resolved Today', value: 17 },
      { label: 'Energy Use (kWh)', value: 12345 },
    ],
  };

  return NextResponse.json({ ok: true, data }, { status: 200 });
}
