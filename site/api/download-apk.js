import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// Serves verified AstroPulse v7.2 APK reassembled from base64 parts in
// apk-parts-v72/ (GitHub snapshot push is UTF-8 only). Exact size/type so
// Android installer + native updater verification see a real APK.
// Robust path resolution: Vercel cwd differs between rootDirectory=site
// (new account) and repo-root deploys (old account) — try all candidates.
const PARTS = 18;
function partsDir() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.join(process.cwd(), 'apk-parts-v72'),
    path.join(process.cwd(), 'site', 'apk-parts-v72'),
    path.join(here, '..', 'apk-parts-v72'),
    path.join(here, '..', 'site', 'apk-parts-v72'),
  ];
  for (const c of candidates) {
    try { if (fs.existsSync(path.join(c, 'part-00.txt'))) return c; } catch (e) {}
  }
  return candidates[0];
}
export default function handler(req, res) {
  const dir = partsDir();
  const chunks = []; let total = 0;
  for (let i = 0; i < PARTS; i++) {
    const f = path.join(dir, 'part-' + String(i).padStart(2, '0') + '.txt');
    const b = Buffer.from(fs.readFileSync(f, 'utf8').trim(), 'base64');
    chunks.push(b); total += b.length;
  }
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  res.setHeader('Content-Length', String(total));
  res.setHeader('Content-Disposition', 'attachment; filename=AstroPulse-v7.2.apk');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  if (req.method === 'HEAD') return res.status(200).end();
  return res.status(200).send(Buffer.concat(chunks, total));
}
