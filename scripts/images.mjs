// Genera AVIF + WebP a più larghezze da media/ → public/img e l'indice src/data/images.json.
// Riesegue solo ciò che è cambiato. Uso: npm run images
import sharp from 'sharp';
import { readdir, stat, mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { cpus } from 'node:os';
import path from 'node:path';

const SRC = 'media', OUT = 'public/img', INDEX = 'src/data/images.json';
const WIDTHS = [480, 800, 1200, 1800, 2400];
sharp.concurrency(1);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(webp|png|jpe?g)$/i.test(e.name)) yield p;
  }
}

const index = existsSync(INDEX) ? JSON.parse(await readFile(INDEX, 'utf8')) : {};
const files = []; for await (const f of walk(SRC)) files.push(f);
const seen = new Set(); let made = 0;

async function one(file) {
  const id = path.relative(SRC, file).replace(/\.[^.]+$/, '');
  seen.add(id);
  const { mtimeMs } = await stat(file);
  const meta = await sharp(file).metadata();
  // Mai ingrandire: si usano le larghezze standard inferiori all'originale, più l'originale (max 2400).
  const max = Math.min(meta.width, 2400);
  const widths = [...WIDTHS.filter((w) => w < max * 0.88), max];
  await mkdir(path.dirname(path.join(OUT, id)), { recursive: true });
  const fresh = index[id]?.t === Math.round(mtimeMs) && widths.every((w) => ['avif', 'webp'].every((x) => existsSync(`${OUT}/${id}-${w}.${x}`)));
  if (!fresh) {
    for (const w of widths) {
      const base = sharp(file).resize({ width: w });
      await base.clone().avif({ quality: meta.hasAlpha ? 58 : 54, effort: 2 }).toFile(`${OUT}/${id}-${w}.avif`);
      await base.clone().webp({ quality: 78, alphaQuality: 88 }).toFile(`${OUT}/${id}-${w}.webp`);
    }
    made++;
  }
  index[id] = { w: meta.width, h: meta.height, a: meta.hasAlpha ? 1 : 0, s: widths, t: Math.round(mtimeMs) };
}

const queue = [...files];
await Promise.all(Array.from({ length: Math.max(2, cpus().length) }, async () => { while (queue.length) await one(queue.shift()); }));
for (const k of Object.keys(index)) if (!seen.has(k)) delete index[k];
await writeFile(INDEX, JSON.stringify(Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b)))));
console.log(`${files.length} immagini, ${made} rigenerate`);
