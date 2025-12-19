export type FetchJSONOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  headers?: Record<string, string>;
  body?: unknown;
  timeoutMs?: number;
  cache?: RequestCache;
};

export async function fetchJSON<T>(path: string, opts: FetchJSONOptions = {}): Promise<T> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), opts.timeoutMs ?? 10_000);
  const base = process.env.UPSTREAM_API_URL || 'http://localhost:5000';
  const res = await fetch(`${base}${path}`, {
    method: opts.method ?? 'GET',
    headers: { 'content-type': 'application/json', ...(opts.headers ?? {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    signal: controller.signal,
    cache: opts.cache ?? 'no-store',
  });
  clearTimeout(id);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Upstream error ${res.status}: ${text?.slice(0, 200)}`);
  }
  return (await res.json()) as T;
}
