// Una carta posata sul suo territorio.
import {h, el, quieto} from '../../interfaccia/dom.mjs';
import {conArticolo} from '../../nucleo/testo.mjs';
import {cursore, tasto, anima, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Si distenda sul pavimento di una stanza di Milano una carta della Lombardia. Esiste un punto della carta che si trova esattamente al di sopra del luogo che rappresenta. Ruotando o spostando la carta il punto cambia, ma ne esiste sempre uno, e uno soltanto. L’affermazione è valida per qualunque carta esatta distesa all’interno del territorio raffigurato e costituisce un caso particolare di un teorema pubblicato da Stefan Banach nel 1922.',
  {esperimento: true},
  {titolo: 'La carta come trasformazione'},
  'A ogni luogo x del territorio si associ il luogo f(x) situato al di sotto del punto della carta che rappresenta x. La stanza di Milano, per esempio, è rappresentata sulla carta da un punto, il quale si trova al di sopra di una determinata piastrella. Cercare un punto della carta sovrapposto al luogo che rappresenta equivale a cercare un luogo p tale che f(p) = p. Un punto con questa proprietà si dice punto fisso.',
  'La proprietà essenziale è la riduzione in scala: se due luoghi distano d, i corrispondenti distano k · d, dove k è un numero minore di 1. In una carta 1 a 250.000 il suo valore è un duecentocinquantamillesimo.',
  {titolo: 'La dimostrazione'},
  'A partire da un luogo qualsiasi x₀ si applichi ripetutamente f, ottenendo x₁ = f(x₀), x₂ = f(x₁) e così di seguito. Se il primo spostamento ha lunghezza D, il secondo ha lunghezza kD e il terzo k²D. Gli spostamenti si riducono in proporzione costante, e la lunghezza totale di quelli successivi ai primi n non supera',
  {formula: 'kⁿD + kⁿ⁺¹D + kⁿ⁺²D + …  =  kⁿD / (1 − k)'},
  'quantità che diviene arbitrariamente piccola al crescere di n. I punti si addensano dunque attorno a una posizione p. Poiché f riduce le distanze, quando xₙ è vicinissimo a p anche f(xₙ) è vicinissimo a f(p); d’altra parte f(xₙ) è il punto successivo della successione, che tende anch’esso a p. Le due posizioni coincidono, e f(p) = p.',
  {
    conclusione:
      'Il punto fisso è unico. Se ne esistessero due, p e q, la distanza fra i corrispondenti dovrebbe essere k volte quella di partenza; i corrispondenti sono però p e q stessi, e una distanza uguale a k volte sé stessa, con k minore di 1, è necessariamente nulla.',
  },
  {titolo: 'Un metodo di calcolo'},
  'La dimostrazione fornisce anche un metodo per determinare il punto fisso: si sceglie un valore iniziale qualsiasi e si ripete l’operazione. Se su una calcolatrice regolata in radianti si inserisce un numero e si preme più volte il tasto del coseno, il risultato si stabilizza su 0,739085, indipendentemente dal valore iniziale. Si tratta del punto fisso del coseno, l’unico numero uguale al proprio coseno. Numerosi programmi risolvono in questo modo equazioni per le quali non è disponibile una formula.',
]);

export const nesso = traduci([
  'Un respiro lento e ripetuto a lungo presenta un’affinità con questo procedimento: a ogni ciclo il corpo ritorna pressoché nella stessa posizione, e lo scarto si riduce fino a divenire trascurabile.',
  'L’accostamento ha il valore di un’immagine. Il fattore k di una seduta non è mai stato misurato, e il torace continua comunque a muoversi.',
]);

export const fonti = traduci([
  ['K. Conrad, The Contraction Mapping Theorem', 'https://kconrad.math.uconn.edu/blurbs/analysis/contraction.pdf'],
  ['Voce «Banach fixed-point theorem», Wikipedia', 'https://en.wikipedia.org/wiki/Banach_fixed-point_theorem'],
]);

/* ---------- a map laid on its territory ---------- */
export function fisso(k, a, x, y) {
  const c = k * Math.cos(a);
  const s = k * Math.sin(a);
  const d = (1 - c) ** 2 + s ** 2;
  return [((1 - c) * x - s * y) / d, ((1 - c) * y + s * x) / d];
}
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 150',
    role: 'img',
    'aria-label': tr`Una carta distesa ripetutamente all’interno del territorio che rappresenta`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const LARGO = 200;
  const ALTO = 128;
  let ferma = null;
  const mostra = () => {
    const k = K.v / 100;
    const a = (R.v * Math.PI) / 180;
    const c = Math.abs(Math.cos(a));
    const s = Math.abs(Math.sin(a));
    const gx = LARGO / 2 - (k * (LARGO * c + ALTO * s)) / 2;
    const gy = ALTO / 2 - (k * (LARGO * s + ALTO * c)) / 2;
    const tx = (X.v / 100) * gx;
    const ty = (-X.v / 100) * gy * 0.6;
    const f = ([x, y]) => [k * (Math.cos(a) * x - Math.sin(a) * y) + tx, k * (Math.sin(a) * x + Math.cos(a) * y) + ty];
    const S = ([x, y]) => `${(130 + x).toFixed(2)},${(75 + y).toFixed(2)}`;
    const N = Math.round(P.v);
    const casa = [
      [-26, 14],
      [-26, -10],
      [-8, -26],
      [10, -10],
      [10, 14],
    ];
    const via = [
      [-90, 40],
      [-40, 30],
      [20, 44],
      [88, 20],
    ];
    const pezzi = [];
    let q = [
      [-LARGO / 2, -ALTO / 2],
      [LARGO / 2, -ALTO / 2],
      [LARGO / 2, ALTO / 2],
      [-LARGO / 2, ALTO / 2],
    ];
    let u = casa;
    let w = via;
    let p = [-LARGO / 2 + 14, -ALTO / 2 + 14];
    const passi = [p];
    for (let i = 0; i <= N; i++) {
      pezzi.push(
        el('polygon', {
          points: q.map(S).join(' '),
          fill: 'var(--campo)',
          'fill-opacity': 0.09,
          stroke: 'var(--campo)',
          'stroke-width': Math.max(0.25, 1 - i * 0.1),
        }),
        el('polyline', {
          points: w.map(S).join(' '),
          fill: 'none',
          stroke: 'var(--muted)',
          'stroke-width': Math.max(0.15, 1.4 * k ** i),
        }),
        el('polygon', {
          points: u.map(S).join(' '),
          fill: 'none',
          stroke: 'var(--ink)',
          'stroke-width': Math.max(0.15, 1.1 * k ** i),
        }),
      );
      q = q.map(f);
      u = u.map(f);
      w = w.map(f);
      if (i < N) passi.push((p = f(p)));
    }
    const z = fisso(k, a, tx, ty);
    const D = Math.hypot(passi[0][0] - z[0], passi[0][1] - z[1]);
    svg.replaceChildren(
      ...pezzi,
      el('polyline', {points: passi.map(S).join(' '), fill: 'none', stroke: 'var(--gold)', 'stroke-width': 0.8}),
      ...passi.map(r => el('circle', {cx: 130 + r[0], cy: 75 + r[1], r: 1.5, fill: 'var(--gold)'})),
      el('circle', {cx: 130 + z[0], cy: 75 + z[1], r: 3, fill: 'none', stroke: 'var(--bright)', 'stroke-width': 1}),
    );
    nota.textContent = N
      ? tr`Dopo ${N} ${N === 1 ? tr`applicazione` : tr`applicazioni`} la distanza del punto iniziale, in alto a sinistra, dal punto fisso, segnato dal cerchio, si è ridotta ${conArticolo('al', (100 * Math.hypot(p[0] - z[0], p[1] - z[1])) / D, 1)} per cento del valore di partenza.`
      : tr`Il territorio, con una casa e una strada. Il cerchio indica il luogo che, una volta distesa la carta, coinciderà con il punto che lo rappresenta.`;
  };
  const P = cursore(tr`Ripetizioni`, {
    min: 0,
    max: 12,
    v: 1,
    mostra: String,
    cambia: () => {
      ferma?.();
      mostra();
    },
  });
  const K = cursore(tr`Scala`, {min: 30, max: 70, v: 55, mostra: x => `${x}%`, cambia: () => mostra()});
  const R = cursore(tr`Rotazione`, {min: -60, max: 60, v: 22, mostra: x => `${x}°`, cambia: () => mostra()});
  const X = cursore(tr`Posizione`, {min: -100, max: 100, v: 60, mostra: x => String(x), cambia: () => mostra()});
  mostra();
  return pannello(
    svg,
    [
      P.host,
      K.host,
      R.host,
      X.host,
      tasto(
        tr`Ripeti`,
        () => {
          ferma?.();
          if (quieto()) {
            P.metti(12);
            return mostra();
          }
          let a = 0;
          P.metti(0);
          mostra();
          ferma = anima(svg, d => {
            a += d;
            if (a > 0.45) {
              a = 0;
              P.metti(P.v + 1);
              mostra();
            }
            return P.v < 12;
          });
        },
        true,
      ),
    ],
    nota,
  );
}
