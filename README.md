# Vinyāsa Vidyā

Il sito interpreta una sequenza di āsana come moto, molecola, dimostrazione e messaggio, e consente di comporla mediante le figure, di praticarla seguendo lo schermo e di stamparla in PDF. È utilizzabile dal browser su computer, tablet e telefono, senza account e senza server.

Sito: <https://marzione00.github.io/Vinyasa_Vidya/> · in inglese: <https://marzione00.github.io/Vinyasa_Vidya/en/> · [README in English](README.en.md)

_Vinyāsa_ è la disposizione ordinata, _vidyā_ il sapere di un’arte. Il nome riprende il modello di [Ars Programmandi](https://marzione00.github.io/R_Lab/), da cui derivano l’aspetto e l’impianto delle pagine. Autore: Marzio De Corato, 2026. Licenza: [CC BY-NC-SA 4.0](LICENSE.md), non commerciale.

## Che cosa contiene

- **Letture.** Ogni sequenza pronta è accostata a un’idea della fisica, della chimica, della matematica o dell’informatica. La pagina espone il fondamento dell’accostamento, i suoi limiti e le indicazioni per la pratica, e lo giudica esatto, parziale o semplice immagine. Le letture prive di contenuto per una determinata sequenza sono escluse, con l’indicazione della ragione. Le stesse quattro letture si applicano a qualunque sequenza aperta nel compositore.
- **Dimostrazioni e algoritmi.** Pagine divulgative, ciascuna con il problema, un esperimento, la dimostrazione svolta per intero, le fonti e il collegamento con una sequenza. Fisica: caduta di un’asta, stabilità sull’appoggio, catena dell’uranio, ricottura simulata, rifrazione e principio di Fermat, teorema di Noether, dilatazione del tempo, teorema H di Boltzmann, teorema ergodico, limite di Landauer, disuguaglianza di Bell. Chimica: chiralità, reazioni consecutive, codice a triplette, ripiegamento dell’RNA. Matematica: scacchiera priva di due angoli, infinità dei primi, angoli del triangolo e parallele, teoremi di incompletezza di Gödel, punto fisso, successione di Thue e Morse, metri di Hemacandra, algoritmo di Euclide. Informatica teorica: limiti della compressione, automi e pile, problema della fermata, complessità di Kolmogorov, Omega di Chaitin, ordinamento topologico, giri di Eulero, commesso viaggiatore, teorema no free lunch. Due di esse costruiscono una sequenza da aprire nel compositore.
- **Repertorio.** 222 voci in tredici famiglie, con nome in traslitterazione, nome italiano, ricerca senza segni diacritici e filtri per famiglia, livello, serie, dṛṣṭi e attenzioni. Tutte le figure sono generate dallo stesso modello del corpo.
- **Schede.** Per ogni āsana: significato del nome, forma, dṛṣṭi, posto nelle serie dell’Ashtanga con il conteggio dei vinyāsa, attestazione, attenzioni, posizioni preparatorie e di compensazione.
- **Ingresso e uscita.** Per 61 āsana delle prime due serie, i movimenti numerati del vinyāsa in forma di partitura, trasferibili nel compositore.
- **Percorso.** Sei tappe, dal primo saluto alla prima serie completa.
- **Testi e fonti.** Testi sanscriti, studi, manuali ed elenchi, distinti per natura.
- **Lezioni.** Undici, con le fonti: lettura di una sequenza come processo, respiro, dṛṣṭi, bandha, serie, composizione, saluti, nomi, storia, prāṇāyāma, prudenza.
- **Sequenze pronte.** Diciassette, con filtri per livello, durata e tema, fra cui la prima serie completa, la serie intermedia, i saluti al sole e alla luna della Scuola di Bihar, le āsana della Haṭhapradīpikā.
- **Compositore.** Parti con titolo e ripetizioni; per ogni āsana respiri, minuti oppure un solo movimento del respiro, lato e nota. L’ordine si modifica con il mouse, con il tocco o da tastiera, e ogni operazione è annullabile.
- **Equilibrio.** Distribuzione del tempo fra famiglie e parti; segnala preparazioni, compensazioni, lati e riposi mancanti e propone gli inserimenti opportuni.
- **Apertura.** Una figura esegue Sūrya Namaskāra A al ritmo del respiro; il movimento è generato dallo stesso modello del corpo da cui derivano i disegni. Sotto la figura scorrono, in sincronia, partitura, moto, molecola, dimostrazione e messaggio.
- **Partitura.** Le figure sono disposte su una linea ascendente nell’inspirazione e discendente nell’espirazione, con un’onda per ogni respiro nelle posizioni tenute. È consultabile nel sito e stampabile su un foglio A3.
- **PDF.** Scheda a griglia, sequenza commentata con il testo delle schede, partitura, sole figure. Vettoriale, con caratteri incorporati e testo ricercabile, uguale all’anteprima.
- **LaTeX.** La stessa sequenza come sorgente, con `latex/vinyasa.sty`.
- **Due lingue.** Italiano e inglese, per tutte le pagine, le schede, il compositore, il PDF e il LaTeX. Il passaggio da una lingua all’altra conserva la pagina aperta.
- **Pratica guidata.** Una figura alla volta, con respiri, lati e ripetizioni.

## Come si calcolano le letture

| Lettura       | Definizione                                                                                                                                                                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Moto          | Altezza _h_ del baricentro dal modello del corpo, con le masse dei segmenti di Winter; _U = mgh_. Il lavoro è la somma delle risalite fra una posizione e la successiva, un limite inferiore. Curvatura e torsione della colonna sono ricavate dallo stesso modello. |
| Molecola      | Due occorrenze della stessa āsana formano una coppia se sono separate da almeno altre tre. L’algoritmo di Nussinov trova il massimo numero di coppie annidate. Isomeri: _N!/∏nᵢ!_.                                                                                   |
| Dimostrazione | Ogni āsana è una proposizione; le premesse sono le preparazioni della sua scheda che compaiono prima nella sequenza. La tesi è il nodo più profondo del grafo, la dimostrazione minima l’insieme delle posizioni da cui dipende.                                     |
| Messaggio     | Entropia di Shannon, frasi di Lempel e Ziv, motivo la cui ripetizione consente il maggiore risparmio, grafo dei passaggi.                                                                                                                                            |

La regola di accoppiamento, la lettura delle preparazioni come premesse e le diciassette associazioni sono scelte di questo sito e non hanno un riscontro nella letteratura.

## Pubblicazione

Il sito è statico e non ha una fase di compilazione. A ogni modifica di `main` GitHub Actions esegue i controlli e, soltanto se sono superati, pubblica il sito (`.github/workflows/controlli.yml`). In _Settings → Pages_ la voce _Source_ deve essere _GitHub Actions_. In locale: `npm run avvia`, oppure `python3 -m http.server`, poi <http://localhost:8000>.

## Struttura e regole

```
index.html      la struttura delle pagine      en/   la stessa pagina in inglese, generata
js/             il codice: nucleo, contenuti, interfaccia, letture, idee, stampa, compositore, pagine
lingue/         le traduzioni
css/            fogli di stile
dati/           figure e schede (generate da tools/)
caratteri/  immagini/  latex/
tools/          testi sorgente e programmi che generano i dati
tests/          test unitari e nel browser
```

Le [linee guida](docs/LINEE_GUIDA.md) stabiliscono struttura, qualità del codice, regole per le figure, lingue, compatibilità, sicurezza e pubblicazione, e descrivono come aggiungere una dimostrazione, un’āsana, una sequenza. Le vulnerabilità si segnalano secondo [SECURITY.md](SECURITY.md).
