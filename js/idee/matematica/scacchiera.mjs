// La scacchiera senza due angoli.
import {h} from '../../interfaccia/dom.mjs';
import {tasto, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Una scacchiera di 64 caselle può essere ricoperta con 32 tessere del domino, ciascuna delle quali occupa due caselle adiacenti. Si eliminino due angoli opposti. Rimangono 62 caselle, lo spazio esatto per 31 tessere, e nel 1946 il filosofo Max Black propose il problema di stabilire se il ricoprimento sia ancora possibile.',
  'È opportuno compiere qualche tentativo prima di proseguire. Di norma si collocano 30 tessere e rimangono scoperte due caselle lontane fra loro, e la ripetizione della prova conduce allo stesso esito. Ne nasce il sospetto che il ricoprimento sia impossibile; il solo sospetto non esclude tuttavia che un tentativo più accorto possa riuscire, e le disposizioni possibili sono milioni.',
  {esperimento: true},
  {titolo: 'Il ruolo dei colori'},
  'La soluzione dipende da un elemento che l’enunciato del problema omette, poiché in apparenza ornamentale. Le caselle sono di due colori alternati. Due caselle adiacenti hanno sempre colori diversi, e una tessera, comunque collocata e orientata, ne copre dunque una chiara e una scura.',
  'I due angoli eliminati appartengono alla stessa diagonale e hanno quindi lo stesso colore. La scacchiera intera contava 32 caselle per colore; quella mutilata ne conta 32 di un colore e 30 dell’altro.',
  {
    conclusione:
      'Si consideri ora la differenza fra le caselle scoperte dei due colori. All’inizio il suo valore è 2. Ogni tessera sottrae una casella a ciascun colore e la lascia invariata, mentre a ricoprimento completato dovrebbe essere 0. Poiché nessuna successione di mosse conduce da 2 a 0, il ricoprimento è impossibile. Ciò spiega inoltre perché le due caselle rimaste scoperte in ogni tentativo abbiano sempre lo stesso colore.',
  },
  {titolo: 'Il teorema inverso'},
  'È naturale domandarsi se la differenza fra i colori sia l’unico ostacolo. Si eliminino allora due caselle di colore diverso, scelte ad arbitrio. I due colori tornano a essere rappresentati in ugual numero, condizione che di per sé non garantisce l’esistenza del ricoprimento. Una seconda dimostrazione, attribuita a Ralph Gomory, mostra che esso è sempre possibile.',
  'Si tracci sulla scacchiera un percorso chiuso che proceda da una casella a una adiacente e le attraversi tutte una sola volta. Ne esistono molti; per esempio, si può discendere lungo la prima colonna e risalire a serpentina attraverso le altre sette. Lungo il percorso i colori si alternano. L’eliminazione di una casella chiara e di una scura lo suddivide in due tratti, oppure in uno solo quando le caselle sono consecutive.',
  {
    conclusione:
      'Ogni tratto comincia con un colore e termina con l’altro, e contiene perciò un numero pari di caselle: per ricoprirlo è sufficiente disporre le tessere in successione. L’uguaglianza fra i colori, che è condizione necessaria al ricoprimento, risulta dunque anche sufficiente ogni volta che le caselle eliminate sono due.',
  },
  {titolo: 'Il concetto di invariante'},
  'Si dice invariante una grandezza che si conserva mentre ogni altro elemento si trasforma. La sua individuazione permette di escludere in poche righe un numero sterminato di casi. In fisica svolgono questa funzione le leggi di conservazione; in questa raccolta un conteggio analogo stabilisce quanti decadimenti separino l’[[uranio|uranio dal piombo]].',
]);

export const nesso = traduci([
  'Le quattro forme di Prasārita Pādottānāsana si distinguono per la presa delle mani. Nel modello del corpo la flessione della schiena è identica in tutte e quattro e costituisce un invariante del gruppo.',
  'Ricercare che cosa rimanga costante nel passaggio da una posizione all’altra è un utile esercizio di osservazione. Nel corpo reale la costanza sarà soltanto approssimativa, e proprio lo scarto offre le informazioni più significative.',
]);

export const fonti = traduci([
  [
    'Voce «Mutilated chessboard problem», con il teorema di Gomory, Wikipedia',
    'https://en.wikipedia.org/wiki/Mutilated_chessboard_problem',
  ],
  [
    'L. C. Paulson, A Simple Formalization and Proof for the Mutilated Chess Board, 1996',
    'https://www.cl.cam.ac.uk/techreports/UCAM-CL-TR-394.pdf',
  ],
]);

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
  const campo = h('div', {class: 'chess', role: 'group', 'aria-label': tr`Scacchiera priva di due angoli`}, celle);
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
        tr`riga ${(i >> 3) + 1}, colonna ${(i % 8) + 1}, ${chiara(i) ? tr`chiara` : tr`scura`}${lato ? tr`, coperta` : ''}`,
      );
      if (!lato) chiara(i) ? a++ : b++;
    });
    const n = tessere.size / 2;
    nota.textContent = tr`Tessere ${n} su 31. Caselle scoperte: ${a} chiare e ${b} scure. Differenza ${b - a}.${n === 30 ? tr` Le ultime due caselle hanno lo stesso colore e nessuna tessera può coprirle.` : giocata ? '' : tr` Per collocare una tessera si toccano due caselle adiacenti; per rimuoverla si tocca la tessera.`}`;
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
      tasto(tr`Ricopri quanto possibile`, riempi, true),
      tasto(tr`Rimuovi le tessere`, () => {
        tessere.clear();
        presa = -1;
        mostra();
      }),
    ],
    nota,
  );
}
