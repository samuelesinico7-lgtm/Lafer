// Sei lavorazioni su un unico binario: lo scroll verticale fa avanzare la lamiera in orizzontale.
import gsap from 'gsap';
export default function processo(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.matchMedia().add('(min-width: 861px)', () => {
    const b = el.querySelector<HTMLElement>('[data-binario]')!;
    const corsa = () => -(b.scrollWidth - innerWidth);
    const st = { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true };
    gsap.to(b, { x: corsa, ease: 'none', scrollTrigger: st });
    gsap.to(el.querySelector('[data-lamiera]'), { scaleX: 1, ease: 'none', scrollTrigger: st });
    // Le immagini scorrono dentro la cornice, in controtempo.
    gsap.fromTo(b.querySelectorAll('picture'), { xPercent: 6 }, { xPercent: -6, ease: 'none', scrollTrigger: st });
  });
}
