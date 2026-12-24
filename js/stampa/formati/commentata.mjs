// One asana for each line: figure, names, duration, note and text of the card.
import {DRSTI, GLIFI, SCHEDE, asana} from '../../nucleo/repertorio.mjs';
import {dettaglio} from '../../nucleo/tempi.mjs';
import {M5, S4, T6, righe} from '../caratteri.mjs';
import {GRIGIO, NERO} from '../foglio.mjs';
import {fascicolo} from './fascicolo.mjs';

const FIGURA = 24; // height of a standing figure
const NOMI = {x: 36, largo: 62};
const TESTI = NOMI.x + NOMI.largo + 6;

function testoScheda(k) {
  const {c, d} = SCHEDE[k];
  return d ? `${c} Dṛṣṭi: ${[...d].map(x => DRSTI[x][0]).join(', ')}.` : c;
}

export function commentata(q, {inchiostro, schede}) {
  const stampate = new Set(); // the text of a card is printed once, the first time its asana appears
  return fascicolo(q, inchiostro, (voci, f) => {
    const largo = f.giustezza - TESTI;
    const x = f.sinistra + NOMI.x;
    return voci.map(a => {
      const nome = righe(asana(a.k).n, T6, 11.5, NOMI.largo);
      const comune = righe(asana(a.k).i, S4, 9, NOMI.largo);
      const nota = a.n ? righe(a.n, S4, 9.2, largo) : [];
      const forma = schede && !stampate.has(a.k) ? righe(testoScheda(a.k), S4, 8.6, largo) : [];
      stampate.add(a.k);
      const figura = Math.max(9, (GLIFI.g[a.k].h * FIGURA) / GLIFI.h);
      const alto = Math.max(
        figura + 4,
        5 + nome.length * 4.8 + comune.length * 4 + 5,
        forma.length * 3.9 + nota.length * 4.3 + 5,
      );
      return {
        quante: 1,
        alto,
        disegna(numero) {
          const {y, sinistra} = f;
          f.testo(String(numero), sinistra, y + 5, M5, 7.5, GRIGIO);
          f.figura(a.k, sinistra + 20, y + alto - 2, FIGURA);
          let t = y + 5;
          for (const r of nome) {
            f.testo(r, x, t, T6, 11.5, NERO);
            t += 4.8;
          }
          for (const r of comune) {
            f.testo(r, x, t - 0.4, S4, 9, GRIGIO);
            t += 4;
          }
          f.testo(dettaglio(a), x, t + 0.2, M5, 8.2, f.inchiostro);
          nota.forEach((r, i) => f.testo(r, sinistra + TESTI, y + 5 + i * 4.3, S4, 9.2, NERO));
          const sotto = y + 5 + nota.length * 4.3;
          forma.forEach((r, i) => f.testo(r, sinistra + TESTI, sotto + i * 3.9, S4, 8.6, GRIGIO));
        },
        dopo(ultima) {
          if (!ultima) f.filetto(0.12);
        },
      };
    });
  });
}
