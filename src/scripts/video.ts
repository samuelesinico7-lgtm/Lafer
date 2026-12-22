// Un solo lettore per tutto il sito, in una finestra modale nativa.
let d: HTMLDialogElement | null = null;
function lettore() {
  if (d) return d;
  d = document.createElement('dialog');
  d.className = 'lettore';
  d.innerHTML = '<form method="dialog"><button aria-label="Chiudi il video"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="2.2"/></svg></button></form><div></div><p><a target="_blank" rel="noopener">Apri su YouTube</a></p>';
  d.addEventListener('close', () => { d!.querySelector('div')!.replaceChildren(); document.documentElement.style.overflow = ''; });
  d.addEventListener('click', (e) => { if (e.target === d) d!.close(); });
  document.body.append(d);
  return d;
}
document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-video]');
  if (!b) return;
  const x = lettore(); const id = b.dataset.video!, titolo = b.dataset.titoloVideo!;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=it`;
  f.title = titolo; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
  x.querySelector('div')!.replaceChildren(f);
  x.querySelector('a')!.href = `https://www.youtube.com/watch?v=${id}`;
  x.setAttribute('aria-label', titolo);
  document.documentElement.style.overflow = 'hidden';
  x.showModal();
});
