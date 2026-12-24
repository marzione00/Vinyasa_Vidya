// Ready-made blocks. One line per asana: key, duration, options.
//   duration: 5 = breaths, 5m = minutes, i = one movement breathing in, e = one movement breathing out
//   options:  2 = both sides, d = right side, s = left side; the rest of the line after «;» is the note
const riga = testo => {
  const [capo, nota = ''] = testo.split(';').map(x => x.trim());
  const [k, d, l = 'n'] = capo.split(/\s+/);
  if (d === 'i' || d === 'e') return {k, r: 1, u: 'v', f: d, l, n: nota};
  return {k, r: parseFloat(d), u: d.endsWith('m') ? 'm' : 'r', f: '', l, n: nota};
};
export const sezione = (t, n, testo, x = '') => ({t, n, x, a: testo.trim().split('\n').map(riga)});

export const SURYA_A = `tadasana 1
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
export const SURYA_B = `tadasana 1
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

export const IN_PIEDI = `padangusthasana 5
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
utthita-parsvasahita 5 2
ardha-baddha-padmottanasana 5 2
utkatasana 5
virabhadrasana-i 5 2
virabhadrasana-ii 5 2`;
export const PRIMA = `dandasana 5
paschimottanasana 15; Cinque respiri per ciascuna delle tre prese: alluci, bordi dei piedi, polso oltre le piante.
purvottanasana 5
ardha-baddha-padma-paschimottanasana 5 2
trianga-mukhaikapada-paschimottanasana 5 2
janu-sirsasana 5 2
janu-sirsasana-b 5 2
janu-sirsasana-c 5 2
marichyasana-a 5 2
marichyasana-b 5 2
marichyasana-c 5 2
marichyasana-d 5 2
navasana 25; Cinque ripetizioni di cinque respiri, con un sollevamento a gambe incrociate fra l’una e l’altra.
bhujapidasana 5
kurmasana 5
supta-kurmasana 5
garbha-pindasana 5; Nove rotolamenti sulla schiena, poi si sale in Kukkuṭāsana.
kukkutasana 5
baddha-konasana 10
upavistha-konasana 5
urdhva-upavistha-konasana 5
supta-konasana 5
supta-padangusthasana 5 2
supta-parsvasahita 5 2
ubhaya-padangusthasana 5
urdhva-mukha-paschimottanasana 5
setu-bandhasana 5`;
const SECONDA = `pasasana 5 2
krounchasana 5 2
shalabhasana 10; Cinque respiri con le braccia lungo i fianchi, cinque con le mani a terra accanto alla vita.
bhekasana 5
dhanurasana 5
parsva-dhanurasana 5 2
dhanurasana 5
ustrasana 5
laghu-vajrasana 5
kapotasana 10; Cinque respiri con le mani ai piedi, cinque con le braccia distese.
supta-vajrasana 5; Nella serie si esegue dal loto, con la presa degli alluci.
bakasana 10; Forma A dalla posizione accosciata, forma B con un balzo.
bharadvajasana 5 2
ardha-matsyendrasana 5 2
eka-pada-sirsasana 5 2
dwi-pada-sirsasana 5
yoganidrasana 5
tittibhasana 5
tittibhasana-b 10; Forma B in piedi, poi forma C camminando con le mani legate.
pincha-mayurasana 5
karandavasana 5
mayurasana 5
nakrasana 5
vatayanasana 5 2
parighasana 5 2
gomukhasana 10 2
sirsasana-ii 5; Prima delle sette verticali sulla testa: Mukta Hasta Śīrṣāsana A.
mukta-hasta-sirsasana 10; Forme B e C.
baddha-hasta-sirsasana 20; Forme A, B, C e D.`;
const TERZA = `vasisthasana 5 2
visvamitrasana 5 2
kasyapasana 5 2
chakorasana 5 2
bhairavasana 5 2
durvasasana 5 2
urdhva-kukkutasana 15; Tre ingressi, A, B e C.
galavasana 5 2
eka-pada-bakasana 10 2; Forme A e B.
eka-pada-koundinyasana-i 5 2
eka-pada-koundinyasana-ii 5 2
astavakrasana 10 2; Forme A e B.
paripurna-matsyendrasana 5 2
viranchyasana 10 2; Forme A e B.
dwi-pada-viparita-dandasana 5
eka-pada-viparita-dandasana 5 2
viparita-salabhasana 5
ganda-bherundasana 5
hanumanasana 5 2
supta-trivikramasana 5 2
trivikramasana 5 2
natarajasana 5 2
rajakapotasana 5
eka-pada-rajakapotasana 5 2`;
export const ARCHI = () => sezione('Archi', 3, 'urdhva-dhanurasana 5');
export const INVERSIONI = () => sezione('Inversioni', 1, `paschimottanasana 10
sarvangasana 15
halasana 8
karnapidasana 8
urdhva-padmasana 8
pindasana 8
matsyasana 8
uttana-padasana 8
sirsasana 15
urdhva-dandasana 5
balasana 5`);
export const LOTO = () => sezione('Loto e riposo', 1, `yoga-mudrasana 10
padmasana 10
tolasana 10
savasana 5m`);
export const PASSAGGIO = 'Fra un lato e l’altro e fra una posizione e la successiva si inserisce il vinyāsa: Caturaṅga Daṇḍāsana, Ūrdhva Mukha Śvānāsana, Adho Mukha Śvānāsana.';
const MEZZO_GIRO = (primo, secondo, luna = '') => `pranamasana 1
hasta-uttanasana i
padahastasana e
ashwa-sanchalanasana i ${primo}
${luna && luna + ' ' + primo + '; Nella Scuola di Bihar questa forma si chiama Ardha Candrāsana.\n'}adho-mukha-svanasana e; Nella Scuola di Bihar: Parvatāsana.
ashtanga-namaskara e; Il respiro resta sospeso a vuoto. Chi comincia respira liberamente.
bhujangasana i
adho-mukha-svanasana e
ashwa-sanchalanasana i ${secondo}
${luna && luna + ' ' + secondo + '\n'}padahastasana e
hasta-uttanasana i
pranamasana e`;

export const GRUPPI = ['Saluti', 'Serie dell’Ashtanga', 'Pratiche complete', 'Temi', 'Dai testi'];
export const TEMI = {saluti: 'saluti', piedi: 'posizioni in piedi', flessioni: 'flessioni', estensioni: 'estensioni', torsioni: 'torsioni', anche: 'anche', braccia: 'appoggi sulle braccia', inversioni: 'inversioni', riposo: 'riposo', respiro: 'respiro', testi: 'dai testi'};
// l: level; tema: themes for the filter; gr: group; casa: shown on the entry page
export const BLOCCHI = [
  {id: 'surya-a', l: 1, tema: 'saluti', gr: 0, casa: 1, t: 'Sūrya Namaskāra A', g: 'surya-namaskara', uso: 'Nove vinyāsa.', testo: 'Il primo saluto al sole dell’Ashtanga. Un movimento per ogni inspirazione o espirazione, cinque respiri nel cane a testa in giù.', s: [sezione('Sūrya Namaskāra A', 5, SURYA_A)]},
  {id: 'surya-b', l: 1, tema: 'saluti', gr: 0, casa: 1, t: 'Sūrya Namaskāra B', g: 'virabhadrasana-i', uso: 'Diciassette vinyāsa.', testo: 'Il secondo saluto, con Utkaṭāsana e Vīrabhadrāsana I a destra e a sinistra.', s: [sezione('Sūrya Namaskāra B', 3, SURYA_B)]},
  {id: 'bihar', l: 1, tema: 'saluti', gr: 0, t: 'Saluto al sole in dodici passi', g: 'ashtanga-namaskara', uso: 'La forma della Scuola di Bihar.', testo: 'Una gamba per volta e otto appoggi a terra. Due mezzi giri, uno per lato, formano un giro completo.', s: [sezione('Primo mezzo giro', 3, MEZZO_GIRO('d', 's')), sezione('Secondo mezzo giro', 3, MEZZO_GIRO('s', 'd'))]},
  {id: 'luna', l: 1, tema: 'saluti', gr: 0, t: 'Candra Namaskāra', g: 'chandra-namaskara', uso: 'Il saluto alla luna in quattordici posizioni.', testo: 'Deriva dal saluto in dodici passi: dopo ciascun affondo le braccia salgono ad arco. Si pratica lentamente, di preferenza la sera.', s: [sezione('Primo mezzo giro', 2, MEZZO_GIRO('d', 's', 'anjaneyasana 1')), sezione('Secondo mezzo giro', 2, MEZZO_GIRO('s', 'd', 'anjaneyasana 1'))]},
  {id: 'in-piedi', l: 2, tema: 'piedi', gr: 1, t: 'Posizioni in piedi', g: 'trikonasana', uso: 'La sequenza fondamentale dell’Ashtanga.', testo: 'Da Pādāṅguṣṭhāsana a Vīrabhadrāsana II, nell’ordine della prima serie.', s: [sezione('Posizioni in piedi', 1, IN_PIEDI)]},
  {id: 'serie-1', l: 2, tema: 'piedi flessioni torsioni inversioni', gr: 1, casa: 1, t: 'Prima serie completa', g: 'marichyasana-c', uso: 'Yoga Cikitsā, dall’apertura al riposo.', testo: 'Saluti, posizioni in piedi, posizioni sedute e chiusura. La durata non comprende i vinyāsa di passaggio, che la allungano sensibilmente.', s: [sezione('Sūrya Namaskāra A', 5, SURYA_A), sezione('Sūrya Namaskāra B', 3, SURYA_B), sezione('Posizioni in piedi', 1, IN_PIEDI), sezione('Prima serie', 1, PRIMA, PASSAGGIO), ARCHI(), INVERSIONI(), LOTO()]},
  {id: 'serie-2', l: 3, tema: 'estensioni torsioni braccia inversioni', gr: 1, casa: 1, t: 'Serie intermedia', g: 'kapotasana', uso: 'Nāḍī Śodhana, il solo nucleo centrale.', testo: 'Si pratica dopo i saluti e le posizioni in piedi e si completa con la chiusura. Manca Supta Ūrdhva Pāda Vajrāsana, che nella serie sta fra Gomukhāsana e le verticali.', s: [sezione('Serie intermedia', 1, SECONDA, PASSAGGIO)]},
  {id: 'serie-3', l: 3, tema: 'braccia estensioni', gr: 1, t: 'Serie avanzata A', g: 'eka-pada-koundinyasana-i', uso: 'Sthira Bhāga, materiale di studio.', testo: 'Per chi pratica già le due serie precedenti con un insegnante. Mancano Skandāsana e Dighāsana, che non hanno ancora una figura nella forma di questa serie.', s: [sezione('Serie avanzata A', 1, TERZA, PASSAGGIO)]},
  {id: 'chiusura', l: 2, tema: 'inversioni', gr: 1, t: 'Sequenza di chiusura', g: 'sarvangasana', uso: 'Archi, inversioni e riposo.', testo: 'Da Ūrdhva Dhanurāsana a Śavāsana, con la candela e la verticale sulla testa.', s: [ARCHI(), INVERSIONI(), LOTO()]},
  {id: 'breve', l: 1, tema: 'piedi flessioni inversioni', gr: 2, casa: 1, t: 'Pratica breve', g: 'padmasana', uso: 'Una pratica completa per chi ha poco tempo.', testo: 'Saluti al sole, posizioni in piedi e sedute, candela e riposo.', s: [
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
  {id: 'dolce', l: 1, tema: 'riposo', gr: 2, casa: 1, t: 'Pratica lenta', g: 'viparita-karani', uso: 'Per la sera o per un giorno di stanchezza.', testo: 'Posizioni a terra, tenute a lungo e sostenute da coperte o cuscini, con un riposo più ampio.', s: [
    sezione('Apertura', 1, 'supta-baddha-konasana 3m; Un cuscino sotto ciascun ginocchio.'),
    sezione('Mobilità della schiena', 8, `bitilasana i
marjaryasana e`),
    sezione('A terra', 1, `parsva-balasana 8 2
balasana 10
salamba-bhujangasana 10
adho-mukha-kapotasana 10 2
paschimottanasana 15; Ginocchia leggermente flesse, una coperta sulle gambe.`),
    sezione('Chiusura', 1, `apanasana 10
supta-matsyendrasana 10 2
viparita-karani 5m; Gambe appoggiate al muro.
savasana 8m`)]},
  {id: 'mattino', l: 1, tema: 'piedi saluti', gr: 2, t: 'Un quarto d’ora al mattino', g: 'virabhadrasana-ii', uso: 'Una pratica breve e in piedi.', testo: 'Mobilità, tre saluti, posizioni in piedi e un breve riposo.', s: [
    sezione('Mobilità', 5, `bitilasana i
marjaryasana e`),
    sezione('Sūrya Namaskāra A', 3, SURYA_A),
    sezione('In piedi', 1, `virabhadrasana-ii 5 2
parsvakonasana 5 2
trikonasana 5 2
prasarita-padottanasana-a 5
vrksasana 8 2`),
    sezione('A terra', 1, `setu-bandha-sarvangasana 8
supta-matsyendrasana 8 2
savasana 4m`)]},
  {id: 'schiena', l: 2, tema: 'estensioni', gr: 3, casa: 1, t: 'Aperture della schiena', g: 'natarajasana', uso: 'Dal cobra a Naṭarājāsana.', testo: 'Una progressione di archi, con una posizione di compenso alla fine.', s: [sezione('Aperture della schiena', 1, `bhujangasana 5
urdhva-mukha-svanasana 5
adho-mukha-svanasana 5
anjaneyasana 5 2
setu-bandha-sarvangasana 5
ustrasana 5
urdhva-dhanurasana 5
eka-pada-rajakapotasana 5 2
natarajasana 5 2
balasana 10; Lascia che la schiena si allunghi.`)]},
  {id: 'anche', l: 2, tema: 'anche', gr: 3, t: 'Verso il loto', g: 'agnistambhasana', uso: 'Rotazione delle anche.', testo: 'Una progressione che prepara Padmāsana senza chiedere al ginocchio ciò che spetta all’anca.', s: [sezione('Verso il loto', 1, `malasana 8
skandasana 5 2
utthan-pristhasana 8 2
adho-mukha-kapotasana 10 2
baddha-konasana 10
hindolasana 5 2
agnistambhasana 8 2
gomukhasana 5 2
ardha-padmasana 10 2
padmasana 10; Chi avverte dolore al ginocchio resta in mezzo loto o a gambe incrociate.
dandasana 5`)]},
  {id: 'torsioni', l: 2, tema: 'torsioni', gr: 3, t: 'Torsioni', g: 'ardha-matsyendrasana', uso: 'In piedi, da seduti, da supini.', testo: 'Torsioni in piedi, sedute e supine, ciascuna sui due lati.', s: [sezione('Torsioni', 1, `parivrtta-anjaneyasana 5 2
parivrtta-trikonasana 5 2
prasarita-padottanasana-a 5
bharadvajasana 5 2
marichyasana-c 5 2
ardha-matsyendrasana 5 2
paschimottanasana 10
supta-matsyendrasana 10 2
savasana 5m`)]},
  {id: 'braccia', l: 3, tema: 'braccia', gr: 3, t: 'Appoggi sulle braccia', g: 'bakasana', uso: 'Dalla tavola alla gru e oltre.', testo: 'Preparazione dei polsi e delle spalle, poi sei equilibri di difficoltà crescente.', s: [sezione('Preparazione', 1, `bharmanasana 5
phalakasana 5
makara-adho-mukha-svanasana 5
adho-mukha-svanasana 5
malasana 8
vasisthasana 5 2`), sezione('Equilibri', 1, `kakasana 5
bakasana 5
parsva-bakasana 5 2
bhujapidasana 5
eka-hasta-bhujasana 5 2
astavakrasana 5 2`), sezione('Ritorno', 1, `purvottanasana 5
balasana 10`)]},
  {id: 'respiro', l: 1, tema: 'respiro riposo', gr: 3, casa: 1, t: 'Respiro e raccoglimento', g: 'dhyana', uso: 'Mezz’ora da seduti.', testo: 'Quattro pratiche senza ritenzioni, seguite da un breve riposo.', s: [sezione('Respiro e raccoglimento', 1, `sukhasana 10
ujjayi 5m
nadi-shodhana 6m; Durate uguali per inspirazione ed espirazione, senza trattenere il respiro.
bhramari 10
dhyana 10m
savasana 5m`)]},
  {id: 'hatha', l: 2, tema: 'testi', gr: 4, casa: 1, t: 'Le āsana della Haṭhapradīpikā', g: 'mayurasana', uso: 'Quattordici posizioni del primo capitolo.', testo: 'L’ordine segue il testo, composto intorno al 1400, che ne descrive quindici: manca Uttāna Kūrmāsana. Le figure mostrano le forme moderne, che in alcuni casi, come Vīrāsana, Kūrmāsana e Dhanurāsana, differiscono da quelle descritte.', s: [sezione('Haṭhapradīpikā, capitolo I', 1, `svastikasana 5
gomukhasana 5 2
virasana 5
kurmasana 5
kukkutasana 5
dhanurasana 5
ardha-matsyendrasana 5 2
paschimottanasana 5
mayurasana 5
savasana 3m
siddhasana 10
padmasana 10
simhasana 5
bhadrasana 5`)]},
];
