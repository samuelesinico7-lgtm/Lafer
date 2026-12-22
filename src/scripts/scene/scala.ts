// La corrente sale da 250 a 6300 A: numero, larghezza del carattere, armadio e regolo cambiano insieme.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function scala(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const passi = [...el.querySelectorAll<HTMLElement>('[data-passo]')];
  const valore = el.querySelector<HTMLElement>('[data-valore]')!;
  const cifra = valore.parentElement!;
  const corrente = el.querySelector<HTMLElement>('[data-corrente]')!;
  const salti = [...el.querySelectorAll<HTMLButtonElement>('[data-salta]')];
  const n = passi.length;
  const o = { a: Number(passi[0].dataset.a), w: Number(passi[0].dataset.w) };
  let testo = '', w = '';
  const scrivi = () => {
    // Le cifre intermedie vanno a decine, l'arrivo è sempre il valore nominale esatto.
    const t = String(Math.abs(o.a % 10) < 0.01 ? Math.round(o.a) : Math.round(o.a / 10) * 10); const s = `${o.w.toFixed(1)}%`;
    if (t !== testo) valore.textContent = testo = t;
    if (s !== w) cifra.style.fontStretch = w = s;
  };
  let attivo = -1;
  const segna = (i: number) => { if (i === attivo) return; attivo = i; salti.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); };
  segna(0);

  const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: scrivi });
  const sosta = 0.62, cambio = 0.38;
  tl.fromTo(corrente, { scaleX: 1 / n / 2 }, { scaleX: 1, duration: n - cambio, ease: 'none' }, 0);
  passi.forEach((p, i) => {
    const arm = p.querySelector('[data-armadio]'), info = p.querySelector('[data-info]');
    const t = i - cambio;
    if (i) {
      tl.set(p, { visibility: 'visible' }, t)
        .fromTo(arm, { xPercent: 75, rotateY: -38, autoAlpha: 0, transformPerspective: 1600 }, { xPercent: 0, rotateY: 0, autoAlpha: 1, duration: cambio, ease: 'power2.out' }, t)
        .fromTo(info, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: cambio * 0.55, ease: 'power2.out' }, t + cambio * 0.45)
        .to(o, { a: Number(p.dataset.a), w: Number(p.dataset.w), duration: cambio, ease: 'power1.inOut' }, t);
    }
    if (i < n - 1) {
      const f = i + sosta;
      tl.fromTo(arm, { xPercent: 0, rotateY: 0, autoAlpha: 1, transformPerspective: 1600 }, { xPercent: -55, rotateY: 32, autoAlpha: 0, duration: cambio * 0.8, ease: 'power2.in', immediateRender: false }, f)
        .fromTo(info, { yPercent: 0, autoAlpha: 1 }, { yPercent: -30, autoAlpha: 0, duration: cambio * 0.4, ease: 'power2.in', immediateRender: false }, f)
        .set(p, { visibility: 'hidden' }, f + cambio);
    }
  });
  tl.to({}, { duration: sosta }, n - 1);
  const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5, animation: tl, onUpdate: (s) => segna(Math.min(n - 1, Math.floor(s.progress * tl.duration() + cambio * 0.5))) });
  salti.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: st.start + ((i + 0.25) / tl.duration()) * (st.end - st.start), behavior: 'smooth' })));
}
