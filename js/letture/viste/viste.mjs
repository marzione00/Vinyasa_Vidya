// The drawings of the four readings. Each receives a sequence and returns
//   {host, illumina(n, segui), punto?(n, u), dati}
// host: the element; illumina: lights up the asana in place n; dati: [name, value, comment] for tabella().
import {energia} from './energia.mjs';
import {molecola} from './molecola.mjs';
import {prova} from './derivazione.mjs';
import {automa} from './messaggio.mjs';

export {energia, orbita} from './energia.mjs';
export {molecola} from './molecola.mjs';
export {prova, telescopio} from './derivazione.mjs';
export {automa} from './messaggio.mjs';
export {tabella} from './comune.mjs';

export const PER_CAMPO = {fisica: energia, chimica: molecola, matematica: prova, informatica: automa};
