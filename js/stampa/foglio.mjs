// The sheets of a document under construction: a cursor that goes down the page, and the marks that it leaves.
// Measures are in millimetres, the size of the letters in points. The kinds of marks are
//   {q: 't', t, x, y, f, c, col, sp}  text             {q: 'l', x1, y1, x2, y2, w, col}  line
//   {q: 'g', k, x, y, z, col}  figure, z times its size {q: 'p', d, col}  filled polygon   {q: 'o', d, w, col}  open path
// disegno.mjs draws them on the screen and pdf.mjs writes them in the file.
import {GLIFI} from '../nucleo/repertorio.mjs';
import {larghezza} from './caratteri.mjs';

export const NERO = '#1c1a16';
export const GRIGIO = '#5d564a';
export const FILO = '#cfc6b4';
export const A4 = {largo: 210, alto: 297, margine: 15};
export const A3 = {largo: 420, alto: 297, margine: 14};

export class Foglio {
  /**
   * @param {{largo: number, alto: number, margine: number}} misura
   * @param {string} inchiostro colour of the figures and of the titles
   */
  constructor({largo, alto, margine}, inchiostro) {
    this.largo = largo;
    this.alto = alto;
    this.sinistra = margine;
    this.destra = largo - margine;
    this.giustezza = largo - 2 * margine;
    this.fondo = alto - 16;
    this.inchiostro = inchiostro;
    this.pagine = [];
    this.y = 0;
    this.intesta = () => {}; // what is written at the top of the pages after the first
  }

  /** The page on which the marks fall. */
  get segni() {
    return this.pagine.at(-1);
  }

  nuovaPagina() {
    this.pagine.push([]);
    this.y = this.sinistra + 3;
    if (this.pagine.length > 1) this.intesta();
  }

  /** Turns the page if fewer than n millimetres are left. */
  spazio(n) {
    if (this.y + n > this.fondo) this.nuovaPagina();
  }

  /** verso: which point of the text x is, 'l' its beginning, 'c' its middle, 'r' its end. */
  testo(t, x, y, f, c, col = NERO, verso = 'l') {
    if (!t) return;
    const quota = {l: 0, c: 0.5, r: 1}[verso];
    this.segni.push({q: 't', t, x: quota ? x - larghezza(t, f, c) * quota : x, y, f, c, col, sp: 0});
  }

  linea(x1, y1, x2, y2, w, col) {
    this.segni.push({q: 'l', x1, y1, x2, y2, w, col});
  }

  /** A line from margin to margin. */
  filetto(w, col = FILO) {
    this.linea(this.sinistra, this.y, this.destra, this.y, w, col);
  }

  figura(k, x, base, alto) {
    this.segni.push({q: 'g', k, x, y: base, z: alto / GLIFI.h, col: this.inchiostro});
  }

  /** Writes something at the foot of every page: scrivi(number, pages). */
  piede(scrivi) {
    const {pagine} = this;
    pagine.forEach((segni, i) => {
      this.pagine = [segni];
      scrivi(i + 1, pagine.length);
    });
    this.pagine = pagine;
  }

  finito() {
    return {pagine: this.pagine, L: this.largo, A: this.alto};
  }
}
