// Invio reale verso /api/contatti.php. Se il server non ha PHP, il messaggio si apre già scritto nella posta del visitatore.
const f = document.querySelector<HTMLFormElement>('[data-modulo]');
if (f) {
  const q = new URLSearchParams(location.search);
  const esito = f.querySelector<HTMLElement>('[data-esito]')!, fatto = document.querySelector<HTMLElement>('[data-fatto]')!, invia = f.querySelector<HTMLButtonElement>('[type=submit]')!;
  const campo = (n: string) => f.elements.namedItem(n) as HTMLInputElement;
  (f.querySelector('[name=t]') as HTMLInputElement).value = String(Date.now());
  f.noValidate = true;
  const adatta = () => {
    const m = new FormData(f).get('motivo') as string;
    f.querySelectorAll<HTMLElement>('[data-per]').forEach((e) => {
      const si = e.dataset.per!.split(' ').includes(m); e.hidden = !si;
      if (e instanceof HTMLFieldSetElement) e.disabled = !si;
      e.querySelectorAll<HTMLInputElement>('input, select').forEach((c) => { if (!(e instanceof HTMLFieldSetElement)) c.disabled = !si; });
    });
  };
  const m = f.querySelector<HTMLInputElement>(`[name=motivo][value="${CSS.escape(q.get('motivo') ?? '')}"]`); if (m) m.checked = true;
  const p = f.querySelector<HTMLSelectElement>('[name=prodotto]')!; const scelto = [...p.options].find((o) => o.dataset.slug && o.dataset.slug === q.get('prodotto')); if (scelto) scelto.selected = true;
  const d = new Date(Date.now() + 864e5); campo('data').min = d.toISOString().slice(0, 10);
  f.addEventListener('change', (e) => { if ((e.target as HTMLInputElement).name === 'motivo') adatta(); });
  adatta();

  const testo = (c: HTMLInputElement) => c.validity.valueMissing ? (c.type === 'checkbox' ? "Conferma di aver letto l'informativa." : 'Compila questo campo.') : c.validity.typeMismatch ? "Controlla l'indirizzo: manca qualcosa." : c.validity.patternMismatch ? 'Usa solo cifre, spazi e il segno +.' : c.validity.rangeUnderflow ? 'Scegli una data futura.' : c.validationMessage;
  const errore = (c: HTMLInputElement, t: string) => {
    const id = `${c.id}-err`; let s = document.getElementById(id);
    if (!t) { s?.remove(); c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); return; }
    if (!s) { s = document.createElement('span'); s.id = id; s.className = 'err'; c.type === 'checkbox' ? c.nextElementSibling!.append(s) : c.after(s); if (c.type === 'checkbox') s.style.cssText = 'display:block;color:#9c1c15;font-size:.9375rem'; }
    s.textContent = t; c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', id);
  };
  const campi = () => [...f.elements].filter((c): c is HTMLInputElement => 'validity' in c && (c as HTMLInputElement).willValidate && !!(c as HTMLElement).id);
  f.addEventListener('focusout', (e) => { const c = e.target as HTMLInputElement; if (c.id && c.value) errore(c, c.validity.valid ? '' : testo(c)); });
  f.addEventListener('input', (e) => { const c = e.target as HTMLInputElement; if (c.hasAttribute('aria-invalid') && c.validity.valid) errore(c, ''); });

  const posta = () => {
    const x = new FormData(f); const r = ['nome', 'cognome', 'azienda', 'professione', 'email', 'telefono', 'prodotto', 'data', 'orario'].filter((k) => x.get(k)).map((k) => `${k[0].toUpperCase()}${k.slice(1)}: ${x.get(k)}`);
    return `mailto:${f.dataset.email}?subject=${encodeURIComponent(`Richiesta dal sito: ${x.get('motivo')}`)}&body=${encodeURIComponent(`${r.join('\n')}\n\n${x.get('messaggio')}`)}`;
  };
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); esito.replaceChildren();
    const no = campi().filter((c) => { const ok = c.validity.valid; errore(c, ok ? '' : testo(c)); return !ok; });
    if (no.length) { no[0].focus(); return; }
    invia.setAttribute('aria-busy', 'true');
    try {
      const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      const j = r.headers.get('content-type')?.includes('json') ? await r.json() : null;
      if (!j) throw new Error('nessun servizio');
      if (j.ok) { f.hidden = true; fatto.hidden = false; fatto.focus(); return; }
      for (const [k, t] of Object.entries(j.errori ?? {})) { const c = campo(k); if (c?.id) errore(c, String(t)); }
      esito.textContent = j.messaggio ?? 'Controlla i campi segnalati.';
      if (!j.errori) { const a = Object.assign(document.createElement('a'), { href: posta(), textContent: ' Invia con la tua posta' }); esito.append(a); }
    } catch {
      const a = Object.assign(document.createElement('a'), { href: posta(), textContent: 'Apri il messaggio già scritto nella tua posta' });
      esito.append("L'invio dal sito non è disponibile in questo momento. ", a, '.');
    } finally { invia.removeAttribute('aria-busy'); }
  });
  document.querySelector('[data-nuova]')!.addEventListener('click', () => { campo('messaggio').value = ''; f.hidden = false; fatto.hidden = true; campo('messaggio').focus(); });
  if (q.has('inviato')) { f.hidden = true; fatto.hidden = false; }
}
