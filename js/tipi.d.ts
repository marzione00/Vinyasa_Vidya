// The shapes of the data. Short names come from the files of the readers and from the generated JSON, which must stay small;
// here is what they mean.

/** One asana of a sequence, as it is written in files and links (format 1). */
export interface Voce {
  /** Key of the asana in the repertoire. */
  k: string;
  /** Unit: r = breaths, m = minutes, v = a single movement. */
  u: string;
  /** How many breaths or minutes; 1 for a movement. */
  r: number;
  /** Breath of a movement: i = breathing in, e = breathing out; empty otherwise. */
  f: string;
  /** Side: n = none, 2 = both, d = right, s = left. */
  l: string;
  /** Note for the person who practises. */
  n: string;
}

/** A part of a sequence. */
export interface Sezione {
  /** Title. */
  t: string;
  /** Repetitions. */
  n: number;
  /** Text printed under the title. */
  x: string;
  a: Voce[];
}

/** A sequence, as it is written in files and links. */
export interface Sequenza {
  /** Version of the format: see VERSIONE and MIGRAZIONI in nucleo/sequenza.mjs. */
  v: number;
  titolo: string;
  sottotitolo: string;
  autore: string;
  epigrafe: string;
  fonte: string;
  nota: string;
  /** Seconds for a breath. */
  ritmo: number;
  sezioni: Sezione[];
}

/** dati/repertorio.json, from tools/repertorio.txt. */
export interface Asana {
  k: string;
  /** Name with diacritics. */
  n: string;
  /** Italian name or description. */
  i: string;
  /** Family: a place in FAMIGLIE. */
  f: number;
  /** Level: a key of LIVELLI. */
  g: number;
  /** 1 if it is done on two sides. */
  d?: number;
  /** Other names, for searching. */
  e?: string;
}

/** dati/schede.json, from tools/schede.txt. */
export interface Scheda {
  /** Meaning of the name. */
  s: string;
  /** Description of the shape. */
  c: string;
  /** Directions of the gaze: keys of DRSTI. */
  d?: string;
  /** Series, number of vinyasas, numbers at which the pose is reached. */
  v?: [string, number, string];
  /** Attestations, with the abbreviations of SIGLE. */
  o?: string;
  /** Cautions: keys of CAUTELE in pagine/asana.mjs. */
  x?: string;
  /** Asanas that prepare it. */
  p?: string[];
  /** Asanas that go well after it. */
  q?: string[];
}

/** dati/glifi.json: near side, far side, size. */
export interface Glifo {
  a: string;
  b?: string;
  w: number;
  h: number;
}

/** A ready sequence. */
export interface Blocco {
  id: string;
  livello: number;
  temi: string[];
  gruppo: number;
  titolo: string;
  /** Asana that stands for the whole. */
  figura: string;
  uso: string;
  testo: string;
  sezioni: Sezione[];
}

export interface Corrispondenza {
  campo: string;
  titolo: string;
  regge: string;
  limite: string;
  grado: string;
  pratica: string;
}

export interface Idea {
  id: string;
  campo: string;
  tipo: string;
  titolo: string;
  sommario: string;
  sequenza: string;
  altre?: string[];
}
