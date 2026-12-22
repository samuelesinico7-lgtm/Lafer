// Dati aziendali. Fonti: lafer.com, Company Profile 02/2025, fast-one.it.
export const azienda = {
  nome: 'LAFER GROUP S.P.A.',
  sito: 'https://www.lafer.com',
  uffici: { via: 'Via A. Santurro, 3', cap: '36040', citta: 'Meledo di Sarego', provincia: 'Vicenza' },
  magazzino: { via: "Via dell'Agricoltura, 2", cap: '36040', citta: 'Meledo di Sarego', provincia: 'Vicenza' },
  telefono: { testo: '+39 0444 490562', href: 'tel:+390444490562' },
  email: 'lafer@lafer.com',
  pec: 'pec@pec.lafer.it',
  piva: '03087730242',
  registro: 'Registro Imprese di Vicenza n. 297851',
  sdi: 'T04ZH3R',
  iberica: {
    nome: 'Lafer Ibérica Cuadros Eléctricos S.L.',
    mercati: 'Spagna, Portogallo e Bolivia',
    righe: ['Polígono Industrial Mediterráneo', 'Calle Senyera, Nave 1', '46560 Massalfassar, Valencia'],
    telefono: { testo: '+34 637 894 150', href: 'tel:+34637894150' },
    email: 'laferiberica@laferiberica.com',
  },
  social: [
    { nome: 'LinkedIn', url: 'https://www.linkedin.com/company/lafer-srl/' },
    { nome: 'YouTube', url: 'https://www.youtube.com/@LaferItQuadriElettrici' },
    { nome: 'Instagram', url: 'https://www.instagram.com/lafer_group_spa/' },
    { nome: 'Facebook', url: 'https://www.facebook.com/LAFER.quadri.elettrici/' },
  ],
  whistleblowing: 'https://lafer-srl.trusty.report/',
  fastOne: { download: 'https://www.lafer.it/ftp/software/SetupLFO.zip', sito: 'https://www.fast-one.it/' },
};

const luogo = 'LAFER GROUP S.P.A., Via A. Santurro 3, 36040 Meledo di Sarego VI';
export const mappe = {
  indicazioni: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(luogo)}`,
  apri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(luogo)}`,
  embed: `https://www.google.com/maps?q=${encodeURIComponent(luogo)}&hl=it&z=14&output=embed`,
};

export const storia = [
  { anno: '1979', titolo: 'Nasce Lafer', testo: 'Il primo stabilimento è a Brendola, in provincia di Vicenza.' },
  { anno: '1989', titolo: 'I primi brevetti', testo: "Il deposito dei primi brevetti segna l'inizio di un percorso di innovazione tecnologica e pone le basi per le soluzioni future." },
  { anno: '1992', titolo: 'Più ricerca e sviluppo', testo: "L'ufficio Ricerca e Sviluppo viene rafforzato: cresce la capacità di ideare nuove tecnologie e di migliorare i processi produttivi." },
  { anno: '2002', titolo: 'Arriva Fast-One', testo: "Lafer sviluppa il configuratore che cambia l'approccio alla personalizzazione dei prodotti e alla gestione dei progetti." },
  { anno: '2010', titolo: 'Lafer Ibérica', testo: 'Nasce in Spagna Lafer Ibérica Cuadros Eléctricos S.L., azienda partner.' },
  { anno: '2011', titolo: 'Lo stabilimento di Meledo', testo: 'Il nuovo stabilimento amplia notevolmente la capacità produttiva.' },
  { anno: '2017', titolo: 'Al-Cu System', testo: "Entra nel gruppo Al-Cu System S.R.L., dedicata al commercio all'ingrosso di componenti e accessori per quadri elettrici." },
  { anno: '2018', titolo: 'Magazzini automatici', testo: 'Vengono introdotti in tutti gli stabilimenti, per ottimizzare logistica e produttività.' },
  { anno: '2019', titolo: "Quarant'anni", testo: "Lafer compie quarant'anni. I primi armadi sono ancora in funzione." },
  { anno: '2022', titolo: 'Headquarter più grande', testo: "La sede viene ampliata per sostenere la crescita dell'azienda e le nuove esigenze operative." },
  { anno: '2024', titolo: 'Lafer Group S.P.A.', testo: "L'azienda diventa società per azioni e aumenta sensibilmente gli investimenti." },
];

/** Servizi oltre la carpenteria: «Tu: progetti e cabli. Lafer: produce, assembla e molto di più». */
export const servizi = [
  { titolo: 'Segregazioni', testo: 'Forme interne parzialmente o totalmente segregate, eseguite secondo norma: 3a, 3b, 4a e 4b.' },
  { titolo: 'Interruttori', testo: 'Montaggio degli interruttori forniti dal cliente in conto lavoro.' },
  { titolo: 'Esecuzioni speciali', testo: "Armadi con struttura antisismica, a tenuta d'arco interno, UL o con cicli di verniciatura speciali." },
  { titolo: 'Forature', testo: 'Carpenterie forate per ospitare apparecchiature di qualsiasi marca.' },
  { titolo: 'Sistema sbarre', testo: 'Studio di percorso, sezione e distanza dei supporti secondo le prove eseguite presso CESI. Fornitura e montaggio del sistema principale.' },
  { titolo: 'Ventilazione', testo: 'Studio della ventilazione naturale o forzata, per rispondere alla CEI EN 61439-1.' },
];

/** Processi in ordine reale di lavorazione. */
export const processi = [
  { nome: 'Punzonatura', img: 'punzonatura', testo: 'Le lamiere vengono forate e sagomate su impianti robotizzati, anche con forature su misura per ogni apparecchiatura.' },
  { nome: 'Piegatura', img: 'piegatura', testo: 'Il robot porta la lamiera alla pressa e la accompagna, piega dopo piega.' },
  { nome: 'Saldatura', img: 'saldatura-scintille', testo: 'Celle robotizzate e saldatori specializzati lavorano insieme, secondo il pezzo.' },
  { nome: 'Verniciatura', img: 'verniciatura', testo: 'Polveri epossidiche previa fosfatazione, in RAL 7035 di serie o nella tonalità richiesta.' },
  { nome: 'Montaggio', img: 'montaggio', testo: 'Il montaggio resta un lavoro di persone: operatori specializzati completano e controllano ogni armadio.' },
  { nome: 'Spedizione', img: 'imballo', testo: 'Ogni armadio parte imballato. Per le serie a magazzino la consegna è in 24/48 ore.' },
];

export const settori = ['Alimentare', 'Automazione', 'Civile', 'Controllo motori', 'Energia', 'Farmaceutica', 'Industriale', 'Infrastrutture e telecomunicazioni', 'Oil & gas', 'Terziario'];
