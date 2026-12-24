// Nessun programma comprime tutto.
import {h, el} from '../../interfaccia/dom.mjs';
import {inBit, inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Un programma di compressione riduce un documento a una frazione della sua lunghezza ed è in grado di ricostruirlo senza alcun errore. Se si tenta di comprimere una seconda volta il risultato, il file rimane pressoché invariato e spesso si allunga lievemente. Qualora la compressione riuscisse sempre, la sua ripetizione permetterebbe di ridurre un’intera biblioteca a un solo bit, dal quale sarebbe impossibile ricostruire i testi. Deve dunque esistere un limite, e per individuarlo è sufficiente un conteggio.',
  {titolo: 'Messaggi e sostituti disponibili'},
  'Per un calcolatore un messaggio è una successione di zeri e uni, detti bit. I messaggi di 3 bit sono otto. Poiché ogni bit aggiuntivo raddoppia le possibilità, i messaggi di n bit sono 2ⁿ.',
  'Comprimere significa assegnare a ogni messaggio un sostituto più breve. Per i messaggi di 3 bit i sostituti disponibili sono i quattro messaggi di 2 bit, i due di 1 bit e il messaggio vuoto: in tutto sette, a fronte di otto messaggi.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'In generale i messaggi più brevi di n bit sono 1 + 2 + 4 + … + 2ⁿ⁻¹. La somma vale 2ⁿ − 1, come si verifica aggiungendole 1: il primo addendo, 1, sommato all’unità aggiunta dà 2, che sommato al 2 successivo dà 4, e così via fino a 2ⁿ. I sostituti sono quindi uno in meno dei messaggi.',
  {
    conclusione:
      'Se tutti i messaggi di n bit venissero abbreviati, almeno due riceverebbero lo stesso sostituto. Il programma di ricostruzione non potrebbe stabilire quale dei due originali restituire, e la compressione non sarebbe più fedele. Per ogni lunghezza esiste perciò almeno un messaggio che il programma, comunque sia realizzato, non abbrevia.',
  },
  'L’argomento si fonda su un principio elementare: quando gli oggetti da riporre sono più numerosi dei cassetti, almeno un cassetto ne contiene due. Il principio, attribuito a Dirichlet, ricorre in contesti assai diversi, fra i quali la dimostrazione che un [[palindromo|automa possiede una memoria limitata]].',
  {titolo: 'La rarità dei messaggi comprimibili'},
  'Il medesimo conteggio determina quanti messaggi si possano abbreviare in misura apprezzabile. I sostituti di lunghezza non superiore a n − 11 bit sono meno di 2ⁿ⁻¹⁰, ossia meno di uno ogni mille rispetto ai 2ⁿ messaggi di partenza. Anche un risparmio di undici bit, poco più di una lettera, è dunque possibile soltanto per una frazione minima dei messaggi.',
  'I programmi di compressione risultano ugualmente utili, poiché i file di uso comune sono ricchi di regolarità: in un testo le stesse parole ricorrono più volte, in un’immagine vi sono ampie zone di colore uniforme. Un buon programma abbrevia i messaggi che si presentano nella pratica e allunga lievemente gli altri, che di fatto non si presentano mai. Una volta eliminate le ripetizioni, il risultato è però indistinguibile da un messaggio qualsiasi, e una seconda compressione non trova altre regolarità da sfruttare.',
]);

export const nesso = traduci([
  'La sequenza comprende quattordici posizioni, tutte diverse. Per comunicarla, come per impararla, è necessario enumerarle una per una.',
  'Cinque giri di Sūrya Namaskāra A comprendono quasi il quadruplo dei passi e possono essere descritti in una riga: undici posizioni, da ripetere cinque volte. Fra le due sequenze sussiste la stessa differenza che separa un file comprimibile da uno che non lo è.',
]);

export const fonti = traduci([
  [
    'A. Ladha, CS 2050, lezione 22, Georgia Institute of Technology, 2024',
    'https://faculty.cc.gatech.edu/~ladha/S24/2050/L22.pdf',
  ],
  [
    'S. Nandakumar, Introduction to Lossless Compression, IIT Kanpur, 2017',
    'https://www.cse.iitk.ac.in/users/satyadev/au17/intro.pdf',
  ],
  ['Voce «Pigeonhole principle», Wikipedia', 'https://en.wikipedia.org/wiki/Pigeonhole_principle'],
]);

/* ---------- messages and drawers ---------- */
export function esperimento() {
  const svg = el('svg', {role: 'img', 'aria-label': tr`Messaggi e risultati più brevi`});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = n => {
    const M = 2 ** n;
    const C = M - 1;
    const breve = Array.from({length: C}, (_, i) => {
      const l = Math.floor(Math.log2(i + 1));
      return l ? (i + 1 - 2 ** l).toString(2).padStart(l, '0') : tr`vuoto`;
    });
    const P = 9;
    const alto = M * P + 14;
    svg.setAttribute('viewBox', `0 0 200 ${Math.max(60, alto)}`);
    const pezzi = [scritta(50, 7, tr`messaggi di ${n} bit: ${M}`), scritta(150, 7, tr`più brevi: ${C}`)];
    for (let i = 0; i < M; i++) {
      const y = 17 + i * P;
      const solo = i === M - 1;
      pezzi.push(
        el('rect', {
          x: 34,
          y: y - 5.4,
          width: 32,
          height: 7.4,
          fill: solo ? 'var(--bright)' : 'var(--campo)',
          'fill-opacity': solo ? 0.9 : 0.16,
          stroke: 'var(--campo)',
          'stroke-width': 0.3,
        }),
        scritta(50, y, i.toString(2).padStart(n, '0'), {fill: solo ? 'var(--deep)' : 'var(--ink)'}),
      );
      if (i < C) {
        pezzi.push(
          el('line', {
            x1: 67,
            x2: 133,
            y1: y - 1.6,
            y2: y - 1.6,
            stroke: 'var(--campo)',
            'stroke-width': 0.4,
            'stroke-opacity': 0.6,
          }),
          el('rect', {
            x: 134,
            y: y - 5.4,
            width: 32,
            height: 7.4,
            fill: 'none',
            stroke: 'var(--line-2)',
            'stroke-width': 0.5,
          }),
          scritta(150, y, breve[i]),
        );
      } else {
        pezzi.push(scritta(70, y, tr`nessun sostituto disponibile`, {'text-anchor': 'start', fill: 'var(--bright)'}));
      }
    }
    svg.replaceChildren(...pezzi);
    nota.textContent = tr`Anche nell’assegnazione più favorevole, a ${M} messaggi corrispondono soltanto ${C} ${C === 1 ? tr`sostituto` : tr`sostituti`}. Con 100 bit la situazione è analoga: ne manca uno su 2¹⁰⁰.`;
  };
  const n = cursore(tr`Lunghezza`, {min: 1, max: 4, v: 3, mostra: x => inBit(x), cambia: x => mostra(x)});
  const k = cursore(tr`Bit da risparmiare`, {
    min: 1,
    max: 20,
    v: 11,
    mostra: x => inBit(x),
    cambia: x => frazione(x),
  });
  const quota = h('p', {class: 'note', role: 'status'});
  const frazione = x => {
    quota.textContent =
      x === 1
        ? tr`Risparmio di almeno 1 bit: possibile per tutti i messaggi, tranne uno, nel caso più favorevole.`
        : tr`Risparmio di almeno ${x} bit: possibile per meno di un messaggio su ${inCifre(2 ** (x - 1))}.`;
  };
  mostra(3);
  frazione(11);
  return pannello(svg, [n.host, k.host], [nota, quota]);
}
