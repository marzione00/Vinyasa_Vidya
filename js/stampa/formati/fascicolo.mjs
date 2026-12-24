// What the A4 formats share: heading, titles of the parts, final note, numbers of the pages.
import {NOME} from '../../nucleo/config.mjs';
import {quante} from '../../nucleo/sequenza.mjs';
import {durata, secondiSezione, totale} from '../../nucleo/tempi.mjs';
import {M5, S4, S6, T6, T7, larghezza, righe} from '../caratteri.mjs';
import {A4, Foglio, GRIGIO} from '../foglio.mjs';
import {tr} from '../../nucleo/lingua.mjs';
import {arrotonda} from '../../nucleo/testo.mjs';

function intestazione(f, q) {
  const {sinistra, destra, giustezza} = f;
  f.y += 4;
  for (const r of righe(q.titolo, T7, 25, giustezza)) {
    f.testo(r, sinistra, f.y, T7, 25, f.inchiostro);
    f.y += 9.8;
  }
  f.y -= 3.4;
  if (q.sottotitolo) {
    for (const r of righe(q.sottotitolo, S4, 12, giustezza)) {
      f.testo(r, sinistra, f.y + 1, S4, 12);
      f.y += 5.4;
    }
  }
  f.y += 0.6;
  f.filetto(0.5, f.inchiostro);
  f.y += 5;
  const ritmo = tr`${arrotonda(q.ritmo, 2)} s per respiro`;
  const dati = [q.autore, tr`${quante(q)} āsana`, durata(totale(q)), ritmo].filter(Boolean).join('  ·  ');
  f.testo(dati, sinistra, f.y, M5, 8.2, GRIGIO);
  f.y += 4;
  if (!q.epigrafe) return;
  const larga = giustezza * 0.62;
  f.y += 3;
  for (const r of righe(q.epigrafe, S4, 10, larga)) {
    f.spazio(5);
    f.testo(r, destra - larga, f.y, S4, 10);
    f.y += 4.6;
  }
  if (!q.fonte) return;
  for (const r of righe(q.fonte, S4, 8.6, larga)) {
    f.spazio(5);
    f.testo(r, destra, f.y, S4, 8.6, GRIGIO, 'r');
    f.y += 4.2;
  }
}

/** Title of a part. dopo: height of what must stay on the same page. */
function titoloParte(f, s, ritmo, dopo) {
  const {sinistra, destra, giustezza, inchiostro} = f;
  const note = s.x ? righe(s.x, S4, 9, giustezza) : [];
  f.spazio(12 + note.length * 4.2 + dopo);
  f.y += 7;
  const angolo = [
    [sinistra, f.y - 4.4],
    [sinistra + 2.6, f.y - 4.4],
    [sinistra, f.y - 1.8],
  ];
  f.segni.push({q: 'p', d: angolo, col: inchiostro});
  const tempi = [s.n > 1 ? tr`${s.n} volte` : '', durata(secondiSezione(s, ritmo))].filter(Boolean).join(' · ');
  const libero = giustezza - larghezza(tempi, M5, 8.2) - 8;
  let titolo = s.t;
  while (titolo.length > 4 && larghezza(titolo, T6, 13.5) > libero) titolo = `${titolo.slice(0, -2)}…`;
  f.testo(titolo, sinistra + 4, f.y, T6, 13.5);
  f.testo(tempi, destra, f.y, M5, 8.2, inchiostro, 'r');
  f.y += 2;
  f.filetto(0.2);
  f.y += 1;
  for (const r of note) {
    f.y += 4.2;
    f.testo(r, sinistra, f.y, S4, 9, GRIGIO);
  }
  if (note.length) f.y += 1.6;
}

function notaFinale(f, testo) {
  const r = righe(testo, S4, 10, f.giustezza);
  f.spazio(Math.min(r.length, 6) * 4.8 + 9);
  f.y += 6;
  f.filetto(0.2);
  f.y += 5.5;
  for (const w of r) {
    f.spazio(5);
    f.testo(w, f.sinistra, f.y, S4, 10);
    f.y += 4.8;
  }
}

/**
 * A booklet on A4 sheets. prepara(asanas of a part, sheet) divides them into blocks; a block is
 * never split between two pages. A block is {quante, alto, disegna(numero), dopo?(ultimo)}: how many asanas it holds, its
 * height, how it is drawn at f.y (numero is the place of its first asana in the sequence), what comes after it.
 */
export function fascicolo(q, inchiostro, prepara) {
  const f = new Foglio(A4, inchiostro);
  f.intesta = () => {
    f.testo(q.titolo, f.sinistra, f.sinistra, S6, 8.5, GRIGIO);
    f.y = f.sinistra + 2.4;
    f.filetto(0.2);
    f.y = f.sinistra + 9;
  };
  f.nuovaPagina();
  intestazione(f, q);
  let numero = 1;
  for (const s of q.sezioni) {
    if (!s.a.length && !s.x) continue;
    const blocchi = prepara(s.a, f);
    titoloParte(f, s, q.ritmo, blocchi[0]?.alto ?? 0);
    blocchi.forEach((b, i) => {
      f.spazio(b.alto);
      b.disegna(numero);
      f.y += b.alto;
      b.dopo?.(i === blocchi.length - 1);
      numero += b.quante;
    });
  }
  if (q.nota) notaFinale(f, q.nota);
  f.piede((i, tutte) => {
    f.testo(NOME, f.sinistra, f.alto - 9, M5, 7, GRIGIO);
    f.testo(`${i} / ${tutte}`, f.destra, f.alto - 9, M5, 7, GRIGIO, 'r');
  });
  return f.finito();
}
