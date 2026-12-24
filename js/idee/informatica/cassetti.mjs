// Nessun programma comprime tutto.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Un programma di compressione riduce un documento a una frazione della sua lunghezza e sa ricostruirlo senza sbagliare una virgola. Viene naturale provare a comprimere il risultato una seconda volta. Il file quasi non cambia, e spesso si allunga un poco. Se la compressione riuscisse sempre, ripetendola si potrebbe ridurre una biblioteca a un solo bit, dal quale nessuno saprebbe ricavare i libri. Da qualche parte deve esserci un ostacolo, e per trovarlo è sufficiente contare.',
  {titolo: 'Messaggi e posti'},
  'Un messaggio, per un calcolatore, è una fila di zeri e uni, detti bit. Quelli lunghi 3 bit sono otto. Ogni bit in più raddoppia le possibilità, e i messaggi di n bit sono 2ⁿ.',
  'Comprimere significa assegnare a ogni messaggio un sostituto più corto. I sostituti disponibili per i messaggi di 3 bit sono quelli di 2 bit, che sono quattro, quelli di 1 bit, che sono due, e il messaggio vuoto. In tutto sette posti per otto messaggi.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'In generale i messaggi più corti di n bit sono 1 + 2 + 4 + … + 2ⁿ⁻¹. La somma vale 2ⁿ − 1, come si vede aggiungendole 1: il primo 1 si unisce al nuovo e dà 2, che si unisce al 2 seguente e dà 4, e così via fino a 2ⁿ. I posti sono quindi uno in meno dei messaggi.',
  {
    conclusione:
      'Se tutti i messaggi di n bit si accorciassero, almeno due riceverebbero lo stesso sostituto. Davanti a quel sostituto il programma che ricostruisce non potrebbe sapere quale dei due originali restituire, e la compressione non sarebbe più fedele. Per ogni lunghezza esiste perciò almeno un messaggio che il programma, comunque sia fatto, non accorcia.',
  },
  'L’argomento usa un principio che pare ovvio: riponendo più oggetti che cassetti, almeno un cassetto ne conterrà due. È attribuito a Dirichlet e ritorna in luoghi inattesi, tra cui la dimostrazione che un [[palindromo|automa ha una memoria limitata]].',
  {titolo: 'Quasi tutti i messaggi resistono'},
  'Lo stesso conteggio dice quanti messaggi si possono accorciare parecchio. I sostituti lunghi al più n − 11 bit sono meno di 2ⁿ⁻¹⁰. Rispetto ai 2ⁿ messaggi di partenza sono meno di uno su mille. Un risparmio di undici bit, poco più di una lettera, è già un privilegio di pochissimi.',
  'I compressori servono ugualmente, perché i file che produciamo sono pieni di regolarità. Un testo ripete le stesse parole, un’immagine ha ampie zone dello stesso colore. Un buon programma accorcia i messaggi che incontriamo davvero e allunga di un’inezia gli altri, che non incontreremo mai. Una volta tolte le ripetizioni, però, il risultato somiglia a un messaggio qualsiasi, e una seconda compressione non trova più nulla da togliere.',
];

export const nesso = [
  'Questa sequenza ha quattordici posizioni tutte diverse. Per comunicarla bisogna nominarle una per una, e per impararla pure.',
  'Cinque giri di Sūrya Namaskāra A contengono quasi il quadruplo dei passi e stanno in una riga: undici posizioni, da ripetere cinque volte. La differenza fra le due sequenze è quella fra un file che si comprime e uno che resiste.',
];

export const fonti = [
  [
    'A. Ladha, CS 2050, lezione 22, Georgia Institute of Technology, 2024',
    'https://faculty.cc.gatech.edu/~ladha/S24/2050/L22.pdf',
  ],
  [
    'S. Nandakumar, Introduction to Lossless Compression, IIT Kanpur, 2017',
    'https://www.cse.iitk.ac.in/users/satyadev/au17/intro.pdf',
  ],
  ['Voce «Pigeonhole principle», Wikipedia', 'https://en.wikipedia.org/wiki/Pigeonhole_principle'],
];

/* ---------- messages and drawers ---------- */
export function esperimento() {
  const svg = el('svg', {role: 'img', 'aria-label': 'Messaggi e risultati più corti'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = n => {
    const M = 2 ** n;
    const C = M - 1;
    const breve = Array.from({length: C}, (_, i) => {
      const l = Math.floor(Math.log2(i + 1));
      return l ? (i + 1 - 2 ** l).toString(2).padStart(l, '0') : 'vuoto';
    });
    const P = 9;
    const alto = M * P + 14;
    svg.setAttribute('viewBox', `0 0 200 ${Math.max(60, alto)}`);
    const pezzi = [scritta(50, 7, `messaggi di ${n} bit: ${M}`), scritta(150, 7, `più corti: ${C}`)];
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
      } else pezzi.push(scritta(70, y, 'nessun posto libero', {'text-anchor': 'start', fill: 'var(--bright)'}));
    }
    svg.replaceChildren(...pezzi);
    nota.textContent = `Anche assegnando i risultati nel modo migliore, ${M} messaggi si contendono ${C} ${C === 1 ? 'posto' : 'posti'}. Con 100 bit la situazione è la stessa: ne manca uno su 2¹⁰⁰.`;
  };
  const n = cursore('Lunghezza', {min: 1, max: 4, v: 3, mostra: x => `${x} bit`, cambia: x => mostra(x)});
  const k = cursore('Bit da risparmiare', {min: 1, max: 20, v: 11, mostra: x => `${x} bit`, cambia: x => frazione(x)});
  const quota = h('p', {class: 'note', role: 'status'});
  const frazione = x => {
    quota.textContent =
      x === 1
        ? 'Risparmiare almeno 1 bit: possibile per tutti i messaggi tranne uno, al massimo.'
        : `Risparmiare almeno ${x} bit: possibile per meno di un messaggio su ${inCifre(2 ** (x - 1))}.`;
  };
  mostra(3);
  frazione(11);
  return pannello(svg, [n.host, k.host], [nota, quota]);
}
