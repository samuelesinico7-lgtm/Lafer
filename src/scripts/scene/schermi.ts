// Schede accessibili: frecce, Home e Fine cambiano serie.
export default function schermi(el: HTMLElement) {
  const tab = [...el.querySelectorAll<HTMLButtonElement>('[role=tab]')], pan = [...el.querySelectorAll('[role=tabpanel]')];
  const vai = (i: number, f = false) => {
    tab.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    pan.forEach((p, k) => p.classList.toggle('on', k === i));
    if (f) tab[i].focus();
    tab[i].parentElement!.scrollTo({ left: tab[i].offsetLeft - 60, behavior: 'smooth' });
  };
  tab.forEach((t, i) => {
    t.addEventListener('click', () => vai(i));
    t.addEventListener('keydown', (e) => { const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tab.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); vai((n + tab.length) % tab.length, true); });
  });
}
