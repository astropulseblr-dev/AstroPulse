// Cloudflare Pages: serve verified AstroPulse v7.1 APK from base64 parts
// in site/apk-parts-v71/ (UTF-8 snapshot push). Same binary as Vercel site.
const PARTS = 18;
export async function onRequest(context) {
  const { request, env } = context;
  const origin = new URL(request.url).origin;
  const chunks = []; let total = 0;
  for (let i = 0; i < PARTS; i++) {
    const name = '/apk-parts-v71/part-' + String(i).padStart(2, '0') + '.txt';
    const r = env.ASSETS ? await env.ASSETS.fetch(origin + name) : await fetch(origin + name);
    if (!r.ok) return new Response('apk part missing', { status: 502 });
    const bin = atob((await r.text()).trim());
    const bytes = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
    chunks.push(bytes); total += bytes.length;
  }
  const out = new Uint8Array(total); let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  return new Response(request.method === 'HEAD' ? null : out, {
    headers: {
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Length': String(total),
      'Content-Disposition': 'attachment; filename=AstroPulse-v7.1.apk',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  });
}
