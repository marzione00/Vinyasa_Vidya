# Vinyāsa Vidyā

Sito per comporre sequenze di āsana con le figure, praticarle dallo schermo e stamparle in PDF. Funziona nel browser, su computer, tablet e telefono, senza account e senza server.

Sito: <https://marzione00.github.io/Vinyasa_Vidya/>

*Vinyāsa* è la disposizione ordinata, *vidyā* il sapere di un’arte. Il nome fa coppia con [Ars Programmandi](https://marzione00.github.io/R_Lab/), da cui vengono l’aspetto e l’impianto delle pagine. Autore: Marzio De Corato, 2026. Licenza: [CC BY-NC-SA 4.0](LICENSE.md), non commerciale.

## Che cosa contiene

- **Repertorio.** 222 voci in tredici famiglie, con nome in traslitterazione, nome italiano, ricerca senza segni diacritici e filtri per famiglia, livello, serie, dṛṣṭi e attenzioni. Tutte le figure nascono dallo stesso modello del corpo.
- **Schede.** Per ogni āsana: significato del nome, forma, dṛṣṭi, posto nelle serie dell’Ashtanga con il conteggio dei vinyāsa, attestazione, attenzioni, posizioni che preparano e che compensano.
- **Entrare e uscire.** Per 61 āsana delle prime due serie, i movimenti numerati del vinyāsa come partitura, da portare anche nel compositore.
- **Percorso.** Sei tappe, dal primo saluto alla prima serie completa.
- **Testi e fonti.** Testi sanscriti, studi, manuali ed elenchi, distinti per natura.
- **Lezioni.** Dieci letture con le fonti: respiro, dṛṣṭi, bandha, serie, composizione, saluti, nomi, storia, prāṇāyāma, prudenza.
- **Sequenze pronte.** Diciotto, con filtri per livello, durata e tema, fra cui la prima serie completa, la serie intermedia, l’avanzata A, i saluti al sole e alla luna della Scuola di Bihar, le āsana della Haṭhapradīpikā.
- **Compositore.** Parti con titolo e ripetizioni; per ogni āsana respiri, minuti oppure un solo movimento del respiro, lato e nota. Si trascina con mouse, dito e tastiera. Ogni modifica si annulla.
- **Equilibrio.** Distribuzione del tempo fra famiglie e parti; segnala preparazioni, compensi, lati e riposi mancanti e propone che cosa inserire.
- **Apertura.** Una figura esegue Sūrya Namaskāra A al ritmo del respiro; il movimento viene dallo stesso modello del corpo che genera i disegni.
- **Partitura.** Le figure stanno su una linea che sale inspirando e scende espirando, con un’onda per ogni respiro nelle posizioni tenute. Si legge nel sito e si stampa su un foglio A3.
- **PDF.** Scheda a griglia, sequenza commentata con il testo delle schede, partitura, sole figure. Vettoriale, con caratteri incorporati e testo ricercabile, uguale all’anteprima.
- **LaTeX.** La stessa sequenza come sorgente, con `latex/vinyasa.sty`.
- **Pratica guidata.** Una figura alla volta, con respiri, lati e ripetizioni.

## Pubblicazione

Il sito è statico e non ha una fase di compilazione. Su GitHub: *Settings → Pages → Deploy from a branch → main, / (root)*. In locale: `python3 -m http.server` nella cartella, poi <http://localhost:8000>.

## Struttura

```
index.html                 le pagine del sito
assets/app.mjs             pagine e compositore
assets/sequenza.mjs        forma della sequenza, controlli sui dati ricevuti, tempi
assets/blocchi.mjs         sequenze pronte, una riga per āsana
assets/vinyasa.mjs         movimenti per entrare e uscire
assets/percorso.mjs        tappe del percorso
assets/fonti.mjs           testi e fonti
assets/lezioni.mjs         testo e fonti delle lezioni
assets/studio.mjs          repertorio, schede, lezioni, equilibrio
assets/foglio.mjs          impaginazione, comune ad anteprima e PDF
assets/pdf.mjs             scrittura del PDF, senza librerie esterne
assets/latex.mjs           esportazione in LaTeX
assets/pratica.mjs         pratica guidata
assets/inizio.mjs          pagina iniziale
assets/movimento.mjs       figura in movimento
assets/movimento.json      campioni del movimento (generato)
assets/partitura.mjs       partitura sullo schermo
assets/archivio.mjs        salvataggio nel browser, file, collegamenti
assets/glifi.json, .svg    figure (generate)
assets/repertorio.json     nomi e famiglie (generato)
assets/schede.json         testo delle schede (generato)
tools/repertorio.txt       nomi delle āsana: si corregge qui
tools/schede.txt           testo delle schede: si corregge qui
tools/alias.txt            altri nomi per la ricerca
tools/livelli.txt          livello delle āsana
tools/testi.py             porta i tre file di testo nel sito
tools/glifi/               modello del corpo e pose
tools/caratteri.py         caratteri con le lettere della traslitterazione
tests/prova.py             controllo automatico in un browser vero
```

## Aggiungere o correggere una figura

Le pose sono in `tools/glifi/poses.py` e nei file da `poses2.py` a `poses5.py`: si indicano la posizione del bacino, la curva della colonna e i punti di appoggio di mani e piedi. Le lunghezze degli arti sono fisse. Dopo la modifica:

```
python3 tools/glifi/costruisci.py     # numpy, scipy, shapely
python3 tests/prova.py                # playwright
```

`python3 tools/glifi/vedi.py prova.png padmasana bakasana` disegna soltanto le pose indicate. Per i soli testi basta `python3 tools/testi.py`.

Il comando rigenera insieme sito e pacchetto LaTeX. Il movimento dell’apertura si rigenera con `python3 tools/glifi/movimento.py`; le pose chiave sono all’inizio di quel file.
