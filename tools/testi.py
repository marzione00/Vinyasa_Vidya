"""Builds dati/repertorio.json and dati/schede.json from repertorio.txt, alias.txt and schede.txt.
python3 tools/testi.py               (costruisci.py calls it too)
python3 tools/testi.py --verifica    (writes nothing: checks that the JSON files are up to date)"""

import json
import sys

from percorsi import DATI, STRUMENTI, scrivi_json


def righe(f):
    for l in (STRUMENTI / f).open(encoding='utf8'):
        l = l.rstrip('\n')
        if l.strip() and l[0] != '#':
            yield l


def uguale(percorso, dati):
    assert json.loads(percorso.read_text(encoding='utf8')) == dati, f'{percorso.name}: python3 tools/testi.py'


def scrivi(scrivi_json=scrivi_json):
    fams, asana, alias = [], [], dict(l.split('|') for l in righe('alias.txt'))
    for l in righe('repertorio.txt'):
        if l[0] == '[':
            fams.append(l[1:-1])
            continue
        k, n, it, *due = l.split('|')
        asana.append(
            dict(
                k=k, n=n, i=it, f=len(fams) - 1, **({'d': 1} if due else {}), **({'e': alias[k]} if k in alias else {})
            )
        )
    keys = [a['k'] for a in asana]
    assert len(set(keys)) == len(keys) and set(alias) <= set(keys), set(alias) - set(keys)
    G = {}
    for l in righe('livelli.txt'):
        n, *ks = l.split()
        assert set(ks) <= set(keys), set(ks) - set(keys)
        for k in ks:
            assert k not in G, k
            G[k] = int(n)
    for a in asana:
        a['g'] = G.get(a['k'], 1)
    S = {}
    for l in righe('schede.txt'):
        k, sig, forma, dr, vin, orig, caut, prima, dopo = l.split('|')
        assert k in keys and k not in S, k
        assert set(dr) <= set('NBPHLUAV') and set(caut) <= set('itefgpcq'), k
        assert all(x in keys for x in (prima + ' ' + dopo).split()), k
        d = dict(s=sig, c=forma, d=dr, o=orig, x=caut, p=prima.split(), q=dopo.split())
        if vin:
            v = vin.split(':')
            assert v[0] in '12F'
            d['v'] = [v[0], int(v[1]) if len(v) > 1 else 0, v[2] if len(v) > 2 else '']
        S[k] = {a: b for a, b in d.items() if b}
    assert set(S) == set(keys), set(keys) - set(S)
    for f, d in (('repertorio.json', dict(famiglie=fams, asana=asana)), ('schede.json', S)):
        scrivi_json(DATI / f, d)
    print(len(asana), 'asanas in', len(fams), 'families, with their cards')
    return asana


if __name__ == '__main__':
    scrivi(uguale if '--verifica' in sys.argv[1:] else scrivi_json)
