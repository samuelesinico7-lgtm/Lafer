// Al tocco non c'è hover: l'anta della scheda al centro dello schermo si socchiude da sola.
import gsap from 'gsap';
export default function porte(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const p = [...el.querySelectorAll<HTMLElement>('[data-porta]')];
  if (matchMedia('(hover: none)').matches) {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('socchiusa', e.isIntersecting)), { rootMargin: '-42% 0px -42% 0px' });
    p.forEach((x) => o.observe(x));
  }
  gsap.set(p, { autoAlpha: 0, y: 40 });
  import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.batch(p, { start: 'top 92%', once: true, onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }) }));
}
