"""Where the generated files go. Every tool takes the folders from here."""

from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
STRUMENTI = RADICE / 'tools'
DATI = RADICE / 'dati'
IMMAGINI = RADICE / 'immagini'
LATEX = RADICE / 'latex'


def scrivi_json(percorso, dati):
    """Compact JSON, always written in the same way: a rebuild that changes nothing leaves no trace in git."""
    import json

    percorso.write_text(json.dumps(dati, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
