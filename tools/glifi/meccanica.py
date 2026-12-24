"""Mechanical quantities of every pose, from the same body as the drawings: assets/meccanica.json.
  python3 tools/glifi/meccanica.py
Masses and centres of the segments are those tabulated by Winter after Dempster, as fractions of body mass
and of the length of the segment. Lengths are in hundredths of the standing height.
  h  height of the centre of mass        c  curvature of the spine, in degrees (+ extension, - flexion)
  t  turn of the shoulders on the pelvis, in degrees (+ to the right)     i  1 if the head is below the pelvis"""
import json, math, os, sys
import numpy as np
from body import *
import costruisci_pose as C
MASSE = dict(testa=.081, tronco=.497, braccio=.028, avambraccio=.016, mano=.006, coscia=.100, gamba=.0465, piede=.0145)
assert abs(MASSE['testa'] + MASSE['tronco'] + 2 * sum(MASSE[k] for k in ('braccio', 'avambraccio', 'mano', 'coscia', 'gamba', 'piede')) - 1) < 1e-9

def baricentro(b, solo=None):
    """Centre of mass; with solo='R' the other side repeats this one (poses drawn in profile)."""
    c, u, l, f = b.chest; m = [(MASSE['tronco'], (b.pelvis + c) / 2)]
    head = b.crown; m.append((MASSE['testa'], b.c7 + (head - b.c7) * .55))
    for s in 'LR':
        q = solo or s; J = b.joint; h = b.H[q]
        k, a = J[q + 'K'], J[q + 'A']; m += [(MASSE['coscia'], h + (k - h) * .433), (MASSE['gamba'], k + (a - k) * .433), (MASSE['piede'], b.parts['shank' + q].chain[-2][0])]
        sh, e, w = J[q + 'S'], J[q + 'E'], J[q + 'W']; m += [(MASSE['braccio'], sh + (e - sh) * .436), (MASSE['avambraccio'], e + (w - e) * .430), (MASSE['mano'], b.parts['farm' + q].chain[-2][0])]
    return sum(k * p for k, p in m) / sum(k for k, _ in m)
def suolo(b): return min(p[1] - r for part in b.parts.values() for h in part.hulls for p, r in h)
def misure(b):
    y = baricentro(b)[1] - max(-12, min(suolo(b), 60)); (_, u0, l0, f0), (_, u1, l1, f1) = b.sp[0], b.sp[-1]
    piega = 0                                          # bending in the plane of the trunk, summed along the spine
    for (_, u, l, f), (_, v, _, _) in zip(b.sp, b.sp[1:]): piega += math.degrees(math.asin(max(-1, min(1, -(v - u) @ f))))
    giro = 0
    for (_, u, l, f), (_, _, m, _) in zip(b.sp, b.sp[1:]): giro += math.degrees(math.asin(max(-1, min(1, -(m @ f)))))
    return y, piega, giro
if __name__ == '__main__':
    out = {}
    for k, (n, fn) in C.POSES.items():
        b, o, far = fn()
        if not hasattr(b, 'sp'): continue
        h, c, t = misure(b); out[k] = [round(h, 1), round(c), round(t), int(b.crown[1] < b.pelvis[1] - 8)]
    out['parsva-dhanurasana'][0] = 9.0                 # drawn as seen from above: the body lies on its side
    for k in ('surya', 'chandra', 'jala'): out.pop(k, None)
    import movimento as M                              # the salutation, sampled as in movimento.json
    n = int(round(M.T[-1] * 4)); moto = []
    for t in np.linspace(0, M.T[-1], n + 1)[:-1]:
        b = M.figure(t); moto.append(round(float(baricentro(b, 'R')[1] - min(0, min(p[1] - r for q in ('torso', 'thighR', 'shankR', 'farmR') for h in b.parts[q].hulls for p, r in h))), 2))
    if '-v' in sys.argv:
        for k, v in out.items(): print(k, *v)
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'meccanica.json')
    json.dump(dict(p=out, moto=moto), open(p, 'w'), separators=(',', ':')); print(len(out), 'poses,', len(moto), 'samples of the salutation, height from', min(moto), 'to', max(moto))
