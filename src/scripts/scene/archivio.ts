// Ricerca istantanea su titolo, tipo e serie; senza accenti e con più parole.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const piatto = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f™]/g, '');
export default function archivio(el: HTMLElement) {
  const f = el.querySelector<HTMLFormElement>('[data-cerca]')!, gruppi = [...el.querySelectorAll<HTMLElement>('[data-gruppo]')], esito = el.querySelector('[data-esito]')!, nulla = el.querySelector<HTMLElement>('[data-nulla]')!;
  const applica = () => {
    const d = new FormData(f), parole = piatto(String(d.get('q'))).split(/\s+/).filter(Boolean), tipo = String(d.get('tipo')); let n = 0;
    for (const g of gruppi) { let k = 0; g.querySelectorAll<HTMLElement>('[data-doc]').forEach((r) => { const t = piatto(r.dataset.doc!), c = t.replace(/[^a-z0-9 ]/g, ''); r.hidden = !(parole.every((p) => t.includes(p) || c.includes(p.replace(/[^a-z0-9]/g, ''))) && (!tipo || r.dataset.tipo!.startsWith(tipo))); if (!r.hidden) k++; }); g.hidden = !k; n += k; }
    esito.textContent = n === 1 ? '1 documento' : `${n} documenti`; nulla.hidden = n > 0;
    if (scrollY > el.offsetTop) scrollTo({ top: el.offsetTop - 56, behavior: 'instant' }); ScrollTrigger.refresh();
  };
  f.addEventListener('input', applica);
}
