// Icone, manifest e immagini per la condivisione social (1200×630). Uso: npm run icone
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const svg = await readFile('public/favicon.svg');
const quadro = (n, m = 0) => sharp(svg, { density: 72 * Math.ceil((n / 40) * 1.4) }).resize(n - m * 2, n - m * 2).extend({ top: m, bottom: m, left: m, right: m, background: '#fff' }).flatten({ background: '#fff' }).png();
await quadro(180, 18).toFile('public/apple-touch-icon.png');
await quadro(192, 16).toFile('public/icona-192.png');
await quadro(512, 64).toFile('public/icona-512.png');
const p32 = await sharp(svg, { density: 400 }).resize(32, 32).png().toBuffer();
// ICO con un'unica immagine PNG 32×32.
const t = Buffer.alloc(22); t.writeUInt16LE(1, 2); t.writeUInt16LE(1, 4); t[6] = 32; t[7] = 32; t.writeUInt16LE(1, 10); t.writeUInt16LE(32, 12); t.writeUInt32LE(p32.length, 14); t.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([t, p32]));
await writeFile('public/site.webmanifest', JSON.stringify({ name: 'Lafer Group', short_name: 'Lafer', lang: 'it', start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#ffffff', icons: [{ src: '/icona-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icona-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));

await mkdir('public/og', { recursive: true });
const img = JSON.parse(await readFile('src/data/images.json', 'utf8'));
const ts = await readFile('src/data/prodotti.ts', 'utf8');
const prodotti = [...ts.matchAll(/slug: '([^']+)',\s*nome: '([^']+)'[\s\S]*?ampere: (\d+|null)[\s\S]*?\bimg: '([^']+)'/g)].map((m) => ({ slug: m[1], img: m[4] }));
const grande = (id) => `public/img/${id}-${img[id].s.at(-1)}.webp`;
const lamiera = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#f7f9f8"/><stop offset="1" stop-color="#dfe4e1"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="14" fill="#F3E517"/><path d="M0 170h22a9 9 0 010 18H0zM0 450h22a9 9 0 010 18H0z" fill="#17191a"/></svg>');
const marchio = await sharp(svg, { density: 500 }).resize(120, 120).png().toBuffer();
for (const p of [...prodotti, { slug: 'fast-one', img: 'fast-one-laptop' }]) {
  const pieno = p.slug === 'smart-energy';
  const s = pieno ? await sharp(grande(p.img)).resize(760, 630, { fit: 'cover' }).toBuffer() : await sharp(grande(p.img)).resize(p.slug === 'fast-one' ? 860 : 640, 540, { fit: 'inside' }).toBuffer();
  const { width: w, height: h } = await sharp(s).metadata();
  await sharp(lamiera).composite([{ input: s, left: pieno ? 440 : 1200 - w - 70, top: pieno ? 0 : 630 - h - 20 }, { input: marchio, left: 80, top: 255 }]).jpeg({ quality: 84 }).toFile(`public/og/${p.slug}.jpg`);
}
await sharp(grande('sede')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84 }).toFile('public/og/lafer.jpg');
console.log(`${prodotti.length + 2} immagini social`);
