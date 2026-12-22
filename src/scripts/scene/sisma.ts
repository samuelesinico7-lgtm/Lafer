import gsap from 'gsap';
export default function sisma(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.fromTo(el.querySelector('[data-traccia]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 45%', end: 'bottom 95%', scrub: 0.5 } });
  gsap.fromTo(el.querySelector('img'), { scale: 1.16, xPercent: 2 }, { scale: 1, xPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: 0.4 } });
}
