// La scacchiera senza due angoli.
import {h} from '../../interfaccia/dom.mjs';
import {tasto, pannello} from '../strumenti.mjs';

export const testo = [
  'Una scacchiera ha 64 caselle e si ricopre facilmente con 32 tessere del domino, ciascuna grande quanto due caselle vicine. Si taglino via due angoli opposti. Restano 62 caselle, lo spazio esatto per 31 tessere, e il filosofo Max Black propose nel 1946 di provare a disporle.',
  'Conviene tentare davvero, prima di proseguire. Di solito si arriva a 30 tessere e avanzano due caselle lontane fra loro. Si ricomincia, e avanzano di nuovo due caselle lontane. Dopo una decina di prove nasce il sospetto che l’impresa sia impossibile, ma un sospetto lascia aperta la porta a un tentativo più abile. I modi di disporre le tessere sono milioni.',
  {esperimento: true},
  {titolo: 'Guardare i colori'},
  'La soluzione sta in un particolare che il testo del problema non menziona, perché sembra ornamentale. Le caselle sono di due colori alternati. Due caselle vicine hanno sempre colori diversi, e una tessera copre due caselle vicine. Ogni tessera ne copre quindi una chiara e una scura, dovunque la si metta e comunque la si giri.',
  'I due angoli tagliati stanno sulla stessa diagonale e hanno lo stesso colore. La scacchiera intera aveva 32 caselle per colore. Quella mutilata ne ha 32 di un colore e 30 dell’altro.',
  {
    conclusione:
      'Si segua ora la differenza fra le caselle scoperte dei due colori. All’inizio vale 2. Ogni tessera toglie una casella a ciascun colore e la lascia uguale. A lavoro finito, con tutte le caselle coperte, dovrebbe valere 0. Nessuna successione di mosse porta da 2 a 0, e il ricoprimento non esiste. Le due caselle che avanzavano a ogni tentativo avevano infatti sempre lo stesso colore.',
  },
  {titolo: 'Un argomento e il suo rovescio'},
  'Viene da chiedersi se l’ostacolo dei colori sia l’unico. Si tolgano allora due caselle di colore diverso, scelte a piacere. Il conteggio torna in parità, e questo da solo non garantisce che le tessere si possano sistemare. Una seconda dimostrazione, attribuita a Ralph Gomory, mostra che si può sempre.',
  'Si disegni sulla scacchiera un percorso chiuso che passa da una casella alla vicina e le visita tutte una volta. Ne esistono molti: per esempio si scende lungo la prima colonna e si risale a serpentina attraverso le altre sette. Lungo il percorso i colori si alternano. Togliendo una casella chiara e una scura il percorso si spezza in due tratti, oppure in uno solo se le caselle erano consecutive.',
  {
    conclusione:
      'Ogni tratto comincia con un colore e finisce con l’altro, e contiene perciò un numero pari di caselle. Basta posare le tessere una dopo l’altra lungo il tratto per ricoprirlo. La parità dei colori, che prima impediva il ricoprimento, risulta così anche sufficiente ogni volta che le caselle tolte sono due.',
  },
  {titolo: 'Le quantità che non cambiano'},
  'Una grandezza che resta uguale mentre tutto il resto si trasforma si dice invariante. Trovarne una permette di escludere in poche righe un numero sterminato di casi. In fisica hanno questa funzione le leggi di conservazione, e in questa raccolta un conteggio analogo stabilisce quanti passi separano l’[[uranio|uranio dal piombo]].',
];

export const nesso = [
  'Le quattro forme di Prasārita Pādottānāsana si distinguono per la presa delle mani. Nel modello del corpo la flessione della schiena è la stessa in tutte e quattro, ed è un invariante del gruppo.',
  'Cercare che cosa rimane uguale passando da una posizione all’altra è un buon esercizio di osservazione. Nel corpo reale la costanza sarà soltanto approssimativa, e lo scarto è la parte che insegna qualcosa.',
];

export const fonti = [
  [
    'Voce «Mutilated chessboard problem», con il teorema di Gomory, Wikipedia',
    'https://en.wikipedia.org/wiki/Mutilated_chessboard_problem',
  ],
  [
    'L. C. Paulson, A Simple Formalization and Proof for the Mutilated Chess Board, 1996',
    'https://www.cl.cam.ac.uk/techreports/UCAM-CL-TR-394.pdf',
  ],
];

/* ---------- the chessboard ---------- */
export function esperimento() {
  const tolta = i => i === 0 || i === 63;
  const tessere = new Map();
  const nota = h('p', {class: 'reading-line', role: 'status'});
  let presa = -1;
  let giocata = false;
  const vicine = (a, b) => {
    const [r, c, s, d] = [a >> 3, a % 8, b >> 3, b % 8];
    return Math.abs(r - s) + Math.abs(c - d) === 1;
  };
  const chiara = i => ((i >> 3) + (i % 8)) % 2 === 0;
  const tocca = i => {
    giocata = true;
    if (tessere.has(i)) {
      const j = tessere.get(i);
      tessere.delete(i);
      tessere.delete(j);
      presa = -1;
    } else if (presa >= 0 && vicine(presa, i)) {
      tessere.set(i, presa);
      tessere.set(presa, i);
      presa = -1;
    } else presa = presa === i ? -1 : i;
    mostra();
  };
  const freccia = e => {
    const i = +e.target.dataset.i;
    const d = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8}[e.key];
    if (!d) return;
    e.preventDefault();
    const j = i + d;
    if (Math.abs(d) === 1 && j >> 3 !== i >> 3) return;
    if (j < 0 || j > 63 || tolta(j)) return;
    celle[j].focus();
  };
  const celle = Array.from({length: 64}, (_, i) =>
    tolta(i)
      ? h('span', {class: 'gone', 'aria-hidden': 'true'})
      : h('button', {
          type: 'button',
          'data-i': i,
          class: chiara(i) ? 'light' : 'dark',
          onclick: () => tocca(i),
          onkeydown: freccia,
        }),
  );
  const campo = h('div', {class: 'chess', role: 'group', 'aria-label': 'Scacchiera senza due angoli'}, celle);
  const mostra = () => {
    let a = 0;
    let b = 0;
    celle.forEach((e, i) => {
      if (tolta(i)) return;
      const j = tessere.get(i);
      const lato = j === undefined ? '' : j === i + 1 ? 'r' : j === i - 1 ? 'l' : j === i + 8 ? 'd' : 'u';
      e.dataset.t = lato;
      e.setAttribute('aria-pressed', i === presa);
      e.setAttribute(
        'aria-label',
        `riga ${(i >> 3) + 1}, colonna ${(i % 8) + 1}, ${chiara(i) ? 'chiara' : 'scura'}${lato ? ', coperta' : ''}`,
      );
      if (!lato) chiara(i) ? a++ : b++;
    });
    const n = tessere.size / 2;
    nota.textContent = `Tessere ${n} su 31. Scoperte: ${a} chiare e ${b} scure. Differenza ${b - a}.${n === 30 ? ' Le ultime due caselle hanno lo stesso colore: nessuna tessera può coprirle.' : giocata ? '' : ' Tocca una casella e poi una vicina per posare una tessera; tocca una tessera per toglierla.'}`;
  };
  // Fills as far as possible: chooses each time a free square with the fewest free neighbours.
  const riempi = () => {
    giocata = true;
    presa = -1;
    tessere.clear();
    const libere = i =>
      [i - 8, i + 8, i % 8 ? i - 1 : -1, i % 8 < 7 ? i + 1 : -1].filter(
        j => j >= 0 && j < 64 && !tolta(j) && !tessere.has(j),
      );
    for (;;) {
      const v = [...Array(64).keys()]
        .filter(i => !tolta(i) && !tessere.has(i))
        .map(i => [i, libere(i), Math.random()])
        .filter(x => x[1].length)
        .sort((x, y) => x[1].length - y[1].length || x[2] - y[2])[0];
      if (!v) break;
      const j = v[1].map(k => [k, libere(k).length + Math.random() / 2]).sort((x, y) => x[1] - y[1])[0][0];
      tessere.set(v[0], j);
      tessere.set(j, v[0]);
    }
    mostra();
  };
  mostra();
  return pannello(
    campo,
    [
      tasto('Riempi fin dove si può', riempi, true),
      tasto('Togli tutto', () => {
        tessere.clear();
        presa = -1;
        mostra();
      }),
    ],
    nota,
  );
}
