import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function prove(el: HTMLElement) {
  const righe = [...el.querySelectorAll<HTMLElement>('[data-cat]')], esito = el.querySelector('[data-esito]')!;
  el.querySelector('fieldset')!.addEventListener('change', (e) => {
    const c = (e.target as HTMLInputElement).value; const v = righe.filter((r) => !(r.hidden = !!c && r.dataset.cat !== c));
    esito.textContent = `${v.length} prove`;
    if (document.documentElement.classList.contains('mosso')) gsap.fromTo(v, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.02, clearProps: 'all' });
    ScrollTrigger.refresh();
  });
}
