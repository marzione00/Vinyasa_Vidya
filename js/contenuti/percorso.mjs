// The path: six stages, each a whole practice that keeps the one before and adds something.
import {SURYA_A, SURYA_B, IN_PIEDI, PRIMA, PASSAGGIO, sezione, ARCHI, INVERSIONI, LOTO} from './blocchi.mjs';
import {traduci} from '../nucleo/lingua.mjs';
const A = () => sezione('Sūrya Namaskāra A', 5, SURYA_A);
const B = () => sezione('Sūrya Namaskāra B', 3, SURYA_B);
const riposo = () => sezione('Riposo', 1, 'sukhasana 10\nsavasana 5m');
const breve = () => sezione('Chiusura breve', 1, 'paschimottanasana 10\nsarvangasana 10\nhalasana 5\nmatsyasana 5');
const meta = PRIMA.split('\n')
  .slice(0, PRIMA.split('\n').findIndex(r => r.startsWith('navasana')) + 1)
  .join('\n');
export const TAPPE = traduci([
  {
    id: 'tappa-1',
    titolo: 'Il saluto',
    testo:
      'Il primo saluto al sole insegna ad associare un movimento a ciascuna fase del respiro. Si comincia con un numero ridotto di ripetizioni e si termina in posizione seduta, poi distesa.',
    sezioni: [A(), riposo()],
  },
  {
    id: 'tappa-2',
    titolo: 'Prime posizioni in piedi',
    testo:
      'Si aggiungono il secondo saluto e sei posizioni in piedi, tenute cinque respiri. La sequenza viene memorizzata gradualmente, una posizione dopo l’altra.',
    sezioni: [
      A(),
      B(),
      sezione(
        'In piedi',
        1,
        'padangusthasana 5\npadahastasana 5\ntrikonasana 5 2\nparsvakonasana 5 2\nprasarita-padottanasana-a 5\nparsvottanasana 5 2',
      ),
      riposo(),
    ],
  },
  {
    id: 'tappa-3',
    titolo: 'Chiusura breve',
    testo:
      'La pratica acquisisce una conclusione: una flessione seduta, la candela con le relative compensazioni, il riposo.',
    sezioni: [
      A(),
      B(),
      sezione(
        'In piedi',
        1,
        'padangusthasana 5\npadahastasana 5\ntrikonasana 5 2\nparsvakonasana 5 2\nprasarita-padottanasana-a 5\nparsvottanasana 5 2',
      ),
      breve(),
      riposo(),
    ],
  },
  {
    id: 'tappa-4',
    titolo: 'Tutte le posizioni in piedi',
    testo:
      'Si introducono le torsioni, le altre forme di Prasārita Pādottānāsana, gli equilibri e i guerrieri. Nelle tappe successive questa parte rimane invariata.',
    sezioni: [A(), B(), sezione('Posizioni in piedi', 1, IN_PIEDI), breve(), riposo()],
  },
  {
    id: 'tappa-5',
    titolo: 'La prima metà della prima serie',
    testo:
      'Le posizioni sedute fino a Nāvāsana, con la chiusura completa. Fra un lato e l’altro si inserisce il vinyāsa.',
    sezioni: [
      A(),
      B(),
      sezione('Posizioni in piedi', 1, IN_PIEDI),
      sezione('Prima serie, fino a Nāvāsana', 1, meta, PASSAGGIO),
      ARCHI(),
      INVERSIONI(),
      LOTO(),
    ],
  },
  {
    id: 'tappa-6',
    titolo: 'Prima serie completa',
    testo:
      'La serie si completa con le posizioni da Bhujapīḍāsana a Setu Bandhāsana. Se ne aggiunge una per volta, quando la precedente è stabile.',
    sezioni: [
      A(),
      B(),
      sezione('Posizioni in piedi', 1, IN_PIEDI),
      sezione('Prima serie', 1, PRIMA, PASSAGGIO),
      ARCHI(),
      INVERSIONI(),
      LOTO(),
    ],
  },
]);

// nuove: the asanas that a stage adds to those before it.
const viste = new Set();
for (const p of TAPPE) {
  const chiavi = p.sezioni.flatMap(s => s.a.map(a => a.k));
  p.nuove = new Set(chiavi.filter(k => !viste.has(k)));
  p.nuove.forEach(k => viste.add(k));
}
