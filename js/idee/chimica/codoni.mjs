// Perché tre lettere.
import {h} from '../../interfaccia/dom.mjs';
import {cursore, pannello} from '../strumenti.mjs';
import {tr, traduci} from '../../nucleo/lingua.mjs';

export const testo = traduci([
  'Nel 1953 la struttura del DNA era nota, mentre il codice in essa contenuto rimaneva ignoto. Si sapeva che la molecola porta una lunga successione di quattro lettere e che le proteine sono composte di venti costituenti diversi, gli amminoacidi; la prima doveva in qualche modo determinare la struttura delle seconde. George Gamow, fisico fino ad allora attivo nello studio dei nuclei e nella cosmologia, comprese che una parte della risposta poteva essere ottenuta mediante un conteggio.',
  {titolo: 'Il conteggio'},
  'Si supponga che ogni amminoacido sia designato da una parola di lunghezza fissa, scritta con le quattro lettere A, U, G e C dell’RNA, la molecola che trascrive l’informazione del DNA. Le parole di una lettera sono 4. Poiché ogni lettera aggiuntiva moltiplica per quattro le possibilità, le parole di n lettere sono 4ⁿ.',
  'Con due lettere si dispone di 16 parole. Gli amminoacidi sono 20: almeno quattro rimarrebbero privi di una designazione, oppure la condividerebbero con altri, rendendo ambigua la sintesi della proteina.',
  {
    conclusione:
      'Un codice con parole di lunghezza fissa richiede quindi almeno tre lettere, cui corrispondono 64 parole. Il ragionamento fornisce un limite inferiore, senza escludere che in natura le lettere siano in numero maggiore.',
  },
  {titolo: 'L’esperimento del 1961'},
  'Che le lettere siano esattamente tre fu stabilito da Crick, Brenner, Barnett e Watts-Tobin con un esperimento fondato sul modo in cui la successione viene letta. Le parole si susseguono senza spazi e senza sovrapposizioni, a partire da un punto fissato. La cancellazione di una lettera fa scorrere di una posizione tutte le parole successive e ne altera il significato, come accade in un messaggio cifrato quando un carattere viene omesso.',
  {esperimento: true},
  'I quattro ricercatori introdussero o rimossero singole lettere in un gene di un virus dei batteri. L’eliminazione di una o due lettere rendeva il gene inattivo, mentre con l’eliminazione di tre la funzione veniva ripristinata, poiché dopo un breve tratto alterato la lettura ritornava alla suddivisione corretta. La lunghezza della parola era dunque tre.',
  {titolo: 'La ridondanza del codice'},
  'Sessantaquattro parole eccedono largamente quanto è richiesto da venti amminoacidi. Tre di esse segnalano il termine della proteina, e le rimanenti sessantuno si distribuiscono fra gli amminoacidi, la maggior parte dei quali dispone di più designazioni. Un errore di trascrizione conduce così, in molti casi, a un sinonimo e rimane privo di conseguenze. Il medesimo conteggio, applicato in senso inverso, determina i limiti della [[cassetti|compressione dei dati]], problema nel quale si confrontano ugualmente gli oggetti da designare e i nomi disponibili.',
]);

export const nesso = traduci([
  'Nel saluto al sole ogni movimento coincide, in alternanza, con un’inspirazione o con un’espirazione, secondo una lettura a gruppi di due. L’omissione di un movimento ne sposta la suddivisione, e da quel punto ogni gesto coincide con la fase opposta del respiro, analogamente alle parole che seguono la lettera cancellata.',
  'I cinque respiri in Adho Mukha Śvānāsana interrompono l’alternanza e consentono di ristabilire la corrispondenza.',
]);

export const fonti = traduci([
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
]);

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
export const amminoacidi = rna => {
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
    return amminoacidi(rna).map((x, i) => {
      const c = finita ? 'after' : x === '*' ? 'stop' : conf && conf[i] !== x ? 'changed' : null;
      if (x === '*') finita = true;
      return h('li', {class: c}, h('code', {}, rna.slice(3 * i, 3 * i + 3)), h('span', {}, TRE[x]));
    });
  };
  const mostra = () => {
    const r = testo.value;
    const n = Math.min(T.v, r.length);
    const m = n ? r.slice(0, n - 1) + r.slice(n) : r;
    const a = amminoacidi(r);
    const b = amminoacidi(m);
    const diversi = b.filter((x, i) => x !== a[i]).length;
    T.host.querySelector('input').max = r.length;
    prima.replaceChildren(...riga(r));
    dopo.replaceChildren(...riga(m, a));
    nota.textContent = n
      ? tr`Rimossa la lettera ${n}: delle ${b.length} parole rimaste, ${diversi} hanno cambiato significato${a.includes('*') && !b.includes('*') ? tr`, e il segnale di arresto è scomparso` : ''}.`
      : tr`Nessuna lettera è stata rimossa e le due righe coincidono. Il cursore seleziona la lettera da rimuovere.`;
  };
  const testo = h('input', {
    type: 'text',
    value: 'AUGGCUAUCGUUAAAGGUCUGUAA',
    maxlength: 45,
    spellcheck: false,
    autocapitalize: 'characters',
    'aria-label': tr`Sequenza di RNA`,
    oninput: () => {
      testo.value = testo.value
        .toUpperCase()
        .replace(/T/g, 'U')
        .replace(/[^ACGU]/g, '');
      mostra();
    },
  });
  const T = cursore(tr`Lettera da rimuovere`, {
    min: 0,
    max: 24,
    v: 0,
    mostra: x => (x ? tr`${x}ª` : tr`nessuna`),
    cambia: () => mostra(),
  });
  mostra();
  return pannello(
    h(
      'div',
      {class: 'frames'},
      h('p', {}, tr`Lettura originale`),
      prima,
      h('p', {}, tr`Con una lettera in meno`),
      dopo,
    ),
    [h('label', {class: 'slide text'}, h('span', {}, tr`Basi`), testo), T.host],
    [
      nota,
      h(
        'p',
        {class: 'note'},
        tr`Parole possibili: 4 di una lettera, 16 di due, 64 di tre. Gli amminoacidi sono 20. Le parole che seguono un segnale di arresto non vengono lette.`,
      ),
    ],
  );
}
