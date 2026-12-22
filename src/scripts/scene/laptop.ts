// Il portatile si avvicina e si raddrizza mentre entra in scena.
import gsap from 'gsap';
export default function laptop(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const pc = el.querySelector('[data-pc]');
  if (el.hasAttribute('data-apre')) {
    // In apertura di pagina: entra subito, poi si raddrizza con lo scroll.
    gsap.from(pc, { autoAlpha: 0, y: 90, duration: 1.3, delay: 0.25 });
    gsap.fromTo(pc!.firstElementChild, { scale: 0.8, rotateX: 22, transformPerspective: 1500, transformOrigin: '50% 0%' }, { scale: 1, rotateX: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '+=70%', scrub: 0.5 } });
    return;
  }
  gsap.fromTo(pc, { scale: 0.62, yPercent: 16, rotateX: 34, transformPerspective: 1500, transformOrigin: '50% 100%' }, { scale: 1, yPercent: 0, rotateX: 0, ease: 'power1.out', scrollTrigger: { trigger: pc, start: 'top 100%', end: 'center 52%', scrub: 0.6 } });
}
