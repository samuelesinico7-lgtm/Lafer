// Prove di tipo pubblicate da Lafer (pagina Certificazioni di lafer.com).
export type Categoria = 'ip' | 'ik' | 'sismica' | 'arco' | 'corto' | 'temperatura';
export const categorie: Record<Categoria, string> = {
  corto: 'Corto circuito', arco: 'Arco interno', sismica: 'Sismica', ip: 'Grado di protezione', ik: 'Impatto meccanico', temperatura: 'Sovratemperatura',
};
type Prova = { cat: Categoria; n: string; valore: string; oggetto: string; su: string };
export const prove: Prova[] = [
  { cat: 'corto', n: 'A6018747', valore: '150 kA per 1 s', oggetto: 'Tenuta al corto circuito, In 6300 A', su: 'PW-Tech' },
  { cat: 'corto', n: '95/032664', valore: '100 kA per 1 s', oggetto: 'Tenuta al corto circuito, In 5000 A', su: 'PW-Tech' },
  { cat: 'corto', n: '95/01163', valore: '60 kA per 1 s', oggetto: 'Tenuta al corto circuito, In 3200 A', su: 'PW-Tech' },
  { cat: 'corto', n: 'A6018748', valore: 'Superata', oggetto: 'Tenuta al corto circuito su sbarre di derivazione', su: 'PW-Tech' },
  { cat: 'corto', n: 'B7001848', valore: '105 kA per 1 s', oggetto: 'Tenuta del sistema barre, In 3200 A', su: 'ME-Cub e MC-Cub' },
  { cat: 'corto', n: 'B0008006', valore: '70 kA per 1 s', oggetto: 'Tenuta al corto circuito, In 2500 A', su: 'ME-Cub' },
  { cat: 'corto', n: 'B0015061', valore: '70 kA per 1 s', oggetto: 'Tenuta del sistema barre, In 2500 A', su: 'ME-Cub' },
  { cat: 'corto', n: 'B5002265', valore: '100 kA per 1 s', oggetto: 'Tenuta delle sbarre, In 6300 A', su: 'Smart-Energy Plus' },
  { cat: 'corto', n: 'B5004584', valore: '100 kA per 1 s', oggetto: 'Tenuta delle sbarre, In 6300 A', su: 'Smart-Energy Plus' },
  { cat: 'corto', n: 'B3012805', valore: '85 kA per 1 s', oggetto: 'Tenuta delle sbarre, In 3200 A', su: 'Smart-Energy' },
  { cat: 'corto', n: 'B3013956', valore: '60 kA per 1 s', oggetto: 'Tenuta delle sbarre, In 1600 A', su: 'Smart-Energy' },
  { cat: 'corto', n: 'B3012744', valore: '35 kA per 1 s', oggetto: 'Tenuta delle sbarre, In 630 A', su: 'Smart-Energy' },
  { cat: 'corto', n: '95/01169', valore: '16 kA per 1 s', oggetto: "Tenuta dell'isolatore inclinato, In 630 A", su: 'Isolatore inclinato' },
  { cat: 'arco', n: 'B5014994', valore: '100 kA per 300 ms', oggetto: "Condizioni d'arco dovuto a guasto interno", su: 'PW-Tech' },
  { cat: 'arco', n: 'B0009515', valore: '70 kA per 300 ms', oggetto: "Condizioni d'arco dovuto a guasto interno", su: 'ME-Cub' },
  { cat: 'sismica', n: 'B3020327', valore: '1 g', oggetto: 'Test antisismico', su: 'Compact e PW-Tech' },
  { cat: 'sismica', n: 'B3020295', valore: '1 g', oggetto: 'Test antisismico', su: 'MC-Cub e ME-Cub' },
  { cat: 'sismica', n: 'B3020334', valore: '1 g', oggetto: 'Test antisismico', su: 'Easy 630' },
  { cat: 'sismica', n: 'B3020329', valore: '0,7 g', oggetto: 'Test antisismico', su: 'Compact e PW-Tech' },
  { cat: 'sismica', n: 'B3020325', valore: '0,7 g', oggetto: 'Test antisismico', su: 'MC-Cub e ME-Cub' },
  { cat: 'sismica', n: 'B3020337', valore: '0,7 g', oggetto: 'Test antisismico', su: 'Easy 630' },
  { cat: 'ip', n: 'B4030377', valore: 'IP56', oggetto: 'Verifica del grado di protezione', su: 'Compact FV461' },
  { cat: 'ip', n: 'B0011835', valore: 'IP55', oggetto: 'Verifica del grado di protezione', su: 'Compact FV461' },
  { cat: 'ip', n: 'A9028008', valore: 'IP55', oggetto: 'Verifica del grado di protezione', su: 'Armadi da parete LV43' },
  { cat: 'ip', n: 'A9028006', valore: 'IP54', oggetto: 'Verifica del grado di protezione', su: 'Compact FV461' },
  { cat: 'ip', n: 'EPT16AVM034054359', valore: 'IP42', oggetto: 'Verifica del grado di protezione', su: 'PW-Tech' },
  { cat: 'ip', n: 'EPT16AVM033954359', valore: 'IP41', oggetto: 'Verifica del grado di protezione', su: 'PW-Tech' },
  { cat: 'ip', n: 'EPT16AVM033754359', valore: 'IP30', oggetto: 'Verifica del grado di protezione', su: 'PW-Tech' },
  { cat: 'ik', n: 'EPT16AVM033854359', valore: 'IK10', oggetto: "Verifica dell'impatto meccanico", su: 'PW-Tech' },
  { cat: 'ik', n: 'EPT16AVM034154359', valore: 'IK09', oggetto: "Verifica dell'impatto meccanico", su: 'PW-Tech' },
  { cat: 'temperatura', n: '98/010850', valore: 'Verificata', oggetto: 'Limiti di sovratemperatura', su: 'PW-Tech' },
  { cat: 'temperatura', n: '02472-15-0378', valore: 'Verificata', oggetto: 'Limiti di sovratemperatura', su: 'PW-Tech' },
  { cat: 'temperatura', n: 'B0007840', valore: 'Verificata', oggetto: 'Limiti di sovratemperatura', su: 'ME-Cub' },
];
export const norme = [
  { sigla: 'UNI EN ISO 9001', testo: 'Sistema di produzione certificato.' },
  { sigla: 'CEI EN 61439-1/2', testo: 'Apparecchiature assiemate di protezione e di manovra per bassa tensione.' },
  { sigla: 'CEI EN 60529', testo: 'Gradi di protezione degli involucri, codice IP.' },
  { sigla: 'CEI 17-52', testo: 'Metodo di calcolo per la tenuta al corto circuito.' },
  { sigla: 'CEI EN 60865', testo: 'Correnti di corto circuito, calcolo degli effetti.' },
  { sigla: 'IEC 60695-11-10', testo: 'Classe V0 di autoestinguenza degli isolatori porta barre.' },
];
