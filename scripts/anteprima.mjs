// Versione di anteprima per GitHub Pages: dist/ → anteprima/, sotto /Lafer/, con avviso visibile, senza modulo e fuori dai motori di ricerca.
import fs from 'node:fs';
import path from 'node:path';
const BASE = '/Lafer', OUT = 'anteprima';
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync('dist', OUT, { recursive: true });
for (const f of ['.htaccess', 'api', 'sitemap-index.xml', 'sitemap-0.xml', 'robots.txt']) fs.rmSync(path.join(OUT, f), { recursive: true, force: true });
fs.writeFileSync(`${OUT}/.nojekyll`, '');
const avviso = '<style>.avviso-anteprima{position:fixed;inset:auto 0 0;z-index:2000;padding:.2rem .5rem;background:#141716;color:#fff;font:500 .8125rem/1.35 system-ui,sans-serif;text-align:center;pointer-events:none}.piede{padding-bottom:3rem}.mosso .regolo{padding-bottom:1.75rem!important}</style><p class="avviso-anteprima">Anteprima, non è il sito ufficiale</p>';
const alPostoDelModulo = '<h2 class="t-l">Modulo non attivo</h2><p class="lead" style="margin-top:1rem">Questa è un\'anteprima e non raccoglie dati. Il modulo di contatto funziona nel sito pubblicato.</p>';
for (const n of fs.readdirSync(OUT, { recursive: true })) {
  const f = path.join(OUT, n);
  if (/\.html$/.test(n)) {
    let t = fs.readFileSync(f, 'utf8');
    t = t.replace(/<link rel="(?:canonical|sitemap)"[^>]*>|<meta (?:property="og|name="twitter|name="robots)[^>]*>|<script type="application\/ld\+json">.*?<\/script>/gs, '')
      .replace(/<form class="modulo".*?<\/form><div class="fatto".*?<\/div>/s, alPostoDelModulo)
      .replace(/(\s(?:href|src|action)=")\/(?!\/)/g, `$1${BASE}/`)
      .replace(/srcset="[^"]*"/g, (s) => s.replace(/(^srcset="|,\s*)\//g, `$1${BASE}/`))
      .replace(/"href_matches":"\//g, `"href_matches":"${BASE}/`)
      .replace(/url\(\//g, `url(${BASE}/`)
      .replace('<title>', '<meta name="robots" content="noindex,nofollow"><title>Anteprima | ')
      .replace('</body>', () => `${avviso}</body>`);
    fs.writeFileSync(f, t);
  } else if (/\.css$/.test(n)) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/url\(\//g, `url(${BASE}/`));
  else if (/\.js$/.test(n)) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replaceAll('`/`+e}', `\`${BASE}/\`+e}`));
  else if (/webmanifest$/.test(n)) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/"\/(?!\/)/g, `"${BASE}/`));
}
