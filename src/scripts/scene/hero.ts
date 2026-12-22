// Hero: il fronte di un Power Center PW-Tech si apre porta dopo porta, poi si entra nel rame.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

const L = 2080, H = 1610;
/** Bordi verticali tra le porte, misurati sulla fotografia. */
const giunti = [16, 114, 220, 338, 466, 694, 852, 974, 1158, 1364, 1596, 1860];
/** Bordo superiore e inferiore delle porte: parabola per tre punti misurati. */
const parabola = (p: [number, number][]) => (x: number) => {
  const [[a, A], [b, B], [c, C]] = p;
  const m = (B - A) / (b - a), n = (C - B) / (c - b);
  return A + m * (x - a) + ((n - m) / (c - a)) * (x - a) * (x - b);
};
const su = parabola([[14, 312], [221, 289], [1859, 62]]);
const giu = parabola([[14, 864], [221, 876.7], [1858, 986.5]]);
const pc = (v: number, t: number) => `${((v / t) * 100).toFixed(3)}%`;

export default function hero(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(`[data-${s}]`)!;
  const quadro = q('quadro'), aperto = q('aperto'), chiuso = q('chiuso'), rame = q('rame'), macro = q('macro');
  const foto = chiuso.querySelector('img')!;
  const a = giunti[0], z = giunti[giunti.length - 1];
  const vano = [[a, su(a)], [z, su(z)], [z, giu(z)], [a, giu(a)]].map(([x, y]) => `${pc(x, L)} ${pc(y, H)}`);

  const porte: HTMLElement[] = [];
  const monta = () => {
    const src = `url("${foto.currentSrc || foto.src}")`;
    if (porte.length) { porte.forEach((p) => (p.style.backgroundImage = src)); return; }
    const frammento = document.createDocumentFragment();
    for (let i = 0; i < giunti.length - 1; i++) {
      const x0 = giunti[i], x1 = giunti[i + 1], w = x1 - x0;
      const p = document.createElement('div');
      const y0 = su(x0), y1 = su(x1), b0 = giu(x0), b1 = giu(x1);
      Object.assign(p.style, {
        position: 'absolute', top: '0', height: '100%', left: pc(x0, L), width: `calc(${pc(w, L)} + .5px)`,
        backgroundImage: src, backgroundSize: `${pc(L, w)} 100%`, backgroundPosition: `${pc(x0, L - w)} 0`,
        clipPath: `polygon(0 ${pc(y0, H)}, 100% ${pc(y1, H)}, 100% ${pc(b1, H)}, 0 ${pc(b0, H)})`,
        transformOrigin: `0 ${pc((y0 + b0) / 2, H)}`, backfaceVisibility: 'hidden',
      });
      porte.push(p); frammento.append(p);
    }
    quadro.append(frammento);
    // La cornice resta ferma: dalla foto chiusa si ritaglia la zona delle porte.
    chiuso.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${vano.join(', ')}, ${vano[0]})`;
    aperto.style.clipPath = `polygon(${vano.join(', ')})`;
    aperto.style.visibility = 'visible';
    regia();
  };

  const tema = (scuro: boolean) => {
    const v = scuro ? 'scuro' : 'chiaro';
    if (el.dataset.tema !== v) { el.dataset.tema = v; document.dispatchEvent(new Event('tema')); }
  };

  function regia() {
    const vicinaLontana = [...porte].reverse();
    gsap.set(porte, { transformPerspective: 1500 });
    const prima = vicinaLontana[0];
    // Invito: la prima porta si socchiude da sola.
    const invito = gsap.timeline({ delay: 0.9 }).fromTo(prima, { rotateY: 0 }, { rotateY: -46, duration: 1.5, ease: 'power3.inOut' }).to(prima, { rotateY: -30, duration: 1.4, ease: 'sine.inOut' });

    const testo = SplitText.create(q('frase'), { type: 'words', aria: 'none' });
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: (s) => { if (s.progress > 0.004 && invito.isActive()) invito.kill(); tema(s.progress > 0.24); } } });
    // Il titolo sfuma ma resta leggibile dagli screen reader; i pulsanti escono anche dalla tastiera.
    tl.to(q('testo'), { yPercent: -14, opacity: 0, duration: 0.1 }, 0.02)
      .set(q('testo').querySelector('.azioni'), { visibility: 'hidden' }, 0.12)
      .to(q('nebbia'), { autoAlpha: 0, duration: 0.16 }, 0.03)
      .to(quadro, { xPercent: -1.5, scale: 1.02, duration: 0.5 }, 0)
      .to(q('buio'), { opacity: 1, duration: 0.24 }, 0.06);
    vicinaLontana.forEach((p, i) => tl.to(p, { rotateY: -112, duration: 0.15, ease: 'power1.inOut' }, 0.02 + i * 0.032));
    tl.to(chiuso, { autoAlpha: 0, duration: 0.14 }, 0.2)
      .to(aperto, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.12 }, 0.2)
      .to(quadro, { scale: 3.1, transformOrigin: '79% 20%', duration: 0.3, ease: 'power2.in' }, 0.52)
      .fromTo(rame, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 0.68)
      .fromTo(macro, { scale: 1.35 }, { scale: 1, duration: 0.32, ease: 'power1.out' }, 0.68)
      .fromTo(testo.words, { opacity: 0 }, { opacity: 1, duration: 0.03, stagger: 0.0085 }, 0.77)
      .to({}, { duration: 0.02 }, 0.98);
    ScrollTrigger.refresh();
  }

  if (foto.complete && foto.naturalWidth) monta(); else foto.addEventListener('load', monta, { once: true });
  foto.addEventListener('load', () => porte.length && monta());
}
