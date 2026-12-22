// L'anno scorre con le tappe: la cifra si allarga mentre l'azienda cresce.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function storia(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const anno = el.querySelector<HTMLElement>('[data-anno]')!, tempo = el.querySelector('[data-tempo]');
  const tappe = [...el.querySelectorAll<HTMLElement>('[data-tappa]')];
  const o = { a: 1979, w: 62 }, linea = innerWidth <= 760 ? 72 : 58;
  const scrivi = () => { anno.textContent = String(Math.round(o.a)); anno.style.fontStretch = `${o.w.toFixed(1)}%`; };
  const vai = (i: number) => gsap.to(o, { a: Number(tappe[i].dataset.tappa), w: 62 + (i / (tappe.length - 1)) * 48, duration: 0.8, ease: 'power3.out', overwrite: true, onUpdate: scrivi });
  tappe.forEach((t, i) => {
    const h = t.querySelector('h3');
    ScrollTrigger.create({ trigger: h, start: `top ${linea}%`, end: 'max', onEnter: () => vai(i), onLeaveBack: () => vai(Math.max(0, i - 1)) });
    gsap.fromTo(t, { opacity: 0.12 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: h, start: `top ${linea + 16}%`, end: `top ${linea - 4}%`, scrub: true } });
  });
  gsap.to(tempo, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: tappe[0].querySelector('h3'), start: `top ${linea}%`, endTrigger: tappe.at(-1)!.querySelector('h3'), end: `top ${linea}%`, scrub: 0.4 } });
}
