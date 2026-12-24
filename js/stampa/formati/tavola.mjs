// The score on an A3 sheet, as large as the sheet allows; a very long sequence takes more than one.
import {NOME} from '../../nucleo/config.mjs';
import {quante} from '../../nucleo/sequenza.mjs';
import {durata, totale} from '../../nucleo/tempi.mjs';
import {M5, S4, T7, larghezza} from '../caratteri.mjs';
import {A3, Foglio, GRIGIO, NERO} from '../foglio.mjs';
import {partitura} from '../partitura.mjs';
import {tr} from '../../nucleo/lingua.mjs';

const CAPO = 25; // height of the heading
const PIEDE = 6;
const SCALA = {massima: 1.4, minima: 0.5, passo: 0.02};

function sposta(m, dx, dy) {
  if (m.d) return {...m, d: m.d.map(([x, y]) => [x + dx, y + dy])};
  if (m.q === 'l') return {...m, x1: m.x1 + dx, x2: m.x2 + dx, y1: m.y1 + dy, y2: m.y2 + dy};
  return {...m, x: m.x + dx, y: m.y + dy};
}
const altezza = m => (m.d ? m.d[0][1] : (m.y1 ?? m.y));

function intestazione(f, q) {
  const {sinistra: M, destra, giustezza, inchiostro} = f;
  let corpo = 30;
  while (corpo > 12 && larghezza(q.titolo, T7, corpo) > giustezza * 0.68) corpo--;
  f.testo(q.titolo, M, M + 9, T7, corpo, inchiostro);
  f.testo(q.sottotitolo, M, M + 16, S4, 12, NERO);
  const dati = [q.autore, tr`${quante(q)} āsana`, durata(totale(q))].filter(Boolean).join('  ·  ');
  f.testo(dati, destra, M + 9, M5, 9, GRIGIO, 'r');
  f.linea(M, M + 19, destra, M + 19, 0.4, inchiostro);
}

export function tavola(q, {inchiostro}) {
  const f = new Foglio(A3, inchiostro);
  const {sinistra: M, giustezza} = f;
  const spazio = f.alto - 2 * M - CAPO - PIEDE;
  const col = {ink: inchiostro, nero: NERO, grigio: GRIGIO, linea: inchiostro};
  let u = SCALA.massima;
  let s = partitura(q, {largo: giustezza, u, col});
  while (s.alto > spazio && u > SCALA.minima) {
    u -= SCALA.passo;
    s = partitura(q, {largo: giustezza, u, col});
  }
  const righi = s.righi.length;
  const alto = s.alto / Math.max(1, righi);
  const perFoglio = Math.max(1, Math.floor(spazio / (alto || 1)));
  const fogli = Math.max(1, Math.ceil(righi / perFoglio));
  const rigo = m => Math.min(righi - 1, Math.max(0, Math.floor(altezza(m) / (alto || 1))));
  // On a single sheet the space left over is shared among the lines.
  const aria = fogli > 1 ? 0 : Math.min(14, Math.max(0, spazio - s.alto) / (righi + 1));
  for (let i = 0; i < fogli; i++) {
    f.nuovaPagina();
    intestazione(f, q);
    for (const m of s.segni) {
      const r = rigo(m);
      if (Math.floor(r / perFoglio) !== i) continue;
      f.segni.push(sposta(m, M, M + CAPO + aria * (fogli > 1 ? 0 : r + 0.5) - i * perFoglio * alto));
    }
    f.testo(NOME, M, f.alto - 8, M5, 7.5, GRIGIO);
    const numero = fogli > 1 ? `  ·  ${i + 1} / ${fogli}` : '';
    const legenda = tr`Mezza onda, un movimento; un’onda piccola, un respiro${numero}`;
    f.testo(legenda, f.destra, f.alto - 8, M5, 7.5, GRIGIO, 'r');
  }
  return f.finito();
}
