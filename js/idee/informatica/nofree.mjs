// Nessun metodo è il migliore.
import {h, el} from '../../interfaccia/dom.mjs';
import {inCifre} from '../../nucleo/testo.mjs';
import {tasto, scritta, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Un programma di apprendimento automatico riceve un insieme di esempi già risolti e deve fornire risposte su casi nuovi. I metodi disponibili sono numerosi, e altri ne vengono proposti ogni anno; è dunque naturale domandarsi se ne esista uno superiore a tutti gli altri, qualunque sia il problema. Nel 1996 David Wolpert dimostrò che la risposta è negativa. Il risultato prende il nome da un’espressione proverbiale americana, «no free lunch», secondo la quale nessun pranzo è gratuito.',
  {titolo: 'Un modello elementare'},
  'Siano dati otto casi, a ciascuno dei quali corrisponde una risposta corretta, sì o no. L’oggetto dell’apprendimento è una regola, ossia un elenco di otto risposte, e le regole possibili sono 2⁸ = 256. Il metodo riceve le risposte relative a tre casi e deve prevedere le altre cinque. Il punteggio è calcolato esclusivamente su queste ultime, poiché la riproduzione degli esempi già noti non costituisce una prova di apprendimento.',
  {esperimento: true},
  {titolo: 'La dimostrazione'},
  'Si consideri un metodo qualsiasi, indipendentemente dalla sua qualità. Ricevuti i tre esempi, esso produce una risposta per ciascuno dei casi rimanenti. Si esamini uno di questi, il settimo, e si supponga che la risposta sia sì.',
  'Le regole compatibili con i tre esempi sono 2⁵ = 32, una per ogni combinazione delle cinque risposte ignote. Esse possono essere raggruppate in coppie, associando due regole che coincidano ovunque tranne che nel settimo caso. In ogni coppia una regola assegna al settimo caso il sì, l’altra il no. Poiché gli esempi ricevuti sono identici, il metodo fornisce in entrambe le situazioni la stessa risposta, che risulta corretta per una regola ed errata per l’altra.',
  {
    conclusione:
      'Nel settimo caso la risposta del metodo è dunque corretta per esattamente metà delle regole. La conclusione si estende a ogni altro caso ignoto e a qualunque terna di esempi: la precisione media su tutte le regole possibili è del 50 per cento. L’argomento non si è fondato su alcuna proprietà del metodo e si ripete identico con un numero maggiore di casi e di esempi. Una rete neurale, il lancio di una moneta e un metodo che risponda sistematicamente il contrario di quanto suggerito dagli esempi ottengono la stessa media.',
  },
  {titolo: 'Le condizioni dell’apprendimento'},
  'La media considerata dal teorema attribuisce lo stesso peso a tutte le regole, le quali, nella quasi totalità, sono elenchi di sì e di no privi di qualunque ordine, [[kolmogorov|incomprimibili]] nel senso di Kolmogorov. Se la realtà fosse governata da una regola simile, gli esempi noti non fornirebbero alcuna informazione su quelli ignoti, e l’apprendimento sarebbe impossibile.',
  'I problemi reali si discostano notevolmente da questa media, poiché a casi vicini corrispondono spesso risposte vicine e le regolarità si ripetono. Nell’esperimento è sufficiente limitarsi alle regole che lungo la successione dei casi cambiano risposta al massimo una volta perché il metodo che riproduce l’esempio più vicino risulti nettamente superiore agli altri.',
  'Ogni metodo efficace contiene un’ipotesi di questo genere, quale la vicinanza, oppure l’assunzione che l’identità di un oggetto in una fotografia sia indipendente dalla sua posizione. Il teorema afferma che un’ipotesi è indispensabile, e che un buon risultato è attribuibile in parte al metodo, in parte alla sua affinità con il problema.',
  {titolo: 'Un’interpretazione errata'},
  'Il teorema viene talvolta invocato per sostenere che tutti gli algoritmi si equivalgono. Per un problema determinato, al contrario, alcuni metodi sono superiori ad altri, e la differenza è misurabile. Fra gli specialisti si discute inoltre sulla plausibilità della media uniforme. Uno studio recente sostiene che i dati reali hanno in genere complessità bassa e che le reti neurali tendono spontaneamente verso soluzioni di complessità bassa; la corrispondenza fra le due proprietà spiegherebbe perché uno stesso modello risulti efficace in ambiti tanto lontani.',
]);

export const nesso = traduci([
  'Agli insegnanti si domanda spesso quale sia la sequenza migliore. La pratica lenta è indicata per la sera o per una giornata di affaticamento, mentre il mattino di un’altra persona ne richiede una diversa.',
  'Il teorema riguarda algoritmi e medie su tutte le regole possibili, e alle sequenze si applica soltanto come immagine. Ne discende comunque un’indicazione metodologica: di fronte a un metodo presentato come universale, è opportuno accertare su quali casi sia stato verificato e quali ipotesi presupponga.',
]);

export const fonti = traduci([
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
]);

/* ---------- all the worlds ---------- */
export const METODI = {
  vicino: [
    tr`Riproduce l’esempio più vicino`,
    tr`vicino`,
    (es, i) => {
      let m = null;
      for (const [j, v] of es) if (m === null || Math.abs(j - i) < Math.abs(m[0] - i)) m = [j, v];
      return m ? m[1] : 1;
    },
  ],
  maggioranza: [
    tr`Segue la maggioranza degli esempi`,
    tr`maggioranza`,
    es => (es.reduce((s, [, v]) => s + (v ? 1 : -1), 0.5) > 0 ? 1 : 0),
  ],
  contrario: [tr`Risponde il contrario del più vicino`, tr`contrario`, (es, i) => 1 - METODI.vicino[2](es, i)],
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
    'aria-label': tr`Precisione media di ciascun metodo`,
  });
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const chi = h('div', {class: 'chips', role: 'group', 'aria-label': tr`Regole considerate`});
  const insieme = () => (tutte ? REGOLE8 : REGOLE8.filter(ordinate));
  const si = v => (v ? tr`sì` : tr`no`);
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
          h('th', {scope: 'row'}, tr`Regola vera`),
          r.map((v, i) =>
            h(
              'td',
              {},
              h(
                'button',
                {
                  type: 'button',
                  'aria-pressed': visti.includes(i),
                  'aria-label': tr`Caso ${i + 1}, ${si(v)}, ${visti.includes(i) ? tr`mostrato` : tr`nascosto`}`,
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
        [true, tr`Tutte le 256 regole`],
        [false, tr`Soltanto le 16 regole ordinate`],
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
      ? tr`Nella media su tutte le regole la precisione dei tre metodi sui casi nuovi è del 50 per cento, quali che siano gli esempi mostrati.`
      : tr`Se la regola cambia risposta al massimo una volta lungo la successione, la vicinanza diviene un indizio attendibile e i metodi si differenziano.`;
  };
  const altra = () => {
    const R = insieme();
    r = R[Math.floor(Math.random() * R.length)];
    mostra();
  };
  mostra();
  return pannello(
    h('div', {}, h('div', {class: 'scroll'}, tab), svg),
    [chi, tasto(tr`Un’altra regola`, altra, true)],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Toccando un caso della prima riga lo si mostra ai metodi o lo si nasconde; quelli mostrati sono evidenziati. La tabella si riferisce a una sola regola, mentre le barre rappresentano la media esatta su tutte quelle selezionate, calcolata sui soli casi nascosti.`,
      ),
    ],
  );
}
