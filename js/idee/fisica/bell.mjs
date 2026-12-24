// Un gioco che i fotoni vincono.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre, conArticolo} from '../../nucleo/testo.mjs';
import {tasto, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Due giocatori della stessa squadra, Anna e Bruno, vengono condotti in due stanze lontane, prive di ogni mezzo di comunicazione. A ciascuno un arbitro rivolge una di due domande, estratta a sorte e indicata con 0 oppure 1, alla quale si risponde sì o no. La squadra vince quando le due risposte coincidono, salvo che a entrambi sia stata rivolta la domanda 1: in tal caso vince quando le risposte sono diverse.',
  'Prima della separazione i giocatori possono concordare qualsiasi strategia e portare con sé qualunque appunto. Si tratta di stabilire quale frazione delle partite possano vincere.',
  {esperimento: true},
  {titolo: 'Il limite delle strategie concordate'},
  'Una strategia assegna a ciascun giocatore una risposta per ciascuna domanda. Siano A₀ e A₁ le risposte di Anna, B₀ e B₁ quelle di Bruno. La vittoria in ogni partita richiederebbe quattro condizioni:',
  {formula: 'A₀ = B₀     A₀ = B₁     A₁ = B₀     A₁ ≠ B₁'},
  {
    conclusione:
      'Dalle prime tre si ricava A₁ = B₀ = A₀ = B₁, in contraddizione con la quarta. Ogni strategia ne viola quindi almeno una e, poiché le quattro coppie di domande sono equiprobabili, la squadra vince al più tre volte su quattro. Il ricorso a un sorteggio fra strategie diverse non offre alcun vantaggio, in quanto la media di valori non superiori al 75 per cento è soggetta allo stesso limite.',
  },
  'Le ipotesi sono due soltanto: ciascun giocatore dispone di una risposta predeterminata per entrambe le domande, e la risposta di Bruno è indipendente dalla domanda rivolta ad Anna. Il limite si applica pertanto agli appunti, ai gemelli e a qualunque meccanismo nascosto di cui i due siano provvisti.',
  {titolo: 'Due fotoni'},
  'Si supponga ora che Anna e Bruno ricevano ciascuno un fotone, e che i due fotoni siano stati prodotti insieme in uno stato detto entangled. Ognuno dirige il proprio verso un filtro polarizzatore, orientato secondo la domanda ricevuta, e risponde sì se il fotone lo attraversa, no se viene arrestato. Per coppie opportunamente preparate la meccanica quantistica prevede che i due esiti coincidano con probabilità cos² θ, dove θ è l’angolo compreso fra i due filtri.',
  'Anna orienta il filtro a 0 gradi per la domanda 0 e a 45 per la domanda 1; Bruno, rispettivamente, a 22,5 e a −22,5. Nelle prime tre combinazioni l’angolo fra i filtri è di 22,5 gradi, e gli esiti coincidono con probabilità cos² 22,5°, ossia 0,854. Nella quarta è di 67,5 gradi: gli esiti coincidono con probabilità 0,146 e differiscono, come il gioco richiede, con probabilità 0,854.',
  {
    conclusione:
      'Quali che siano le domande, la squadra vince nell’85 per cento dei casi. Il valore supera quello consentito a ogni strategia concordata, e le previsioni della meccanica quantistica risultano perciò incompatibili con l’ipotesi che le risposte fossero già determinate nei fotoni al momento della partenza.',
  },
  {titolo: 'La verifica sperimentale'},
  'La prima disuguaglianza di questo tipo fu ricavata da John Bell nel 1964, e si poneva il problema di stabilire quale delle due previsioni fosse corretta. Gli esperimenti via via più accurati di John Clauser, Alain Aspect e Anton Zeilinger diedero ragione alla meccanica quantistica e valsero ai tre autori il premio Nobel nel 2022. Nel 2015, a Delft, le misure su due elettroni distanti 1,3 chilometri furono eseguite in un intervallo così breve da escludere anche uno scambio di segnali alla velocità della luce. Il risultato, tradotto nei termini del gioco, fu dell’80 per cento circa su 245 prove.',
  'Il fenomeno non consente in alcun modo la trasmissione di messaggi. Considerate isolatamente, le risposte di Bruno formano una successione casuale di sì e di no, indipendente dalle scelte di Anna; la correlazione si manifesta soltanto quando i due elenchi vengono confrontati.',
]);

export const nesso = traduci([
  'A ogni torsione verso destra ne corrisponde una verso sinistra, con lo stesso angolo e il verso opposto. La conoscenza di un lato determina quella dell’altro, e la correlazione è perfetta.',
  'Si tratta di una correlazione stabilita in anticipo da chi ha composto la sequenza, dunque di una strategia concordata, che nel gioco di Anna e Bruno non supererebbe il 75 per cento. Il criterio ha una portata più generale: quando un legame fra mente e corpo viene definito «quantistico», è legittimo domandare quale esperimento abbia oltrepassato quella soglia.',
]);

export const fonti = traduci([
  [
    'B. Hensen e altri, Experimental loophole-free violation of a Bell inequality, 2015',
    'https://arxiv.org/abs/1508.05949',
  ],
  [
    'Explorers of Quantum Entanglement Win 2022 Nobel Prize in Physics, Scientific American',
    'https://www.scientificamerican.com/article/explorers-of-quantum-entanglement-win-2022-nobel-prize-in-physics/',
  ],
  ['Voce «Bell test», Wikipedia', 'https://en.wikipedia.org/wiki/Bell_test'],
]);

/* ---------- a game for two ---------- */
export const vince = (x, y, a, b) => (a === b) === !(x && y);
export const ANGOLI = [
  [0, 45],
  [22.5, -22.5],
];
export const concordi = (x, y) => Math.cos(((ANGOLI[0][x] - ANGOLI[1][y]) * Math.PI) / 180) ** 2;
export function partite(n, risposta, caso = Math.random) {
  let v = 0;
  for (let i = 0; i < n; i++) {
    const x = caso() < 0.5 ? 1 : 0;
    const y = caso() < 0.5 ? 1 : 0;
    if (vince(x, y, ...risposta(x, y, caso))) v++;
  }
  return v / n;
}
export const accordo = r => (x, y) => [r[x], r[2 + y]];
export const fotoni = (x, y, caso) => {
  const a = caso() < 0.5 ? 1 : 0;
  return [a, caso() < concordi(x, y) ? a : 1 - a];
};
export function esperimento() {
  const r = [1, 1, 1, 1];
  const CHI = [tr`Anna, domanda 0`, tr`Anna, domanda 1`, tr`Bruno, domanda 0`, tr`Bruno, domanda 1`];
  const tasti = h('div', {class: 'answers'});
  const griglia = h('ol', {class: 'programs four'});
  const barre = el('svg', {
    viewBox: '0 0 260 48',
    class: 'few',
    role: 'img',
    'aria-label': tr`Percentuale di vittorie`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const esiti = [null, null];
  const mostra = () => {
    tasti.replaceChildren(
      ...CHI.map((t, i) =>
        h(
          'button',
          {
            type: 'button',
            'aria-label': tr`${t}: risponde ${r[i] ? tr`sì` : tr`no`}. Cambia`,
            onclick: () => {
              r[i] = 1 - r[i];
              esiti[0] = null;
              mostra();
            },
          },
          h('span', {}, t),
          h('strong', {}, r[i] ? tr`sì` : tr`no`),
        ),
      ),
    );
    const q = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ];
    const ok = q.map(([x, y]) => vince(x, y, r[x], r[2 + y]));
    griglia.replaceChildren(
      ...q.map(([x, y], i) =>
        h(
          'li',
          {class: ok[i] ? 'fermo' : ''},
          h('code', {}, tr`${x} e ${y}`),
          h('span', {}, tr`${r[x] ? tr`sì` : tr`no`} e ${r[2 + y] ? tr`sì` : tr`no`}`),
          h('span', {class: 'how'}, ok[i] ? tr`vincono` : tr`perdono`),
        ),
      ),
    );
    const X = p => 62 + p * 190;
    barre.replaceChildren(
      ...[
        [tr`accordo`, esiti[0], 'var(--gold)'],
        [tr`fotoni`, esiti[1], 'var(--campo)'],
      ].flatMap(([t, p, c], i) => [
        scritta(58, 13 + i * 14, t, {'text-anchor': 'end'}),
        el('rect', {
          x: X(0),
          y: 7 + i * 14,
          width: 190,
          height: 8,
          fill: 'none',
          stroke: 'var(--line-2)',
          'stroke-width': 0.4,
        }),
        p === null ? '' : el('rect', {x: X(0), y: 7 + i * 14, width: 190 * p, height: 8, fill: c, 'fill-opacity': 0.8}),
        p === null
          ? ''
          : scritta(X(0) + 4, 13 + i * 14, `${inCifre(p * 100, 1)}%`, {'text-anchor': 'start', fill: 'var(--deep)'}),
      ]),
      el('line', {
        x1: X(0.75),
        x2: X(0.75),
        y1: 4,
        y2: 34,
        stroke: 'var(--bright)',
        'stroke-width': 0.7,
        'stroke-dasharray': '2 1.5',
      }),
      scritta(X(0.75) + 4, 42, tr`limite delle strategie, 75%`, {'text-anchor': 'end'}),
    );
    const v = ok.filter(Boolean).length;
    nota.textContent = tr`La strategia vince con ${v} coppie di domande su 4. ${v === 3 ? tr`È il massimo possibile.` : tr`Modificando una risposta si raggiunge il valore 3.`}${esiti[1] === null ? '' : tr` Con i fotoni è stato vinto ${conArticolo('il', esiti[1] * 100, 1)} per cento delle partite; la previsione è 85,4.`}`;
  };
  mostra();
  return pannello(
    h('div', {}, tasti, griglia, barre),
    [
      tasto(tr`Mille partite con la strategia`, () => {
        esiti[0] = partite(1000, accordo(r));
        mostra();
      }),
      tasto(
        tr`Mille partite con i fotoni`,
        () => {
          esiti[1] = partite(1000, fotoni);
          mostra();
        },
        true,
      ),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Le risposte si modificano toccandole. Le strategie possibili sono sedici e possono essere esaminate tutte. I fotoni sono simulati al calcolatore secondo le probabilità della meccanica quantistica: il programma conosce entrambe le domande, informazione che ad Anna e a Bruno è preclusa.`,
      ),
    ],
  );
}
