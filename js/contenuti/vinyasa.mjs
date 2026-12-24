// Entering and leaving the asanas: the numbered movements of the Ashtanga count, from the lists of
// AshtangaYoga.info for the first and second series. Only the numbered movements are kept.
//   i / e = breathing in / out; * = the pose itself, held; then the figure and what happens
//   A = 1-6, from standing to the downward dog       P = the first four of them
//   M = up, back, upward dog, downward dog           F = M and the return to standing (6)
//   G = F without «up» (5)       H = G without «back», after a roll or from the ground (4)
const PEZZI = {
  P: [
    'i urdhva-vrksasana braccia in alto',
    'e uttanasana flessione',
    'i ardha-uttanasana capo su',
    'e chaturanga-dandasana indietro',
  ],
  C: ['i urdhva-mukha-svanasana petto su', 'e adho-mukha-svanasana bacino su'],
  S: ['i lolasana solleva', 'e chaturanga-dandasana indietro'],
  R: ['i ardha-uttanasana salta avanti, capo su', 'e uttanasana flessione'],
  D: ['e chaturanga-dandasana indietro'],
};
const GRUPPI = {A: 'P C', P: 'P', M: 'S C', F: 'S C R', G: 'D C R', H: 'C R'};
const due = (k, destra, sinistra, su = 'capo su') =>
  `A; i dandasana siedi, ${destra}; e* ${k} destra; i ${k} ${su}; M; i dandasana siedi, ${sinistra}; e* ${k} sinistra; i ${k} ${su}; F`;
const seduta = 'i dandasana siedi, gambe tese';
const disteso = 'i savasana distenditi';
const oltre = 'i halasana gambe oltre il capo, afferra i piedi';
const rotola = 'i halasana rotola indietro, Cakrāsana';
const sollevati = 'i tittibhasana gambe sulle braccia; e bakasana gambe indietro';
const guerrieri =
  'A; i* virabhadrasana-i destra; e* virabhadrasana-i sinistra; i* virabhadrasana-ii sinistra; e* virabhadrasana-ii destra; F';
const gamba = l =>
  `i utthita-hasta-padangusthasana gamba ${l} su; e* utthita-hasta-padangusthasana busto avanti; i utthita-hasta-padangusthasana capo su; e* utthita-parsvasahita gamba di lato; i utthita-hasta-padangusthasana gamba al centro; e utthita-hasta-padangusthasana verso la fronte; i* utthita-hasta-padangusthasana mani ai fianchi`;
const supina = l =>
  `i supta-padangusthasana gamba ${l} su; e* supta-padangusthasana mento alla tibia; i supta-padangusthasana capo giù; e* supta-parsvasahita gamba di lato; i supta-padangusthasana gamba al centro; e supta-padangusthasana mento alla tibia; i supta-padangusthasana capo giù; e savasana gamba a terra`;
const loto = l =>
  `i ardha-baddha-padma-vrksasana lega il loto, ${l}; e* ardha-baddha-padmottanasana ${l}; i ardha-baddha-padmottanasana capo su; i ardha-baddha-padma-vrksasana risali`;
const verticale = k => `A; i catur-svanasana prepara l’appoggio; i* ${k}; G`;
const prono = k => `P; i* ${k}; H`;
const seduto2 = (k, d, s) => `A; ${seduta}; e* ${k} ${d}; M; ${seduta}; e* ${k} ${s}; F`;
const torsione = k => `A; i* ${k} destra; M; i* ${k} sinistra; F`;
const arco = (k, giu) => `A; i vajrasana in ginocchio, inarca; e* ${k}; i vajrasana ${giu}; F`;
const V = {
  'utthita-hasta-padangusthasana': `${gamba('destra')}; ${gamba('sinistra')}`,
  'ardha-baddha-padmottanasana': `${loto('destra')}; e tadasana torna in piedi; ${loto('sinistra')}`,
  utkatasana: 'A; i* utkatasana; F',
  'virabhadrasana-i': guerrieri,
  'virabhadrasana-ii': guerrieri,
  paschimottanasana: `A; ${seduta}; i paschimottanasana afferra i piedi, capo su; e* paschimottanasana; i paschimottanasana capo su; F`,
  purvottanasana: `A; ${seduta}; i* purvottanasana; e dandasana scendi; F`,
  'ardha-baddha-padma-paschimottanasana': due(
    'ardha-baddha-padma-paschimottanasana',
    'loto destro legato',
    'loto sinistro legato',
  ),
  'trianga-mukhaikapada-paschimottanasana': due(
    'trianga-mukhaikapada-paschimottanasana',
    'gamba destra indietro',
    'gamba sinistra indietro',
  ),
  ...Object.fromEntries(
    ['janu-sirsasana', 'janu-sirsasana-b', 'janu-sirsasana-c', 'marichyasana-a'].map(k => [
      k,
      due(k, 'gamba destra flessa', 'gamba sinistra flessa'),
    ]),
  ),
  'marichyasana-b': due('marichyasana-b', 'destra flessa, sinistra nel loto', 'sinistra flessa, destra nel loto'),
  'marichyasana-c': torsione('marichyasana-c'),
  'marichyasana-d': torsione('marichyasana-d'),
  navasana: 'A; i* navasana; F',
  bhujapidasana: `A; i bhujapidasana salta sulle braccia; e* bhujapidasana mento verso terra; ${sollevati}; G`,
  kurmasana: `A; i* kurmasana; i tittibhasana solleva; e* supta-kurmasana; ${sollevati}; G`,
  'garbha-pindasana': `A; ${seduta}; e* garbha-pindasana; e garbha-pindasana rotola nove volte; F`,
  kukkutasana: `A; ${seduta}; e padmasana chiudi il loto; i* kukkutasana; F`,
  'baddha-konasana':
    'A; i baddha-konasana piega le gambe; e* baddha-konasana mento verso terra; i baddha-konasana risali; e* baddha-konasana fronte ai piedi; i baddha-konasana risali; F',
  'upavistha-konasana':
    'A; i upavistha-konasana afferra i piedi, capo su; e* upavistha-konasana; i upavistha-konasana capo su; i* urdhva-upavistha-konasana; F',
  'supta-konasana': `A; ${disteso}; i* supta-konasana; i urdhva-upavistha-konasana rotola in su; i upavistha-konasana scendi, capo su; F`,
  'supta-padangusthasana': `A; ${disteso}; ${supina('destra')}; ${supina('sinistra')}; ${rotola}; H`,
  'ubhaya-padangusthasana': `A; ${disteso}; ${oltre}; i* ubhaya-padangusthasana; F`,
  'urdhva-mukha-paschimottanasana': `A; ${disteso}; ${oltre}; i ubhaya-padangusthasana rotola in su; e* urdhva-mukha-paschimottanasana; i ubhaya-padangusthasana capo su; F`,
  'setu-bandhasana': `A; ${disteso}; i matsyasana solleva gambe e capo, prepara; i* setu-bandhasana; e savasana scendi; ${rotola}; H`,
  'urdhva-dhanurasana': `A; ${disteso}; i setu-bandha-sarvangasana prepara mani e piedi; i* urdhva-dhanurasana; e savasana scendi; ${rotola}; H`,
  pasasana: 'A; i* pasasana sinistra; i* pasasana destra; F',
  krounchasana: due('krounchasana', 'gamba destra indietro', 'gamba sinistra indietro'),
  shalabhasana: 'P; i* shalabhasana; i* shalabhasana mani ruotate; C; i ardha-uttanasana salta avanti, capo su',
  bhekasana: prono('bhekasana'),
  dhanurasana: prono('dhanurasana'),
  'parsva-dhanurasana':
    'P; i dhanurasana solleva; e* parsva-dhanurasana destra; i dhanurasana torna al centro; e* parsva-dhanurasana sinistra; i* dhanurasana; H',
  ustrasana: arco('ustrasana', 'risali'),
  'laghu-vajrasana': arco('laghu-vajrasana', 'risali'),
  kapotasana:
    'A; i vajrasana in ginocchio, inarca; e* kapotasana mani ai piedi; i* kapotasana braccia distese; i vajrasana risali; F',
  'supta-vajrasana': `A; ${seduta}; e baddha-padmasana loto legato; e* supta-vajrasana; F`,
  bakasana: 'A; i* bakasana; F',
  bharadvajasana: seduto2('bharadvajasana', 'destra', 'sinistra'),
  'ardha-matsyendrasana': seduto2('ardha-matsyendrasana', 'destra', 'sinistra'),
  'eka-pada-sirsasana': due(
    'eka-pada-sirsasana',
    'gamba destra dietro la testa',
    'gamba sinistra dietro la testa',
    'risali',
  ),
  'dwi-pada-sirsasana': `A; i* dwi-pada-sirsasana; ${sollevati}; G`,
  yoganidrasana: `A; ${disteso}; i* yoganidrasana; ${rotola}; H`,
  tittibhasana: `A; i* tittibhasana; e* tittibhasana-b; e* tittibhasana-b cinque passi avanti, cinque indietro; ${sollevati}; G`,
  'pincha-mayurasana': verticale('pincha-mayurasana'),
  karandavasana:
    'A; i catur-svanasana prepara l’appoggio; i pincha-mayurasana solleva; e* karandavasana; i pincha-mayurasana risali; G',
  mayurasana:
    'i ardha-uttanasana piedi aperti, mani ruotate; e uttanasana flessione; i ardha-uttanasana capo su; e phalakasana salta indietro; i* mayurasana; H',
  nakrasana:
    'i urdhva-vrksasana braccia in alto; e uttanasana flessione; i ardha-uttanasana capo su; e* nakrasana; i nakrasana cinque balzi avanti, cinque indietro; H',
  vatayanasana:
    'i ardha-baddha-padma-vrksasana loto destro legato; e ardha-baddha-padmottanasana flessione; i ardha-baddha-padmottanasana capo su; D; C; i* vatayanasana destra; M; i* vatayanasana sinistra; M; i ardha-uttanasana salta avanti, capo su; e uttanasana flessione; i ardha-uttanasana capo su; i tadasana risali',
  parighasana: due('parighasana', 'gamba destra indietro', 'gamba sinistra indietro'),
  gomukhasana: `A; ${seduta}; e* gomukhasana gamba destra sopra; i* gomukhasana braccio destro su; M; ${seduta}; e* gomukhasana gamba sinistra sopra; i* gomukhasana braccio sinistro su; F`,
  'sirsasana-ii': verticale('sirsasana-ii'),
  'mukta-hasta-sirsasana': verticale('mukta-hasta-sirsasana'),
  'baddha-hasta-sirsasana': verticale('baddha-hasta-sirsasana'),
};
Object.assign(V, {
  'utthita-parsvasahita': V['utthita-hasta-padangusthasana'],
  'supta-kurmasana': V.kurmasana,
  'urdhva-upavistha-konasana': V['upavistha-konasana'],
  'supta-parsvasahita': V['supta-padangusthasana'],
  'tittibhasana-b': V.tittibhasana,
});
export const NOTE = {
  'garbha-pindasana': 'La fonte dichiara 14 vinyāsa e ne numera 15.',
  'upavistha-konasana': 'La fonte dichiara 15 vinyāsa e ne numera 16.',
  'urdhva-upavistha-konasana': 'La fonte dichiara 15 vinyāsa e ne numera 16.',
  mayurasana: 'In questa posizione le mani restano rivolte verso i piedi anche nei movimenti che la seguono.',
  'supta-vajrasana': 'La serie parte dal loto; la figura mostra la forma dalla seduta sui talloni.',
  vatayanasana: 'Fino alla prima posizione la gamba destra resta nel loto, poi la sinistra.',
};
const aperto = t =>
  t.split(';').flatMap(x => {
    x = x.trim();
    return GRUPPI[x] ? GRUPPI[x].split(' ').flatMap(p => PEZZI[p]) : (PEZZI[x] ?? [x]);
  });
// [{f: 'i' | 'e', k, t, posa, n}]
export function movimenti(k) {
  return V[k]
    ? aperto(V[k]).map((r, j) => {
        const [, f, posa, g, t] = /^([ie])(\*?) (\S+) ?(.*)$/.exec(r);
        return {f, k: g, t, posa: !!posa, n: j + 1};
      })
    : null;
}
export const CONTATE = Object.keys(V);
