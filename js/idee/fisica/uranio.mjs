// Quattordici passi dall’uranio al piombo.
import {h, el} from '../../interfaccia/dom.mjs';
import {cursore, tasto, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Un atomo di uranio-238 può restare immutato per miliardi di anni e poi, in un istante che nessuno sa prevedere, trasformarsi in un altro elemento. Anche il nuovo atomo è instabile, e così il successivo. La successione si arresta al piombo-206, che è stabile. Chi l’ha percorsa tutta ha contato quattordici trasformazioni. Lo stesso numero si ottiene restando seduti a un tavolo, purché si conoscano il punto di partenza e quello di arrivo.',
  {titolo: 'Due soli tipi di passo'},
  'Un nucleo è fatto di protoni e neutroni, detti insieme nucleoni. Il numero dei nucleoni si indica con A ed è quello che accompagna il nome dell’elemento; il numero dei protoni si indica con Z e stabilisce di quale elemento si tratti. L’uranio ha 92 protoni, il piombo 82.',
  'Lungo questa catena i nuclei si trasformano in due modi. Nel decadimento α il nucleo espelle un gruppo di due protoni e due neutroni, cosicché A diminuisce di 4 e Z di 2. Nel decadimento β un neutrone si muta in protone ed emette un elettrone: A resta com’è e Z aumenta di 1.',
  {esperimento: true},
  {titolo: 'Il conteggio'},
  'Il numero di nucleoni scende da 238 a 206, cioè di 32 unità. I decadimenti β lo lasciano intatto, e tutta la discesa è opera dei decadimenti α, che ne tolgono 4 ciascuno. Devono essere otto.',
  'Otto decadimenti α abbassano Z di 16 e porterebbero dai 92 protoni dell’uranio a 76, il numero dell’osmio. Il piombo ne ha 82. Le sei unità che mancano possono venire soltanto dai decadimenti β, che ne aggiungono una per volta.',
  {
    conclusione:
      'Qualunque cammino dall’uranio-238 al piombo-206 composto di questi due passi contiene quindi otto decadimenti α e sei β, quattordici in tutto. L’argomento usa due sole somme e non fa alcuna ipotesi sull’ordine.',
  },
  {titolo: 'Quello che il conteggio lascia aperto'},
  'L’ordine effettivo dipende dalle forze che agiscono nel nucleo, e i tempi sono i più disparati. Metà dell’uranio-238 si trasforma in 4,5 miliardi di anni, metà del polonio-214 in meno di due decimillesimi di secondo. A un certo punto la strada si divide. Il bismuto-214 emette di solito prima una particella β e poi una α, e due volte su diecimila segue l’ordine inverso. I due rami si ricongiungono subito dopo, come il conteggio impone.',
  'Lo stesso ragionamento esclude alcuni arrivi. Poiché A cambia soltanto di quattro in quattro, il resto della sua divisione per 4 è uguale lungo tutta la catena. Per l’uranio-238 è 2, e anche per il piombo-206. I piombi 207 e 208, che danno resto 3 e 0, sono anch’essi stabili e si trovano in natura, ma discendono da altri capostipiti. Una quantità che attraversa inalterata ogni passo si chiama invariante, ed è lo strumento con cui si risolve anche il problema della [[scacchiera|scacchiera senza due angoli]].',
];

export const nesso = [
  'Anche in una sequenza vi sono conti che dipendono dai soli estremi. Sūrya Namaskāra A comincia e finisce in piedi, e la somma dei dislivelli del baricentro è zero in qualunque ordine si dispongano le posizioni intermedie, come mostra la [[#lettura-surya-a|lettura del saluto]].',
  'Per tutto il resto l’ordine è decisivo. Nella catena radioattiva lo stabiliscono le leggi del nucleo, nel saluto il respiro e la possibilità di passare da una posizione all’altra.',
];

export const fonti = [
  [
    'Radioactive Series, ChemPRIME, LibreTexts',
    'https://chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/19:_Nuclear_Chemistry/19.03:_Radioactive_Series',
  ],
  [
    'Uranium series, tempi di dimezzamento e ramificazioni, SUNY Potsdam',
    'https://wiki.potsdam.edu/wikichem/index.php/Radium_series',
  ],
];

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
    'aria-label': 'La catena di decadimenti nel piano di protoni e nucleoni',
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
      ? 'Uranio-238: 92 protoni, 238 nucleoni. Ogni passo è un decadimento α oppure β.'
      : `Passo ${n}: ${nome(v[n])}. Finora ${na} α e ${n - na} β.${n === 14 ? ` Arrivo al piombo-206${ordine === URANIO ? '' : ', anche con quest’ordine inventato'}.` : ''}`;
  };
  const P = cursore('Passi', {min: 0, max: 14, v: 0, mostra: String, cambia: () => mostra()});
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
        'Un passo',
        () => {
          P.metti(Math.min(14, P.v + 1));
          mostra();
        },
        true,
      ),
      tasto('Ordine a caso', caso),
      tasto('Ordine naturale', () => {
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
        'In orizzontale il numero di protoni, in verticale il numero di nucleoni. In oro i decadimenti α, nel colore della materia i β. L’ordine a caso è inventato: serve a mostrare che l’arrivo è lo stesso.',
      ),
    ],
  );
}
