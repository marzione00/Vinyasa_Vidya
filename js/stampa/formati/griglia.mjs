// Figures in rows of four, five or six, with names and notes or with the durations alone.
import {GLIFI, asana} from '../../nucleo/repertorio.mjs';
import {LATI, dettaglio, tempo} from '../../nucleo/tempi.mjs';
import {M5, S4, T6, larghezza, righe} from '../caratteri.mjs';
import {GRIGIO, NERO} from '../foglio.mjs';
import {fascicolo} from './fascicolo.mjs';

// Height of a standing figure, by number of columns.
const FIGURA = {scheda: {4: 28, 5: 24, 6: 20}, figure: {4: 32, 5: 26, 6: 22}};

function parole(a, colonna, corpo) {
  const tutto = dettaglio(a);
  return {
    nome: righe(asana(a.k).n, T6, corpo, colonna - 4),
    durata: larghezza(tutto, M5, 7) > colonna - 2 ? tutto.split(' · ') : [tutto],
    nota: a.n ? righe(a.n, S4, 7.6, colonna - 4) : [],
  };
}
function soloDurata(a) {
  const quanto = a.u === 'r' ? String(a.r) : tempo(a);
  return {nome: [], durata: [quanto + (a.l === 'n' ? '' : ` · ${LATI[a.l]}`)], nota: []};
}

export function griglia(q, {inchiostro, colonne, soloFigure = false}) {
  const altezze = FIGURA[soloFigure ? 'figure' : 'scheda'];
  const figura = altezze[colonne] ?? altezze[5];
  const corpo = colonne === 6 ? 8.2 : 9;
  return fascicolo(q, inchiostro, (voci, f) => {
    const colonna = f.giustezza / colonne;
    const file = [];
    for (let i = 0; i < voci.length; i += colonne) {
      const fila = voci
        .slice(i, i + colonne)
        .map(a => ({a, ...(soloFigure ? soloDurata(a) : parole(a, colonna, corpo))}));
      const sopra = (Math.max(...fila.map(b => GLIFI.g[b.a.k].h)) * figura) / GLIFI.h;
      const sotto = Math.max(...fila.map(b => b.nome.length * 3.7 + b.durata.length * 3.1 + b.nota.length * 3.3));
      file.push({
        quante: fila.length,
        alto: sopra + sotto + 9,
        disegna(numero) {
          const base = f.y + 4 + sopra;
          fila.forEach((b, j) => {
            const x = f.sinistra + colonna * (j + 0.5);
            f.figura(b.a.k, x, base, figura);
            const angolo = f.sinistra + colonna * j + 1;
            if (!soloFigure) f.testo(String(numero + j), angolo, base - sopra + 1.6, M5, 6.6, GRIGIO);
            let t = base + 4.6;
            for (const w of b.nome) {
              f.testo(w, x, t, T6, corpo, NERO, 'c');
              t += 3.7;
            }
            for (const w of b.durata) {
              f.testo(w, x, t, M5, 7, f.inchiostro, 'c');
              t += 3.1;
            }
            for (const w of b.nota) {
              f.testo(w, x, t + 0.2, S4, 7.6, GRIGIO, 'c');
              t += 3.3;
            }
          });
        },
      });
    }
    return file;
  });
}
