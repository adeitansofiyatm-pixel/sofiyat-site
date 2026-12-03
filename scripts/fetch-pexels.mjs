// Downloads brand-fitting photos from Pexels into public/images/pexels and records them in lib/images.json.
// Runs before every build (see package.json). With PEXELS_API_KEY set (Vercel env var or .env.local) it downloads photos;
// without it the site keeps its placeholders. Locally: npm run images
// Re-run any time; delete an entry from lib/images.json (or its file) to fetch a fresh photo for it.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
for (const f of ['.env.local', '.env']) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const KEY = process.env.PEXELS_API_KEY;
if (!KEY) { console.log('No PEXELS_API_KEY set: keeping placeholders. Add the key in Vercel or .env.local to download photos.'); process.exit(0); }

// id: where it is used on the site. Bright, warm, real people at work, per the design system's imagery rule.
const SHOTS = {
  'services-hero': { q: 'small business team planning laptop', o: 'landscape' },
  contact: { q: 'woman video call laptop desk', o: 'landscape' },
  'industry-clinic': { q: 'medical spa reception', o: 'landscape' },
  'industry-coach': { q: 'life coach session client', o: 'landscape' },
  'industry-realestate': { q: 'real estate agent showing house', o: 'landscape' },
  'industry-agency': { q: 'marketing agency team meeting', o: 'landscape' },
  'industry-homeservice': { q: 'plumber technician home service', o: 'landscape' },
  'industry-finance': { q: 'financial advisor client meeting', o: 'landscape' },
  'case-grant': { q: 'startup founder laptop dashboard', o: 'landscape' },
  'case-onboarding': { q: 'client onboarding handshake office', o: 'landscape' },
  'case-chatbot': { q: 'customer chat smartphone', o: 'landscape' },
  'case-fintech': { q: 'finance team laptop charts', o: 'landscape' },
  'case-clinic': { q: 'clinic receptionist phone', o: 'landscape' },
  'case-design-firm': { q: 'interior design studio team', o: 'landscape' },
};

const outDir = path.join(root, 'public', 'images', 'pexels');
fs.mkdirSync(outDir, { recursive: true });
const manifestPath = path.join(root, 'lib', 'images.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const used = new Set(Object.values(manifest).map((m) => m.pexelsId));

for (const [id, { q, o }] of Object.entries(SHOTS)) {
  if (manifest[id] && (/^https?:/.test(manifest[id].src) || fs.existsSync(path.join(root, 'public', manifest[id].src)))) { console.log(`skip  ${id} (already have one)`); continue; }
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&orientation=${o}&per_page=15`;
  let res;
  try { res = await fetch(url, { headers: { Authorization: KEY } }); } catch (e) { console.error(`fail  ${id}: ${e.message}`); continue; }
  if (!res.ok) { console.error(`fail  ${id}: Pexels replied ${res.status}`); continue; }
  const { photos = [] } = await res.json();
  const photo = photos.find((p) => !used.has(p.id));
  if (!photo) { console.error(`none  ${id}: no results for "${q}"`); continue; }
  used.add(photo.id);
  const img = await fetch(photo.src.large);
  if (!img.ok) { console.error(`fail  ${id}: image download ${img.status}`); continue; }
  const file = `${id}.jpg`;
  fs.writeFileSync(path.join(outDir, file), Buffer.from(await img.arrayBuffer()));
  manifest[id] = { src: `/images/pexels/${file}`, alt: photo.alt || q, photographer: photo.photographer, url: photo.url, pexelsId: photo.id };
  console.log(`saved ${id}  <- ${photo.photographer}`);
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log('\nDone. Photos are in public/images/pexels and listed in lib/images.json.');
