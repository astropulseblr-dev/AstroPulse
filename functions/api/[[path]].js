// AstroPulse zero-CORS streaming API proxy (Cloudflare Pages Functions)
// Same-origin /api/* -> https://astropulseblr.vercel.app/api/* (server-to-server).
// Streams request and response bodies untouched: never buffers (critical for
// 200-page PDF binaries from /api/generate-pdf). Backend stays on Vercel.
const UPSTREAM = 'https://astropulseblr.vercel.app';
const ALLOWED_ORIGINS = new Set([
  'https://astropulseblr.pages.dev',
  'https://astropulseblr.vercel.app',
]);

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const h = {};
  if (ALLOWED_ORIGINS.has(origin)) h['Access-Control-Allow-Origin'] = origin;
  h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
  h['Access-Control-Allow-Headers'] =
    request.headers.get('Access-Control-Request-Headers') ||
    'Authorization, Content-Type, X-AstroPulse-Email';
  h['Access-Control-Expose-Headers'] = 'Content-Disposition, Content-Length, Content-Type';
  h['Vary'] = 'Origin';
  return h;
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders(request) });
  }
  const url = new URL(request.url);
  const upstreamUrl = UPSTREAM + url.pathname + url.search;

  const headers = new Headers(request.headers);
  // Strip hop-by-hop / Cloudflare-internal headers; keep method, query,
  // Content-Type, Authorization and custom X-AstroPulse-* headers.
  for (const name of [...headers.keys()]) {
    const n = name.toLowerCase();
    if (n === 'host' || n === 'connection' || n === 'content-length' ||
        n.startsWith('cf-') || n.startsWith('x-forwarded-')) headers.delete(name);
  }

  const init = { method: request.method, headers, redirect: 'manual' };
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = request.body; // raw stream, never buffered
  }

  let upstream;
  try {
    upstream = await fetch(upstreamUrl, init);
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: 'upstream_unreachable' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json', ...corsHeaders(request) },
    });
  }

  const respHeaders = new Headers(upstream.headers);
  const hadEncoding = respHeaders.has('content-encoding');
  respHeaders.delete('content-encoding');
  respHeaders.delete('transfer-encoding');
  respHeaders.delete('connection');
  if (hadEncoding) respHeaders.delete('content-length'); // body already decoded by fetch
  // Preserve Content-Type / Content-Disposition / Content-Length (PDF) as-is.
  for (const [k, v] of Object.entries(corsHeaders(request))) respHeaders.set(k, v);

  // Stream the body directly: no .text()/.json()/.arrayBuffer() buffering.
  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: respHeaders,
  });
}
