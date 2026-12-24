# Vinyāsa Vidyā

The site interprets a sequence of āsanas as motion, molecule, proof and message, and makes it possible to compose it with the figures, to practise it by following the screen and to print it as a PDF. It works in the browser on computers, tablets and phones, without accounts and without a server.

Site: <https://marzione00.github.io/Vinyasa_Vidya/en/> · in Italian: <https://marzione00.github.io/Vinyasa_Vidya/> · [README in italiano](README.md)

_Vinyāsa_ is ordered arrangement, _vidyā_ the knowledge of an art. Author: Marzio De Corato, 2026. Licence: [CC BY-NC-SA 4.0](LICENSE.md), non-commercial.

## Contents

- **Readings.** Each of the seventeen ready sequences is set beside an idea from physics, chemistry, mathematics or computer science. The page presents the foundation of the comparison, its limits and the indications for practice, and judges it exact, partial or a mere image. The same four readings apply to any sequence open in the composer.
- **Proofs and algorithms.** Thirty-two pages for the general reader, each with a problem, an experiment, the proof carried out in full, the sources and the connection with a sequence.
- **Repertoire.** 222 entries in thirteen families, all drawn from the same model of the body, with study cards and, for 61 āsanas, the numbered movements for entering and leaving.
- **Path, lessons, texts and sources.** Six stages up to the complete primary series, eleven lessons, a guide to the works on which the site is based.
- **Composer.** Parts, repetitions, breaths, sides and notes; balance of the sequence; vector PDF in four formats; LaTeX source; guided practice.

The pairing rule, the reading of preparations as premises and the seventeen comparisons are choices of this site and have no counterpart in the literature.

## Development

```
npm ci --ignore-scripts
pip install --require-hashes -r requirements-dev.txt
python3 -m playwright install chromium
npm run avvia     # http://localhost:8000/en/
npm run tutto     # every check
```

The site has no build step and no dependencies in production. The [guidelines](docs/LINEE_GUIDA.md), in Italian, set out the structure, the quality of the code, the rules for the figures, languages, compatibility, security and publication. Vulnerabilities are reported as described in [SECURITY.md](SECURITY.md).
