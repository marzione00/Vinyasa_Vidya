# Vinyāsa Vidyā

Sito per comporre sequenze di āsana con le figure, praticarle dallo schermo e stamparle in PDF. Funziona nel browser, su computer, tablet e telefono, senza account e senza server.

Sito: <https://marzione00.github.io/Vinyasa_Vidya/>

*Vinyāsa* è la disposizione ordinata, *vidyā* il sapere di un’arte. Il nome fa coppia con [Ars Programmandi](https://marzione00.github.io/R_Lab/), da cui vengono l’aspetto e l’impianto delle pagine. Autore: Marzio De Corato, 2026. Licenza: [CC BY-NC-SA 4.0](LICENSE.md), non commerciale.

## Che cosa contiene

- **Repertorio.** 182 āsana in dodici famiglie, con nome in traslitterazione, nome italiano e ricerca senza segni diacritici. 45 hanno il nuovo disegno; le altre 137 conservano quello schematico di [yogasana](https://github.com/marzione00/YogaAsanaLaTex).
- **Compositore.** Parti con titolo e ripetizioni; per ogni āsana respiri, minuti oppure un solo movimento del respiro, lato e nota. Si trascina con mouse, dito e tastiera. Ogni modifica si annulla.
- **Blocchi pronti.** Sūrya Namaskāra A e B, posizioni in piedi, chiusura, una pratica breve, aperture della schiena.
- **PDF.** Scheda a griglia, sequenza commentata, sole figure. Vettoriale, con caratteri incorporati e testo ricercabile, uguale all’anteprima.
- **LaTeX.** La stessa sequenza come sorgente, con `latex/vinyasa.sty`.
- **Pratica guidata.** Una figura alla volta, con respiri, lati e ripetizioni.

## Pubblicazione

Il sito è statico e non ha una fase di compilazione. Su GitHub: *Settings → Pages → Deploy from a branch → main, / (root)*. In locale: `python3 -m http.server` nella cartella, poi <http://localhost:8000>.

## Struttura

```
index.html                 le quattro pagine: inizio, compositore, repertorio, crediti
assets/app.mjs             pagine e compositore
assets/sequenza.mjs        forma della sequenza, controlli sui dati ricevuti, tempi
assets/blocchi.mjs         blocchi pronti, una riga per āsana
assets/foglio.mjs          impaginazione, comune ad anteprima e PDF
assets/pdf.mjs             scrittura del PDF, senza librerie esterne
assets/latex.mjs           esportazione in LaTeX
assets/pratica.mjs         pratica guidata
assets/archivio.mjs        salvataggio nel browser, file, collegamenti
assets/glifi.json, .svg    figure (generate)
assets/repertorio.json     nomi e famiglie (generato)
tools/repertorio.txt       nomi delle āsana: si corregge qui
tools/glifi/               modello del corpo e pose
tools/caratteri.py         caratteri con le lettere della traslitterazione
tests/prova.py             controllo automatico in un browser vero
```

## Aggiungere o correggere una figura

Le pose sono in `tools/glifi/poses.py` e `poses2.py`: si indicano la posizione del bacino, la curva della colonna e i punti di appoggio di mani e piedi. Le lunghezze degli arti sono fisse. Dopo la modifica:

```
python3 tools/glifi/costruisci.py     # numpy, scipy, shapely
python3 tests/prova.py                # playwright
```

Il comando rigenera insieme sito e pacchetto LaTeX.
