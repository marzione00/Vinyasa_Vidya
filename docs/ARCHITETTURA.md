# Architettura

Il sito è statico: HTML, fogli di stile e moduli JavaScript, caricati dal browser nella forma in cui sono scritti. Non è prevista una fase di compilazione, e la versione in linea è priva di dipendenze. Gli strumenti elencati in `package.json` e `requirements-dev.txt` sono necessari soltanto per lo sviluppo.

## Cartelle

| Cartella                            | Contenuto                                                                                                                    |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `index.html`                        | La struttura di tutte le pagine, visualizzate una alla volta.                                                                |
| `js/`                               | Il codice, diviso in strati (vedi sotto).                                                                                    |
| `css/`                              | Un foglio per area. L'ordine di caricamento in `index.html` è rilevante.                                                     |
| `dati/`                             | JSON generati da `tools/`: figure, repertorio, schede, meccanica, movimento, misure dei caratteri. Non si modificano a mano. |
| `caratteri/`, `immagini/`, `latex/` | Caratteri con le loro licenze, icone, pacchetto LaTeX.                                                                       |
| `tools/`                            | I testi sorgente e i programmi Python che generano `dati/` e `latex/`.                                                       |
| `tests/`                            | `unita/` in Node, `browser/` in un browser vero, `campioni/` con file e collegamenti di ogni versione pubblicata.            |

## Strati

Ogni strato può usare soltanto quelli indicati. `tests/unita/struttura.test.mjs` controlla la regola, insieme all'assenza di importazioni circolari e di moduli dimenticati.

| Strato        | Funzione                                                                                              | Può usare                               |
| ------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `nucleo`      | Sequenza, repertorio, tempi, equilibrio, archivio, scambio di file e collegamenti. Non disegna nulla. |                                         |
| `contenuti`   | Testi e sequenze pronte, scritti come dati.                                                           | nucleo                                  |
| `stampa`      | Impaginazione, disegno su schermo, PDF, LaTeX.                                                        | nucleo, interfaccia                     |
| `interfaccia` | Elementi del DOM, figure, partitura, avvisi, schede, vista attiva.                                    | nucleo, contenuti, stampa               |
| `letture`     | Calcolo delle quattro letture (`calcolo.mjs`) e loro disegni (`viste/`).                              | nucleo, interfaccia, stampa             |
| `idee`        | Indice, piccoli disegni e un file per ogni dimostrazione, con testo ed esperimento.                   | nucleo, contenuti, interfaccia, letture |
| `compositore` | Stato della sequenza aperta, azioni, tavolo, pannelli, trascinamento, pratica guidata.                | tutti tranne idee e pagine              |
| `pagine`      | Le altre pagine e il passaggio dall'indirizzo alla pagina.                                            | tutti                                   |

`js/avvio.mjs` carica i dati e avvia le singole parti. `js/tema.js` e `js/sfondo.js` sono script ordinari, indipendenti dai moduli.

## Lo stato del compositore

`compositore/stato.mjs` possiede la sequenza aperta, la selezione, la storia per annullare e l'archivio. È il solo modulo autorizzato a modificarli. Privo di funzioni di disegno, notifica le modifiche avvenute (`tutto`, `righe`, `testo`, `salvato`) e `compositore.mjs` aggiorna le parti interessate. Le operazioni sulle āsana e sulle parti sono raccolte in `azioni.mjs` e vengono eseguite tutte attraverso `stato.cambia()`, il che rende ciascuna di esse annullabile.

## Compatibilità

Il sito garantisce la stabilità di tre elementi, verificata dai test.

1. **Il formato delle sequenze.** File, collegamenti e archivio del browser hanno la stessa forma, descritta in `js/tipi.d.ts`, con un numero di versione. Ogni dato di provenienza esterna è filtrato da `pulita()` in `nucleo/sequenza.mjs`, che accetta soltanto valori previsti.
2. **Gli indirizzi.** Un `#hash` già condiviso deve continuare a condurre alla pagina corrispondente. Quelli abbandonati si aggiungono ad `ANTICHI` in `pagine/instradamento.mjs`. I nomi sconosciuti conducono alla pagina iniziale.
3. **Le chiavi delle āsana.** Compaiono nelle sequenze salvate dai lettori: è consentito aggiungerne, mentre non devono essere rinominate né eliminate.

Per cambiare il formato: aumentare `VERSIONE`, aggiungere a `MIGRAZIONI` la funzione di conversione dalla versione precedente alla nuova, salvare in `tests/campioni/` un file e un collegamento della nuova versione conservando quelli precedenti.

## Sicurezza

La politica dichiarata in `index.html` ammette soltanto file del sito e rifiuta che un testo diventi codice o marcatura (Trusted Types). Gli elementi si costruiscono con `h()` ed `el()`; `innerHTML` e simili sono vietati anche dal controllo automatico. Il testo di un collegamento ha una lunghezza massima, prima e dopo la decompressione.

## Convenzioni

I nomi sono in italiano, i commenti in inglese. I commenti spiegano le ragioni e le unità di misura; ciò che il codice esprime già non viene ripetuto. Le forme dei dati sono in `js/tipi.d.ts`, e `npm run controlla` le confronta con il nucleo, i contenuti e lo stato. Nelle formule sono ammessi nomi brevi, come nei testi da cui sono tratte.

## Pubblicazione

`.github/workflows/controlli.yml` esegue i controlli a ogni modifica di `main` e, se sono superati, pubblica la cartella preparata da `tools/pubblica.py`. Poiché GitHub Pages consente ai browser di conservare ogni file per dieci minuti, codice, stili, dati e caratteri sono collocati in una cartella con il nome della versione, alla quale rinvia `index.html`: un lettore non può così ricevere file di versioni diverse. Le cartelle delle ultime versioni sono mantenute per le copie di `index.html` ancora conservate dai browser.
