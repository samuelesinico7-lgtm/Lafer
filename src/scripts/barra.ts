// Navigazione: tendina desktop (mouse, tocco, tastiera), menu mobile a tutto schermo, tema chiaro/scuro della barra.
const barra = document.querySelector<HTMLElement>('[data-barra]')!;
const tendina = barra.querySelector<HTMLElement>('[data-tendina]')!;
const velo = document.querySelector<HTMLElement>('[data-velo]')!;
const pannelli = new Map([...tendina.querySelectorAll<HTMLElement>('[data-pan]')].map((p) => [p.dataset.pan!, p]));
const voci = [...barra.querySelectorAll<HTMLElement>('[data-voce]')];
let aperto: string | null = null;
let timer = 0;

function apri(id: string | null) {
  clearTimeout(timer);
  if (id === aperto) return;
  aperto = id;
  for (const [k, p] of pannelli) { p.classList.toggle('on', k === id); p.inert = k !== id; }
  for (const v of voci) {
    v.classList.toggle('on', v.dataset.voce === id);
    v.querySelector('button')?.setAttribute('aria-expanded', String(v.dataset.voce === id));
  }
  tendina.style.height = id ? `${pannelli.get(id)!.offsetHeight}px` : '0';
  barra.classList.toggle('aperta', !!id);
  velo.classList.toggle('on', !!id);
}
const dopo = (id: string | null, ms: number) => { clearTimeout(timer); timer = window.setTimeout(() => apri(id), ms); };

for (const v of voci) {
  const id = v.dataset.voce!;
  v.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && dopo(id, aperto ? 60 : 140));
  // Al tocco: primo tocco apre, secondo naviga.
  let tocco = false;
  const link = v.querySelector('a')!;
  link.addEventListener('pointerdown', (e) => { tocco = e.pointerType === 'touch'; });
  link.addEventListener('click', (e) => { if (tocco && aperto !== id) { e.preventDefault(); apri(id); } });
  v.querySelector('button')!.addEventListener('click', () => {
    const chiudi = aperto === id;
    apri(chiudi ? null : id);
    if (!chiudi) pannelli.get(id)!.querySelector<HTMLElement>('a:not([tabindex="-1"])')?.focus({ preventScroll: true });
  });
}
for (const li of barra.querySelectorAll('.nav li:not([data-voce])')) li.addEventListener('pointerenter', () => dopo(null, 120));
barra.addEventListener('pointerleave', (e) => (e as PointerEvent).pointerType === 'mouse' && dopo(null, 220));
barra.addEventListener('pointerenter', () => aperto && clearTimeout(timer));
velo.addEventListener('click', () => apri(null));
barra.addEventListener('focusout', (e) => { if (aperto && e.relatedTarget && !barra.contains(e.relatedTarget as Node)) apri(null); });
addEventListener('scroll', () => { if (aperto) apri(null); }, { passive: true });

// Anteprima del prodotto nel mega-menu
const foto = new Map([...tendina.querySelectorAll<HTMLElement>('[data-foto]')].map((f) => [f.dataset.foto!, f]));
for (const a of tendina.querySelectorAll<HTMLElement>('[data-anteprima]')) {
  const mostra = () => { for (const [k, f] of foto) f.classList.toggle('on', k === a.dataset.anteprima); };
  a.addEventListener('pointerenter', mostra); a.addEventListener('focus', mostra);
}

// Menu mobile
const hamb = barra.querySelector<HTMLButtonElement>('[data-hamb]')!;
const mobile = document.querySelector<HTMLElement>('[data-mobile]')!;
const binario = mobile.querySelector<HTMLElement>('[data-binario]')!;
const facce = new Map([...mobile.querySelectorAll<HTMLElement>('[data-faccia]')].map((f) => [f.dataset.faccia!, f]));
const radice = facce.get('radice')!;
let origine: HTMLElement | null = null;

function vai(id: string) {
  const dentro = id !== 'radice';
  binario.classList.toggle('dentro', dentro);
  for (const [k, f] of facce) { if (k !== 'radice') f.classList.toggle('on', k === id); f.inert = k !== id; }
  if (dentro) { facce.get(id)!.scrollTop = 0; facce.get(id)!.querySelector<HTMLElement>('button')!.focus({ preventScroll: true }); }
  else origine?.focus({ preventScroll: true });
}
function menu(on: boolean) {
  hamb.setAttribute('aria-expanded', String(on));
  mobile.classList.toggle('on', on); mobile.inert = !on;
  barra.classList.toggle('aperta', on);
  document.documentElement.style.overflow = on ? 'hidden' : '';
  document.querySelector<HTMLElement>('main')!.inert = on;
  document.querySelector<HTMLElement>('.piede')!.inert = on;
  if (on) { origine = null; vai('radice'); }
}
hamb.addEventListener('click', () => menu(hamb.getAttribute('aria-expanded') !== 'true'));
for (const b of mobile.querySelectorAll<HTMLElement>('[data-vai]')) b.addEventListener('click', () => { origine = b; vai(b.dataset.vai!); });
for (const b of mobile.querySelectorAll('[data-indietro]')) b.addEventListener('click', () => vai('radice'));
for (const a of mobile.querySelectorAll('a')) a.addEventListener('click', () => menu(false));
matchMedia('(min-width: 960px)').addEventListener('change', () => { menu(false); apri(null); });

addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (aperto) { const id = aperto; apri(null); voci.find((v) => v.dataset.voce === id)?.querySelector('button')?.focus(); }
  else if (hamb.getAttribute('aria-expanded') === 'true') { if (binario.classList.contains('dentro')) vai('radice'); else { menu(false); hamb.focus(); } }
});

// La barra diventa scura sopra le sezioni nere
const scure = document.querySelectorAll<HTMLElement>('[data-scura], [data-tema]');
if (scure.length) {
  const attive = new Set<HTMLElement>();
  let oss: IntersectionObserver | undefined;
  const aggiorna = () => barra.classList.toggle('scura', [...attive].some((s) => s.dataset.tema !== 'chiaro'));
  document.addEventListener('tema', aggiorna);
  const osserva = () => {
    oss?.disconnect(); attive.clear();
    // Una linea di 1px all'altezza della barra: è scura solo la sezione che sta sotto.
    oss = new IntersectionObserver((es) => { for (const x of es) x.isIntersecting ? attive.add(x.target as HTMLElement) : attive.delete(x.target as HTMLElement); aggiorna(); }, { rootMargin: `-28px 0px -${innerHeight - 30}px 0px` });
    scure.forEach((s) => oss!.observe(s));
  };
  osserva();
  let r = 0; addEventListener('resize', () => { clearTimeout(r); r = window.setTimeout(osserva, 200); });
}
// Ritorno con il tasto indietro: menu chiusi
addEventListener('pageshow', (e) => { if (e.persisted) { apri(null); if (mobile.classList.contains('on')) menu(false); } });
