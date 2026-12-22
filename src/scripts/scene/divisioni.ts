// Fronte quadro delle divisioni: un'anta aperta alla volta, con mouse, tocco o tastiera.
import gsap from 'gsap';
export default function divisioni(el: HTMLElement) {
  const vani = [...el.querySelectorAll<HTMLElement>('[data-vano]')];
  const apri = (v: HTMLElement) => vani.forEach((x) => { x.classList.toggle('on', x === v); x.querySelector('button')!.setAttribute('aria-expanded', String(x === v)); });
  const largo = matchMedia('(hover: hover) and (min-width: 961px)');
  let t = 0;
  for (const v of vani) {
    const anta = v.querySelector<HTMLButtonElement>('button')!;
    anta.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && largo.matches) { clearTimeout(t); t = window.setTimeout(() => apri(v), 170); } });
    anta.addEventListener('pointerleave', () => clearTimeout(t));
    anta.addEventListener('click', (e) => {
      apri(v);
      // Da tastiera il fuoco passa al primo prodotto della divisione.
      if (e.detail === 0) setTimeout(() => v.querySelector<HTMLElement>('.interno a')?.focus({ preventScroll: true }), 60);
    });
  }
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.from(vani, { yPercent: 14, autoAlpha: 0, stagger: 0.07, duration: 1, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el.querySelector('[data-fronte]'), start: 'top 82%', once: true } });
}
