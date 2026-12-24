// The idea that each ready sequence borrows from a field, with the judgement on it: this is the file to correct.
// The numbers can be checked on the page of the reading.
export const CAMPI = {
  fisica: {
    nome: 'Fisica',
    lettura: 'Moto',
    descrizione: 'Il corpo come sistema meccanico. A ogni figura corrispondono un’altezza del baricentro e un’energia.',
  },
  chimica: {
    nome: 'Chimica',
    lettura: 'Molecola',
    descrizione: 'La sequenza come catena, nella quale le āsana uguali si legano fra loro e la ripiegano.',
  },
  matematica: {
    nome: 'Matematica',
    lettura: 'Dimostrazione',
    descrizione: 'La sequenza come derivazione, nella quale ogni āsana poggia su quelle che la preparano.',
  },
  informatica: {
    nome: 'Informatica',
    lettura: 'Messaggio',
    descrizione: 'La sequenza come stringa di simboli, più o meno varia e più o meno ripetitiva.',
  },
};
export const GRADI = {
  esatta: {nome: 'Esatta', descrizione: 'La struttura si ritrova nella sequenza contando.'},
  parziale: {nome: 'Parziale', descrizione: 'Coincide una relazione o una grandezza, e il resto differisce.'},
  immagine: {nome: 'Immagine', descrizione: 'Una somiglianza che aiuta a ricordare, senza valore di prova.'},
};

/** regge: where the comparison holds; limite: where it stops; pratica: what it suggests in practice.
 * @type {Record<string, import('../tipi').Corrispondenza>} */
export const CORRISPONDENZE = {
  'surya-a': {
    campo: 'chimica',
    titolo: 'Forcina di RNA',
    regge:
      'Le prime quattro āsana tornano alla fine in ordine inverso e si appaiano a due a due, come le basi nel gambo di una forcina. In mezzo restano libere tre posizioni, che formano l’ansa. Tre è anche il minimo di basi che un’ansa di RNA richiede per potersi curvare.',
    limite:
      'Nell’RNA si legano basi diverse e complementari, e il legame libera energia. Qui la coppia è fatta di due posizioni uguali e la tiene insieme soltanto l’ordine della sequenza.',
    grado: 'esatta',
    pratica:
      'Le quattro posizioni del ritorno si possono confrontare con le stesse quattro dell’andata. Se la loro qualità è cambiata, il cambiamento è avvenuto nel corpo durante il giro.',
  },
  'surya-b': {
    campo: 'matematica',
    titolo: 'Dimostrazione per casi',
    regge:
      'Vīrabhadrāsana I si esegue prima a destra e poi a sinistra, e dopo ciascun lato torna lo stesso passaggio di Caturaṅga Daṇḍāsana, Ūrdhva Mukha Śvānāsana e Adho Mukha Śvānāsana. Così procede una dimostrazione quando divide le possibilità in casi che le esauriscono e li tratta tutti con lo stesso argomento.',
    limite: 'In matematica, quando i casi sono simmetrici, il secondo si omette. Il corpo li deve eseguire entrambi.',
    grado: 'esatta',
    pratica:
      'Dato che i movimenti richiesti sono gli stessi, una differenza avvertita fra i due lati è un’informazione sul corpo.',
  },
  bihar: {
    campo: 'chimica',
    titolo: 'Enantiomeri',
    regge:
      'I due mezzi giri contengono le stesse posizioni nello stesso ordine e differiscono per lo scambio fra destra e sinistra, come due molecole che siano l’una l’immagine speculare dell’altra. Un giro completo ne contiene una quantità uguale, e somiglia a una miscela racemica.',
    limite:
      'Due enantiomeri si comportano in modo diverso davanti ad altre molecole chirali. I due mezzi giri chiedono al corpo lo stesso lavoro.',
    grado: 'esatta',
    pratica:
      'Conviene considerare come unità il giro completo, perché fermarsi a metà lascia una prevalenza di un lato. Chi vuole variare può cominciare dall’altro.',
  },
  luna: {
    campo: 'fisica',
    titolo: 'Ciclo delle fasi',
    regge:
      'Le posizioni sono quattordici per ciascuna metà, quanti i giorni interi compresi in mezzo mese lunare, che ne dura 14,8. L’altezza del baricentro scende e risale con un profilo quasi simmetrico, come la parte illuminata della Luna.',
    limite:
      'Le fasi sono regolate dal moto degli astri. Il quattordici della sequenza è una scelta simbolica fatta nel Novecento.',
    grado: 'immagine',
    pratica: 'La simmetria del profilo invita a dare alla risalita lo stesso tempo della discesa.',
  },
  'in-piedi': {
    campo: 'matematica',
    titolo: 'Invariante',
    regge:
      'Nelle quattro forme di Prasārita Pādottānāsana cambia la presa delle mani, mentre la flessione della schiena rimane di 63 gradi e l’altezza del baricentro si muove appena, fra il 24,5 e il 26,9 per cento della statura. La flessione è l’invariante del gruppo.',
    limite:
      'Un invariante matematico si conserva esattamente, e così accade nel modello del corpo. In una persona la flessione varia un poco con la presa.',
    grado: 'parziale',
    pratica: 'Passando da una forma all’altra si può tenere ferma la schiena e osservare che cosa cambia nelle spalle.',
  },
  'serie-1': {
    campo: 'fisica',
    titolo: 'Ricottura',
    regge:
      'Il baricentro sta in media al 38 per cento della statura nelle posizioni in piedi e al 17 in quelle sedute, e scende al 6 nel riposo. La discesa è interrotta da risalite nei saluti, negli archi e nelle inversioni. Un metallo ricotto si raffredda in modo simile, con riscaldamenti a tratti.',
    limite:
      'La ricottura porta un materiale verso uno stato ordinato attraverso il moto casuale degli atomi. L’ordine della serie è invece stabilito in anticipo, passo per passo.',
    grado: 'immagine',
    pratica:
      'Quando il tempo è poco, è preferibile togliere qualcosa da ogni parte e conservare la discesa dalle posizioni in piedi al riposo.',
  },
  'serie-2': {
    campo: 'matematica',
    titolo: 'Teorema con lemmi',
    regge:
      'Śalabhāsana prepara Uṣṭrāsana, che prepara Laghu Vajrāsana, che prepara Kapotāsana. È la catena di preparazioni più lunga della serie, e i primi tre anelli hanno rispetto all’ultimo la funzione che i lemmi hanno rispetto a un teorema. La curvatura all’indietro vale, nell’ordine, 26, 111, 88 e 140 gradi.',
    limite: 'Un lemma dimostrato resta acquisito. Una preparazione va ripetuta a ogni pratica e non assicura l’esito.',
    grado: 'parziale',
    pratica:
      'Accorciando la serie conviene conservare Śalabhāsana, Uṣṭrāsana e Laghu Vajrāsana ogni volta che si conserva Kapotāsana.',
  },
  chiusura: {
    campo: 'matematica',
    titolo: 'Corollari',
    regge:
      'Da Sarvāṅgāsana discendono Halāsana e Ūrdhva Padmāsana, e da queste Karṇapīḍāsana e Piṇḍāsana. Sono quattro conseguenze di una sola posizione, raggiunte senza lasciare l’appoggio sulle spalle.',
    limite:
      'Un corollario segue senza altre condizioni. Qui ogni passaggio chiede una capacità in più, e Ūrdhva Padmāsana richiede il loto.',
    grado: 'parziale',
    pratica:
      'Le quattro conseguenze si possono eseguire in un’unica salita. Chi non usa il loto segue il ramo di Halāsana e Karṇapīḍāsana.',
  },
  breve: {
    campo: 'informatica',
    titolo: 'Ciclo dentro un programma',
    regge:
      'Le voci scritte sono trenta e i passi eseguiti cinquantadue, perché il saluto si ripete tre volte fra un’apertura e una chiusura. Un programma contiene allo stesso modo un ciclo, che si scrive una volta e si esegue molte.',
    limite:
      'Un calcolatore esegue ogni ripetizione in modo identico. Per una persona il terzo saluto è diverso dal primo.',
    grado: 'esatta',
    pratica: 'La durata si regola con il solo numero dei saluti. Apertura e chiusura possono restare uguali.',
  },
  dolce: {
    campo: 'fisica',
    titolo: 'Oscillatore smorzato',
    regge:
      'All’inizio la schiena oscilla otto volte fra 49 gradi di estensione e 77 di flessione, una volta per respiro. Poi le oscillazioni cessano, le posizioni si tengono a lungo e il baricentro scende fino al 6 per cento della statura, con la sola risalita di Viparīta Karaṇī.',
    limite:
      'In un oscillatore smorzato l’ampiezza si riduce a ogni ciclo. Qui rimane costante per otto cicli e poi si annulla di colpo.',
    grado: 'immagine',
    pratica: 'Riducendo a poco a poco le ultime oscillazioni, il passaggio alle posizioni tenute diventa graduale.',
  },
  mattino: {
    campo: 'chimica',
    titolo: 'Profilo di reazione',
    regge:
      'Si comincia a quattro appoggi, con il baricentro al 23 per cento della statura, si sale fino al 62 di Vṛkṣāsana e si finisce al 6 di Śavāsana. Una reazione che libera energia ha lo stesso profilo, con una barriera da superare e uno stato finale più basso di quello iniziale.',
    limite:
      'In una reazione la sommità è uno stato di transizione che dura un istante. Vṛkṣāsana si tiene otto respiri per lato.',
    grado: 'immagine',
    pratica: 'Sostituendo la posizione più alta è bene conservare ciò che la prepara e ciò che la segue.',
  },
  schiena: {
    campo: 'fisica',
    titolo: 'Molla caricata',
    regge:
      'La curvatura all’indietro sale fino ai 111 gradi di Uṣṭrāsana, resta alta negli archi successivi e si scarica in Bālāsana, con una flessione di 54 gradi. In una molla che si avvolge l’energia accumulata cresce con il quadrato dell’angolo.',
    limite:
      'La schiena è una catena di vertebre mossa da muscoli. Nessuna costante elastica la descrive nel suo insieme.',
    grado: 'immagine',
    pratica: 'Dopo l’arco più profondo conviene dare tempo a Bālāsana, che è la fase di scarico.',
  },
  anche: {
    campo: 'fisica',
    titolo: 'Spazio delle configurazioni',
    regge:
      'Le lunghezze di cosce e gambe non cambiano, e una posizione è descritta dai soli angoli alle articolazioni. In uno spazio che abbia quegli angoli per coordinate ogni posizione è un punto, e la sequenza è un cammino che passa per il loto.',
    limite:
      'I confini di quello spazio dipendono dalla forma delle ossa e dagli anni di pratica. Il modello del corpo ne usa uno solo per tutti.',
    grado: 'parziale',
    pratica: 'Se il loto non arriva, si può cercare quale rotazione dell’anca manca nelle posizioni che lo precedono.',
  },
  torsioni: {
    campo: 'fisica',
    titolo: 'Pendolo di torsione',
    regge:
      'Ogni torsione si esegue a destra e a sinistra con lo stesso angolo. Contando con segni opposti i due versi la somma è zero, come la media dell’angolo in un pendolo di torsione.',
    limite: 'Il pendolo attraversa la posizione centrale alla massima velocità. Nella sequenza il centro è una pausa.',
    grado: 'parziale',
    pratica: 'Anche quando un lato concede di più, si può dare a entrambi l’angolo del meno mobile.',
  },
  braccia: {
    campo: 'fisica',
    titolo: 'Pendolo inverso',
    regge:
      'Negli appoggi sulle mani il baricentro sta fra il 17 e il 30 per cento della statura, sopra una base poco più larga delle mani. L’equilibrio è instabile e si mantiene correggendolo di continuo, come fa chi tiene un’asta dritta sul palmo.',
    limite: 'L’asta ha un solo angolo da controllare. Il corpo ne ha molti e li muove insieme.',
    grado: 'parziale',
    pratica:
      'Le correzioni passano dalle dita. Premendo i polpastrelli si sposta in avanti il punto d’appoggio e il baricentro torna sopra le mani.',
  },
  respiro: {
    campo: 'matematica',
    titolo: 'Punto fisso',
    regge:
      'Un punto fisso è un valore che una trasformazione lascia al suo posto. Nelle cinque posizioni sedute, prima del riposo, il respiro si ripete a ogni ciclo e l’altezza del baricentro resta fra il 20 e il 21 per cento della statura.',
    limite: 'Torace e addome si muovono a ogni respiro, e la figura ferma del modello non lo mostra.',
    grado: 'immagine',
    pratica: 'La seduta adatta è quella che molti respiri di seguito non spostano.',
  },
  hatha: {
    campo: 'matematica',
    titolo: 'Assiomi',
    regge:
      'Delle quattordici posizioni una sola è preparata da un’altra dell’elenco, Siddhāsana da Svastikāsana. Le altre tredici si assumono, come gli assiomi di una teoria. Nel testo aprono l’esposizione e sorreggono ciò che segue, il respiro e i bandha.',
    limite:
      'Un sistema di assiomi elenca tutto ciò che presuppone. Le posizioni del testo hanno altre preparazioni, che l’elenco tace.',
    grado: 'parziale',
    pratica:
      'Un assioma si sceglie per ciò che permette di costruire. Si può prendere una sola di queste posizioni e farne la base per il lavoro sul respiro.',
  },
};
