import type { APIRoute } from 'astro';

export const get: APIRoute = async ({ request, url }) => {
  const PLAUSIBLE_API_KEY = process.env.PLAUSIBLE_API_KEY;
  const SITE = process.env.PLAUSIBLE_SITE_ID || process.env.PUBLIC_PLAUSIBLE_DOMAIN;

  if (!PLAUSIBLE_API_KEY || !SITE) {
    return new Response(JSON.stringify({ error: 'Plausible not configured' }), { status: 500 });
  }

  // Accept simple query params: period (7d,30d), metrics
  const period = url.searchParams.get('period') || '30d';
  const metrics = url.searchParams.get('metrics') || 'pageviews,visitors';

  const apiUrl = `https://plausible.io/api/v1/stats/aggregate?site_id=${encodeURIComponent(SITE)}&period=${encodeURIComponent(period)}&metrics=${encodeURIComponent(metrics)}`;

  try {
    const res = await fetch(apiUrl, {
      headers: { Authorization: `Bearer ${PLAUSIBLE_API_KEY}` },
    });
    const json = await res.json();
    return new Response(JSON.stringify(json), { headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 502 });
  }
};
