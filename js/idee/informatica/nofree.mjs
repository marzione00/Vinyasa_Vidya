// Nessun metodo è il migliore.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {tasto, scritta, pannello} from '../strumenti.mjs';

export const testo = [
  'Un programma di apprendimento automatico riceve alcuni esempi già risolti e deve rispondere su casi nuovi. I metodi per farlo sono molti, e ogni anno ne compaiono altri. Viene spontaneo chiedersi se ne esista uno migliore di tutti, qualunque sia il problema. Nel 1996 David Wolpert dimostrò che la risposta è no. Il risultato prende il nome da un detto americano, «no free lunch»: nessun pranzo è gratis.',
  {titolo: 'Un mondo in miniatura'},
  'Si prendano otto casi, ciascuno con una risposta giusta, sì o no. Il problema da imparare è una regola, cioè un elenco di otto risposte, e le regole possibili sono 2⁸ = 256. Al metodo si mostrano le risposte di tre casi, e gli si chiede di indovinare le altre cinque. Il punteggio si calcola soltanto su queste, perché ripetere gli esempi già visti è un merito da poco.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'Si consideri un metodo qualsiasi, raffinato o sciocco. Dopo aver visto i tre esempi, produce una risposta per ciascuno dei casi rimanenti. Se ne guardi uno, il settimo, e si supponga che il metodo risponda sì.',
  'Le regole compatibili con i tre esempi sono 2⁵ = 32, una per ogni modo di riempire i cinque posti vuoti. Si possono raggruppare a coppie, mettendo insieme due regole che coincidono dappertutto tranne che sul settimo caso. In ogni coppia una regola dice sì e l’altra no. Il metodo ha visto gli stessi esempi per entrambe, quindi dà la stessa risposta: con una ha ragione, con l’altra ha torto.',
  {
    conclusione:
      'Sul settimo caso il metodo indovina dunque con metà esatta delle regole. Lo stesso accade per ogni altro caso mai visto, e per qualunque terna di esempi. In media su tutte le regole possibili la sua precisione è del 50 per cento. L’argomento non ha usato alcuna proprietà del metodo, e si ripete identico con più casi e più esempi. Una rete neurale, una moneta e un metodo che risponde sempre il contrario di ciò che gli esempi suggeriscono ottengono la stessa media.',
  },
  {titolo: 'Perché allora si impara'},
  'La media del teorema dà lo stesso peso a tutte le regole. Quasi tutte sono elenchi di sì e di no senza alcun ordine, [[kolmogorov|incomprimibili]] nel senso di Kolmogorov. In un mondo governato da una regola simile gli esempi già visti non direbbero nulla su quelli da vedere, e nessuno potrebbe imparare.',
  'Il mondo in cui viviamo somiglia poco a questa media. Casi vicini hanno spesso risposte vicine, e le regolarità si ripetono. Nell’esperimento è sufficiente limitarsi alle regole che lungo la fila cambiano risposta al massimo una volta, e il metodo che copia l’esempio più vicino stacca nettamente gli altri.',
  'Ogni metodo che funziona contiene un’ipotesi di questo genere. Può essere la vicinanza, oppure l’idea che un gatto resti un gatto anche se spostato in un angolo della fotografia. Il teorema dice che di un’ipotesi non si può fare a meno, e che il merito di un buon risultato va diviso fra il metodo e la sua affinità con il problema.',
  {titolo: 'Un teorema spesso citato male'},
  'Lo si usa a volte per sostenere che un algoritmo vale l’altro. Su un problema determinato, invece, alcuni metodi sono migliori di altri, e lo si può misurare. Fra gli specialisti si discute anche su quanto sia ragionevole la media uniforme. Uno studio recente sostiene che i dati reali hanno in genere complessità bassa e che le reti neurali preferiscono spontaneamente soluzioni di complessità bassa. L’accordo fra le due cose spiegherebbe perché uno stesso modello riesca in campi tanto lontani.',
];

export const nesso = [
  'A chi insegna viene chiesto spesso quale sia la sequenza migliore. La pratica lenta è adatta alla sera o a un giorno di stanchezza, e il mattino di un’altra persona ne chiede una diversa.',
  'Il teorema riguarda algoritmi e medie su tutte le regole possibili, e alle sequenze si applica come immagine. Suggerisce comunque una buona abitudine: davanti a un metodo presentato come universale, chiedere su quali casi sia stato provato e che cosa dia per scontato.',
];

export const fonti = [
  [
    'T. F. Sterkenburg, P. D. Grünwald, The no-free-lunch theorems of supervised learning',
    'https://arxiv.org/pdf/2202.04513',
  ],
  [
    'M. Goldblum e altri, The No Free Lunch Theorem, Kolmogorov Complexity, and the Role of Inductive Biases in Machine Learning',
    'https://arxiv.org/pdf/2304.05366',
  ],
  [
    'T. Lattimore, M. Hutter, No Free Lunch versus Occam’s Razor in Supervised Learning',
    'https://arxiv.org/pdf/1111.3846',
  ],
];

/* ---------- all the worlds ---------- */
export const METODI = {
  vicino: [
    'Copia l’esempio più vicino',
    'vicino',
    (es, i) => {
      let m = null;
      for (const [j, v] of es) if (m === null || Math.abs(j - i) < Math.abs(m[0] - i)) m = [j, v];
      return m ? m[1] : 1;
    },
  ],
  maggioranza: [
    'Segue la maggioranza',
    'maggioranza',
    es => (es.reduce((s, [, v]) => s + (v ? 1 : -1), 0.5) > 0 ? 1 : 0),
  ],
  contrario: ['Fa il contrario del vicino', 'contrario', (es, i) => 1 - METODI.vicino[2](es, i)],
};
export const REGOLE8 = Array.from({length: 256}, (_, n) => Array.from({length: 8}, (_, i) => (n >> i) & 1));
export const ordinate = r => r.slice(1).filter((x, i) => x !== r[i]).length <= 1;
export function precisione(metodo, visti, regole) {
  let ok = 0;
  let tot = 0;
  for (const r of regole) {
    const es = visti.map(i => [i, r[i]]);
    for (let i = 0; i < 8; i++) {
      if (!visti.includes(i)) {
        tot++;
        if (METODI[metodo][2](es, i) === r[i]) ok++;
      }
    }
  }
  return tot ? ok / tot : null;
}
export function esperimento() {
  let visti = [1, 4, 6];
  let tutte = true;
  let r = REGOLE8[0b01110110];
  const tab = h('table', {class: 'worlds'});
  const svg = el('svg', {
    viewBox: '0 0 260 52',
    class: 'few',
    role: 'img',
    'aria-label': 'Precisione media di ciascun metodo',
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const chi = h('div', {class: 'chips', role: 'group', 'aria-label': 'Regole considerate'});
  const insieme = () => (tutte ? REGOLE8 : REGOLE8.filter(ordinate));
  const si = v => (v ? 'sì' : 'no');
  const mostra = () => {
    const es = visti.map(i => [i, r[i]]);
    const R = insieme();
    tab.replaceChildren(
      h(
        'tbody',
        {},
        h(
          'tr',
          {},
          h('th', {scope: 'row'}, 'Regola vera'),
          r.map((v, i) =>
            h(
              'td',
              {},
              h(
                'button',
                {
                  type: 'button',
                  'aria-pressed': visti.includes(i),
                  'aria-label': `Caso ${i + 1}, ${si(v)}, ${visti.includes(i) ? 'mostrato' : 'nascosto'}`,
                  onclick: () => {
                    visti = visti.includes(i) ? visti.filter(j => j !== i) : [...visti, i].sort((a, b) => a - b);
                    if (visti.length > 7) visti = visti.filter(j => j !== i);
                    mostra();
                  },
                },
                si(v),
              ),
            ),
          ),
        ),
        Object.values(METODI).map(([t, , f]) =>
          h(
            'tr',
            {},
            h('th', {scope: 'row'}, t),
            r.map((v, i) => {
              const p = f(es, i);
              return visti.includes(i)
                ? h('td', {class: 'seen'}, '·')
                : h('td', {class: p === v ? 'right' : 'wrong'}, si(p));
            }),
          ),
        ),
      ),
    );
    chi.replaceChildren(
      ...[
        [true, 'Tutte le 256 regole'],
        [false, 'Soltanto le 16 regole ordinate'],
      ].map(([q, t]) =>
        h(
          'button',
          {
            type: 'button',
            'aria-pressed': q === tutte,
            onclick: () => {
              tutte = q;
              altra();
            },
          },
          t,
        ),
      ),
    );
    svg.replaceChildren(
      ...Object.entries(METODI).flatMap(([k, [, t]], i) => {
        const p = precisione(k, visti, R);
        return [
          scritta(66, 13 + i * 15, t, {'text-anchor': 'end'}),
          el('rect', {
            x: 70,
            y: 7 + i * 15,
            width: 140,
            height: 9,
            fill: 'none',
            stroke: 'var(--line-2)',
            'stroke-width': 0.4,
          }),
          el('rect', {x: 70, y: 7 + i * 15, width: 140 * p, height: 9, fill: 'var(--campo)', 'fill-opacity': 0.8}),
          scritta(214, 13.5 + i * 15, `${inCifre(p * 100, 1)}%`, {'text-anchor': 'start', fill: 'var(--bright)'}),
        ];
      }),
      el('line', {
        x1: 140,
        x2: 140,
        y1: 4,
        y2: 49,
        stroke: 'var(--bright)',
        'stroke-width': 0.6,
        'stroke-dasharray': '2 1.5',
      }),
    );
    nota.textContent = tutte
      ? 'In media su tutte le regole i tre metodi indovinano metà dei casi nuovi, quali che siano gli esempi mostrati.'
      : 'Se la regola cambia risposta al massimo una volta lungo la fila, la vicinanza diventa un buon indizio, e i metodi si separano.';
  };
  const altra = () => {
    const R = insieme();
    r = R[Math.floor(Math.random() * R.length)];
    mostra();
  };
  mostra();
  return pannello(
    h('div', {}, h('div', {class: 'scroll'}, tab), svg),
    [chi, tasto('Un’altra regola', altra, true)],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Tocca un caso della prima riga per mostrarlo o nasconderlo ai metodi. Quelli mostrati sono evidenziati. La tabella riguarda una regola sola; le barre sono la media esatta su tutte quelle scelte, calcolata sui soli casi nascosti.',
      ),
    ],
  );
}
