// Un orologio fatto di luce.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {inCifre, conArticolo} from '../../nucleo/testo.mjs';
import {cursore, tasto, scritta, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Il rallentamento degli orologi in moto, che della relatività ristretta costituisce il risultato più noto, si dimostra in poche righe con il solo teorema di Pitagora, purché si accolga un fatto accertato dagli esperimenti: la velocità della luce risulta identica per ogni osservatore, tanto per chi le muove incontro quanto per chi è in quiete, e vale circa trecentomila chilometri al secondo. Nel 1905 Einstein ne fece uno dei due fondamenti della teoria, insieme al principio secondo cui le leggi della fisica hanno la stessa forma per tutti gli osservatori in moto uniforme.',
  {titolo: 'L’orologio'},
  'Si dispongano due specchi paralleli, l’uno sopra l’altro, a distanza L, fra i quali si rifletta di continuo un lampo di luce, e si convenga che l’orologio batta un colpo a ogni riflessione. Per un osservatore solidale con l’apparecchio, fra due colpi successivi trascorre un tempo T₀, durante il quale la luce percorre la distanza cT₀ = L.',
  'Si collochi ora l’orologio su un treno che viaggia a velocità v e lo si osservi dalla banchina. Poiché durante la salita della luce lo specchio superiore avanza insieme al treno, il lampo deve percorrere, per raggiungerlo, un tragitto obliquo, e dunque più lungo.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'Sia T il tempo che intercorre fra due colpi secondo l’osservatore sulla banchina. In tale intervallo il treno avanza di vT, cosicché il tragitto della luce è l’ipotenusa di un triangolo rettangolo i cui cateti misurano L e vT; la sua lunghezza è cT, dove c, per ipotesi, ha lo stesso valore di prima. Dal teorema di Pitagora segue',
  {formula: '(cT)²  =  (cT₀)²  +  (vT)²'},
  {
    conclusione:
      'Isolando i termini in T si ottiene T²(c² − v²) = c²T₀², da cui T = T₀ / √(1 − v²/c²). Essendo il radicando minore di 1, T risulta maggiore di T₀: all’osservatore sulla banchina l’orologio in moto appare rallentato.',
  },
  'La dimostrazione attribuisce ai due osservatori la stessa distanza L, e l’assunzione richiede una giustificazione. Si considerino due anelli uguali che avanzano l’uno verso l’altro lungo l’asse comune. Se il moto ne riducesse il diametro, un osservatore solidale con il primo vedrebbe il secondo passare all’interno del proprio, mentre un osservatore solidale con il secondo constaterebbe il contrario; quale dei due anelli sia passato all’interno è però un fatto sul quale entrambi devono concordare. Ne consegue che le lunghezze perpendicolari al moto restano immutate.',
  {titolo: 'L’estensione a tutti gli orologi'},
  'Si potrebbe supporre che l’effetto dipenda dalla costruzione particolare dell’orologio a luce. Si affianchi allora a esso un orologio meccanico, regolato in modo che i due battano all’unisono quando il treno è fermo. Se durante il viaggio si producesse uno sfasamento, il passeggero potrebbe stabilire di essere in moto senza alcun riferimento all’esterno, eventualità che il principio di relatività esclude. Il rallentamento riguarda pertanto ogni processo che si svolga sul treno, compresi il battito cardiaco e il respiro, e proprio per questo rimane impercettibile a chi viaggia.',
  'Dal punto di vista del passeggero, del resto, è la banchina a muoversi, e sono gli orologi della banchina a rallentare. I due giudizi sono compatibili, in quanto un secondo confronto fra i medesimi orologi esigerebbe che uno dei due invertisse la rotta, abbandonando così la condizione di moto uniforme.',
  {titolo: 'Muoni e satelliti'},
  'I raggi cosmici producono nell’alta atmosfera particelle dette muoni, la cui vita media è di 2,2 milionesimi di secondo. In un tempo simile la luce percorre 660 metri, e i muoni dovrebbero pertanto estinguersi molto prima di raggiungere il suolo. Alla velocità con cui viaggiano, pari al 99,5 per cento di quella della luce, il fattore di rallentamento vale 10, il che spiega l’abbondanza con cui vengono rivelati a terra.',
  'Gli orologi dei satelliti GPS, che si muovono a quattordicimila chilometri l’ora, accumulano per effetto della velocità un ritardo di 7 milionesimi di secondo al giorno; per effetto della gravità, più debole alla loro quota, guadagnano invece 45 milionesimi, come prevede la relatività generale. La differenza, pari a 38 milionesimi, viene corretta, poiché trascurandola l’errore di posizione raggiungerebbe in un solo giorno l’ordine dei chilometri.',
]);

export const nesso = traduci([
  'Nella pratica il tempo si misura in respiri. Anche il respiro costituisce dunque un orologio, il cui ritmo rallenta al diminuire dell’attività del corpo.',
  'Un rallentamento di questo tipo ha origine fisiologica, e qualunque orologio esterno consente di misurarlo. Quello relativistico concerne invece il tempo stesso e, alle velocità ordinarie, è impercettibile: per un’ora di volo su un aereo di linea ammonta a circa un miliardesimo di secondo.',
]);

export const fonti = traduci([
  [
    'Voce «Experimental testing of time dilation», Wikipedia',
    'https://www.wikiwand.com/en/articles/Experimental_testing_of_time_dilation',
  ],
  [
    'Dr Karl, Super accurate clocks, University of Sydney, 2023',
    'https://sydney.edu.au/science/news-and-events/2023/08/11/dr-karl-super-accurate-clocks.html',
  ],
  ['Voce «Hafele–Keating experiment», Wikipedia', 'https://en.wikipedia.com/wiki/Hafele-Keating_experiment'],
]);

/* ---------- a clock made of light ---------- */
export const fattore = b => 1 / Math.sqrt(1 - b * b);
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 104',
    class: 'few',
    role: 'img',
    'aria-label': tr`Un orologio di luce fermo e uno in moto`,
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
      scritta(26, 10, tr`fermo`),
      scritta(GX + LARGO / 2 - 6, 10, tr`in moto, visto dalla banchina`),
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
      scritta(26, 90, `${inCifre(Math.floor(u))} ${Math.floor(u) === 1 ? tr`colpo` : tr`colpi`}`, {
        'font-size': 5,
        fill: 'var(--gold)',
      }),
      scritta(GX + LARGO / 2 - 6, 90, `${inCifre(Math.floor(w))} ${Math.floor(w) === 1 ? tr`colpo` : tr`colpi`}`, {
        'font-size': 5,
        fill: 'var(--campo)',
      }),
    );
    nota.textContent = b
      ? tr`A una velocità pari ${conArticolo('al', b * 100)} per cento di quella della luce, fra due colpi dell’orologio in moto quello in quiete ne batte ${inCifre(g, 2)}. A un’ora di viaggio corrispondono, sulla banchina, ${inCifre(Math.floor(g))} ${Math.floor(g) === 1 ? tr`ora` : tr`ore`} e ${inCifre(Math.floor((g % 1) * 60))} minuti.`
      : tr`I due orologi sono in quiete l’uno rispetto all’altro e battono all’unisono.`;
  };
  const V = cursore(tr`Velocità, rispetto alla luce`, {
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
    tr`Avvia`,
    () => {
      if (vivo) {
        ferma?.();
        vivo = false;
        B.textContent = tr`Avvia`;
        return;
      }
      t = 0;
      if (quieto()) {
        t = 10.4;
        return mostra();
      }
      vivo = true;
      B.textContent = tr`Ferma`;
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
        tr`I due lampi viaggiano alla stessa velocità, ma quello dell’orologio in moto percorre la linea tratteggiata, che è più lunga. Nel disegno è trascurata la contrazione degli oggetti nella direzione del moto, anch’essa prevista dalla teoria.`,
      ),
    ],
  );
}
