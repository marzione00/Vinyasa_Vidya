// Ready-made blocks. One line per asana: key, duration, options.
//   duration: 5 = breaths, 5m = minutes, i = one movement breathing in, e = one movement breathing out
//   options:  2 = both sides, d = right side, s = left side; the rest of the line after «;» is the note
const riga = testo => {
  const [capo, nota = ''] = testo.split(';').map(x => x.trim());
  const [k, d, l = 'n'] = capo.split(/\s+/);
  if (d === 'i' || d === 'e') return {k, r: 1, u: 'v', f: d, l, n: nota};
  return {k, r: parseFloat(d), u: d.endsWith('m') ? 'm' : 'r', f: '', l, n: nota};
};
const sezione = (t, n, testo, x = '') => ({t, n, x, a: testo.trim().split('\n').map(riga)});

const SURYA_A = `tadasana 1
urdhva-vrksasana i
uttanasana e
ardha-uttanasana i
chaturanga-dandasana e
urdhva-mukha-svanasana i
adho-mukha-svanasana 5
ardha-uttanasana i
uttanasana e
urdhva-vrksasana i
tadasana e`;
const VINYASA = `chaturanga-dandasana e
urdhva-mukha-svanasana i`;
const SURYA_B = `tadasana 1
utkatasana i
uttanasana e
ardha-uttanasana i
${VINYASA}
adho-mukha-svanasana e
virabhadrasana-i i d
${VINYASA}
adho-mukha-svanasana e
virabhadrasana-i i s
${VINYASA}
adho-mukha-svanasana 5
ardha-uttanasana i
uttanasana e
utkatasana i
tadasana e`;

export const BLOCCHI = [
  {id: 'surya-a', t: 'Sūrya Namaskāra A', g: 'surya-namaskara', uso: 'Nove vinyāsa.', testo: 'Il primo saluto al sole dell’Ashtanga. Un movimento per ogni inspirazione o espirazione, cinque respiri nel cane a testa in giù.', s: [sezione('Sūrya Namaskāra A', 5, SURYA_A)]},
  {id: 'surya-b', t: 'Sūrya Namaskāra B', g: 'virabhadrasana-i', uso: 'Diciassette vinyāsa.', testo: 'Il secondo saluto, con Utkaṭāsana e Vīrabhadrāsana I a destra e a sinistra.', s: [sezione('Sūrya Namaskāra B', 3, SURYA_B)]},
  {id: 'in-piedi', t: 'Posizioni in piedi', g: 'trikonasana', uso: 'La sequenza fondamentale dell’Ashtanga.', testo: 'Da Pādāṅguṣṭhāsana a Vīrabhadrāsana II, nell’ordine della prima serie.', s: [sezione('Posizioni in piedi', 1, `padangusthasana 5
padahastasana 5
trikonasana 5 2
parivrtta-trikonasana 5 2
parsvakonasana 5 2
parivrtta-parsvakonasana 5 2
prasarita-padottanasana-a 5
prasarita-padottanasana-b 5
prasarita-padottanasana-c 5
prasarita-padottanasana-d 5
parsvottanasana 5 2
utthita-hasta-padangusthasana 5 2
ardha-baddha-padmottanasana 5 2
utkatasana 5
virabhadrasana-i 5 2
virabhadrasana-ii 5 2`)]},
  {id: 'chiusura', t: 'Sequenza di chiusura', g: 'sarvangasana', uso: 'Archi, inversioni e riposo.', testo: 'Da Ūrdhva Dhanurāsana a Śavāsana, con la candela e la verticale sulla testa.', s: [sezione('Archi', 3, 'urdhva-dhanurasana 5'), sezione('Inversioni', 1, `paschimottanasana 10
sarvangasana 15
halasana 8
karnapidasana 8
urdhva-padmasana 8
pindasana 8
matsyasana 8
uttana-padasana 8
sirsasana 15
balasana 5`), sezione('Loto e riposo', 1, `yoga-mudrasana 10
padmasana 10
tolasana 10
savasana 5m`)]},
  {id: 'breve', t: 'Pratica breve', g: 'padmasana', uso: 'Una pratica completa per chi ha poco tempo.', testo: 'Saluti al sole, posizioni in piedi e sedute, candela e riposo. Tutte le figure sono già nel nuovo disegno.', s: [
    sezione('Apertura', 1, 'sukhasana 10; Ascolta il respiro prima di cominciare.'),
    sezione('Sūrya Namaskāra A', 3, SURYA_A),
    sezione('In piedi', 1, `trikonasana 5 2
parsvakonasana 5 2
prasarita-padottanasana-a 5
parsvottanasana 5 2
vrksasana 5 2`),
    sezione('A terra', 1, `dandasana 5
paschimottanasana 10
purvottanasana 5
janu-sirsasana 5 2
marichyasana-c 5 2
navasana 5
baddha-konasana 10`),
    sezione('Chiusura', 1, `setu-bandha-sarvangasana 5
sarvangasana 15
halasana 8
matsyasana 5
padmasana 10
savasana 5m`)]},
  {id: 'schiena', t: 'Aperture della schiena', g: 'natarajasana', uso: 'Dal cobra a Naṭarājāsana.', testo: 'Una progressione di archi, con una posizione di compenso alla fine.', s: [sezione('Aperture della schiena', 1, `bhujangasana 5
urdhva-mukha-svanasana 5
adho-mukha-svanasana 5
anjaneyasana 5 2
setu-bandha-sarvangasana 5
ustrasana 5
urdhva-dhanurasana 5
eka-pada-rajakapotasana 5 2
natarajasana 5 2
balasana 10; Lascia che la schiena si allunghi.`)]},
];
