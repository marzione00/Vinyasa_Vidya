// Perché tre lettere.
import {h} from '../../interfaccia/dom.mjs';
import {cursore, pannello} from '../strumenti.mjs';

export const testo = [
  'Nel 1953 la struttura del DNA era nota e il suo linguaggio era un mistero. Si sapeva che la molecola porta una lunga scritta in quattro lettere e che le proteine sono fatte di venti mattoni diversi, gli amminoacidi. In qualche modo la prima scritta doveva stabilire la seconda. George Gamow, un fisico che fino ad allora si era occupato di nuclei e di cosmologia, vide che una parte della risposta si poteva ottenere con un conteggio.',
  {titolo: 'Il conteggio'},
  'Si supponga che ogni amminoacido sia indicato da una parola di lunghezza fissa, scritta con le quattro lettere A, U, G e C dell’RNA, la copia di lavoro del DNA. Se le parole sono di una lettera ve ne sono 4. Per ogni lettera in più le possibilità si moltiplicano per quattro, cosicché le parole di n lettere sono 4ⁿ.',
  'Con due lettere si arriva a 16 parole. Gli amminoacidi sono 20 e almeno quattro di essi resterebbero senza nome, oppure lo dividerebbero con un altro, e la cellula non saprebbe quale mettere.',
  {
    conclusione:
      'Un codice con parole di lunghezza fissa ha quindi bisogno di almeno tre lettere, che danno 64 parole. Il ragionamento fornisce un minimo e lascia aperta la possibilità che la natura ne usi di più.',
  },
  {titolo: 'L’esperimento del 1961'},
  'A stabilire che le lettere sono proprio tre furono Crick, Brenner, Barnett e Watts-Tobin, con un esperimento che sfrutta il modo in cui il testo viene letto. Le parole si susseguono senza spazi e senza sovrapporsi, a partire da un punto fissato. Se si cancella una lettera, tutte le parole successive scorrono di un posto e cambiano significato, come accade a una frase in codice quando se ne salta un carattere.',
  {esperimento: true},
  'I quattro ricercatori aggiungevano o toglievano singole lettere a un gene di un virus dei batteri. Con una o due lettere in meno il gene smetteva di funzionare. Con tre riprendeva, perché dopo un breve tratto alterato la lettura tornava in passo. Tre era dunque la lunghezza della parola.',
  {titolo: 'Più nomi per la stessa cosa'},
  'Sessantaquattro parole per venti amminoacidi sono molte più del necessario. Tre segnalano la fine della proteina, e le altre sessantuno si distribuiscono fra gli amminoacidi, che in gran parte hanno più di un nome. Un errore di scrittura cade così, spesso, su un sinonimo e passa senza conseguenze. Lo stesso conteggio, applicato alla rovescia, mostra i limiti della [[cassetti|compressione dei dati]]: anche là si confrontano le cose da nominare con i nomi disponibili.',
];

export const nesso = [
  'Nel saluto al sole ogni movimento cade su un’inspirazione o su un’espirazione, a turno. È una lettura a gruppi di due. Chi salta un movimento la fa scorrere, e da quel punto ogni gesto arriva sulla fase sbagliata del respiro, come le parole dopo la lettera cancellata.',
  'I cinque respiri in Adho Mukha Śvānāsana interrompono l’alternanza e permettono a chi ha perso il passo di ritrovarlo.',
];

export const fonti = [
  [
    'The Elaboration of the Central Dogma, Nature Education',
    'https://www.nature.com/scitable/ebooks/the-elaboration-of-the-central-dogma-16553173/126472289',
  ],
  [
    'L’esperimento di Crick, Brenner, Barnett e Watts-Tobin, Nature Reviews',
    'https://www.nature.com/articles/nrmicro2707',
  ],
  [
    'Deciphering the Genetic Code, 1958-1966, National Library of Medicine',
    'https://profiles.nlm.nih.gov/spotlight/sc/feature/deciphering',
  ],
];

/* ---------- words of three letters ---------- */
const CODICE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const TRE = {
  A: 'Ala',
  R: 'Arg',
  N: 'Asn',
  D: 'Asp',
  C: 'Cys',
  Q: 'Gln',
  E: 'Glu',
  G: 'Gly',
  H: 'His',
  I: 'Ile',
  L: 'Leu',
  K: 'Lys',
  M: 'Met',
  F: 'Phe',
  P: 'Pro',
  S: 'Ser',
  T: 'Thr',
  W: 'Trp',
  Y: 'Tyr',
  V: 'Val',
  '*': 'stop',
};
export const traduci = rna => {
  const o = [];
  const n = c => 'UCAG'.indexOf(c);
  for (let i = 0; i + 3 <= rna.length; i += 3) o.push(CODICE[n(rna[i]) * 16 + n(rna[i + 1]) * 4 + n(rna[i + 2])]);
  return o;
};
export function esperimento() {
  const prima = h('ol', {class: 'codons'});
  const dopo = h('ol', {class: 'codons'});
  const nota = h('p', {class: 'reading-line', role: 'status'});
  const riga = (rna, conf) => {
    let finita = false;
    return traduci(rna).map((x, i) => {
      const c = finita ? 'after' : x === '*' ? 'stop' : conf && conf[i] !== x ? 'changed' : null;
      if (x === '*') finita = true;
      return h('li', {class: c}, h('code', {}, rna.slice(3 * i, 3 * i + 3)), h('span', {}, TRE[x]));
    });
  };
  const mostra = () => {
    const r = testo.value;
    const n = Math.min(T.v, r.length);
    const m = n ? r.slice(0, n - 1) + r.slice(n) : r;
    const a = traduci(r);
    const b = traduci(m);
    const diversi = b.filter((x, i) => x !== a[i]).length;
    T.host.querySelector('input').max = r.length;
    prima.replaceChildren(...riga(r));
    dopo.replaceChildren(...riga(m, a));
    nota.textContent = n
      ? `Tolta la lettera ${n}: delle ${b.length} parole rimaste, ${diversi} hanno cambiato significato${a.includes('*') && !b.includes('*') ? ', e il segnale di arresto è scomparso' : ''}.`
      : 'Nessuna lettera tolta: le due righe coincidono. Sposta il cursore per toglierne una.';
  };
  const testo = h('input', {
    type: 'text',
    value: 'AUGGCUAUCGUUAAAGGUCUGUAA',
    maxlength: 45,
    spellcheck: false,
    autocapitalize: 'characters',
    'aria-label': 'Sequenza di RNA',
    oninput: () => {
      testo.value = testo.value
        .toUpperCase()
        .replace(/T/g, 'U')
        .replace(/[^ACGU]/g, '');
      mostra();
    },
  });
  const T = cursore('Lettera da togliere', {
    min: 0,
    max: 24,
    v: 0,
    mostra: x => (x ? `${x}ª` : 'nessuna'),
    cambia: () => mostra(),
  });
  mostra();
  return pannello(
    h('div', {class: 'frames'}, h('p', {}, 'Lettura originale'), prima, h('p', {}, 'Con una lettera in meno'), dopo),
    [h('label', {class: 'slide text'}, h('span', {}, 'Basi'), testo), T.host],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        'Parole possibili: 4 di una lettera, 16 di due, 64 di tre. Gli amminoacidi sono 20. Le parole dopo un segnale di arresto restano non lette.',
      ),
    ],
  );
}
