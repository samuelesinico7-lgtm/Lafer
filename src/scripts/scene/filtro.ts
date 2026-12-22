// Filtro del catalogo: corrente, impiego, protezione. Stato nell'indirizzo, riordino animato con Flip.
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(Flip);
export default function filtro(el: HTMLElement) {
  const form = el.querySelector<HTMLFormElement>('[data-filtri]')!;
  const serie = [...el.querySelectorAll<HTMLElement>('[data-serie]')];
  const esito = el.querySelector<HTMLElement>('[data-esito]')!;
  const vuoto = el.querySelector<HTMLElement>('[data-vuoto]')!;
  const mosso = document.documentElement.classList.contains('mosso');
  const q = new URLSearchParams(location.search);
  for (const k of ['uso', 'ip']) { const s = form.elements.namedItem(k) as HTMLSelectElement; if ([...s.options].some((o) => o.value === q.get(k))) s.value = q.get(k)!; }
  const r = form.querySelector<HTMLInputElement>(`input[name="a"][value="${Number(q.get('a')) || 0}"]`); if (r) r.checked = true;

  const applica = (anima: boolean) => {
    const d = new FormData(form); const a = Number(d.get('a')), uso = String(d.get('uso')), ip = Number(d.get('ip'));
    const stato = anima && mosso ? Flip.getState(serie) : null;
    let n = 0;
    for (const s of serie) {
      // Una serie va bene se porta almeno la corrente richiesta; quelle senza corrente dichiarata compaiono solo senza filtro.
      const ok = (!a || Number(s.dataset.a || 0) >= a) && (!uso || s.dataset.uso!.split(' ').includes(uso)) && (!ip || Number(s.dataset.ip) >= ip);
      s.hidden = !ok; if (ok) n++;
    }
    esito.textContent = n === 1 ? '1 risultato' : `${n} risultati`; vuoto.hidden = n > 0;
    if (stato) Flip.from(stato, { duration: 0.6, ease: 'power3.inOut', absolute: true, onEnter: (e) => gsap.fromTo(e, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45, clearProps: 'all' }), onLeave: (e) => gsap.to(e, { opacity: 0, duration: 0.2 }), onComplete: () => { gsap.set(serie, { clearProps: 'all' }); ScrollTrigger.refresh(); } });
    const u = new URL(location.href); for (const [k, v] of [['a', a ? String(a) : ''], ['uso', uso], ['ip', ip ? String(ip) : '']]) v ? u.searchParams.set(k, v) : u.searchParams.delete(k);
    history.replaceState(history.state, '', u);
  };
  form.addEventListener('change', () => {
    const y = el.getBoundingClientRect().top + scrollY - 56;
    if (scrollY > y + 200) scrollTo({ top: y, behavior: 'instant' });
    applica(true);
  });
  el.querySelector('[data-azzera]')!.addEventListener('click', () => { form.reset(); applica(true); });
  if (q.size) applica(false);
}
