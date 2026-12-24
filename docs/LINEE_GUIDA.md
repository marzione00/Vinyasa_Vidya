# Linee guida

Questo documento stabilisce come è fatto il sito e come vi si lavora: struttura, qualità del codice, figure, lingue, sicurezza, pubblicazione. Ha valore normativo. Una modifica che lo contraddica richiede prima la modifica del documento, nello stesso commit.

Le regole contrassegnate da **[T]** sono verificate da un test o da un controllo automatico, che impedisce la pubblicazione in caso di violazione. Le altre sono affidate alla revisione.

1. [Principi](#1-principi)
2. [Preparazione e comandi](#2-preparazione-e-comandi)
3. [Struttura del sito](#3-struttura-del-sito)
4. [Qualità del codice](#4-qualità-del-codice)
5. [Figure](#5-figure)
6. [Testi e lingue](#6-testi-e-lingue)
7. [Compatibilità](#7-compatibilità)
8. [Sicurezza](#8-sicurezza)
9. [Pubblicazione](#9-pubblicazione)
10. [Procedure](#10-procedure)

## 1. Principi

1. **Il sito è statico.** HTML, fogli di stile e moduli JavaScript sono caricati dal browser nella forma in cui sono scritti. La versione in linea è priva di dipendenze esterne **[T]**; gli strumenti elencati in `package.json` e `requirements-dev.in` servono soltanto allo sviluppo.
2. **Ogni informazione ha una sola sede.** Le figure derivano dal modello del corpo, le schede da `tools/*.txt`, la pagina inglese da quella italiana. I file generati non si modificano a mano.
3. **Ciò che i lettori possiedono continua a funzionare.** File, collegamenti e sequenze conservate nel browser restano leggibili in ogni versione successiva.
4. **I dati rimangono al lettore.** Nessun account, nessuna statistica, nessuna richiesta ad altri siti **[T]**.
5. **Le affermazioni sono verificabili.** Un calcolo mostrato al lettore ha un test, un'affermazione storica o scientifica ha una fonte, un accostamento fra discipline dichiara il proprio grado di validità.

## 2. Preparazione e comandi

```
npm ci --ignore-scripts
pip install --require-hashes -r requirements-dev.txt
python3 -m playwright install chromium
npm run avvia          # http://localhost:8000 e http://localhost:8000/en/
```

| Comando                 | Funzione                                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| `npm run formatta`      | Uniforma JavaScript, CSS e documenti. Per Python: `ruff format`.                                           |
| `npm run controlla`     | Forma, regole di scrittura, tipi, aggiornamento dei file generati. Per Python: `npm run controlla:python`. |
| `npm test`              | Test unitari: calcoli, contenuti, figure, lingue, sicurezza, compatibilità, struttura.                     |
| `npm run test:browser`  | Test in un browser reale, circa due minuti. Con `VINYASA_FOTO=cartella` salva le immagini delle pagine.    |
| `npm run tutto`         | Tutti i controlli. Si esegue prima di ogni pubblicazione, che procede soltanto se il risultato è positivo. |
| `npm run pagine`        | Riscrive `en/` a partire da `index.html`.                                                                  |
| `node tools/parole.mjs` | Elenca i testi privi di traduzione. Con `--scrivi` riordina i dizionari e vi aggiunge i testi nuovi.       |

## 3. Struttura del sito

### 3.1 Cartelle

| Cartella                            | Contenuto                                                                                                          | Origine                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `index.html`                        | La struttura di tutte le pagine, visualizzate una alla volta.                                                      | scritta a mano                             |
| `en/`                               | Pagina e manifesto in inglese.                                                                                     | `tools/pagine.py`                          |
| `js/`                               | Il codice, diviso in strati.                                                                                       | scritto a mano                             |
| `css/`                              | Un foglio per area. L'ordine di caricamento è rilevante.                                                           | scritto a mano                             |
| `lingue/`                           | I dizionari, una cartella per lingua.                                                                              | tradotti a mano, ordinati da `parole.mjs`  |
| `dati/`                             | Figure, repertorio, schede, meccanica, movimento, misure dei caratteri.                                            | `tools/`                                   |
| `caratteri/`, `immagini/`, `latex/` | Caratteri con le loro licenze, icone, pacchetto LaTeX.                                                             | `tools/`, in parte a mano                  |
| `tools/`                            | Testi sorgente e programmi che generano i dati.                                                                    | scritti a mano                             |
| `tests/`                            | `unita/` in Node, `browser/` in un browser reale, `campioni/` con file e collegamenti di ogni versione pubblicata. | scritti a mano; i campioni sono immutabili |

### 3.2 Strati del codice

Ogni strato può usare soltanto quelli indicati. Sono vietati le importazioni circolari, i moduli non raggiunti da `js/avvio.mjs` e i riferimenti a file inesistenti **[T]**.

| Strato        | Funzione                                                                                                      | Può usare                               |
| ------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `nucleo`      | Lingua, sequenza, repertorio, tempi, equilibrio, archivio, scambio di file e collegamenti. Non disegna nulla. |                                         |
| `contenuti`   | Testi e sequenze pronte, scritti come dati.                                                                   | nucleo                                  |
| `stampa`      | Impaginazione, disegno su schermo, PDF, LaTeX.                                                                | nucleo, interfaccia                     |
| `interfaccia` | Elementi del DOM, figure, partitura, avvisi, schede, vista attiva.                                            | nucleo, contenuti, stampa               |
| `letture`     | Calcolo delle quattro letture (`calcolo.mjs`) e loro disegni (`viste/`).                                      | nucleo, interfaccia, stampa             |
| `idee`        | Indice, piccoli segni e un file per ogni dimostrazione, con testo ed esperimento.                             | nucleo, contenuti, interfaccia, letture |
| `compositore` | Stato della sequenza aperta, azioni, tavolo, pannelli, trascinamento, pratica guidata.                        | tutti tranne idee e pagine              |
| `pagine`      | Le altre pagine e il passaggio dall'indirizzo alla pagina.                                                    | tutti                                   |

`js/avvio.mjs` carica i dati e avvia le singole parti. `js/tema.js` e `js/sfondo.js` sono script ordinari, indipendenti dai moduli.

Un modulo nuovo si colloca nello strato più basso che ne consente la scrittura. Se due strati necessitano della stessa funzione, questa scende nel primo strato comune.

### 3.3 Stato

`compositore/stato.mjs` possiede la sequenza aperta, la selezione, la storia per annullare e l'archivio, ed è il solo modulo autorizzato a modificarli. Privo di funzioni di disegno, notifica le modifiche avvenute (`tutto`, `righe`, `testo`, `salvato`), e `compositore.mjs` aggiorna le parti interessate. Le operazioni su āsana e parti si trovano in `azioni.mjs` e passano per `stato.cambia()`, il che le rende tutte annullabili.

### 3.4 Pagine e indirizzi

Le pagine sono elementi `<main>` di `index.html`, scelti dalla parte dell'indirizzo che segue `#`. I nomi degli indirizzi sono italiani in tutte le lingue, cosicché lo stesso `#idea-luce` vale nella pagina italiana e in quella inglese. Un nome sconosciuto conduce alla pagina iniziale **[T]**.

## 4. Qualità del codice

### 4.1 Forma

1. La forma è decisa da Prettier e ruff, senza eccezioni locali **[T]**.
2. I nomi di file, funzioni e variabili sono italiani; i commenti sono inglesi. Nelle formule sono ammessi nomi brevi, come nei testi da cui sono tratte.
3. Un commento spiega una ragione, un'unità di misura, un vincolo. Ciò che il codice esprime già non viene ripetuto.
4. Ogni modulo comincia con una o due righe che ne dichiarano lo scopo.
5. Le forme dei dati sono descritte in `js/tipi.d.ts`, e TypeScript le confronta con nucleo, contenuti e stato **[T]**.

### 4.2 Costruzione

1. Gli elementi si creano con `h()` per l'HTML e con `el()` per l'SVG. Un testo non diventa mai marcatura **[T]**.
2. Calcolo e disegno sono separati: un calcolo è una funzione pura, esportata, collocata prima della parte che la mostra.
3. Costanti e limiti hanno un nome e una sede unica: `nucleo/config.mjs` per il sito, `LIMITI` in `nucleo/sequenza.mjs` per i dati ricevuti.
4. Un errore previsto produce un risultato esplicito, di norma `null`, e un avviso al lettore. Un blocco `catch` vuoto contiene la ragione del silenzio.
5. La duplicazione si elimina alla terza occorrenza; due occorrenze simili possono avere ragioni di cambiamento diverse.
6. Una funzione che superi una schermata, o un file che superi le quattrocento righe di codice, va diviso. I file di soli testi sono esclusi.

### 4.3 Test

| Che cosa cambia     | Che cosa si verifica                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------ |
| Un calcolo          | Almeno un valore noto da una fonte e una proprietà valida per molti casi casuali con seme. |
| Una pagina          | Apertura senza errori, assenza di `NaN` e `undefined`, larghezze di 390, 360 e 320 pixel.  |
| Un comando          | L'azione compiuta con il mouse, con la tastiera e con il tocco.                            |
| Un errore segnalato | Un test che fallisca prima della correzione e riesca dopo.                                 |

I test di browser falliscono anche quando la console riceve un errore o quando la pagina si rivolge a un altro sito **[T]**.

### 4.4 Aspetto e accessibilità

1. Colori, caratteri e tagli sono variabili definite in `css/tema.css`, con le stesse voci nei due temi **[T]**.
2. Il contrasto fra ogni colore di testo e ogni fondo è almeno 5,5 a 1 nei due temi **[T]**. Il livello AA delle WCAG richiede 4,5.
3. Nessuna pagina eccede la larghezza dello schermo, fino a 320 pixel **[T]**.
4. Ogni comando è raggiungibile da tastiera, ha un nome e, sugli schermi a contatto, un'altezza di 44 pixel.
5. Il colore non è mai il solo veicolo di un'informazione.
6. Con la preferenza di sistema per il movimento ridotto le animazioni mostrano lo stato finale o si avviano soltanto su richiesta **[T]**.

## 5. Figure

Il sito comprende cinque generi di figure. Per ciascuno sono fissati origine, misure, colori e verifica.

| Genere                   | Origine                            | Riquadro                           | Colore                         |
| ------------------------ | ---------------------------------- | ---------------------------------- | ------------------------------ |
| Āsana                    | `tools/glifi/`, che scrive `dati/` | 110 × 126, scala comune            | `currentColor` o `var(--gold)` |
| Piccoli segni delle idee | `js/idee/segni.mjs`                | 64 × 50, tratto 1,6                | `currentColor`                 |
| Esperimenti              | `js/idee/<campo>/<id>.mjs`         | larghezza 260, altezza secondo uso | variabili del tema, `--campo`  |
| Disegni delle letture    | `js/letture/viste/`                | larghezza della sequenza           | variabili del tema, `--campo`  |
| Figure a stampa          | `js/stampa/`                       | millimetri del foglio              | `INCHIOSTRI` in `impagina.mjs` |

Regole comuni:

1. Le figure sono vettoriali. Fuori da `js/stampa/` il codice non contiene colori fissi: usa le variabili del tema, valide in chiaro e in scuro **[T]**.
2. Ogni figura che porta un'informazione ha `role="img"` e un `aria-label` che ne descrive il contenuto; ogni figura ornamentale ha `aria-hidden="true"` **[T]**.
3. Il testo dentro un esperimento misura almeno 10 pixel su uno schermo largo 390 e non esce dal riquadro, in ogni lingua, con un margine dell'8 per cento per i sistemi che disegnano lettere più larghe **[T]**.
4. Una figura rappresenta un calcolo o un modello. Le quantità mostrate derivano dalla stessa funzione che il test verifica, e le approssimazioni sono dichiarate nella nota.
5. Non si riproducono figure altrui. Una fonte può fornire l'idea o i dati, citati nella pagina; il disegno è originale.

### 5.1 Āsana

Le 222 figure sono prodotte da un solo modello tridimensionale del corpo, con lunghezze costanti, e hanno perciò proporzioni identiche.

**Coordinate.** L'asse x è diretto a destra, y in alto, z verso l'osservatore. Il suolo è a y = 0 e la statura vale 100. Nelle viste di profilo il corpo guarda a destra, e il lato sinistro è il più lontano (z negativa).

**Lunghezze** (`body.py`), in centesimi della statura: colonna 29, collo 4,6, coscia e gamba 24,5 ciascuna, braccio 17, avambraccio 14,5, semilarghezza del bacino 4,7, delle spalle 9. Non si alterano per ottenere una posa: se un arto non raggiunge il punto voluto, si corregge la posa.

**Definizione di una posa.** Una funzione in uno dei file `pose_*.py`, preceduta da `@pose('chiave', 'Nome')`, che restituisce la figura, l'ordine delle parti dalla più lontana alla più vicina e l'insieme delle parti da rappresentare più chiare.

```python
@pose('ardha-padmasana', 'Ardha Padmāsana')
def f():
    b = seat()                       # bacino, colonna, punto di vista
    shin(b, 'R', 5, 3, 11)           # gamba destra raccolta a terra
    lotus(b, 'L')                    # piede sinistro sull'inguine
    hands_knees(b)                   # mani sulle ginocchia
    return b, SEATF, ()              # figura, ordine, parti lontane
```

**Regole di disegno.**

1. Si sceglie la vista che rende riconoscibile la posizione con il minor numero di sovrapposizioni; il profilo è la scelta ordinaria per flessioni ed estensioni, la vista frontale per posizioni sedute e simmetriche.
2. Mani, piedi e bacino toccano il suolo quando lo toccano nella realtà: `vedi.py` segnala ogni contatto mancato per più di 2 unità.
3. Le parti sovrapposte sono separate da un filo di 1,55 unità, che deve rimanere visibile a 60 pixel di altezza.
4. Il secondo tono, pari a metà dell'opacità, è riservato alle membra lontane o al profilo del tappetino di un corpo visto dall'alto.
5. Volto, dita e abiti non sono rappresentati, salvo il profilo del naso, che indica l'orientamento.
6. La figura rispetta la forma descritta nella scheda. Quando le scuole divergono, si adotta quella della fonte indicata nella scheda.

**Limiti.** Larghezza fino a 108 e altezza fino a 124 unità, tracciati composti soltanto di segmenti e curve, al massimo 4000 caratteri per figura, corrispondenza esatta fra figure e repertorio **[T]**.

**Verifica.**

```
python3 tools/glifi/vedi.py prova.png chiave1 chiave2   # soltanto queste, su un foglio
python3 tools/glifi/costruisci.py                       # figure, schede, pacchetto LaTeX
python3 tools/glifi/meccanica.py                        # baricentro, curvatura, torsione
python3 tools/glifi/movimento.py                        # saluto in movimento della pagina iniziale
```

I programmi sono riproducibili: senza modifiche alle pose i file generati restano identici. Dopo la correzione di una posa `git diff --stat dati/` deve quindi indicare soltanto ciò che ne dipende. La figura si esamina grande, a 60 pixel e accanto alle altre della stessa famiglia.

### 5.2 Piccoli segni

Uno per ogni idea, con lo stesso nome **[T]**. Il segno mostra l'oggetto della dimostrazione (un'asta che cade, una scacchiera, una pila) con al massimo una decina di elementi. Tratto di 1,6 con estremi arrotondati, 3 per l'elemento principale; il secondo piano si ottiene con l'opacità, mai con un altro colore. Nessun testo, salvo una lettera o una cifra quando costituisce l'oggetto stesso.

### 5.3 Esperimenti

1. Un esperimento risponde a una domanda che il testo ha appena posto, e ha un solo grado di libertà principale. I comandi sono al massimo cinque.
2. Si costruisce con `js/idee/strumenti.mjs`: `cursore`, `tasto`, `scritta`, `figurina`, `anima`, `pannello`. Un nuovo strumento vi si aggiunge quando serve a due esperimenti.
3. Il riquadro ha `viewBox="0 0 260 altezza"`. Una larghezza diversa è ammessa quando la forma dell'oggetto lo richiede (una tabella quadrata, un cerchio).
4. Il corpo delle lettere è 4 unità; con la classe `few`, sugli schermi stretti, diventa 9. Con un riquadro diverso si sceglie un corpo che rispetti i 10 pixel.
5. L'oro indica l'oggetto di partenza, `--campo` il risultato o ciò che è cambiato, `--line-2` le linee di riferimento, `--bright` l'elemento a cui si rivolge l'attenzione.
6. Sotto la figura una riga con `role="status"` enuncia in una frase completa ciò che si osserva, con i valori. Chi non vede la figura riceve la stessa informazione.
7. Ogni animazione usa `anima()`, che si arresta quando la pagina cambia, ed è subordinata a `quieto()` **[T]**.
8. I numeri casuali derivano da un generatore con seme quando il risultato è commentato nel testo.
9. Lo stato iniziale è già significativo, prima di qualunque gesto.

### 5.4 Disegni delle letture

Sono calcolati per qualunque sequenza, da una a seicento āsana. Una lettura priva di contenuto dichiara la ragione e omette il disegno. Gli elementi corrispondenti di figure diverse (partitura, moto, molecola, dimostrazione, messaggio) condividono la posizione orizzontale e il colore del campo.

### 5.5 Stampa

Le misure sono in millimetri, i corpi in punti. `foglio.mjs` produce un solo elenco di segni, che `disegno.mjs` mostra nell'anteprima e `pdf.mjs` scrive nel file: anteprima e PDF coincidono per costruzione. I formati A4 partono da `formati/fascicolo.mjs`. Gli inchiostri sono scelti per la carta bianca e per la stampa in grigio.

## 6. Testi e lingue

### 6.1 Registro

1. Prosa accademica in terza persona o in forma impersonale, periodi compiuti, termini tecnici definiti alla prima occorrenza.
2. Sono esclusi il tono colloquiale o promozionale, l'imperativo rivolto al lettore al di fuori dei comandi, le costruzioni ricalcate su un'altra lingua, le antitesi retoriche.
3. Una dimostrazione è svolta per intero. L'ordine è costante: problema, esperimento, dimostrazione, portata e limiti, nesso con la sequenza, fonti.
4. I nomi sanscriti seguono la traslitterazione IAST.
5. Le indicazioni di salute sono caute, attribuite a una fonte e prive di promesse di effetti terapeutici.
6. Un testo tratto da una fonte è riformulato; la fonte è indicata in fondo alla pagina con un indirizzo `https:` **[T]**.

### 6.2 Meccanismo delle lingue

L'italiano è la lingua di partenza e si scrive nel codice. Il testo italiano è anche la chiave della traduzione.

| Forma                | Uso                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------ |
| `` tr`Passo ${n}` `` | Un testo nel codice, con valori. La sua chiave è `Passo {0}`.                              |
| `traduci([...])`     | I dati di un modulo di contenuti, o il testo di un'idea.                                   |
| `lingue/en/…json`    | I dizionari: `sito`, `repertorio`, `idee/<id>`, `pagina`. `true` indica un testo identico. |
| `en/index.html`      | Generata da `index.html` e `pagina.json`. I tag interni alle frasi diventano numeri.       |

1. Ogni testo ha una traduzione, nessuna traduzione è rimasta priva di testo, e valori e collegamenti coincidono nelle due lingue **[T]**.
2. Nessun testo visibile è scritto nel codice al di fuori di `tr` e `traduci` **[T]**.
3. Una frase si traduce intera. Comporla con frammenti è ammesso soltanto quando ciascuno costituisce una frase o un termine autonomo.
4. Numeri e percentuali passano per `inCifre`, `arrotonda` e `conArticolo`, che adottano le convenzioni della lingua.
5. L'inglese adotta la grafia britannica, il registro del testo italiano e le virgolette “ ”; l'italiano le virgolette « ».
6. Una modifica del testo italiano rende obsoleta la traduzione: `node tools/parole.mjs --scrivi` la rimuove e segnala quella da scrivere. Prima di eseguirlo conviene conservare la traduzione precedente, se il cambiamento è minimo.

Per aggiungere una lingua: una voce in `LINGUE` e `REGIONE` di `js/nucleo/lingua.mjs`, una in `ALTRE` di `tools/pagine.py`, una in `LINGUE` di `tools/parole.mjs`, una in `PAGINE` e in `FISSE` di `tools/pubblica.py`, la lingua di babel in `js/stampa/latex.mjs`, la cartella dei dizionari e i test di `tests/browser/test_inglese.py`.

## 7. Compatibilità

Tre elementi sono stabili **[T]**.

1. **Il formato delle sequenze.** File, collegamenti e archivio del browser hanno la stessa forma, descritta in `js/tipi.d.ts`, con un numero di versione. Per cambiarla: aumentare `VERSIONE`, aggiungere a `MIGRAZIONI` la conversione dalla versione precedente, salvare in `tests/campioni/` un file e un collegamento della nuova versione conservando quelli precedenti.
2. **Gli indirizzi.** Un `#` già condiviso continua a condurre alla pagina corrispondente. Quelli abbandonati si aggiungono ad `ANTICHI` in `pagine/instradamento.mjs`.
3. **Le chiavi delle āsana.** Compaiono nelle sequenze salvate dai lettori: è consentito aggiungerne, mai rinominarle o eliminarle.

## 8. Sicurezza

### 8.1 Che cosa si protegge

Il sito non custodisce segreti né dati personali. I rischi reali sono quattro: un collegamento o un file costruito per eseguire codice nel browser di chi lo apre; una pagina estranea che includa il sito per indurre a premere un comando; un componente degli strumenti di sviluppo o di pubblicazione alterato da altri; un accesso indebito al repository, dal quale dipende tutto ciò che viene pubblicato.

### 8.2 Le difese

1. **Politica dei contenuti.** Le pagine ammettono soltanto file del sito, vietano codice e stili in linea, moduli, cornici, oggetti, e con i Trusted Types rifiutano che un testo diventi marcatura. La politica è identica nelle due lingue ed è confrontata voce per voce **[T]**. Allentarla richiede una modifica motivata di questo paragrafo.
2. **Dati ricevuti.** Tutto ciò che proviene da un file, da un collegamento o dall'archivio passa per `pulita()`, che accetta soltanto i valori previsti, tronca i testi, elimina i caratteri di controllo e quelli che invertono la direzione della scrittura. Le dimensioni hanno un limite prima e dopo la decompressione. Il comportamento è verificato con migliaia di dati casuali e con testi ostili **[T]**.
3. **Dati in uscita.** Nel sorgente LaTeX ogni carattere attivo è neutralizzato; nel PDF i testi sono scritti in forma esadecimale e non esistono azioni; i nomi dei file contengono soltanto lettere, cifre e trattini bassi **[T]**.
4. **Strumenti vietati.** `innerHTML` e simili, `eval`, `new Function`, `document.cookie`, `postMessage`, richieste ad altri siti, moduli caricati con un nome fornito dal lettore **[T]**.
5. **Inclusione in altri siti.** Una politica scritta nella pagina non può vietarla, e GitHub Pages non consente di impostare le intestazioni. Se il sito è mostrato da un'origine diversa, il codice non si avvia e la pagina offre un collegamento al sito **[T]**.
6. **Strumenti di sviluppo.** Versioni fissate con la loro impronta (`package-lock.json`, `requirements-dev.txt`), nessuno script di installazione, azioni di GitHub indicate con il commit esaminato **[T]**. Dependabot propone gli aggiornamenti ogni mese; un controllo settimanale segnala le vulnerabilità note.
7. **Pubblicazione.** Il processo che esegue i controlli può soltanto leggere; quello che pubblica riceve i soli permessi delle pagine e non conserva credenziali **[T]**. È pubblicato un elenco chiuso di cartelle **[T]**.

### 8.3 Limiti noti

I siti pubblicati sotto `marzione00.github.io` condividono l'origine, e quindi l'archivio del browser: una vulnerabilità in uno di essi consentirebbe di leggere le sequenze salvate da questo. Le chiavi iniziano con `vinyasa-` e i dati letti sono sempre verificati; la separazione completa richiederebbe un dominio proprio. Un collegamento condiviso contiene la sequenza e può essere letto da chi lo riceve.

### 8.4 Impostazioni del repository

Dipendono dal proprietario e non sono verificabili dai test.

1. Autenticazione a due fattori sull'account.
2. _Settings → Rules_: una regola per `main` che vieti l'eliminazione e la riscrittura della storia e richieda il superamento del controllo `controlli`.
3. _Settings → Actions → General_: permessi di sola lettura per i flussi di lavoro, approvazione per i contributori esterni.
4. _Settings → Environments → github-pages_: pubblicazione consentita soltanto da `main`.
5. _Settings → Advanced Security_: segnalazione privata delle vulnerabilità, avvisi di Dependabot, analisi del codice con l'impostazione predefinita di CodeQL.

La procedura per segnalare una vulnerabilità è in [SECURITY.md](../SECURITY.md).

## 9. Pubblicazione

A ogni modifica di `main`, `.github/workflows/controlli.yml` esegue tutti i controlli e, se sono superati, pubblica la cartella preparata da `tools/pubblica.py`. Poiché GitHub Pages consente ai browser di conservare ogni file per dieci minuti, codice, stili, dati, caratteri e dizionari sono collocati in una cartella con il nome della versione, alla quale rinviano le pagine: un lettore non può così ricevere file di versioni diverse. Le cartelle delle ultime versioni sono mantenute per le copie delle pagine ancora conservate dai browser.

1. Si lavora in un ramo, si esegue `npm run tutto`, si unisce a `main` soltanto con esito positivo.
2. Un commit contiene una sola modifica logica; il titolo la descrive in italiano, in forma nominale o all'imperativo, entro settanta caratteri.
3. Dopo la pubblicazione si apre il sito e si verifica la pagina modificata in entrambe le lingue.
4. Per ritirare una versione si usa `git revert`, che produce una nuova pubblicazione e conserva la storia.

## 10. Procedure

### Aggiungere una dimostrazione o un algoritmo

1. Una voce in `js/idee/indice.mjs`, nel punto in cui la pagina deve comparire. La notazione dei testi è spiegata all'inizio del file.
2. Un segno in `js/idee/segni.mjs` (5.2).
3. Il file `js/idee/<campo>/<id>.mjs`, che esporta `testo`, `nesso`, `fonti` ed `esperimento` (5.3).
4. Il calcolo dell'esperimento, esportato e verificato in `tests/unita/idee.test.mjs`.
5. `node tools/parole.mjs --scrivi`, poi la traduzione in `lingue/en/idee/<id>.json` e delle nuove voci di `sito.json`.
6. `npm run tutto`, poi l'esame della pagina a 390 e a 1280 pixel, nei due temi e nelle due lingue.

### Aggiungere un'āsana

1. La posa in `tools/glifi/` (5.1), esaminata con `vedi.py`.
2. Una riga in `tools/repertorio.txt` e in `schede.txt`; se occorre in `alias.txt` e `livelli.txt`. La chiave è definitiva (7).
3. `costruisci.py` e `meccanica.py`.
4. La traduzione delle nuove voci in `lingue/en/repertorio.json`; in `alias.txt` il nome inglese, che serve alla ricerca.

### Aggiungere una sequenza pronta

Una voce in `js/contenuti/blocchi.mjs`, con la notazione spiegata all'inizio del file, e la sua lettura in `js/contenuti/corrispondenze.mjs`, con fondamento, limiti, indicazioni e grado di validità. Poi le traduzioni.

### Aggiungere un formato di stampa

Un nome in `FORMATI` e una funzione in `IMPAGINA`, in `js/stampa/impagina.mjs`.

### Correggere un testo

| Testo                             | File                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------- |
| Pagine, guida, crediti            | `index.html`, poi `npm run pagine`                                               |
| Schede delle āsana                | `tools/schede.txt`, poi `python3 tools/testi.py`                                 |
| Nomi, altri nomi, livelli         | `tools/repertorio.txt`, `alias.txt`, `livelli.txt`, poi `python3 tools/testi.py` |
| Dimostrazioni e algoritmi         | `js/idee/<campo>/<id>.mjs`                                                       |
| Letture, lezioni, fonti, percorso | `js/contenuti/`                                                                  |
| Versione inglese                  | `lingue/en/`, con la chiave italiana invariata                                   |

### Elenco di controllo prima di pubblicare

- [ ] `npm run tutto` termina senza errori.
- [ ] I testi nuovi rispettano il registro (6.1) e hanno una fonte.
- [ ] La versione inglese è stata riletta, oltre che tradotta.
- [ ] Le figure nuove sono state esaminate sul telefono, nei due temi.
- [ ] `git diff --stat` contiene soltanto i file attesi.
- [ ] Questo documento descrive ancora il sito.
