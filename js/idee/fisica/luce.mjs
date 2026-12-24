// Un orologio fatto di luce.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';

export const testo = [
  'La relatività ha fama di teoria per pochi. Il suo risultato più noto, il rallentamento degli orologi in moto, si dimostra in poche righe a chi conosce il teorema di Pitagora. Occorre accettare un fatto: la luce ha la stessa velocità per chiunque la misuri. Chi le corre incontro e chi sta fermo trovano entrambi trecentomila chilometri al secondo. Einstein lo pose alla base della teoria nel 1905, insieme al principio che le leggi della fisica sono le stesse per tutti gli osservatori in moto uniforme.',
  {titolo: 'L’orologio'},
  'Si mettano due specchi uno sopra l’altro, a distanza L, e fra loro un lampo di luce che va e viene. Ogni volta che il lampo raggiunge uno specchio l’orologio batte un colpo. Per chi gli sta accanto, fra due colpi passa un tempo T₀, e la luce percorre la distanza cT₀ = L.',
  'Si carichi l’orologio su un treno che viaggia a velocità v, e lo si osservi dalla banchina. Mentre la luce sale, lo specchio in alto si sposta. Per raggiungerlo il lampo deve percorrere una strada obliqua, più lunga.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'Si chiami T il tempo fra due colpi misurato dalla banchina. In quel tempo il treno avanza di vT. La strada della luce è l’ipotenusa di un triangolo rettangolo che ha per cateti L e vT. La sua lunghezza è cT, con la stessa c di prima. Il teorema di Pitagora dà',
  {formula: '(cT)²  =  (cT₀)²  +  (vT)²'},
  {
    conclusione:
      'Portando vT a sinistra si ottiene T²(c² − v²) = c²T₀², da cui T = T₀ / √(1 − v²/c²). Il numero sotto la radice è minore di 1, quindi T è maggiore di T₀. Visto dalla banchina, l’orologio sul treno batte più lentamente.',
  },
  'La dimostrazione usa la stessa distanza L per i due osservatori, e il punto va giustificato. Si immaginino due anelli uguali che si vengono incontro lungo il loro asse. Se il moto rimpicciolisse gli anelli, chi sta su uno vedrebbe l’altro passare all’interno del proprio, e chi sta sull’altro vedrebbe il contrario. Quale anello sia passato dentro è un fatto sul quale i due devono concordare. Le lunghezze perpendicolari al moto sono perciò immutate.',
  {titolo: 'Tutti gli orologi, compreso il cuore'},
  'Si potrebbe sospettare un difetto degli orologi di luce. Se ne metta accanto uno meccanico, regolato in modo che i due battano insieme quando il treno è fermo. Se in viaggio andassero fuori passo, il passeggero scoprirebbe di essere in moto senza guardare dal finestrino, e il principio di relatività lo esclude. Rallentano quindi insieme tutti gli orologi, le molle, i cuori e i respiri. Il passeggero non avverte nulla.',
  'Anche per lui, del resto, sono gli orologi della banchina a rallentare, perché dal treno è la banchina che si muove. I due giudizi sono compatibili: per confrontare due volte gli stessi orologi uno dei due deve tornare indietro, e chi inverte la rotta smette di essere in moto uniforme.',
  {titolo: 'Muoni e satelliti'},
  'I raggi cosmici producono nell’alta atmosfera particelle chiamate muoni, che vivono in media 2,2 milionesimi di secondo. In quel tempo la luce percorre 660 metri, e i muoni dovrebbero sparire molto prima di toccare terra. Al 99,5 per cento della velocità della luce il fattore di rallentamento vale 10, e ne arrivano in abbondanza.',
  'I satelliti del sistema GPS viaggiano a quattordicimila chilometri l’ora, e per questo i loro orologi perdono 7 milionesimi di secondo al giorno. Ne guadagnano 45 perché la gravità lassù è più debole, un effetto della relatività generale. La differenza, 38 milionesimi, viene corretta. Trascurandola, le posizioni sbaglierebbero di chilometri nel giro di un giorno.',
];

export const nesso = [
  'Chi pratica conta il tempo in respiri. Anche il respiro è un orologio, e quando il corpo si calma rallenta.',
  'Questo rallentamento viene dal corpo, e chiunque gli sieda accanto lo può misurare con un orologio qualsiasi. Quello della relatività riguarda il tempo stesso ed è impercettibile alle nostre velocità: in un’ora di volo su un aereo di linea vale circa un miliardesimo di secondo.',
];

export const fonti = [
  [
    'Voce «Experimental testing of time dilation», Wikipedia',
    'https://www.wikiwand.com/en/articles/Experimental_testing_of_time_dilation',
  ],
  [
    'Dr Karl, Super accurate clocks, University of Sydney, 2023',
    'https://sydney.edu.au/science/news-and-events/2023/08/11/dr-karl-super-accurate-clocks.html',
  ],
  ['Voce «Hafele–Keating experiment», Wikipedia', 'https://en.wikipedia.com/wiki/Hafele-Keating_experiment'],
];

/* ---------- a clock made of light ---------- */
export const fattore = b => 1 / Math.sqrt(1 - b * b);
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 104',
    class: 'few',
    role: 'img',
    'aria-label': 'Un orologio di luce fermo e uno in moto',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const SU = 22;
  const GIU = 72;
  const H = GIU - SU;
  const GX = 70;
  const LARGO = 186;
  let ferma = null;
  let t = 0;
  let vivo = false;
  const specchi = (x, c) =>
    [SU, GIU].map(y =>
      el('line', {x1: x - 9, x2: x + 9, y1: y, y2: y, stroke: c, 'stroke-width': 2, 'stroke-linecap': 'round'}),
    );
  const onda = u => {
    const m = ((u % 2) + 2) % 2;
    return GIU - H * (m < 1 ? m : 2 - m);
  };
  const mostra = () => {
    const b = V.v;
    const g = fattore(b);
    const passo = b * g * H;
    const u = t;
    const w = t / g;
    const corsa = (w * passo) % (LARGO - 20);
    const n = Math.floor((w * passo) / (LARGO - 20));
    const x = GX + 10 + corsa;
    const inizio = (n * (LARGO - 20)) / (passo || 1);
    const pts = [];
    if (passo) {
      const fine = w;
      for (let k = Math.ceil(inizio); k < fine; k++) pts.push([GX + 10 + (k - inizio) * passo, onda(k)]);
      pts.unshift([GX + 10, onda(inizio)]);
      pts.push([x, onda(fine)]);
    }
    svg.replaceChildren(
      scritta(26, 10, 'fermo'),
      scritta(GX + LARGO / 2 - 6, 10, 'in moto, visto dalla banchina'),
      el('line', {x1: 52, x2: 52, y1: 4, y2: 98, stroke: 'var(--line-2)', 'stroke-width': 0.5}),
      ...specchi(26, 'var(--gold)'),
      el('circle', {cx: 26, cy: onda(u), r: 2.8, fill: 'var(--bright)'}),
      pts.length
        ? el('polyline', {
            points: pts.map(p => p.map(q => q.toFixed(1)).join(',')).join(' '),
            fill: 'none',
            stroke: 'var(--campo)',
            'stroke-width': 0.8,
            'stroke-dasharray': '2 1.5',
          })
        : '',
      ...specchi(x, 'var(--campo)'),
      el('circle', {cx: x, cy: onda(w), r: 2.8, fill: 'var(--bright)'}),
      scritta(26, 90, `${inCifre(Math.floor(u))} ${Math.floor(u) === 1 ? 'colpo' : 'colpi'}`, {
        'font-size': 5,
        fill: 'var(--gold)',
      }),
      scritta(GX + LARGO / 2 - 6, 90, `${inCifre(Math.floor(w))} ${Math.floor(w) === 1 ? 'colpo' : 'colpi'}`, {
        'font-size': 5,
        fill: 'var(--campo)',
      }),
    );
    nota.textContent = b
      ? `A una velocità pari al ${inCifre(b * 100)} per cento di quella della luce, fra due colpi dell’orologio in moto ne batte ${inCifre(g, 2)} quello fermo. Un’ora di viaggio dura sulla banchina ${inCifre(Math.floor(g))} ${Math.floor(g) === 1 ? 'ora' : 'ore'} e ${inCifre(Math.floor((g % 1) * 60))} minuti.`
      : 'I due orologi sono fermi uno rispetto all’altro e battono insieme.';
  };
  const V = cursore('Velocità, rispetto alla luce', {
    min: 0,
    max: 0.95,
    passo: 0.01,
    v: 0.8,
    mostra: x => `${inCifre(x * 100)}%`,
    cambia: () => {
      t = vivo ? 0 : 3.3;
      mostra();
    },
  });
  const B = tasto(
    'Avvia',
    () => {
      if (vivo) {
        ferma?.();
        vivo = false;
        B.textContent = 'Avvia';
        return;
      }
      t = 0;
      if (quieto()) {
        t = 10.4;
        return mostra();
      }
      vivo = true;
      B.textContent = 'Ferma';
      ferma = anima(svg, d => {
        t += d * 1.4;
        mostra();
        return true;
      });
    },
    true,
  );
  t = 3.3;
  mostra();
  return pannello(
    svg,
    [V.host, B],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'I due lampi viaggiano alla stessa velocità. Quello in moto deve percorrere la linea tratteggiata, che è più lunga. L’accorciamento degli oggetti nel verso del moto, anch’esso previsto dalla teoria, è trascurato nel disegno.',
      ),
    ],
  );
}
