export const dynamic = 'force-dynamic';

async function getKpis(period: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/analytics?period=${encodeURIComponent(period)}`, {
    cache: 'no-store',
    // @ts-expect-error next option
    next: { revalidate: 0 },
  });
  if (!res.ok) throw new Error('Failed to load analytics');
  return (await res.json()) as { ok: boolean; data: { period: string; kpis: { label: string; value: number }[] } };
}

export default async function AnalyticsDashboardPage() {
  const { data } = await getKpis('7d');
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Analytics & Reporting</h1>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-lg border p-4">
            <div className="text-sm text-muted-foreground">{kpi.label}</div>
            <div className="text-2xl font-bold">{kpi.value}</div>
          </div>
        ))}
      </section>
    </main>
  );
}
