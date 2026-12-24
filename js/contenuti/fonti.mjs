// Texts and sources. Each work: [title, date or kind, what it is used for, address or null].
import {traduci} from '../nucleo/lingua.mjs';

export const FONTI = traduci([
  {
    titolo: 'Testi sanscriti',
    presentazione:
      'Le opere in cui le āsana sono nominate o descritte. I titoli rinviano a un’edizione o a una traduzione consultabile, quando esiste.',
    opere: [
      [
        'Yogasūtra di Patañjali',
        'primi secoli d.C.',
        'Definisce l’āsana come posizione stabile e comoda (II, 46), senza nominarne alcuna.',
        null,
      ],
      ['Vivekamārtaṇḍa', 'XIII secolo', 'Fra le più antiche attestazioni di Viparīta Karaṇī.', null],
      [
        'Haṭhapradīpikā',
        '1400 circa',
        'Quindici āsana nel primo capitolo, i bandha nel terzo. L’edizione critica in rete delle università di Oxford e Marburgo si fonda su oltre duecento manoscritti e comprende la traduzione inglese.',
        'https://yoga.ames.ox.ac.uk/hp/',
      ],
      ['Haṭharatnāvalī', 'XVII secolo', 'Elenco di ottantaquattro āsana.', null],
      [
        'Gheraṇḍasaṃhitā',
        'XVII secolo',
        'Trentadue āsana. Traduzione di S. C. Vasu, 1895, nella Biblioteca universitaria di Heidelberg.',
        'https://digi.ub.uni-heidelberg.de/diglit/vasu1895',
      ],
      [
        'Haṭhābhyāsapaddhati',
        'XVIII secolo',
        'Centododici āsana, molte assenti dagli altri trattati. Edizione e traduzione di Mallinson, Birch e Singleton, EFEO e IFP, 2025.',
        'https://publications.efeo.fr/en/livres/1031_a-manual-on-the-practice-of-hat-hayoga',
      ],
      [
        'Śrītattvanidhi',
        'XIX secolo',
        'Raccolta illustrata compilata alla corte di Mysore, anello di congiunzione fra il repertorio antico e quello moderno.',
        null,
      ],
    ],
  },
  {
    titolo: 'Studi',
    presentazione: 'Ricerche accademiche sulla storia dello yoga fisico.',
    opere: [
      [
        'The Haṭha Yoga Project',
        '2015–2020',
        'Progetto del Consiglio europeo della ricerca: edizioni critiche e traduzioni di dieci testi sanscriti, film, archivio fotografico.',
        'https://yoga.ames.ox.ac.uk/hyp/',
      ],
      [
        'J. Birch, The Amaraugha and Amaraughaprabodha of Gorakṣanātha',
        '2024',
        'La formazione di haṭhayoga e rājayoga e le fonti della Haṭhapradīpikā.',
        'https://eprints.soas.ac.uk/41298',
      ],
      [
        'J. Mallinson, M. Singleton, Roots of Yoga',
        '2017',
        'Antologia di testi tradotti e commentati, ordinata per temi.',
        null,
      ],
      [
        'M. Singleton, Yoga Body',
        '2010',
        'L’origine novecentesca della maggior parte delle posizioni in piedi.',
        'https://global.oup.com/academic/product/yoga-body-9780195395341',
      ],
    ],
  },
  {
    titolo: 'Manuali e scuole',
    presentazione:
      'Testi di maestri moderni e siti di insegnamento. Documentano una tradizione dal suo interno; per la ricostruzione storica devono essere confrontati con gli studi.',
    opere: [
      [
        'T. Krishnamacharya, Yoga Makaranda',
        'anni Trenta',
        'Il manuale della scuola di Mysore da cui discendono Ashtanga e Iyengar.',
        'https://terebess.hu/english/Yoga-Makaranda.pdf',
      ],
      [
        'B. K. S. Iyengar, Light on Yoga',
        '1966',
        'Il repertorio illustrato che ha stabilito nomi e forme per il pubblico internazionale.',
        null,
      ],
      [
        'AshtangaYoga.info',
        'sito',
        'Conteggio dei vinyāsa della prima e della seconda serie, usato per le sezioni «Ingresso e uscita».',
        'https://www.ashtangayoga.info/practice/traditional-practice-series',
      ],
      [
        'Common Yoga Protocol',
        'ministero indiano AYUSH',
        'Protocollo ufficiale della Giornata internazionale dello yoga, curato dal Morarji Desai National Institute of Yoga.',
        'https://www.mea.gov.in/images/pdf/common-yoga-protocol-english.pdf',
      ],
      [
        'Scuola di Bihar, Sūrya e Candra Namaskāra',
        'manuali della scuola',
        'La forma in dodici passi, qui secondo la descrizione di uno studio in PubMed Central.',
        'https://pmc.ncbi.nlm.nih.gov/articles/PMC8814407/',
      ],
    ],
  },
  {
    titolo: 'Elenchi di riferimento',
    presentazione: 'Compilazioni utili per un primo orientamento, da verificare sulle opere citate.',
    opere: [
      [
        'Voce «List of asanas», Wikipedia',
        'elenco',
        'Fonte della maggior parte delle attestazioni riportate nelle schede. Alcune date sono state corrette sulla base della Gheraṇḍasaṃhitā.',
        'https://en.wikipedia.org/wiki/List_of_asanas',
      ],
      [
        'Elenchi delle serie, «Ashtanga Vinyasa Krama Yoga at Home»',
        'diario di pratica',
        'Ordine delle āsana nella serie intermedia.',
        'https://grimmly1997.blogspot.com/2012/12/lists-lists-and-more-lists-plus-tan.html',
      ],
    ],
  },
  {
    titolo: 'Letture',
    presentazione:
      'Le opere da cui sono tratti i dati e i metodi delle quattro letture. L’accostamento con le āsana è una scelta di questo sito.',
    opere: [
      [
        'D. A. Winter, masse dei segmenti corporei',
        'tabella',
        'Le frazioni di massa usate per il baricentro, nella documentazione di Visual3D.',
        'https://wiki.has-motion.com/Segment_Mass',
      ],
      [
        'Regole per le anse a forcina',
        'banca dati',
        'Il numero minimo di tre basi per l’ansa. Nearest Neighbor Database, Università di Rochester.',
        'https://rna.urmc.rochester.edu/NNDB/rna_1999/rna_1999_hairpin_loops.html',
      ],
      [
        'Durbin e altri, Biological Sequence Analysis',
        'manuale',
        'L’algoritmo di Nussinov, nel capitolo sull’RNA.',
        'https://www.cl.cam.ac.uk/teaching/2324/Bioinfo/papers/RNApredictionDurbin.pdf',
      ],
      [
        'P. Selinger, R. Zach, derivazioni in stile Fitch',
        'documentazione',
        'La forma a righe numerate, con ipotesi e giustificazioni.',
        'https://ctan.csail.mit.edu/macros/latex/contrib/fitch/fitchdoc.pdf',
      ],
    ],
  },
  {
    titolo: 'Sicurezza',
    presentazione: 'Le ricerche su cui si fondano le indicazioni di prudenza riportate nelle schede.',
    opere: [
      [
        'Cramer, Krucoff, Dobos, «Adverse Events Associated with Yoga»',
        '2013',
        'Rassegna di settantasei casi clinici.',
        'https://pmc.ncbi.nlm.nih.gov/articles/PMC3797727/',
      ],
      [
        'Cramer e altri, «The Safety of Yoga»',
        '2015',
        'Rassegna di studi controllati.',
        'https://doi.org/10.1093/aje/kwv071',
      ],
      [
        'Indagine fra praticanti, BMC Complementary and Alternative Medicine',
        '2019',
        'Effetti avversi riferiti da chi pratica.',
        'https://doi.org/10.1186/s12906-019-2612-7',
      ],
    ],
  },
]);
