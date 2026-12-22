// Dall'esploso all'armadio chiuso. Le posizioni di arrivo sono calcolate sui pezzi reali (src/data/montaggio-arrivo.json).
import gsap from 'gsap';
export default function montaggio(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const stretto = matchMedia('(max-width: 760px) and (min-height: 541px), (max-aspect-ratio: 1/1)').matches;
  // Una didascalia alla volta dove lo spazio è poco. Si rilegge a ogni passo, perché il telefono può girare.
  const una = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1), (max-height: 540px)');
  const pezzo = (id: string) => el.querySelector<HTMLElement>(`[data-pezzo="${id}"]`)!;
  const voci = [...el.querySelectorAll<HTMLElement>('[data-passi] li')];
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.7, onUpdate: (s) => { const t = s.progress; const i = t < 0.24 ? 0 : t < 0.48 ? 1 : t < 0.7 ? 2 : 3; voci.forEach((v, k) => v.classList.toggle('on', una.matches ? k === i : k <= i)); } } });
  voci[0].classList.add('on');
  const vai = (id: string, t: number, d = 0.2) => {
    const p = pezzo(id), { dx, dy, s } = p.dataset;
    tl.to(p, { xPercent: Number(dx), duration: d, ease: 'power2.inOut' }, t).to(p, { yPercent: Number(dy), duration: d, ease: 'power3.inOut' }, t).to(p, { scale: Number(s), duration: d }, t);
  };
  // La camera si avvicina mentre l'armadio prende forma.
  tl.fromTo(el.querySelector('[data-tavolo]'), { scale: stretto ? 0.62 : 0.76, xPercent: stretto ? 0 : 5.5, yPercent: 0, transformOrigin: '64% 42%' }, { scale: stretto ? 1.12 : 1.22, xPercent: stretto ? 0 : 8, yPercent: stretto ? 0 : 2, duration: 0.86, ease: 'power1.inOut' }, 0);
  // Il fianco parte più vicino al telaio, per non passare dietro i testi.
  if (!stretto) gsap.set(pezzo('fianco-sx'), { xPercent: 92 });
  vai('zoccolo-0', 0.03, 0.14); vai('posteriore', 0.06); vai('fianco-dx', 0.12);
  vai('piastra', 0.24, 0.24);
  vai('zoccolo-1', 0.44, 0.14); vai('zoccolo-2', 0.47, 0.14); vai('fianco-sx', 0.48, 0.2);
  vai('porta', 0.64, 0.22);
  tl.to({}, { duration: 0.14 }, 0.86);
}
