// Pagina prodotto: apertura in profondità, dettagli sincronizzati, nastri con frecce, barra locale.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function prodotto(el: HTMLElement) {
  const mosso = document.documentElement.classList.contains('mosso');

  // Barra locale: la barra principale si ritira scendendo e torna salendo.
  let y0 = scrollY; const radice = document.documentElement;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) < 6) return; radice.classList.toggle('giu', y > y0 && y > 120); y0 = y; }, { passive: true });
  const ancore = [...document.querySelectorAll<HTMLAnchorElement>('[data-ancora]')];
  const segna = (id: string) => ancore.forEach((a) => (a.dataset.ancora === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && segna(e.target.id)), { rootMargin: '-35% 0px -60% 0px' });
  ancore.forEach((a) => { const s = document.getElementById(a.dataset.ancora!); if (s) o.observe(s); });

  // Dettagli: la foto cambia quando il testo arriva al centro.
  const foto = [...el.querySelectorAll<HTMLElement>('[data-foto-d]')];
  el.querySelectorAll<HTMLElement>('[data-testo-d]').forEach((t, i) => {
    const mostra = () => foto.forEach((f, k) => { f.classList.toggle('on', k === i); f.classList.toggle('prima', k < i); });
    ScrollTrigger.create({ trigger: t, start: 'top 55%', end: 'bottom 55%', onEnter: mostra, onEnterBack: mostra });
    if (mosso && innerWidth > 860) gsap.fromTo(t, { opacity: 0.15 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: t, start: 'top 70%', end: 'top 30%', scrub: true } });
  });

  // Su telefono i dettagli scorrono di lato: si raggiungono anche da tastiera.
  const elenco = el.querySelector<HTMLElement>('[data-dettagli] ol');
  if (elenco && elenco.scrollWidth > elenco.clientWidth + 4) elenco.tabIndex = 0;

  // Frecce dei nastri
  const nastro = el.querySelector<HTMLElement>('[data-nastro]'), frecce = el.querySelector<HTMLElement>('[data-frecce]');
  if (nastro && frecce) {
    const [sx, dx] = frecce.querySelectorAll('button');
    const stato = () => { const fine = nastro.scrollWidth - nastro.clientWidth; frecce.hidden = fine < 8; sx.disabled = nastro.scrollLeft < 8; dx.disabled = nastro.scrollLeft > fine - 8; };
    frecce.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-dir]'); if (b) nastro.scrollBy({ left: Number(b.dataset.dir) * (nastro.firstElementChild!.clientWidth + 24), behavior: mosso ? 'smooth' : 'auto' }); });
    nastro.addEventListener('scroll', stato, { passive: true }); addEventListener('resize', stato); stato();
  }
  if (!mosso) return;

  const ap = el.querySelector('[data-apertura]'), corpo = el.querySelector('[data-corpo]'), nome = el.querySelector('[data-nome]');
  gsap.from(corpo, { rotateY: -32, xPercent: 14, autoAlpha: 0, transformPerspective: 1600, transformOrigin: '100% 60%', duration: 1.4, ease: 'power3.out' });
  if (innerWidth > 860) gsap.timeline({ scrollTrigger: { trigger: ap, start: 'top top', end: 'bottom top', scrub: 0.5 }, defaults: { ease: 'none' } }).to(nome, { yPercent: 55 }, 0).to(corpo!.firstElementChild, { scale: 1.12, yPercent: 4, transformOrigin: '70% 100%' }, 0);
  el.querySelectorAll('.nastro').forEach((n) => gsap.from(n.children, { x: 120, autoAlpha: 0, stagger: 0.07, duration: 1.1, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: n, start: 'top 86%', once: true } }));
}
