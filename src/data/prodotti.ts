// Catalogo prodotti. Ogni dato proviene da datasheet, dépliant e pagine prodotto ufficiali Lafer.
import type { VideoId } from './video';

export type Riga = [voce: string, valore: string];
export interface Prodotto {
  slug: string;
  nome: string;
  /** Corrente nominale massima in ampere (null se non dichiarata). */
  ampere: number | null;
  icw: string | null;
  ip: string;
  /** Grado IP massimo, per il filtro. */
  ipMax: number;
  forma: string | null;
  divisione: string;
  usi: string[];
  sintesi: string;
  titolo: string;
  descrizione: string;
  applicazioni: { titolo: string; testo: string }[];
  chiave: Riga[];
  specifiche: { gruppo: string; righe: Riga[] }[];
  dimensioni?: { colonne: string[]; righe: string[][]; nota?: string };
  dettagli: { img: string; titolo: string; testo: string }[];
  configurazioni: { titolo: string; intro?: string; voci: { sigla?: string; nome: string; testo: string; img?: string }[] };
  vantaggi: string[];
  personalizzazioni: string[];
  prove?: string[];
  affianca?: string[];
  video?: VideoId[];
  img: string;
  interno: string;
  gamma?: string;
  novita?: { titolo: string; testo: string; dati: Riga[]; doc: string };
}

export const divisioni = [
  { id: 'civile-terziario-industriale', nome: 'Civile, terziario, industriale', breve: 'Armadi e armadietti fino a 1600 A', testo: 'Quattro serie che condividono gli stessi accessori interni: si cambia taglia, non modo di lavorare.', img: 'compact-d2', prodotti: ['quick', 'slim', 'easy', 'compact'] },
  { id: 'distribuzione', nome: 'Distribuzione in bassa tensione', breve: 'Power Center fino a 6300 A', testo: 'La distribuzione primaria di energia, con ogni accessibilità e forma di segregazione.', img: 'rame-macro', prodotti: ['pw-tech', 'pw-green'] },
  { id: 'automazione', nome: 'Automazione industriale', breve: 'Armadi fino a 4000 A', testo: 'Robusti e personalizzabili, nati per le esigenze di chi automatizza.', img: 'automation-interno', prodotti: ['automation'] },
  { id: 'motor-control-center', nome: 'Motor Control Center', breve: 'Cassetti estraibili e fissi fino a 6300 A', testo: "Dedicati all'avviamento e al controllo motori.", img: 'me-cub-d1', prodotti: ['me-cub', 'mc-cub'] },
  { id: 'information-technology', nome: 'Information technology', breve: 'Rack per server e reti LAN', testo: "Armadi e armadietti per l'infrastruttura delle reti informatiche e di telecomunicazione.", img: 'laferack-interno', prodotti: ['laferack'] },
  { id: 'sistemi-sbarre', nome: 'Sistemi sbarre', breve: 'Alluminio e rame fino a 6300 A', testo: 'Profili universali, per quadri Lafer e di altre marche.', img: 'rame-isolato', prodotti: ['smart-energy'] },
];

const UE400: Riga[] = [
  ['Tensione nominale di isolamento (Ui)', '690 V'],
  ['Tensione nominale di impiego (Ue)', '400 V'],
  ['Tensione nominale di tenuta a impulso (Uimp)', '6 / 8 / 12 kV'],
  ['Frequenza nominale (fn)', '50 / 60 Hz'],
];
const PORTE: Riga = ['Resistenza agli urti', 'IK09 porta a vetro, IK10 porta cieca'];
const VERN: Riga[] = [
  ['Verniciatura standard', 'RAL 7035 B grigio chiaro bucciato'],
  ['A richiesta', 'Colori scala RAL e acciaio inox'],
  ['Componenti in plastica', 'Senza alogeni, ritardanti la fiamma, autoestinguenti, senza CFC'],
];
const PANNELLI = '150, 200, 300, 400, 500, 600, 700, 800, 900, 1000 mm';
const PANNELLI_PLUS = '150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000 mm';
const COMUNI_VANT = [
  'Carpenteria universale certificata: si cabla allo stesso modo con apparecchiature di qualsiasi marca',
  'Accessori intercambiabili tra Quick, Slim, Easy 630 e Compact',
  'Supporti per canaline e morsettiere inclusi nella fornitura',
  'Consegna da magazzino in 24/48 ore',
];
const COMUNI_PERS = ['Verniciature particolari in tempi rapidi', 'Forature personalizzate in tempi rapidi', 'Kit supporto e portina per qualsiasi interruttore scatolato', 'Sistemi sbarre certificati già posizionati'];
const FASTONE = 'Si progetta con Fast-One, compreso il calcolo della sovratemperatura secondo norma';
const APP_CIV = { titolo: 'Civile', testo: 'Dagli edifici pubblici al grattacielo di una grande città.' };
const APP_TER = { titolo: 'Terziario', testo: 'Ospedali, turismo, trasporti.' };
const APP_IND = { titolo: 'Industriale', testo: "Complessi industriali, automotive, industria alimentare." };

/** Valore e unità restano sempre sulla stessa riga. */
const uniti = <T>(x: T): T => (typeof x === 'string' ? x.replace(/(\d) (A|kA|V|kV|Hz|mm|ms|s|g|ore|unità|moduli)(?![\wÀ-ú])/g, '$1\u00a0$2') : Array.isArray(x) ? x.map(uniti) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, uniti(v)])) : x) as T;

export const prodotti: Prodotto[] = uniti<Prodotto[]>([
  {
    slug: 'quick', nome: 'Quick', ampere: 250, icw: '15 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Forma 1',
    divisione: 'civile-terziario-industriale', usi: ['civile', 'terziario', 'industriale'],
    sintesi: 'Armadietti monoblocco per civile, terziario e industriale.',
    titolo: 'Piccolo fuori. Tutto a portata di mano dentro.',
    descrizione: "La piastra si smonta in un attimo e si cabla comodamente sul banco. L'accesso frontale è più ampio, le cornici si tolgono una per una e gli accessori interni sono gli stessi di Slim, Easy 630 e Compact.",
    applicazioni: [APP_CIV, APP_TER, APP_IND],
    chiave: [['Corrente nominale', '250 A'], ['Icw per 1 s', '15 kA'], ['Protezione', 'IP30–IP55'], ['Urti', 'IK10']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [...UE400, ['Corrente nominale (In)', 'Fino a 250 A'], ['Corrente di breve durata per 1 s (Icw)', '15 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP31 a IP55, IP30 con cornice a giorno'], PORTE, ['Accessibilità', 'Frontale'], ['Esecuzione', 'Forma 1'], ['Altezza pannelli', PANNELLI]] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Monoblocco in lamiera saldata, spessore 12/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10 mm'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadietto singolo', '320 (11 moduli), 480 (16), 620 (24), 820 (34)', '460, 660, 860, 1060, 1260, 1460, 1660', '200, 295, 395'],
      ['Con vano cavi', '840 (24 moduli)', '660, 860, 1060, 1260, 1460, 1660', '200, 295'],
    ], nota: 'Misure in mm. Altezza utile: H − 60. Profondità utile: P − 75.' },
    dettagli: [
      { img: 'quick-d1', titolo: 'ModularDIN™', testo: 'La guida DIN si aggancia e si sgancia con la sua maniglia: rapida e precisa.' },
      { img: 'quick-d3', titolo: 'Piastra asportabile', testo: 'Si estrae, si cabla a banco e si rimette al suo posto.' },
      { img: 'quick-d2', titolo: 'Vetro temperato', testo: 'La porta trasparente arriva fino a IP55.' },
      { img: 'quick-d4', titolo: 'Accoppiamento verticale', testo: 'Due armadietti diventano uno. Con la cornice si incassano anche a parete.' },
    ],
    configurazioni: { titolo: 'Quattro armadietti, una cornice a giorno', voci: [
      { sigla: 'QV', nome: 'Armadietto singolo', testo: 'Struttura monoblocco in lamiera saldata da 12/10 mm.', img: 'quick-t1' },
      { sigla: 'QVM', nome: 'Con vano cavi', testo: 'Vano affiancato per cavi, morsettiera o sistema di sbarre.', img: 'quick-t2' },
      { sigla: 'QT', nome: 'Con porta cieca', testo: 'Monoblocco in lamiera saldata con porta cieca.', img: 'quick-t3' },
      { sigla: 'QD', nome: 'A doppia sezione', testo: 'Si snoda sul fianco e dà accesso diretto alla piastra di cablaggio.', img: 'quick-t4' },
      { nome: 'Cornice a giorno IP30', testo: 'Sostituisce la porta quando serve accesso diretto ai comandi.' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Tetto e fondo completamente asportabili', 'Porta a vetro, porta cieca, controporta o telaio girevole', ...COMUNI_VANT, FASTONE],
    personalizzazioni: COMUNI_PERS,
    affianca: ['slim', 'easy', 'compact'],
    video: ['quick', 'piastraQuick', 'din218q', 'din125q', 'pannello', 'ldin', 'scatolatoQuick', 'morsettiera'],
    img: 'quick', interno: 'quick-interno', gamma: 'quick-gamma',
  },
  {
    slug: 'slim', nome: 'Slim', ampere: 630, icw: '25 kA', ip: 'IP30–IP43', ipMax: 43, forma: 'Forma 1, 2a',
    divisione: 'civile-terziario-industriale', usi: ['civile', 'terziario', 'industriale'],
    sintesi: 'Armadi poco profondi, accessibili da ogni lato.',
    titolo: 'Togli il frontale. Lavori senza ostacoli.',
    descrizione: 'Il telaio frontale si smonta del tutto, in officina come in cantiere. Bastano 200 o 300 mm di profondità, e armadio e vano cavi restano moduli distinti da combinare come serve.',
    applicazioni: [APP_CIV, APP_TER, APP_IND],
    chiave: [['Corrente nominale', '630 A'], ['Icw per 1 s', '25 kA'], ['Protezione', 'IP30–IP43'], ['Profondità', 'da 200 mm']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [...UE400, ['Corrente nominale (In)', 'Fino a 630 A'], ['Corrente di breve durata per 1 s (Icw)', '25 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP43'], PORTE, ['Accessibilità', 'Frontale e laterale'], ['Esecuzione', 'Forma 1, Forma 2a'], ['Altezza pannelli', PANNELLI]] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Assemblata in lamiera saldata, spessore 15/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10 mm'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '680 (24 moduli), 880 (36)', '1410, 1610, 1810, 2010, 2210', '200, 300'],
      ['Con vano cavi interno', '880 (24 moduli)', '1410, 1610, 1810, 2010, 2210', '200, 300'],
      ['Con vano cavi', '680 + 300, 680 + 400 (24 moduli), 880 + 300 (36)', '1410, 1610, 1810, 2010, 2210', '200, 300'],
      ['Vano cavi', '300, 400', '1410, 1610, 1810, 2010, 2210', '200, 300'],
    ], nota: 'Misure in mm. Altezza utile: H − 210. Profondità utile: 125 con P 200, 218 con P 300.' },
    dettagli: [
      { img: 'slim-interno', titolo: 'Frontale asportabile', testo: 'I montanti si smontano velocemente, per cablare o fare manutenzione.' },
      { img: 'slim-d1', titolo: 'ModularDIN™', testo: 'I supporti tengono le guide alla quota giusta, sempre allineate.' },
      { img: 'slim-d3', titolo: 'Canaline al loro posto', testo: 'I sostegni per canaline orizzontali e verticali sono già inclusi.' },
      { img: 'slim-d4', titolo: 'Telaio solido', testo: 'Lamiera saldata da 15/10 mm, giunzioni pulite e chiusure a filo.' },
    ],
    configurazioni: { titolo: "Singolo, con vano, affiancato", voci: [
      { sigla: 'QS', nome: 'Armadio singolo', testo: 'Struttura assemblata in lamiera saldata da 15/10 mm.', img: 'slim-t1' },
      { sigla: 'QP', nome: 'Con vano cavi interno', testo: 'Lo spazio per cavi, morsettiera o sbarre è già dentro.', img: 'slim-t2' },
      { sigla: 'QR', nome: 'Con vano cavi integrato', testo: 'Vano affiancato per cavi, morsettiera o sistema sbarre.', img: 'slim-t3' },
      { sigla: 'QSV', nome: 'Vano cavi', testo: "Si affianca all'armadio singolo quando serve.", img: 'slim-t4' },
      { nome: 'Cornice a giorno IP30', testo: 'Prende il posto della porta a vetro.' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Montanti frontali smontabili anche in cantiere', ...COMUNI_VANT, FASTONE],
    personalizzazioni: COMUNI_PERS,
    affianca: ['quick', 'easy', 'compact'],
    video: ['slim', 'frontaleO', 'frontaleV', 'din218', 'din125', 'scatolato125', 'scatolato218', 'pannelloSlim', 'canala', 'sbarreVano', 'sbarreO', 'ldin'],
    img: 'slim', interno: 'slim-interno', gamma: 'slim-gamma',
  },
  {
    slug: 'easy', nome: 'Easy', ampere: 630, icw: '35 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Forma 1, 2a',
    divisione: 'civile-terziario-industriale', usi: ['terziario', 'industriale'],
    sintesi: 'La serie Easy 630 per terziario e industriale.',
    titolo: 'Tutto il frontale via, in un gesto.',
    descrizione: 'Easy 630 si apre completamente davanti e lascia lo spazio per cablare in fretta. Arriva a 46 moduli di larghezza, protegge fino a IP55 e ha superato il test sismico a 1 g.',
    applicazioni: [APP_TER, APP_IND],
    chiave: [['Corrente nominale', '630 A'], ['Icw per 1 s', '35 kA'], ['Protezione', 'IP30–IP55'], ['Larghezza', 'fino a 46 moduli']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [...UE400, ['Corrente nominale (In)', 'Fino a 630 A'], ['Corrente di breve durata per 1 s (Icw)', '35 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], PORTE, ['Accessibilità', 'Frontale, laterale e posteriore'], ['Esecuzione', 'Forma 1, Forma 2a'], ['Altezza pannelli', PANNELLI]] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Montanti in lamiera, spessore 15/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10 mm'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '625, 700 (24 moduli), 800 (34), 900 (36), 1000 (46)', '1800, 2000, 2200', '250, 400'],
      ['Con vano cavi affiancato', '625, 700, 800, 900 + vano da 300 o 400', '1800, 2000, 2200', '250, 400'],
      ['Con doppio vano cavi', '300 + 700 + 400 (24 moduli)', '1800, 2000, 2200', '250, 400'],
      ['Vano cavi', '300, 400', '1800, 2000, 2200', '250, 400'],
    ], nota: 'Misure in mm. Altezza utile: H − 200. Profondità utile: 125 con P 250, 218 con P 400.' },
    dettagli: [
      { img: 'easy-d1', titolo: 'ModularDIN™', testo: 'Gli interruttori modulari entrano sulla guida con un gesto.' },
      { img: 'easy-d3', titolo: 'Pannelli a cerniera', testo: 'Ogni pannello si apre per conto suo.' },
      { img: 'easy-d2', titolo: 'Scatolati di ogni marca', testo: 'Il supporto è predisposto per qualsiasi interruttore.' },
      { img: 'easy-d4', titolo: 'Base robusta', testo: 'Zoccolo in lamiera e basamento forato per fissare gli accessori.' },
    ],
    configurazioni: { titolo: 'Da singolo a doppio vano', voci: [
      { sigla: 'TE', nome: 'Armadio singolo', testo: 'Montanti in lamiera da 15/10 mm.', img: 'easy-t1' },
      { sigla: 'TC', nome: 'Con vano cavi', testo: 'Vano affiancato per cavi, morsettiera o sistema sbarre.', img: 'easy-t2' },
      { sigla: 'TCD', nome: 'Con doppio vano cavi', testo: 'Un vano per lato: cavi da una parte, sbarre dall\'altra.', img: 'easy-t3' },
      { sigla: 'VR', nome: 'Vano cavi', testo: "Affiancabile all'armadio singolo.", img: 'easy-t4' },
      { nome: 'Cornice a giorno IP30', testo: 'Prende il posto della porta a vetro.' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Montanti frontali smontabili anche in cantiere', 'Si affianca alla serie Automation', ...COMUNI_VANT, FASTONE],
    personalizzazioni: [...COMUNI_PERS, 'Collegamenti in treccia per scatolati da 160 a 630 A', 'Segregazione sbarre per forma 2b', 'Divisorio orizzontale per zona UPS o sezioni'],
    prove: ['B3020334', 'B3020337'],
    affianca: ['automation', 'quick', 'slim', 'compact'],
    video: ['easy250', 'easy400', 'frontaleEasy', 'fondo', 'din218', 'din125', 'scatolato125', 'scatolato218', 'canala', 'sbarreVano', 'sbarreO', 'pannello'],
    img: 'easy', interno: 'easy-interno', gamma: 'easy-gamma',
  },
  {
    slug: 'compact', nome: 'Compact', ampere: 1600, icw: '70 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Forma 1, 2a, 2b, 3a',
    divisione: 'civile-terziario-industriale', usi: ['terziario', 'industriale'],
    sintesi: 'Versatile e robusto, per industriale e terziario.',
    titolo: 'Un armadio, tutti i modi di cablare.',
    descrizione: 'Piastra, telaio interno, controporta o telaio girevole: Compact si adatta a come lavori. I montanti da 20/10 mm lo rendono robusto, gli accessori comuni alle altre serie lo rendono veloce.',
    applicazioni: [APP_IND, APP_TER],
    chiave: [['Corrente nominale', '1600 A'], ['Icw per 1 s', '70 kA'], ['Protezione', 'IP30–IP55'], ['Test sismico', '1 g']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [...UE400, ['Corrente nominale (In)', 'Fino a 1600 A'], ['Corrente di breve durata per 1 s (Icw)', '70 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], PORTE, ['Accessibilità', 'Frontale, laterale e posteriore'], ['Esecuzione', 'Forma 1, 2a, 2b, 3a'], ['Altezza pannelli', PANNELLI]] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Lamiera decapata, spessore 15/10 e 20/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10, 20/10 e 25/10 mm'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '625, 700 (24 moduli), 800 (34), 900 (36), 1000 (46)', '1800, 2000, 2200', '250, 400, 500, 625'],
      ['Con vano cavi affiancato', '625, 700, 800, 900 + vano da 300 o 400', '1800, 2000, 2200', '250, 400, 500, 625'],
      ['Con doppio vano cavi', '300 + 700 + 400 (24 moduli)', '1800, 2000, 2200', '400, 625'],
      ['Vano cavi', '300, 400', '1800, 2000, 2200', '250, 400, 500, 625'],
    ], nota: 'Misure in mm. Altezza utile: H − 200. Profondità utile: 125 con P 250, 218 con P da 400.' },
    dettagli: [
      { img: 'compact-d2', titolo: 'Cablaggio ordinato', testo: 'Guide, canaline e supporti compongono una struttura che si monta sul banco.' },
      { img: 'compact-interno', titolo: 'Sbarre nel vano', testo: 'Il sistema Smart-Energy scende verticale su isolatori certificati.' },
      { img: 'compact-d1', titolo: 'Porta e controporta', testo: 'Il vetro protegge, la controporta porta strumenti e comandi.' },
      { img: 'compact-d4', titolo: 'Interruttori scatolati', testo: 'Il kit supporto e portina è predisposto per qualsiasi modello.' },
    ],
    configurazioni: { titolo: 'Fino a due vani cavi', voci: [
      { sigla: 'FV', nome: 'Armadio singolo', testo: 'Montanti in lamiera da 20/10 mm.', img: 'compact-t1' },
      { sigla: 'FC', nome: 'Con vano cavi', testo: 'Vano affiancato per cavi, morsettiera o sistema sbarre.', img: 'compact-t2' },
      { sigla: 'FCD', nome: 'Con doppio vano cavi', testo: 'Un vano su ciascun lato.', img: 'compact-t3' },
      { sigla: 'WA', nome: 'Vano cavi', testo: "Affiancabile all'armadio singolo.", img: 'compact-t4' },
      { nome: 'Cornice a giorno IP30', testo: 'Prende il posto della porta a vetro.', img: 'compact-t5' },
    ] },
    vantaggi: ['Montanti frontali smontabili anche in cantiere', 'Larghezza fino a 46 moduli', 'Si affianca alla serie Automation', ...COMUNI_VANT, FASTONE],
    personalizzazioni: [...COMUNI_PERS, 'Collegamenti in treccia per interruttori scatolati', 'Segregazione sbarre per forma 2b', 'Divisorio orizzontale per zona UPS o sezioni'],
    prove: ['B3020327', 'B0011835', 'B4030377', 'A9028006'],
    affianca: ['automation', 'quick', 'slim', 'easy'],
    video: ['compact', 'din218q', 'din218', 'pannello', 'scatolato218', 'canala', 'sbarreVano', 'sbarreO', 'morsettiera', 'ldin'],
    img: 'compact', interno: 'compact-interno', gamma: 'compact-gamma',
    novita: { titolo: 'Compact Pro arriva a 4000 A.', testo: "La nuova serie CMPT-Pro concentra più potenza nello stesso ingombro: vano barre dedicato con accesso frontale, nuovo isolatore inclinato trifase più neutro e vano per l'arrivo linea.", dati: [['Corrente nominale', '4000 A'], ['Icw per 1 s', '105 kA'], ['Protezione', 'IP30–IP55'], ['Profondità', '625, 800 mm']], doc: 'compact-pro-depliant' },
  },
  {
    slug: 'pw-tech', nome: 'PW-Tech', ampere: 6300, icw: '150 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Da Forma 1 a 4b',
    divisione: 'distribuzione', usi: ['distribuzione', 'industriale'],
    sintesi: 'Power Center per la distribuzione primaria di energia.',
    titolo: 'La potenza ha bisogno di una struttura.',
    descrizione: 'PW-Tech è dedicato alla distribuzione primaria. Qualsiasi cablaggio, accessibilità davanti o dietro, ogni forma di segregazione dalla 1 alla 4b, con sistemi sbarre certificati per tutti gli interruttori sul mercato.',
    applicazioni: [
      { titolo: 'Distribuzione primaria', testo: 'La distribuzione principale di energia in bassa tensione.' },
      { titolo: 'Grandi impianti', testo: 'Correnti fino a 6300 A, corto circuito fino a 150 kA per 1 s.' },
      { titolo: 'Quadri misti', testo: 'Si affianca ad Automation, MC-Cub e ME-Cub in un unico fronte.' },
    ],
    chiave: [['Corrente nominale', '6300 A'], ['Icw per 1 s', '150 kA'], ['Protezione', 'IP30–IP55'], ['Segregazione', 'Forma 1–4b']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [['Tensione nominale di isolamento (Ui)', '1000 V'], ['Tensione nominale di impiego (Ue)', '690 V'], ['Tensione nominale di tenuta a impulso (Uimp)', '8 / 12 kV'], ['Frequenza nominale (fn)', '50 / 60 Hz'], ['Corrente nominale (In)', 'Fino a 6300 A'], ['Corrente di breve durata per 1 s (Icw)', '150 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], PORTE, ['Accessibilità', 'Frontale, laterale e posteriore'], ['Esecuzione', 'Forma 1, 2a, 2b, 3a, 3b, 4a, 4b'], ['Altezza pannelli', PANNELLI_PLUS]] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Lamiera decapata, spessore 15/10 e 20/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10, 20/10 e 25/10 mm'], ['Barre Alubar', 'Stagnate, a richiesta nichelate o argentate'], ['Barre in rame', 'Senza trattamento, a richiesta stagnate, nichelate o argentate'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '625, 700 (24 moduli), 800 (34), 1000 (46), 1200 (54), 1400 (62)', '2000, 2200, 2400', '500, 625, 800, 1000, 1200, 1400, 1550'],
      ['Con vano cavi', '625, 700, 800 + vano da 300 o 400', '2000, 2200, 2400', '500, 625, 800, 1000, 1200, 1400, 1550'],
      ['Vano cavi', '300, 400', '2000, 2200, 2400', '500, 625, 800, 1000, 1200, 1400, 1550'],
      ['Armadio bifronte', 'A richiesta', 'A richiesta', 'A richiesta'],
    ], nota: 'Misure in mm. Altezza utile: H − 200.' },
    dettagli: [
      { img: 'pw-tech-d1', titolo: 'Rame tradizionale', testo: 'Collegamenti interruttori da 160 a 6300 A, sagomati sul progetto.' },
      { img: 'pw-tech-d2', titolo: 'Alluminio Alubar', testo: 'Barre in alluminio stagnato, sagomate per interruttori e condotti sbarre.' },
      { img: 'pw-tech-d4', titolo: 'Smart-Energy Plus', testo: 'Sbarre universali su isolatori certificati, senza forature.' },
      { img: 'pw-tech-d3', titolo: 'Portine già forate', testo: 'Pannello e supporto arrivano predisposti per il tuo interruttore.' },
    ],
    configurazioni: { titolo: 'Accesso da dove serve', voci: [
      { nome: 'Accessibilità posteriore', testo: 'Scomparti fino alla forma 4b. Sbarre verticali e orizzontali nella zona posteriore.', img: 'pw-tech-t1' },
      { nome: 'Accessibilità frontale', testo: 'Scomparti fino alla forma 4a. Sbarre verticali di lato, orizzontali in alto.', img: 'pw-tech-t2' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Barre e carpenteria dalla forma 1 alla forma 4', "Esecuzione a tenuta d'arco interno su richiesta", 'Zoccolo con flange rinforzate per la movimentazione su rulli', 'Canalina già predisposta per il passaggio cavi verticale', 'Sistemi sbarre certificati IPH Berlino e CESI Milano', FASTONE],
    personalizzazioni: ['Progettazione dallo schema elettrico al fronte quadro', 'Verniciature e forature particolari in tempi rapidi', 'Isolatori certificati già posizionati', 'Sistema sbarre Smart-Energy Plus o rame tradizionale', 'Prolungamento codoli da 160 a 6300 A', 'Collegamento blindo sbarre'],
    prove: ['A6018747', 'B5014994', 'B3020327', '98/010850'],
    affianca: ['automation', 'me-cub', 'mc-cub', 'pw-green'],
    video: ['pwtechGenerale', 'pwtech', 'pwtechSmart', 'sismico'],
    img: 'pw-tech', interno: 'pw-tech-d1', gamma: 'pw-tech-gamma',
  },
  {
    slug: 'pw-green', nome: 'PW-Green', ampere: 6300, icw: '105 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Da Forma 1 a 4b',
    divisione: 'distribuzione', usi: ['distribuzione', 'rinnovabili'],
    sintesi: 'Quadri fusibilati per energia da fonti rinnovabili, fino a 1000 V.',
    titolo: "L'energia pulita passa da qui.",
    descrizione: "PW-Green contiene i sezionatori fusibilati e distribuisce in bassa tensione l'energia prodotta da fonti rinnovabili, fino a 1000 V. Protezione e controllo, con la stessa struttura di PW-Tech.",
    applicazioni: [
      { titolo: 'Fotovoltaico', testo: "Distribuzione in bassa tensione dell'energia prodotta dagli impianti." },
      { titolo: 'Eolico', testo: 'Protezione e controllo nelle reti di distribuzione.' },
      { titolo: 'Idroelettrico', testo: 'Quadri fusibilati fino a 1000 V e 6300 A.' },
    ],
    chiave: [['Tensione di impiego', '1000 V'], ['Corrente nominale', '6300 A'], ['Icw per 1 s', 'fino a 105 kA'], ['Protezione', 'IP30–IP55']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [['Tensione nominale di isolamento (Ui)', '1000 V'], ['Tensione nominale di impiego (Ue)', '1000 V'], ['Tensione nominale di tenuta a impulso (Uimp)', 'Fino a 12 kV'], ['Frequenza nominale (fn)', '50 / 60 Hz'], ['Corrente nominale (In)', 'Fino a 6300 A'], ['Corrente di breve durata per 1 s (Icw)', 'Fino a 105 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], PORTE, ['Accessibilità', 'Frontale, laterale e posteriore'], ['Esecuzione', 'Forma 1, 2a, 2b, 3a, 3b, 4a, 4b'], ['Altezza pannelli', PANNELLI_PLUS]] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Lamiera decapata, spessore 15/10 e 20/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10, 20/10 e 25/10 mm'], ['Barre Alubar', 'Stagnate, a richiesta nichelate o argentate'], ['Barre in rame', 'Senza trattamento, a richiesta stagnate, nichelate o argentate'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '625, 700 (24 moduli), 800 (34), 1000 (46), 1200 (54), 1400 (62)', '2000, 2200, 2400', '500, 625, 800, 1000, 1200, 1400, 1550'],
      ['Con vano cavi', '625, 700, 800 + vano da 300 o 400', '2000, 2200, 2400', '500, 625, 800, 1000, 1200, 1400, 1550'],
      ['Vano cavi', '300, 400', '2000, 2200, 2400', '500, 625, 800, 1000, 1200, 1400, 1550'],
      ['Armadio bifronte', 'A richiesta', 'A richiesta', 'A richiesta'],
    ], nota: 'Misure in mm. Altezza utile: H − 200.' },
    dettagli: [
      { img: 'pw-green-interno', titolo: 'Condotto sbarre dedicato', testo: "L'allacciamento dei fusibilati ha un percorso tutto suo." },
      { img: 'pw-green-t1', titolo: 'Fusibilati multimarca', testo: 'Lo scomparto accoglie apparecchi ABB, Schneider, Siemens e altri.' },
      { img: 'pw-green-d4', titolo: 'Presentato a Key Energy', testo: 'PW-Green in mostra a Rimini, alla fiera della transizione energetica.' },
      { img: 'pw-green-t2', titolo: 'Vetro temperato', testo: 'Con la porta trasparente la protezione sale a IP55.' },
    ],
    configurazioni: { titolo: 'A giorno o sotto vetro', voci: [
      { nome: 'A giorno IP30', testo: 'Scomparti con fusibilati posizionati su porte a giorno.', img: 'pw-green-t1' },
      { nome: 'Con porta a vetro IP55', testo: 'Fusibilati su porte interne, protetti da una porta esterna a vetro.', img: 'pw-green-t2' },
      { nome: 'Accessibilità frontale o posteriore', testo: "Carpenteria e barre si predispongono da entrambi i lati dell'armadio.", img: 'pw-green-interno' },
    ] },
    vantaggi: ['Fornito completamente montato', "Stessa linea estetica di tutta la gamma Lafer", 'Portina già forata e supporto per interruttore', "Esecuzione a tenuta d'arco interno su richiesta", 'Canalina predisposta per il passaggio cavi verticale', 'Sistemi sbarre certificati IPH Berlino e CESI Milano'],
    personalizzazioni: ['Progettazione dallo schema elettrico al fronte quadro', 'Verniciature e forature particolari', 'Isolatori certificati già posizionati', 'Sistema sbarre Smart-Energy Plus o rame tradizionale', 'Collegamenti interruttori da 160 a 6300 A in alluminio o rame', 'Collegamento blindo sbarre'],
    affianca: ['pw-tech', 'automation', 'me-cub', 'mc-cub'],
    img: 'pw-green', interno: 'pw-green-interno', gamma: 'pw-green-gamma',
  },
  {
    slug: 'automation', nome: 'Automation', ampere: 4000, icw: '75 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Forma 1, 2',
    divisione: 'automazione', usi: ['automazione', 'industriale'],
    sintesi: "Armadi robusti e personalizzabili per l'automazione.",
    titolo: 'La piastra entra. Il quadro è pronto.',
    descrizione: "Si cabla fuori e si inserisce già finita, di fronte o di lato. Automation nasce per l'automazione industriale e porta le sbarre che servono: Smart-Energy Basic, Smart-Energy Plus o rame tradizionale.",
    applicazioni: [
      { titolo: 'Automazione industriale', testo: 'Nato per soddisfare tutte le esigenze del settore.' },
      { titolo: 'Quadri con sbarre a bordo', testo: 'Smart-Energy Basic, Plus o rame, anche sottotetto.' },
      { titolo: 'Quadri combinati', testo: 'Si affianca a PW-Tech, MC-Cub, ME-Cub e Lafer@ck.' },
    ],
    chiave: [['Corrente nominale', '4000 A'], ['Icw per 1 s', '75 kA'], ['Protezione', 'IP30–IP55'], ['Test sismico', '1 g']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [...UE400, ['Corrente nominale (In)', 'Fino a 4000 A'], ['Corrente di breve durata per 1 s (Icw)', '75 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], ['Resistenza agli urti', 'IK10 porta cieca, IK09 porta a vetro (Attic Power)'], ['Accessibilità', 'Frontale, laterale e posteriore'], ['Esecuzione', 'Forma 1 standard, Forma 2 Attic Power']] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Lamiera decapata, spessore 15/10 e 20/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10, 20/10 e 25/10 mm'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '625, 700, 800, 900, 1000', '1800, 2000, 2200', '400, 500, 625, 800, 1000'],
      ['Con porta a battente', '1000, 1200, 1400, 1600', '1800, 2000, 2200', '400, 500, 625, 800, 1000'],
      ['Vano cavi', '300, 400', '1800, 2000, 2200', '400, 500, 625, 800, 1000'],
      ['Attic Power', 'Come standard', '1800, 2000, 2200, di cui 200/250 per le barre', '400, 500, 625, 800, 1000'],
    ], nota: 'Misure in mm. Altezza utile: H − 200 nella versione standard. Profondità utile: P − 100.' },
    dettagli: [
      { img: 'automation-d4', titolo: 'Piastra a inserimento', testo: 'Entra di fronte o di lato, anche a sezioni parziali.' },
      { img: 'automation-d1', titolo: 'Attic Power', testo: 'Le sbarre stanno sottotetto, segregate, e lasciano libero il quadro.' },
      { img: 'automation-d2', titolo: 'Anche in rame', testo: 'Gli isolatori accolgono barre tradizionali o profili Smart-Energy.' },
      { img: 'automation-d3', titolo: 'Forature su misura', testo: 'La porta arriva già lavorata per i tuoi comandi.' },
    ],
    configurazioni: { titolo: 'Standard o Attic Power', voci: [
      { sigla: 'PN', nome: 'Armadio singolo', testo: 'Montanti da 20/10 mm e porta cieca.', img: 'automation-t1' },
      { sigla: 'PB', nome: 'Con porta a battente', testo: 'Due ante, per quadri fino a 1600 mm di larghezza.', img: 'automation-t2' },
      { nome: 'Attic Power IP30', testo: 'Sbarre sottotetto con segregazioni e porta frontale cieca.', img: 'automation-t3' },
      { nome: 'Attic Power IP55', testo: 'Sbarre sottotetto con segregazioni, porta a vetro e controporta in lamiera.', img: 'automation-t4' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Piastra frontale, laterale o parziale', 'Porta a vetro o porta cieca', 'Si affianca a PW-Tech, MC-Cub, ME-Cub e Lafer@ck', 'Si progetta con il configuratore Fast-One'],
    personalizzazioni: ['Verniciature particolari in tempi rapidi', 'Forature personalizzate in tempi rapidi', 'Sistemi sbarre certificati e segregazioni per forma 2'],
    prove: ['B3020327'],
    affianca: ['pw-tech', 'me-cub', 'mc-cub', 'laferack'],
    video: ['morsettiera'],
    img: 'automation', interno: 'automation-t4', gamma: 'automation-gamma',
  },
  {
    slug: 'laferack', nome: 'Lafer@ck', ampere: null, icw: null, ip: 'IP30–IP55', ipMax: 55, forma: null,
    divisione: 'information-technology', usi: ['it'],
    sintesi: 'Armadi e armadietti rack per server e reti LAN.',
    titolo: 'I dati meritano la stessa solidità.',
    descrizione: "Dallo switch al server aziendale: gli armadietti ospitano le apparecchiature leggere, gli armadi quelle più robuste. Il cablaggio è rapido e la gamma di accessori è ampia.",
    applicazioni: [
      { titolo: 'Reti LAN', testo: 'Armadietti per switch e apparecchiature leggere.' },
      { titolo: 'Sale server', testo: 'Armadi per server aziendali e apparecchiature pesanti.' },
      { titolo: 'Telecomunicazioni', testo: 'Infrastrutture informatiche e di telecomunicazione.' },
    ],
    chiave: [['Unità rack', 'da 9 a 44'], ['Telaio girevole', '135°'], ['Protezione', 'IP30–IP55'], ['Profondità', 'fino a 1200 mm']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [['Tensione nominale di isolamento (Ui)', '690 V'], ['Tensione nominale di impiego (Ue)', '400 V'], ['Frequenza nominale (fn)', '50 / 60 Hz']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], PORTE, ['Accessibilità', 'Frontale, laterale e posteriore']] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Lamiera decapata, spessore 15/10 mm (12/10 per gli armadietti)'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10 mm'], ['Accessori interni', 'RAL 9005 G nero goffrato'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadietto', '620', '460 (9 unità), 660 (13), 860 (18), 1060 (22), 1260 (27), 1460 (31)', '295'],
      ['Armadietto aperto', '620', '460 (9 unità), 660 (13), 860 (18), 1060 (22)', '500'],
      ['Armadio rack fisso', '625, 800', '1400 (26 unità), 1600 (31), 1800 (35), 2000 (40), 2200 (44)', '625, 800, 1000, 1200'],
      ['Armadio rack girevole', '625, 800', '2000 (37 unità), 2200 (42)', '625, 800, 1000, 1200'],
    ], nota: 'Misure in mm.' },
    dettagli: [
      { img: 'laferack-d1', titolo: 'Cassetti e passacavi', testo: 'Accessori in nero goffrato per tenere i cavi in ordine.' },
      { img: 'laferack-d2', titolo: 'Pannelli numerati', testo: 'Ogni posizione è marcata sulla lamiera, per ritrovarla subito.' },
      { img: 'laferack-d3', titolo: 'Mensole forate', testo: "L'aria circola attorno alle apparecchiature." },
      { img: 'laferack-d4', titolo: 'Tetto predisposto', testo: 'Griglia di ventilazione e aperture già tracciate nella lamiera.' },
    ],
    configurazioni: { titolo: 'A parete o a pavimento', voci: [
      { sigla: 'LQ', nome: 'Armadietto singolo', testo: 'Monoblocco in lamiera saldata da 12/10 mm.', img: 'laferack-t1' },
      { sigla: 'LQA', nome: 'Armadietto aperto', testo: 'Pannelli laterali asportabili.', img: 'laferack-t2' },
      { sigla: 'LTF', nome: 'Rack fisso', testo: 'Profili laterali di sostegno, montanti da 15/10 mm.', img: 'laferack-t3' },
      { sigla: 'LTG', nome: 'Rack girevole', testo: 'Il telaio si apre a 135° e libera il retro delle apparecchiature.', img: 'laferack-t4' },
      { nome: 'Cornice a giorno IP30', testo: 'Prende il posto della porta.' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Telaio frontale completamente asportabile', 'Affiancabile lateralmente', 'Consegna da magazzino in 24/48 ore', 'Sistema di messa a terra brevettato'],
    personalizzazioni: ['Verniciature particolari in tempi rapidi', 'Forature personalizzate in tempi rapidi', 'Versione in acciaio inox a richiesta'],
    affianca: ['automation'],
    img: 'laferack', interno: 'laferack-interno', gamma: 'laferack-gamma',
  },
  {
    slug: 'me-cub', nome: 'ME-Cub', ampere: 6300, icw: '105 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Forma 3b, 4b',
    divisione: 'motor-control-center', usi: ['motori', 'industriale'],
    sintesi: 'Motor Control Center a cassetti estraibili.',
    titolo: 'Un cassetto per ogni motore.',
    descrizione: "ME-Cub 2.0 è dedicato all'avviamento e al controllo motori. Ogni utenza sta in un cassetto estraibile, con sezionatore a vuoto SwitchLAF™ interbloccato con apparecchiature di qualsiasi marca.",
    applicazioni: [
      { titolo: 'Avviamento motori', testo: 'Cassetti per partenze motore da 7,5 a 200 kW.' },
      { titolo: 'Controllo di processo', testo: 'Dove contano sicurezza e continuità operativa.' },
      { titolo: 'Partenze linea', testo: 'Cassetti ½ Feeder da 16 a 100 A.' },
    ],
    chiave: [['Barre principali', '6300 A'], ['Icw per 1 s', '105 kA'], ['Arco interno', '70 kA, 300 ms'], ['Segregazione', 'Forma 3b, 4b']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [['Tensione nominale di isolamento (Ui)', '1000 V'], ['Tensione nominale di impiego (Ue)', '690 V'], ['Tensione nominale di tenuta a impulso (Uimp)', '6 / 8 / 12 kV'], ['Frequenza nominale (fn)', '50 / 60 Hz'], ['Barre principali (In)', 'Fino a 6300 A'], ['Barre di distribuzione (In)', '400, 630, 800 A'], ['Corrente di breve durata per 1 s (Icw)', '105 kA'], ['Tenuta arco interno', '70 kA per 300 ms'], ['Pinze cassetti', '160, 320 A'], ['Connettori contatti ausiliari', '10, 16 A'], ['Contatti ausiliari', '6, 16, 24, 42, 48']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], PORTE, ['Accessibilità', 'Frontale, laterale e posteriore'], ['Esecuzione', 'Forma 3b, Forma 4b'], ['Altezza cassetti', '150, 200, 250, 300, 350, 400, 450, 500, 600 mm']] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Lamiera decapata, spessore 15/10 e 20/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10 e 20/10 mm'], ['Sistema sbarre', 'Isolate, argentate o stagnate'], ['Verniciatura standard', 'RAL 7035 B grigio chiaro bucciato'], ['A richiesta', 'Colori scala RAL e acciaio inox'], ['Interruttori di posizione', 'A richiesta: Test, Sezionato/Servizio, Inserito/Estratto, Inserito/Estratto remoto']] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '625, 700 (24 moduli)', '2000, 2200, 2400', '625, 800, 1000, 1200, 1400, 1600'],
      ['Con vano cavi', '625, 700 + vano da 300 o 400', '2000, 2200, 2400', '625, 800, 1000, 1200, 1400, 1600'],
      ['Multiswitch', '1000 + 300, 1000 + 400 (44 moduli)', '2000, 2200, 2400', '625, 800, 1000, 1200, 1400, 1600'],
      ['Armadio bifronte', 'A richiesta', 'A richiesta', 'A richiesta'],
    ], nota: 'Misure in mm. Altezza utile: H − 200.' },
    dettagli: [
      { img: 'cassetto-comando', titolo: 'SwitchLAF™', testo: 'Un comando solo per inserire, provare e sezionare, con lo stato sempre visibile.' },
      { img: 'me-cub-d2', titolo: 'Cassetto estraibile', testo: 'Il pannello frontale si personalizza con pulsanti e strumenti.' },
      { img: 'me-cub-d3', titolo: 'Connessioni pronte', testo: 'Pinze di potenza e connettore ausiliari stanno sulla piastra posteriore.' },
      { img: 'me-cub-d4', titolo: 'Sbarre segregate', testo: 'Le barre verticali scendono in un condotto protetto.' },
    ],
    configurazioni: { titolo: 'Tre cassetti, tre armadi', voci: [
      { sigla: 'UNIT', nome: 'Partenza motore', testo: 'Da 18,5 a 200 kW, tripolare o quadripolare. IP30, IP42, IP55.', img: 'me-cub-c1' },
      { sigla: '½ UNIT', nome: 'Partenza motore', testo: 'Da 7,5 a 22 kW, tripolare o quadripolare. IP30, IP42, IP55.', img: 'me-cub-c2' },
      { sigla: '½ FEEDER', nome: 'Partenza linea', testo: 'Da 16 a 100 A, tripolare o quadripolare. IP30, IP42, IP55.', img: 'me-cub-c3' },
      { nome: 'Armadio con vano cavi', testo: 'Per cassetti UNIT, ½ UNIT, ½ FEEDER estraibili e cassetti fissi.', img: 'me-cub-t1' },
      { nome: 'Armadio Multiswitch', testo: 'Per cassetti ½ UNIT e ½ FEEDER estraibili.', img: 'me-cub-t2' },
      { nome: 'Con porta a vetro', testo: "La porta porta l'armadio fino a IP55.", img: 'me-cub-t3' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Sezionatore interbloccato con apparecchiature di qualsiasi marca', 'Accessibilità anteriore e posteriore', "Esecuzione a tenuta d'arco interno su richiesta", 'Si affianca ad Automation, PW-Tech e MC-Cub', 'Sistemi sbarre certificati IPH Berlino', FASTONE],
    personalizzazioni: ['Progettazione dallo schema elettrico al fronte quadro', 'Verniciature e forature particolari in tempi rapidi', 'Isolatori certificati già posizionati', 'Sistema sbarre Smart-Energy o rame tradizionale'],
    prove: ['B0009515', 'B7001848', 'B3020295', 'B0007840'],
    affianca: ['mc-cub', 'pw-tech', 'automation'],
    video: ['mecub', 'switchlaf', 'switchfeed', 'pmcc'],
    img: 'me-cub', interno: 'me-cub-interno', gamma: 'me-cub-gamma',
  },
  {
    slug: 'mc-cub', nome: 'MC-Cub', ampere: 6300, icw: '70 kA', ip: 'IP30–IP55', ipMax: 55, forma: 'Forma 3b, 4a',
    divisione: 'motor-control-center', usi: ['motori', 'industriale'],
    sintesi: 'Motor Control Center a cassetti fissi.',
    titolo: 'Ogni utenza nel suo cubicolo.',
    descrizione: "Cubicoli completi e segregati, ognuno con pannello a cerniera e piastra di cablaggio. MC-Cub è dedicato all'avviamento e al controllo motori, con le barre dove preferisci: dietro, di lato o in un tunnel.",
    applicazioni: [
      { titolo: 'Avviamento motori', testo: 'Una utenza per cubicolo, segregata dalle altre.' },
      { titolo: 'Controllo motori', testo: 'Quadri di processo con cassetti fissi.' },
      { titolo: 'Quadri misti', testo: 'Si affianca ad Automation, PW-Tech e ME-Cub.' },
    ],
    chiave: [['Corrente nominale', '6300 A'], ['Icw per 1 s', '70 kA'], ['Segregazione', 'Forma 3b, 4a'], ['Test sismico', '1 g']],
    specifiche: [
      { gruppo: 'Dati elettrici', righe: [['Tensione nominale di isolamento (Ui)', '1000 V'], ['Tensione nominale di impiego (Ue)', '690 V'], ['Tensione nominale di tenuta a impulso (Uimp)', '6 / 8 / 12 kV'], ['Frequenza nominale (fn)', '50 / 60 Hz'], ['Corrente nominale (In)', 'Fino a 6300 A'], ['Corrente di breve durata per 1 s (Icw)', '70 kA']] },
      { gruppo: 'Protezione e struttura', righe: [['Grado di protezione interno', 'Fino a IP2X'], ['Grado di protezione esterno', 'Da IP30 a IP55'], PORTE, ['Accessibilità', 'Frontale, laterale e posteriore'], ['Esecuzione', 'Forma 3b, Forma 4a'], ['Altezza pannelli', PANNELLI_PLUS]] },
      { gruppo: 'Materiali e finitura', righe: [['Struttura', 'Lamiera decapata, spessore 15/10 e 20/10 mm'], ['Accessori', 'Lamiera Aluzinc®, spessore 15/10 e 20/10 mm'], ...VERN] },
    ],
    dimensioni: { colonne: ['Versione', 'Larghezza', 'Altezza', 'Profondità'], righe: [
      ['Armadio singolo', '625, 700, 800, 1000', '2000, 2200, 2400', '400, 500, 625, 800, 1000, 1200'],
      ['Con vano cavi', '625, 700, 800 + vano da 300 o 400', '2000, 2200, 2400', '400, 500, 625, 800, 1000, 1200'],
      ['Vano cavi', '300, 400', '2000, 2200, 2400', '400, 500, 625, 800, 1000, 1200'],
      ['Armadio bifronte', 'A richiesta', 'A richiesta', 'A richiesta'],
    ], nota: 'Misure in mm. Altezza utile: H − 400. Profondità utile: 300 o 400.' },
    dettagli: [
      { img: 'mc-cub-interno', titolo: 'Barre posteriori', testo: 'Il sistema in rame corre dietro i cubicoli, verticale e orizzontale.' },
      { img: 'mc-cub-d3', titolo: 'Smart-Energy', testo: "I profili in alluminio si posano sull'isolatore inclinato, senza forature." },
      { img: 'mc-cub-d2', titolo: 'Barre in alto', testo: 'Gli isolatori reggono le barre orizzontali nella zona superiore.' },
      { img: 'mc-cub-d4', titolo: 'Derivazioni isolate', testo: 'I collegamenti scendono verso le utenze già protetti.' },
    ],
    configurazioni: { titolo: 'Dove mettere le barre', intro: 'Tutte le versioni sono a scomparti, segregate in forma 3b.', voci: [
      { nome: 'Barre posteriori', testo: 'Sbarre verticali e orizzontali nella zona posteriore.', img: 'mc-cub-t1' },
      { nome: 'Barre laterali', testo: 'Sbarre verticali di lato, orizzontali in alto.', img: 'mc-cub-t2' },
      { nome: 'Posteriori con tunnel', testo: 'Sbarre verticali dietro, orizzontali in alto.', img: 'mc-cub-t3' },
      { nome: 'Bifronte', testo: 'Utenze su entrambi i lati, sbarre orizzontali in alto.', img: 'mc-cub-t4' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Portina già forata e supporto per interruttore', 'Modifiche gestite anche durante lo sviluppo dell\'ordine', "Esecuzione a tenuta d'arco interno su richiesta", 'Zoccolo con flange rinforzate per la movimentazione su rulli', 'Sistemi sbarre certificati IPH Berlino', FASTONE],
    personalizzazioni: ['Progettazione dallo schema elettrico al fronte quadro', 'Verniciature e forature particolari in tempi rapidi', 'Isolatori certificati già posizionati', 'Smart-Energy Plus, Smart-Energy Copper o rame tradizionale', 'Collegamenti e prolungamento codoli da 160 a 6300 A'],
    prove: ['B3020295', 'B7001848', 'B3020325'],
    affianca: ['me-cub', 'pw-tech', 'automation'],
    img: 'mc-cub', interno: 'mc-cub-interno', gamma: 'mc-cub-gamma',
  },
  {
    slug: 'smart-energy', nome: 'Smart-Energy', ampere: 6300, icw: '105 kA', ip: '', ipMax: 0, forma: null,
    divisione: 'sistemi-sbarre', usi: ['sbarre', 'distribuzione'],
    sintesi: 'Sistemi sbarre universali in alluminio e in rame.',
    titolo: 'Nessuna foratura. Solo connessioni.',
    descrizione: 'I profili hanno una cava: la vite con testa a martello entra, ruota e blocca. Smart-Energy porta fino a 6300 A in alluminio o in rame, nei quadri Lafer e in quelli di altre marche.',
    applicazioni: [
      { titolo: 'Vano cavi', testo: "Barre verticali su isolatore inclinato o lineare, di fianco all'armadio." },
      { titolo: 'Zona posteriore', testo: 'Distribuzione dietro le apparecchiature, con accesso dal retro.' },
      { titolo: 'Zona superiore', testo: 'Barre orizzontali sopra il quadro, per collegare più armadi.' },
    ],
    chiave: [['Corrente nominale', 'fino a 6300 A'], ['Corto circuito (Icc)', '105 kA'], ['Risparmio sul rame', 'fino al 30%'], ['Isolatori', 'PA6, classe V0']],
    specifiche: [
      { gruppo: 'Smart-Energy Basic', righe: [['Materiale', 'Alluminio anodizzato, contatto in nichel applicato a cold spray'], ['Corrente nominale', 'Fino a 1600 A'], ['Corto circuito (Icc)', '70 kA'], ['Profili', 'BA6 630 A, BA8 800 A, BA12 1250 A, BA16 1600 A'], ['Lunghezze', '1534, 1734, 2325 mm']] },
      { gruppo: 'Smart-Energy Plus', righe: [['Materiale', 'Alluminio anodizzato, contatto in nichel applicato a cold spray'], ['Corrente nominale', 'Da 1000 a 6300 A'], ['Corto circuito (Icc)', '105 kA'], ['Profili', 'BA10P, BA12P, BA16P, BA20P, BA25P, BA32P, BA40P, BA50P, BA63P'], ['Lunghezze', '1830, 2390 mm']] },
      { gruppo: 'Smart-Energy Copper', righe: [['Materiale', 'Rame con doppia cava, a richiesta isolato, stagnato o nichelato'], ['Corrente nominale', 'Da 800 a 6300 A'], ['Corto circuito (Icc)', '105 kA'], ['Profili', 'BR8P, BR12P, BR16P, BR20P, BR25P, BR32P, BR40P, BR50P'], ['Lunghezze', '1830, 2030, 2325 mm']] },
      { gruppo: 'Alubar', righe: [['Materiale', 'Alluminio stagnato, a richiesta nichelato o argentato'], ['Corrente nominale', 'Da 250 a 6300 A'], ['Impiego', 'Sagomabile, per condotti sbarre e interruttori']] },
      { gruppo: 'Isolatori porta barre', righe: [['Materiale', 'Poliammide PA6 autoestinguente'], ['Classe', 'V0 secondo IEC 60695-11-10'], ['Posizioni', 'Vano cavi, zona posteriore, zona superiore']] },
    ],
    dettagli: [
      { img: 'smart-d3', titolo: 'Isolatore inclinato', testo: 'Regge le barre nel vano cavi, sfalsate tra loro.' },
      { img: 'smart-d1', titolo: 'Connessioni Alubar', testo: "Alluminio stagnato e sagomato, dall'interruttore al sistema sbarre." },
      { img: 'smart-d2', titolo: 'Cava protetta', testo: "L'otturatore in plastica completa la protezione della barra isolata." },
      { img: 'smart-d4', titolo: 'Porta barre modulare', testo: 'Il telaio isolante si compone in altezza e in larghezza.' },
    ],
    configurazioni: { titolo: 'Una barra dedicata a ogni potenza', voci: [
      { sigla: 'Basic', nome: 'Alluminio fino a 1600 A', testo: 'Rapido ed economico. Sistema fino a 70 kA.', img: 'smart-basic' },
      { sigla: 'Plus', nome: 'Alluminio fino a 6300 A', testo: 'Il primo profilo in alluminio anodizzato con contatto in nichel fino a 6300 A.', img: 'smart-plus' },
      { sigla: 'Copper', nome: 'Rame fino a 6300 A', testo: 'Doppia cava per collegare apparecchi anche a quadro avanzato.', img: 'smart-copper' },
      { sigla: 'Alubar', nome: 'Alluminio stagnato', testo: 'Si sagoma per collegare condotti sbarre e interruttori.', img: 'smart-alubar' },
    ] },
    vantaggi: ['Fino al 30% di risparmio rispetto ai sistemi tradizionali in rame', 'Nessuna foratura: viti a testa a martello con sistema antirotazione brevettato', 'Accoppiamento e giunzione semplici tra barre', 'Facile da modificare anche a quadro avanzato', 'Compatibile con quadri di altre marche'],
    personalizzazioni: ['Porta barre tripolari e quadripolari', 'Versioni con neutro al 50%', 'Rame isolato, stagnato o nichelato', 'Alubar nichelato o argentato'],
    prove: ['B5002265', 'B5004584', 'B3012805', 'B3013956'],
    video: ['sbarreVano', 'sbarreO', 'pwtechSmart'],
    img: 'smart-plus', interno: 'rame-isolato',
  },
  {
    slug: 'inox', nome: 'Inox', ampere: null, icw: null, ip: 'IP30–IP55', ipMax: 55, forma: 'Da Forma 1 a 4',
    divisione: 'civile-terziario-industriale', usi: ['aggressivi', 'industriale'],
    sintesi: 'Tutta la serie Lafer in acciaio inox.',
    titolo: "Dove l'ambiente è più aggressivo.",
    descrizione: 'Ogni serie Lafer può essere costruita in acciaio inox AISI 304 satinato, oppure 316. Resiste alle sostanze aggressive ed è la scelta per gli ambienti asettici.',
    applicazioni: [
      { titolo: 'Ambienti asettici', testo: 'Dove igiene e pulizia sono un requisito.' },
      { titolo: 'Sostanze aggressive', testo: "Quando la verniciatura non basta." },
      { titolo: 'Tutte le serie', testo: 'Dagli armadietti ai quadri modulari affiancati.' },
    ],
    chiave: [['Acciaio di serie', 'AISI 304'], ['A richiesta', 'AISI 316'], ['Protezione', 'IP30–IP55'], ['Test sismico', '1 g']],
    specifiche: [
      { gruppo: 'Struttura', righe: [['Materiale di serie', 'Acciaio inox AISI 304 satinato'], ['A richiesta', 'AISI 316 satinato, AISI 304 e 316 semilucido'], ['Spessori', '12/10 mm armadietti, 15/10 e 20/10 mm armadi'], ['Componenti interni', 'Lamiera Aluzinc® e Sendzimir, a richiesta acciaio inox'], ['Grado di protezione', 'Da IP30 a giorno a IP55 con porta cieca o in vetro temperato']] },
      { gruppo: 'Dati elettrici', righe: [['Valori nominali', 'Quelli della serie scelta: consulta la scheda di ogni prodotto']] },
    ],
    dettagli: [
      { img: 'inox-d1', titolo: 'Cerniere robuste', testo: 'Corpo pieno e finitura coordinata alla porta satinata.' },
      { img: 'inox-d4', titolo: 'Vetro e acciaio', testo: 'La porta trasparente ha la cornice in inox satinato.' },
      { img: 'inox-d3', titolo: 'Chiusure sicure', testo: 'Serrature sporgenti e facili da raggiungere.' },
      { img: 'inox-d2', titolo: 'Pannelli interni', testo: 'Anche i frontali seguono la finitura della struttura.' },
    ],
    configurazioni: { titolo: 'La stessa gamma, in acciaio', voci: [
      { nome: 'Armadietto singolo', testo: 'Monoblocco saldato, spessore 12/10 mm.', img: 'inox-t1' },
      { nome: 'Armadio singolo', testo: 'Montanti da 15/10 e 20/10 mm.', img: 'inox-t2' },
      { nome: 'Con vano cavi', testo: 'Vano affiancato per cavi, morsettiera o sistema sbarre.', img: 'inox-t3' },
      { nome: 'Armadio modulare', testo: 'Strutture singole accoppiate lateralmente.', img: 'inox-t4' },
    ] },
    vantaggi: ['Fornito completamente montato', 'Tutta la gamma configurabile in AISI 304 o 316', 'Dalla forma 1 alla forma 4, accessibile davanti e dietro', 'Si affianca ad Automation, MC-Cub e ME-Cub', 'Sistemi sbarre certificati IPH Berlino'],
    personalizzazioni: ['Forature personalizzate in tempi rapidi', 'Sistema sbarre Smart-Energy Plus, Copper o rame tradizionale'],
    affianca: ['automation', 'mc-cub', 'me-cub'],
    img: 'inox', interno: 'inox-d2', gamma: 'inox-gamma',
  },
]);

export const perSlug = Object.fromEntries(prodotti.map((p) => [p.slug, p])) as Record<string, Prodotto>;

/** Asse di larghezza del carattere in proporzione alla corrente nominale: 250 A stretto, 6300 A largo. */
export const larghezza = (a: number | null) => (a ? Math.round(62 + ((Math.log(a) - Math.log(250)) / (Math.log(6300) - Math.log(250))) * 63) : 100);
export const formatoA = (a: number) => `${a} A`;
