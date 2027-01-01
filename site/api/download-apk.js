import fs from 'node:fs';
import path from 'node:path';
// Serves verified AstroPulse v7.1 APK reassembled from base64 parts in
// apk-parts-v71/ (GitHub snapshot push is UTF-8 only). Exact size/type so
// Android installer + native updater verification see a real APK.
const PARTS = 18;
export default function handler(req, res) {
  const chunks = []; let total = 0;
  for (let i = 0; i < PARTS; i++) {
    const f = path.join(process.cwd(), 'apk-parts-v71', 'part-' + String(i).padStart(2, '0') + '.txt');
    const b = Buffer.from(fs.readFileSync(f, 'utf8').trim(), 'base64');
    chunks.push(b); total += b.length;
  }
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  res.setHeader('Content-Length', String(total));
  res.setHeader('Content-Disposition', 'attachment; filename=AstroPulse-v7.1.apk');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  if (req.method === 'HEAD') return res.status(200).end();
  return res.status(200).send(Buffer.concat(chunks, total));
}
