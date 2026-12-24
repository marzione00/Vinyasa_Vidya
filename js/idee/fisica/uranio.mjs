// Quattordici passi dall’uranio al piombo.
import {h, el} from '../../interfaccia/dom.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Un nucleo di uranio-238 può conservarsi immutato per miliardi di anni e trasformarsi poi, in un istante impossibile da prevedere, nel nucleo di un altro elemento. Anche quest’ultimo è instabile, e altrettanto i successivi, fino al piombo-206, con il quale la successione si arresta. L’intera catena comprende quattordici trasformazioni, numero che si può dedurre senza alcuna osservazione, a partire dai soli nuclei estremi.',
  {titolo: 'I due tipi di decadimento'},
  'Un nucleo è costituito da protoni e neutroni, detti collettivamente nucleoni. Il numero dei nucleoni si indica con A e accompagna il nome dell’elemento; il numero dei protoni si indica con Z e determina di quale elemento si tratti. L’uranio possiede 92 protoni, il piombo 82.',
  'Lungo la catena in esame le trasformazioni sono di due tipi. Nel decadimento α il nucleo espelle un gruppo di due protoni e due neutroni, cosicché A diminuisce di 4 e Z di 2. Nel decadimento β un neutrone si converte in protone con emissione di un elettrone: A rimane invariato e Z aumenta di 1.',
  {esperimento: true},
  {titolo: 'Il conteggio'},
  'Il numero dei nucleoni passa da 238 a 206 e diminuisce dunque di 32 unità. Poiché i decadimenti β lo lasciano invariato, l’intera diminuzione è imputabile ai decadimenti α, ciascuno dei quali sottrae 4 unità: ne occorrono perciò otto.',
  'Otto decadimenti α riducono Z di 16 e porterebbero dai 92 protoni dell’uranio ai 76 dell’osmio, mentre il piombo ne possiede 82. Le sei unità mancanti possono derivare soltanto dai decadimenti β, ciascuno dei quali ne aggiunge una.',
  {
    conclusione:
      'Qualunque successione di questi due tipi di decadimento che conduca dall’uranio-238 al piombo-206 comprende quindi otto decadimenti α e sei β, per un totale di quattordici. L’argomento si fonda su due sole somme e prescinde da ogni ipotesi sull’ordine.',
  },
  {titolo: 'Le questioni che il conteggio non risolve'},
  'L’ordine effettivo dipende dalle forze nucleari, e i tempi di decadimento presentano una grande varietà: per l’uranio-238 il dimezzamento richiede 4,5 miliardi di anni, per il polonio-214 meno di due decimillesimi di secondo. In un punto la catena si ramifica, poiché il bismuto-214 emette di norma prima una particella β e poi una α, ma in due casi su diecimila segue l’ordine inverso. I due rami si ricongiungono immediatamente, come il conteggio impone.',
  'Il medesimo ragionamento consente di escludere alcuni prodotti finali. Poiché A varia soltanto di quattro unità per volta, il resto della divisione di A per 4 si mantiene uguale lungo l’intera catena; per l’uranio-238 e per il piombo-206 vale 2. I piombi 207 e 208, che danno rispettivamente resto 3 e 0, sono anch’essi stabili e presenti in natura, ma discendono da altri capostipiti. Una quantità che si conserva a ogni passo prende il nome di invariante, ed è lo strumento con cui si risolve anche il problema della [[scacchiera|scacchiera priva di due angoli]].',
]);

export const nesso = traduci([
  'Anche in una sequenza alcune grandezze dipendono dai soli estremi. Sūrya Namaskāra A comincia e termina nella stazione eretta, e la somma dei dislivelli del baricentro è nulla qualunque sia l’ordine delle posizioni intermedie, come mostra la [[#lettura-surya-a|lettura del saluto]].',
  'Per ogni altro aspetto l’ordine è determinante. Nella catena radioattiva lo stabiliscono le leggi del nucleo; nel saluto, il respiro e la possibilità di passare da una posizione alla successiva.',
]);

export const fonti = traduci([
  [
    'Radioactive Series, ChemPRIME, LibreTexts',
    'https://chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/19:_Nuclear_Chemistry/19.03:_Radioactive_Series',
  ],
  [
    'Uranium series, tempi di dimezzamento e ramificazioni, SUNY Potsdam',
    'https://wiki.potsdam.edu/wikichem/index.php/Radium_series',
  ],
]);

/* ---------- from uranium to lead ---------- */
const SIMB = [
  'Os',
  'Ir',
  'Pt',
  'Au',
  'Hg',
  'Tl',
  'Pb',
  'Bi',
  'Po',
  'At',
  'Rn',
  'Fr',
  'Ra',
  'Ac',
  'Th',
  'Pa',
  'U',
  'Np',
  'Pu',
  'Am',
  'Cm',
  'Bk',
  'Cf',
]; // from Z = 76
export const URANIO = 'abbaaaaabbabba';
export const nuclei = passi => {
  let Z = 92;
  let A = 238;
  const o = [[Z, A]];
  for (const p of passi) {
    if (p === 'a') {
      Z -= 2;
      A -= 4;
    } else Z += 1;
    o.push([Z, A]);
  }
  return o;
};
export function esperimento() {
  const svg = el('svg', {
    viewBox: '0 0 260 130',
    class: 'few',
    role: 'img',
    'aria-label': tr`La catena di decadimenti nel piano di protoni e nucleoni`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  let ordine = URANIO;
  const mostra = () => {
    const n = P.v;
    const v = nuclei(ordine);
    const zs = v.map(x => x[0]);
    const z0 = Math.min(...zs) - 1;
    const z1 = Math.max(...zs) + 1;
    const X = z => 26 + ((z - z0) / (z1 - z0)) * 222;
    const Y = a => 14 + ((238 - a) / 32) * 100;
    const largo = z1 - z0 <= 14;
    const nome = ([z, a]) => `${SIMB[z - 76]}-${a}`;
    const na = [...ordine.slice(0, n)].filter(x => x === 'a').length;
    svg.replaceChildren(
      ...[238, 230, 222, 214, 206].flatMap(a => [
        el('line', {x1: 22, x2: 252, y1: Y(a), y2: Y(a), stroke: 'var(--line)', 'stroke-width': 0.3}),
        scritta(3, Y(a) + 1.5, a, {'text-anchor': 'start'}),
      ]),
      ...v.slice(1).map((q, i) =>
        el('line', {
          x1: X(v[i][0]),
          y1: Y(v[i][1]),
          x2: X(q[0]),
          y2: Y(q[1]),
          stroke: ordine[i] === 'a' ? 'var(--gold)' : 'var(--campo)',
          'stroke-width': 1.5,
          'stroke-linecap': 'round',
          opacity: i < n ? 1 : 0.16,
        }),
      ),
      ...v.flatMap((q, i) => [
        el('circle', {
          cx: X(q[0]),
          cy: Y(q[1]),
          r: i === n ? 2.8 : 1.7,
          fill: i <= n ? 'var(--bright)' : 'var(--muted)',
          opacity: i <= n ? 1 : 0.4,
        }),
        i <= n && (largo || !i || i === v.length - 1)
          ? scritta(
              X(q[0]) + (i && ordine[i - 1] === 'b' ? 0 : -4),
              Y(q[1]) + (i && ordine[i - 1] === 'b' ? -3.4 : 1.4),
              SIMB[q[0] - 76],
              {'text-anchor': i && ordine[i - 1] === 'b' ? 'middle' : 'end'},
            )
          : '',
      ]),
    );
    nota.textContent = !n
      ? tr`Uranio-238: 92 protoni, 238 nucleoni. Ogni passo è un decadimento α oppure β.`
      : tr`Passo ${n}: ${nome(v[n])}. Decadimenti compiuti: ${na} α e ${n - na} β.${n === 14 ? tr` La catena termina con il piombo-206${ordine === URANIO ? '' : tr`, anche nell’ordine casuale`}.` : ''}`;
  };
  const P = cursore(tr`Passi`, {min: 0, max: 14, v: 0, mostra: String, cambia: () => mostra()});
  const caso = () => {
    const a = [...URANIO];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    ordine = a.join('');
    P.metti(14);
    mostra();
  };
  mostra();
  return pannello(
    svg,
    [
      P.host,
      tasto(
        tr`Un passo`,
        () => {
          P.metti(Math.min(14, P.v + 1));
          mostra();
        },
        true,
      ),
      tasto(tr`Ordine casuale`, caso),
      tasto(tr`Ordine naturale`, () => {
        ordine = URANIO;
        P.metti(0);
        mostra();
      }),
    ],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`In ascissa il numero di protoni, in ordinata il numero di nucleoni; in oro i decadimenti α, nel colore della materia i β. L’ordine casuale è fittizio e ha il solo scopo di mostrare che il nucleo finale rimane lo stesso.`,
      ),
    ],
  );
}
