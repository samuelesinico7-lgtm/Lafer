import gsap from 'gsap';
export default function apre(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const f = el.querySelector('[data-fondo]')!;
  gsap.from(f.querySelector('img'), { scale: 1.22, duration: 2.4, ease: 'power3.out' });
  gsap.to(f, { scale: 1.12, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4 } });
}
