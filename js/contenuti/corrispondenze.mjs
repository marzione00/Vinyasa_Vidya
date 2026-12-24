// The idea that each ready sequence borrows from a field, with the judgement on it: this is the file to correct.
// The numbers can be checked on the page of the reading.
import {traduci} from '../nucleo/lingua.mjs';

export const CAMPI = traduci({
  fisica: {
    nome: 'Fisica',
    lettura: 'Moto',
    descrizione:
      'Il corpo considerato come sistema meccanico. A ogni figura corrispondono un’altezza del baricentro e un’energia.',
  },
  chimica: {
    nome: 'Chimica',
    lettura: 'Molecola',
    descrizione: 'La sequenza considerata come una catena, che si ripiega per effetto dei legami fra āsana uguali.',
  },
  matematica: {
    nome: 'Matematica',
    lettura: 'Dimostrazione',
    descrizione:
      'La sequenza considerata come una derivazione, nella quale ogni āsana si fonda su quelle che la preparano.',
  },
  informatica: {
    nome: 'Informatica',
    lettura: 'Messaggio',
    descrizione: 'La sequenza considerata come una successione di simboli, più o meno varia e più o meno ripetitiva.',
  },
});
export const GRADI = traduci({
  esatta: {
    nome: 'Esatta',
    descrizione: 'La struttura è effettivamente presente nella sequenza, come risulta da un conteggio.',
  },
  parziale: {
    nome: 'Parziale',
    descrizione: 'Coincide una sola relazione o una sola grandezza, mentre il resto differisce.',
  },
  immagine: {nome: 'Immagine', descrizione: 'La somiglianza ha funzione mnemonica ed è priva di valore probatorio.'},
});

/** regge: where the comparison holds; limite: where it stops; pratica: what it suggests in practice.
 * @type {Record<string, import('../tipi').Corrispondenza>} */
export const CORRISPONDENZE = traduci({
  'surya-a': {
    campo: 'chimica',
    titolo: 'Forcina di RNA',
    regge:
      'Le prime quattro āsana ritornano al termine in ordine inverso e formano quattro coppie, come le basi nel gambo di una forcina. Le tre posizioni intermedie rimangono libere e costituiscono l’ansa. Tre è anche il numero minimo di basi richiesto da un’ansa di RNA per potersi curvare.',
    limite:
      'Nell’RNA si legano basi diverse e complementari, e il legame libera energia. In questo caso la coppia è formata da due posizioni uguali, associate soltanto dall’ordine della sequenza.',
    grado: 'esatta',
    pratica:
      'Le quattro posizioni del ritorno possono essere confrontate con le corrispondenti dell’andata. Un’eventuale differenza di qualità segnala una modificazione avvenuta nel corpo durante il giro.',
  },
  'surya-b': {
    campo: 'matematica',
    titolo: 'Dimostrazione per casi',
    regge:
      'Vīrabhadrāsana I si esegue prima a destra e poi a sinistra, e a ciascun lato segue lo stesso passaggio di Caturaṅga Daṇḍāsana, Ūrdhva Mukha Śvānāsana e Adho Mukha Śvānāsana. Lo stesso schema si osserva in una dimostrazione che suddivida le possibilità in casi esaustivi e li tratti tutti con il medesimo argomento.',
    limite:
      'In matematica, quando i casi sono simmetrici, il secondo viene omesso. Il corpo deve invece eseguirli entrambi.',
    grado: 'esatta',
    pratica:
      'Poiché i movimenti richiesti sono gli stessi, una differenza percepita fra i due lati fornisce un’informazione sul corpo.',
  },
  bihar: {
    campo: 'chimica',
    titolo: 'Enantiomeri',
    regge:
      'I due mezzi giri comprendono le stesse posizioni nello stesso ordine e differiscono per lo scambio fra destra e sinistra, come due molecole che siano l’una l’immagine speculare dell’altra. Un giro completo, che le contiene in ugual quantità, è assimilabile a una miscela racemica.',
    limite:
      'Due enantiomeri si comportano in modo diverso in presenza di altre molecole chirali, mentre i due mezzi giri richiedono al corpo lo stesso lavoro.',
    grado: 'esatta',
    pratica:
      'È opportuno considerare come unità il giro completo, poiché l’interruzione a metà determina la prevalenza di un lato. Una variante consiste nel cominciare dal lato opposto.',
  },
  luna: {
    campo: 'fisica',
    titolo: 'Ciclo delle fasi',
    regge:
      'Ciascuna metà comprende quattordici posizioni, quanti sono i giorni interi contenuti in mezzo mese lunare, la cui durata è di 14,8 giorni. L’altezza del baricentro diminuisce e aumenta con un profilo quasi simmetrico, come la parte illuminata della Luna.',
    limite:
      'Le fasi lunari sono determinate dal moto degli astri, mentre il numero quattordici della sequenza è una scelta simbolica compiuta nel Novecento.',
    grado: 'immagine',
    pratica: 'La simmetria del profilo suggerisce di attribuire alla risalita la stessa durata della discesa.',
  },
  'in-piedi': {
    campo: 'matematica',
    titolo: 'Invariante',
    regge:
      'Nelle quattro forme di Prasārita Pādottānāsana varia la presa delle mani, mentre la flessione della schiena rimane di 63 gradi e l’altezza del baricentro è compresa fra il 24,5 e il 26,9 per cento della statura. La flessione costituisce l’invariante del gruppo.',
    limite:
      'Un invariante matematico si conserva esattamente, come accade nel modello del corpo. In una persona la flessione dipende in lieve misura dalla presa.',
    grado: 'parziale',
    pratica:
      'Nel passaggio da una forma all’altra è possibile mantenere immobile la schiena e osservare le variazioni a carico delle spalle.',
  },
  'serie-1': {
    campo: 'fisica',
    titolo: 'Ricottura',
    regge:
      'L’altezza media del baricentro è pari al 38 per cento della statura nelle posizioni in piedi, al 17 in quelle sedute e al 6 nel riposo. La diminuzione è interrotta da risalite in corrispondenza dei saluti, degli archi e delle inversioni. Un andamento simile caratterizza la ricottura di un metallo, nella quale al raffreddamento si alternano fasi di riscaldamento.',
    limite:
      'La ricottura conduce un materiale a uno stato ordinato attraverso il moto casuale degli atomi. L’ordine della serie è invece stabilito in anticipo, passo per passo.',
    grado: 'immagine',
    pratica:
      'Quando il tempo è limitato, è preferibile ridurre ogni parte conservando la discesa dalle posizioni in piedi al riposo.',
  },
  'serie-2': {
    campo: 'matematica',
    titolo: 'Teorema con lemmi',
    regge:
      'Śalabhāsana prepara Uṣṭrāsana, che prepara Laghu Vajrāsana, che prepara Kapotāsana. È la più lunga catena di preparazioni della serie, nella quale le prime tre posizioni svolgono, rispetto all’ultima, la funzione dei lemmi rispetto a un teorema. La curvatura all’indietro vale, nell’ordine, 26, 111, 88 e 140 gradi.',
    limite:
      'Un lemma dimostrato è acquisito in modo definitivo. Una preparazione deve essere ripetuta a ogni pratica e non garantisce l’esito.',
    grado: 'parziale',
    pratica:
      'Qualora la serie venga abbreviata, è opportuno conservare Śalabhāsana, Uṣṭrāsana e Laghu Vajrāsana ogni volta che si conserva Kapotāsana.',
  },
  chiusura: {
    campo: 'matematica',
    titolo: 'Corollari',
    regge:
      'Da Sarvāṅgāsana discendono Halāsana e Ūrdhva Padmāsana, e da queste Karṇapīḍāsana e Piṇḍāsana. Si tratta di quattro conseguenze di una sola posizione, raggiunte senza abbandonare l’appoggio sulle spalle.',
    limite:
      'Un corollario discende dal teorema senza ulteriori condizioni. In questo caso ogni passaggio richiede una capacità aggiuntiva, e Ūrdhva Padmāsana presuppone il loto.',
    grado: 'parziale',
    pratica:
      'Le quattro conseguenze possono essere eseguite in un’unica salita. In assenza del loto si segue il ramo di Halāsana e Karṇapīḍāsana.',
  },
  breve: {
    campo: 'informatica',
    titolo: 'Ciclo in un programma',
    regge:
      'Le voci scritte sono trenta e i passi eseguiti cinquantadue, poiché il saluto si ripete tre volte fra un’apertura e una chiusura. Analogamente, un programma contiene un ciclo, scritto una sola volta ed eseguito più volte.',
    limite:
      'Un calcolatore esegue ogni ripetizione in modo identico, mentre per una persona il terzo saluto differisce dal primo.',
    grado: 'esatta',
    pratica:
      'La durata può essere regolata mediante il solo numero dei saluti, lasciando invariate l’apertura e la chiusura.',
  },
  dolce: {
    campo: 'fisica',
    titolo: 'Oscillatore smorzato',
    regge:
      'Nella fase iniziale la schiena oscilla otto volte fra 49 gradi di estensione e 77 di flessione, una volta per respiro. In seguito le oscillazioni cessano, le posizioni sono tenute a lungo e il baricentro scende fino al 6 per cento della statura, con la sola risalita di Viparīta Karaṇī.',
    limite:
      'In un oscillatore smorzato l’ampiezza si riduce a ogni ciclo, mentre in questa sequenza rimane costante per otto cicli e si annulla in modo repentino.',
    grado: 'immagine',
    pratica:
      'Riducendo gradualmente l’ampiezza delle ultime oscillazioni si ottiene un passaggio più continuo alle posizioni tenute.',
  },
  mattino: {
    campo: 'chimica',
    titolo: 'Profilo di reazione',
    regge:
      'La sequenza comincia a quattro appoggi, con il baricentro al 23 per cento della statura, raggiunge il 62 in Vṛkṣāsana e termina al 6 in Śavāsana. Una reazione che libera energia presenta lo stesso profilo, con una barriera da superare e uno stato finale più basso di quello iniziale.',
    limite:
      'In una reazione la sommità corrisponde a uno stato di transizione di durata brevissima, mentre Vṛkṣāsana è tenuta otto respiri per lato.',
    grado: 'immagine',
    pratica:
      'Qualora si sostituisca la posizione più alta, è opportuno conservare quelle che la preparano e quelle che la seguono.',
  },
  schiena: {
    campo: 'fisica',
    titolo: 'Molla caricata',
    regge:
      'La curvatura all’indietro aumenta fino ai 111 gradi di Uṣṭrāsana, si mantiene elevata negli archi successivi e si annulla in Bālāsana, che presenta una flessione di 54 gradi. In una molla che si avvolge l’energia accumulata cresce con il quadrato dell’angolo.',
    limite:
      'La schiena è una catena di vertebre mossa da muscoli, e nessuna costante elastica può descriverla nel suo insieme.',
    grado: 'immagine',
    pratica: 'Dopo l’arco più profondo è opportuno prolungare Bālāsana, che corrisponde alla fase di scarico.',
  },
  anche: {
    campo: 'fisica',
    titolo: 'Spazio delle configurazioni',
    regge:
      'Poiché le lunghezze delle cosce e delle gambe sono costanti, una posizione è descritta dai soli angoli articolari. In uno spazio che abbia tali angoli per coordinate ogni posizione è un punto, e la sequenza è un cammino che passa per il loto.',
    limite:
      'I confini di tale spazio dipendono dalla conformazione ossea e dagli anni di pratica, mentre il modello del corpo ne adotta uno solo per tutti.',
    grado: 'parziale',
    pratica:
      'Quando il loto non è accessibile, si può individuare nelle posizioni che lo precedono quale rotazione dell’anca sia insufficiente.',
  },
  torsioni: {
    campo: 'fisica',
    titolo: 'Pendolo di torsione',
    regge:
      'Ogni torsione si esegue a destra e a sinistra con lo stesso angolo. Attribuendo segni opposti ai due versi la somma è nulla, come la media dell’angolo in un pendolo di torsione.',
    limite:
      'Il pendolo attraversa la posizione centrale alla massima velocità, mentre nella sequenza al centro corrisponde una pausa.',
    grado: 'parziale',
    pratica: 'Quando la mobilità dei due lati è diversa, si può adottare per entrambi l’angolo del meno mobile.',
  },
  braccia: {
    campo: 'fisica',
    titolo: 'Pendolo inverso',
    regge:
      'Negli appoggi sulle mani l’altezza del baricentro è compresa fra il 17 e il 30 per cento della statura, al di sopra di una base poco più larga delle mani. L’equilibrio è instabile e richiede correzioni continue, come quello di un’asta mantenuta verticale sul palmo.',
    limite: 'Per l’asta l’angolo da controllare è uno solo, mentre il corpo ne coordina molti simultaneamente.',
    grado: 'parziale',
    pratica:
      'Le correzioni avvengono per mezzo delle dita: la pressione dei polpastrelli sposta in avanti il centro d’appoggio e riconduce il baricentro al di sopra delle mani.',
  },
  respiro: {
    campo: 'matematica',
    titolo: 'Punto fisso',
    regge:
      'Si dice punto fisso un valore che una trasformazione lascia immutato. Nelle cinque posizioni sedute che precedono il riposo il respiro si ripete a ogni ciclo, e l’altezza del baricentro rimane compresa fra il 20 e il 21 per cento della statura.',
    limite:
      'Il torace e l’addome si muovono a ogni respiro, movimento che la figura immobile del modello non rappresenta.',
    grado: 'immagine',
    pratica: 'La seduta è adeguata quando rimane immutata attraverso molti respiri consecutivi.',
  },
  hatha: {
    campo: 'matematica',
    titolo: 'Assiomi',
    regge:
      'Delle quattordici posizioni una sola, Siddhāsana, è preparata da un’altra dell’elenco, Svastikāsana. Le altre tredici sono assunte senza premesse, come gli assiomi di una teoria. Nel testo esse precedono l’esposizione del respiro e dei bandha, dei quali costituiscono il fondamento.',
    limite:
      'Un sistema di assiomi rende esplicito tutto ciò che presuppone. Le posizioni del testo richiedono invece ulteriori preparazioni, che l’elenco non menziona.',
    grado: 'parziale',
    pratica:
      'Un assioma viene scelto in funzione di ciò che consente di costruire. Analogamente, si può adottare una sola di queste posizioni come base del lavoro sul respiro.',
  },
});
