// Due respiri che si ritrovano.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {cursore, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Due persone sedute l’una accanto all’altra cominciano a inspirare nello stesso istante. La prima completa un respiro ogni 10 secondi, la seconda ogni 6, e si intende stabilire dopo quanto tempo le due inspirazioni torneranno a coincidere. Occorre determinare il più piccolo multiplo comune a 10 e a 6. Per numeri così piccoli il risultato, 30, è immediato; per numeri grandi si dispone di un procedimento descritto da Euclide nel settimo libro degli Elementi, che i calcolatori eseguono tuttora, per esempio nei protocolli crittografici che proteggono gli acquisti in rete.',
  {titolo: 'Il massimo comune divisore'},
  'Il procedimento determina il più grande numero che divide entrambi, dal quale il multiplo si ricava immediatamente. Si divide il maggiore per il minore, quindi il minore per il resto, e si ripete l’operazione finché il resto è nullo.',
  {codice: ['finché b ≠ 0:', '    (a, b) ← (b, a mod b)', 'risposta: a'].join('\n')},
  'Con 10 e 6 si ottiene 10 = 1 · 6 + 4, poi 6 = 1 · 4 + 2, infine 4 = 2 · 2 + 0. L’ultimo divisore, 2, è il risultato cercato.',
  {esperimento: true},
  'Il disegno rappresenta il calcolo nella forma geometrica propria della matematica greca. Da un rettangolo di 10 per 6 si sottrae il più grande quadrato possibile, e l’operazione si ripete sul rettangolo rimanente. Il lato dell’ultimo quadrato è il massimo comune divisore, e piastrelle di tale misura ricoprono esattamente l’intero rettangolo.',
  {titolo: 'La correttezza del procedimento'},
  'Si scriva la divisione nella forma a = q · b + r. Un numero che divide a e b divide anche r, poiché r = a − q · b; viceversa, un numero che divide b e r divide anche a, in virtù della medesima uguaglianza. Le coppie (a, b) e (b, r) hanno quindi gli stessi divisori comuni e, in particolare, lo stesso massimo. A ogni passo i numeri variano, mentre il massimo comune divisore rimane invariato.',
  {
    conclusione:
      'Il procedimento termina, in quanto ogni resto è minore del precedente e una successione di interi non negativi non può decrescere indefinitamente. Quando il resto si annulla la coppia è (g, 0). Il più grande numero che divide g e zero è g, il quale coincide pertanto con il massimo comune divisore dei numeri di partenza.',
  },
  {titolo: 'Dal divisore al multiplo'},
  'Si ritorni ora al problema dei due respiri. Dividendo a e b per il loro massimo comune divisore g si ottiene a = g · u e b = g · v, con u e v privi di divisori comuni. Un multiplo di a ha la forma k · g · u; perché sia anche multiplo di b occorre che k · u sia multiplo di v, e poiché v non ha divisori comuni con u esso deve dividere k.',
  {
    conclusione:
      'Il più piccolo valore ammissibile di k è v, e il minimo comune multiplo è g · u · v, equivalente al prodotto a · b diviso per g. Con 10 e 6 si ottiene 60 diviso 2, ossia 30 secondi, corrispondenti a tre respiri della prima persona e a cinque della seconda.',
  },
  {titolo: 'L’efficienza'},
  'Dopo due passi il numero maggiore si è ridotto a meno della metà. Il resto r è infatti minore di b, e se b non supera la metà di a la proprietà è immediata; se la supera, b è contenuto in a una sola volta e il resto a − b è minore della metà di a. Per due numeri di cento cifre sono quindi sufficienti meno di settecento divisioni, laddove la ricerca dei divisori uno per uno richiederebbe un tempo superiore all’età dell’universo.',
]);

export const nesso = traduci([
  'Nella conduzione di un gruppo i respiri dei partecipanti hanno durate diverse. Con durate di 4 e 6 secondi le inspirazioni coincidono ogni 12, con durate di 5 e 7 soltanto ogni 35.',
  'Poiché la respirazione non ha la regolarità di un orologio, nella realtà la coincidenza è approssimativa. Il calcolo spiega tuttavia perché alcune coppie di ritmi appaiano concordi e altre discordanti.',
]);

export const fonti = traduci([
  [
    'Euclide, Elementi, libro VII, proposizione 2, edizione di D. E. Joyce',
    'https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html',
  ],
]);

/* ---------- Euclid ---------- */
export function euclide(a, b) {
  const v = [];
  while (b) {
    v.push([a, b, Math.floor(a / b), a % b]);
    [a, b] = [b, a % b];
  }
  return {passi: v, mcd: a};
}
export function esperimento() {
  const svg = el('svg', {viewBox: '0 0 260 118', role: 'img', 'aria-label': tr`Rettangolo diviso in quadrati`});
  const onde = el('svg', {viewBox: '0 0 260 44', class: 'few', role: 'img', 'aria-label': tr`Due respiri a confronto`});
  const conti = h('ol', {class: 'sums'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const mostra = () => {
    const a = Math.max(A.v, B.v);
    const b = Math.min(A.v, B.v);
    const {passi, mcd} = euclide(a, b);
    const m = (a * b) / mcd;
    const z = Math.min(244 / a, 104 / b);
    const x0 = (260 - a * z) / 2;
    const q = [];
    let x = 0;
    let y = 0;
    let w = a;
    let k = b;
    let n = 0;
    while (w > 0 && k > 0) {
      const l = Math.min(w, k);
      q.push(
        el('rect', {
          x: x0 + x * z,
          y: 7 + y * z,
          width: l * z,
          height: l * z,
          fill: 'var(--campo)',
          'fill-opacity': l === mcd ? 0.75 : 0.08 + 0.1 * (n % 4),
          stroke: 'var(--campo)',
          'stroke-width': 0.5,
        }),
      );
      if (l * z > 9) {
        q.push(
          scritta(x0 + (x + l / 2) * z, 7 + (y + l / 2) * z + 2, l, {
            'font-size': Math.min(9, (l * z) / 2.6),
            fill: l === mcd ? 'var(--deep)' : 'var(--ink)',
          }),
        );
      }
      if (w >= k) {
        x += l;
        w -= l;
      } else {
        y += l;
        k -= l;
      }
      n++;
    }
    svg.replaceChildren(...q);
    conti.replaceChildren(...passi.map(([a, b, q, r]) => h('li', {}, `${a} = ${q} · ${b} + ${r}`)));
    const T = m;
    const P = t => 6 + (t / T) * 248;
    const onda = (p, y, c) => {
      let d = '';
      const N = Math.min(1500, Math.max(300, (T / p) * 14));
      for (let i = 0; i <= N; i++) {
        const t = (T * i) / N;
        d += `${i ? 'L' : 'M'}${P(t).toFixed(2)} ${(y - (6 * (1 - Math.cos((2 * Math.PI * t) / p))) / 2).toFixed(2)}`;
      }
      return el('path', {d, fill: 'none', stroke: c, 'stroke-width': 0.8});
    };
    onde.replaceChildren(
      ...[0, T].map(t =>
        el('line', {
          x1: P(t),
          x2: P(t),
          y1: 3,
          y2: 36,
          stroke: 'var(--bright)',
          'stroke-width': 0.5,
          'stroke-dasharray': '1 1.5',
        }),
      ),
      onda(A.v, 16, 'var(--gold)'),
      onda(B.v, 31, 'var(--campo)'),
      scritta(6, 42, '0 s', {'text-anchor': 'start'}),
      scritta(254, 42, `${inCifre(m)} s`, {'text-anchor': 'end'}),
    );
    nota.textContent = tr`Massimo comune divisore ${mcd}, minimo comune multiplo ${inCifre(m)}. Le due inspirazioni coincidono nuovamente dopo ${inCifre(m)} secondi, corrispondenti a ${inCifre(m / A.v)} ${m / A.v === 1 ? tr`respiro` : tr`respiri`} della prima persona e a ${inCifre(m / B.v)} della seconda.`;
  };
  const A = cursore(tr`Primo respiro`, {min: 2, max: 30, v: 10, mostra: x => `${x} s`, cambia: () => mostra()});
  const B = cursore(tr`Secondo respiro`, {min: 2, max: 30, v: 6, mostra: x => `${x} s`, cambia: () => mostra()});
  mostra();
  return pannello(h('div', {}, svg, onde), [A.host, B.host], [nota, conti]);
}
