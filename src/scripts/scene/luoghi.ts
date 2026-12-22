import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function luoghi(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const f = [...el.querySelectorAll('[data-luogo]')], t = [...el.querySelectorAll('[data-frase]')];
  let i = 0;
  ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { const k = Math.min(f.length - 1, Math.floor(s.progress * f.length)); if (k === i) return; i = k; [f, t].forEach((x) => x.forEach((n, j) => n.classList.toggle('on', j === k))); } });
}
