# Lavorare sul sito

## Preparazione

```
npm install
pip install -r requirements-dev.txt
python3 -m playwright install chromium
npm run avvia          # http://localhost:8000
```

| Comando                | Funzione                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run formatta`     | Uniforma JavaScript, CSS e documenti. Per Python: `ruff format`.                                       |
| `npm run controlla`    | Forma, regole di scrittura e tipi. Per Python: `npm run controlla:python`.                             |
| `npm test`             | Test unitari: calcoli, contenuti, compatibilità, struttura. Pochi secondi.                             |
| `npm run test:browser` | Test in un browser reale. Un minuto circa. Con `VINYASA_FOTO=cartella` salva le immagini delle pagine. |
| `npm run tutto`        | Tutti i controlli insieme, da eseguire prima di pubblicare.                                            |

Gli stessi controlli vengono eseguiti su GitHub a ogni modifica del ramo `main`. Se sono superati, il sito viene pubblicato.

## Aggiungere una dimostrazione o un algoritmo

1. Una voce in `js/idee/indice.mjs`, nel punto in cui la pagina deve comparire.
2. Un disegno di 64 per 50 in `js/idee/segni.mjs`.
3. Il file `js/idee/<campo>/<id>.mjs`, che esporta `testo`, `nesso`, `fonti` ed `esperimento`. All'inizio di `indice.mjs` è spiegata la notazione; `js/idee/strumenti.mjs` offre cursori, tasti e animazioni.
4. Se l'esperimento contiene un calcolo, lo si esporta e lo si verifica in `tests/unita/idee.test.mjs`.

I test segnalano una voce senza file, un collegamento privo di destinazione, una fonte senza indirizzo.

## Aggiungere una sequenza pronta

Una voce in `js/contenuti/blocchi.mjs`, scritta con la notazione spiegata all'inizio del file, e la sua lettura in `js/contenuti/corrispondenze.mjs`.

## Aggiungere un formato di stampa

Un nome in `FORMATI` e una funzione in `IMPAGINA`, in `js/stampa/impagina.mjs`. I formati A4 partono da `formati/fascicolo.mjs`, che scrive intestazione, titoli e numeri di pagina.

## Correggere i testi

| Testo                     | File                                                                             |
| ------------------------- | -------------------------------------------------------------------------------- |
| Schede delle āsana        | `tools/schede.txt`, poi `python3 tools/testi.py`                                 |
| Nomi, altri nomi, livelli | `tools/repertorio.txt`, `alias.txt`, `livelli.txt`, poi `python3 tools/testi.py` |
| Dimostrazioni e algoritmi | `js/idee/<campo>/<id>.mjs`                                                       |
| Letture delle sequenze    | `js/contenuti/corrispondenze.mjs`                                                |
| Lezioni, testi e fonti    | `js/contenuti/lezioni.mjs`, `fonti.mjs`                                          |

## Aggiungere o correggere una figura

Le pose sono in `tools/glifi/`, divise fra `pose_base.py`, `pose_saluti.py`, `pose_in_piedi.py`, `pose_sedute.py` e `pose_archi_appoggi.py`. Si indicano la posizione del bacino, la curva della colonna e i punti di appoggio di mani e piedi. Le lunghezze degli arti sono fisse.

```
python3 tools/glifi/vedi.py prova.png padmasana bakasana   # disegna soltanto queste (richiede cairosvg)
python3 tools/glifi/costruisci.py                          # figure, schede e pacchetto LaTeX
python3 tools/glifi/meccanica.py                           # baricentro, curvatura, torsione
python3 tools/glifi/movimento.py                           # saluto in movimento della pagina iniziale
```

I programmi sono riproducibili: senza modifiche alle pose, i file generati restano identici.
