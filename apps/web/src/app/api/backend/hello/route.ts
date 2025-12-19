import { NextResponse } from 'next/server';

// BFF proxy example hitting Express backend
export async function GET() {
  const base = process.env.BACKEND_URL || 'http://localhost:4000';
  const res = await fetch(`${base}/api/hello`);
  const data = await res.json();
  return NextResponse.json({ via: 'bff', data });
}
