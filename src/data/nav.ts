import { divisioni, perSlug } from './prodotti';
export type Voce = { nome: string; href: string; nota?: string };
export type Menu = { id: string; nome: string; href: string; tipo?: 'mega'; voci?: Voce[]; img?: string; frase?: string };

export const menu: Menu[] = [
  { id: 'azienda', nome: 'Azienda', href: '/azienda/', img: 'sede', frase: 'Dal 1979, armadi per quadri elettrici.', voci: [
    { nome: 'Chi siamo', href: '/azienda/' },
    { nome: 'La nostra storia', href: '/azienda/#storia' },
    { nome: 'Persone', href: '/azienda/#persone' },
    { nome: 'Nel mondo', href: '/azienda/#mondo' },
    { nome: 'Visita l\'azienda', href: '/contatti/?motivo=visita#modulo' },
  ] },
  { id: 'prodotti', nome: 'Prodotti', href: '/prodotti/', tipo: 'mega' },
  { id: 'produzione', nome: 'Innovazione', href: '/innovazione/', img: 'robot', frase: 'Ogni fase di lavorazione, dentro la stessa azienda.', voci: [
    { nome: 'Il processo', href: '/innovazione/#processo' },
    { nome: 'Automazione e persone', href: '/innovazione/#linee' },
    { nome: 'Logistica automatica', href: '/innovazione/#logistica' },
    { nome: 'Servizi per il quadrista', href: '/innovazione/#servizi' },
  ] },
  { id: 'fast-one', nome: 'Fast-One', href: '/fast-one/', img: 'fast-one-laptop', frase: 'Il configuratore gratuito e multimarca.', voci: [
    { nome: 'Il configuratore', href: '/fast-one/' },
    { nome: 'Funzioni', href: '/fast-one/#funzioni' },
    { nome: 'Video tutorial', href: '/fast-one/#tutorial' },
    { nome: 'Download', href: '/fast-one/#download' },
  ] },
  { id: 'qualita', nome: 'Certificazioni', href: '/certificazioni/' },
  { id: 'documenti', nome: 'Documenti', href: '/documentazione/' },
];

export const mega = divisioni.map((d) => ({ ...d, prodotti: d.prodotti.map((s) => perSlug[s]) }));
