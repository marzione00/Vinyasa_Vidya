// Puts the data of the site in place without a browser. Every test file that needs them imports this one first.
import {readFileSync} from 'node:fs';
import {installa} from '../../js/nucleo/repertorio.mjs';
import {installaMeccanica} from '../../js/letture/calcolo.mjs';
import {installaCaratteri} from '../../js/stampa/caratteri.mjs';

export const RADICE = new URL('../../', import.meta.url);
export const leggi = nome => readFileSync(new URL(nome, RADICE), 'utf8');
const dati = nome => JSON.parse(leggi(`dati/${nome}.json`));

installa({repertorio: dati('repertorio'), glifi: dati('glifi'), schede: dati('schede')});
installaMeccanica(dati('meccanica'));
installaCaratteri(dati('metriche'));

/** Numbers between 0 and 1, always the same for the same seed. */
export const seme = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
