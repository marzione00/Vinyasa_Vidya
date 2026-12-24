"""Seated asanas, forward bends, twists, hips."""

from pose_in_piedi import *

SEATF = ['head', 'torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'shankR', 'shankL', 'farmL', 'farmR']


def seat(y=6.8, el=17, **k):
    return Figure((0, y, 0), Y, Y, left0=X, el=el, face=Z, **k)


def hands_knees(b, x=19, y=11.5, z=12, palm=0.6):
    for s, k in LR:
        b.arm(s, (x * k, y, z), (0.55 * k, -0.1, -1), (0.05 * k, -0.5, 0.8), wide=X, palm=palm)


def lotus(b, one='LR', y=0, z=0):
    if 'R' in one:
        b.leg('R', (4.5, 7.5 + y, 13 + z), (-1, -0.3, 0.3), (0.96, 0.05, -0.28), (0, 0.5, 0.86))
    if 'L' in one:
        b.leg('L', (-4.5, 11 + y, 14.5 + z), (1, -0.3, 0.3), (-0.96, 0.02, -0.28), (0, 0.5, 0.86))


def shin(b, s, x, y, z, foot=None):
    k = 1 if s == 'L' else -1
    b.leg(s, (-x * k, y, z), (k, 0.02, 0.1), foot or (-0.95 * k, -0.1, -0.1), (0, -0.9, 0.4))


@pose('ardha-padmasana', 'Ardha Padmāsana')
def f():
    b = seat()
    shin(b, 'R', 5, 3, 11)
    lotus(b, 'L')
    hands_knees(b)
    return b, SEATF, ()


@pose('siddhasana', 'Siddhāsana')
def f():
    b = seat()
    shin(b, 'R', 0, 3, 11)
    shin(b, 'L', -1, 5.4, 13.5)
    for s, k in LR:
        b.arm(s, (24 * k, 11, 9), (0.4 * k, -0.2, -1), (0.4 * k, -0.15, 0.7), wide=X, palm=0.6)
    return b, SEATF, ()


@pose('svastikasana', 'Svastikāsana')
def f():
    b = seat()
    shin(b, 'R', 5, 3, 10)
    shin(b, 'L', 5, 6, 13.5)
    for s, k in LR:
        b.arm(s, (3.6 * k, 12.5, 11), (k, -0.1, -0.3), (-0.9 * k, 0.05, 0.2), wide=(0, 0.5, 1), palm=0.8)
    return b, SEATF, ()


@pose('muktasana', 'Muktāsana')
def f():
    b = seat()
    shin(b, 'R', 1, 3, 10)
    shin(b, 'L', -2, 3, 18)
    hands_knees(b, 21, 11, 10)
    return b, SEATF, ()


@pose('baddha-padmasana', 'Baddha Padmāsana')
def f():
    b = seat()
    lotus(b)
    for s, k in LR:
        b.arm(s, (-1 * k, 17, -8), (k, -0.2, -0.5), (-1 * k, -0.45, 0.5), wide=X)
    b.extra = []
    return b, ['farmL', 'farmR', 'uparmL', 'uparmR', 'head', 'torso', 'thighR', 'thighL', 'shankR', 'shankL'], ()


@pose('gorakshasana', 'Gorakṣāsana')
def f():
    b = Figure((0, 27, -3), Y, Y, left0=X, el=8, face=Z)
    for s, k in LR:
        b.leg(s, (-3 * k, 21 + 2 * k, 8), (0.8 * k, -0.75, 0.3), (-0.95 * k, 0.15, -0.2), (0, 0.5, 0.86))
        b.arm(s, (1.7 * k, 46, 10), (k, -0.5, 0.3), (0, 1, 0), wide=Z)
    return b, ['head', 'torso', 'thighR', 'thighL', 'shankR', 'shankL', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('gomukhasana', 'Gomukhāsana')
def f():
    b = seat(7.5, 14)
    b.leg('R', (12, 3, 5), (0.55, 0.1, 1), (0.9, 0, -0.4), (0, 0.2, -1))
    b.leg('L', (-13, 4, 8), (-0.35, 0.5, 1), (-0.9, 0, -0.4), (0, 0.2, -1))
    b.arm('L', (3.5, 30, -7), (0.6, 1, -0.2), (-0.2, -1, 0), shift=(0, 2.5, 0))
    b.arm('R', (-1, 22, -7), (-1, -0.4, -0.3), (0.2, 1, 0))
    return b, ['farmL', 'farmR', 'head', 'torso', 'uparmL', 'uparmR', 'thighR', 'shankR', 'thighL', 'shankL'], ()


def kneel(y=9.5, z=2.5, ax=0.5, up=Y, up1=Y, **k):
    b = Figure((0, y, 0), up, up1, **k)
    both(b, lambda q: ((ax, 3, z * q), (1, -0.5, 0), (-1, 0, 0), Y))
    return b


KN = ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'shankR', 'thighR', 'uparmR', 'farmR']


@pose('vajrasana', 'Vajrāsana')
def f():
    b = kneel()
    both(b, None, lambda z: A((17, 14.5, 7 * z), (-1, -0.3, 0), (1, -0.2, 0)))
    return b, KN, FAR


@pose('virasana', 'Vīrāsana')
def f():
    b = seat(6.8, 14)
    for s, k in LR:
        b.leg(s, (11 * k, 3, -2), (-0.1 * k, 0, 1), (0.25 * k, 0, -1), Y)
        b.arm(s, (7 * k, 12.5, 14), (k, -0.2, -0.6), (-0.1 * k, -0.3, 1), wide=X)
    return b, ['shankL', 'shankR', 'head', 'torso', 'thighR', 'thighL', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('simhasana', 'Siṃhāsana')
def f():
    b = kneel(up=(0.35, 0.94, 0), up1=(0.1, 1, 0), neck=(0.4, 0.9, 0), head=(0.1, 1, 0), face=(1, 0, 0))
    both(b, None, lambda z: A((24, 11, 7 * z), (0, -1, 0), (0.9, 0.1, 0), thumb=(0.5, 0.8, 0)))
    c, u, l, fw = b.at(1)
    return b, KN, FAR


@pose('bhadrasana', 'Bhadrāsana')
def f():
    b = seat(7.2, 20)
    for s, k in LR:
        b.leg(s, (2.6 * k, 4, 9), (k, -0.05, 0.5), (0, -0.1, 1), (-k, 0.1, 0))
        b.arm(s, (24 * k, 10, 13), (0.6 * k, -0.1, -1), (0.2 * k, -0.5, 0.8), wide=X, palm=0.6)
    return b, SEATF, ()


@pose('supta-virasana', 'Supta Vīrāsana')
def f():
    b = Figure((0, 6.3, 0), (-0.95, 0.3, 0), (-1, -0.1, 0), neck=(-1, 0.04, 0), head=(-1, 0, 0), face=Y, bulge=0.7)
    both(
        b,
        lambda z: ((0.5, 3, 8 * z), (1, -0.3, 0), (-1, 0, 0), Y),
        lambda z: A((-59, 5, 6 * z), (0, 1, 0.5 * z), (-1, 0, 0), shift=(-2, 0, 0)),
    )
    return b, NEARLAST, FAR


@pose('supta-vajrasana', 'Supta Vajrāsana')
def f():
    b = Figure((0, 9, 0), (-0.42, 0.9, 0), (-0.78, -0.6, 0), neck=(-0.5, -0.85, 0), head=(0.1, -1, 0), face=(-1, 0, 0))
    b.leg('R', (9, 9.5, -5), (1, -0.3, 0.3), (-0.5, 0.3, -0.8), (0.2, 1, 0.2))
    b.leg('L', (9, 9.5, 5), (1, -0.3, -0.3), (-0.5, 0.3, 0.8), (0.2, 1, -0.2))
    both(b, None, lambda z: A((2, 14, 7 * z), (-0.8, -1, 0.3 * z), (1, -0.3, -0.4 * z)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'shankR', 'thighL', 'torso', 'head', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL', 'thighL'),
    )


@pose('hindolasana', 'Hindolāsana')
def f():
    b = seat()
    shin(b, 'R', 4, 3, 10)
    b.leg('L', (-9, 26, 14), (1, -0.1, 0.5), (-0.85, 0.3, 0.1), (-0.4, -0.9, 0))
    b.arm('L', (15, 24.5, 17), (1, -0.3, 0), (-0.8, 0.1, 0.5))
    b.arm('R', (-14, 24, 15), (-1, -0.3, 0), (0.8, 0.1, 0.5))
    return b, ['head', 'torso', 'uparmL', 'uparmR', 'thighR', 'shankR', 'thighL', 'shankL', 'farmL', 'farmR'], ()


@pose('mandukasana', 'Maṇḍūkāsana')
def f():
    b = seat(9, 20)
    for s, k in LR:
        b.leg(s, (3 * k, 3, -5), (k, -0.1, 0.9), (-0.5 * k, 0, -1), Y)
        b.arm(s, (17 * k, 14, 14), (0.5 * k, -0.1, -1), (0.1 * k, -0.4, 0.9), wide=X, palm=0.6)
    return b, ['shankL', 'shankR', 'head', 'torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'farmL', 'farmR'], ()


@pose('yoga-mudrasana', 'Yoga Mudrāsana')
def f():
    b = Figure(
        (0, 8.5, 0),
        (0.82, 0.57, 0),
        (0.92, -0.38, 0),
        neck=(0.8, -0.5, 0),
        head=(0.9, -0.4, 0),
        face=(-0.4, -0.9, 0),
        bulge=0.6,
    )
    b.leg('R', (7, 6, -5), (1, -0.2, 0.5), (-0.5, 0.2, -0.8), (0.2, 1, 0.2))
    b.leg('L', (7, 6, 5), (1, -0.2, -0.5), (-0.5, 0.2, 0.8), (0.2, 1, -0.2))
    c, u, l, fw = b.at(0.3)
    both(b, None, lambda z: A(c - fw * 5 + V(0, 0, -2 * z), -u - fw * 0.2 + V(0, 0, z), -V(0, 0.7, z) * 1.0))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'shankR', 'thighL', 'thighR', 'torso', 'head', 'uparmR', 'farmR'],
        ('farmL', 'uparmL', 'thighL'),
    )


def lifted(y, legs, hz=2, hx=11, face=Z, el=5, sh=-5):
    b = Figure((0, y, 0), Y, Y, left0=X, el=el, face=face)
    legs(b)
    for s, k in LR:
        b.arm(s, (hx * k, 3, hz), (k, 0, -0.6), (0.15 * k, -0.12, 1), wide=X, shift=(0, sh, 0))
    return b


@pose('tolasana', 'Tolāsana')
def f():
    b = lifted(11.5, lambda b: lotus(b, y=5.5), hz=0, hx=10)
    return b, ['head', 'torso', 'uparmL', 'uparmR', 'farmL', 'farmR', 'thighR', 'thighL', 'shankR', 'shankL'], ()


@pose('kukkutasana', 'Kukkuṭāsana')
def f():
    b = lifted(14, lambda b: lotus(b, y=8.5, z=1), hz=8, hx=7.5, sh=-8)
    return b, ['head', 'torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'farmL', 'farmR', 'shankR', 'shankL'], ()


@pose('garbha-pindasana', 'Garbha Piṇḍāsana')
def f():
    b = Figure((0, 8, -4), (0, 1, 0.1), (0, 1, 0.3), left0=X, el=4, face=Z)
    lotus(b, y=13, z=-1)
    for s, k in LR:
        b.arm(s, (12 * k, 33, 15), (0.9 * k, -1, 0.5), (-0.55 * k, 0.8, -0.2), wide=X)
    return b, ['torso', 'uparmL', 'uparmR', 'head', 'thighR', 'thighL', 'shankR', 'shankL', 'farmL', 'farmR'], ()


@pose('supta-baddha-konasana', 'Supta Baddha Koṇāsana')
def f():
    b = Figure(
        (0, 6, 0), (-1, 0.06, 0), (-1, -0.03, 0), neck=(-1, 0.04, 0), head=(-1, 0, 0), face=Y, bulge=0.6, az=-90, el=64
    )
    both(
        b,
        lambda z: ((24, 3.5, 2 * z), (0.1, 0, z), (1, -0.05, 0), (0, 0, -z)),
        lambda z: A((2, 3, 17 * z), (0, 0, z), (1, 0, 0.3 * z), wide=Z),
    )
    return b, NEARLAST, ()


@pose('agnistambhasana', 'Agnistambhāsana')
def f():
    b = seat(6.8, 15)
    shin(b, 'R', 17, 3.5, 17, (-0.35, 0, 1))
    shin(b, 'L', 17, 9.5, 17, (0.35, 0, 1))
    hands_knees(b, 15, 14.5, 17)
    return b, SEATF, ()


@pose('upavistha-konasana', 'Upaviṣṭa Koṇāsana')
def f():
    b = Figure(
        (0, 7, 0),
        (0, 0.85, 0.5),
        (0, 0.75, 0.66),
        left0=X,
        neck=(0, 0.8, 0.6),
        head=(0, 0.95, 0.3),
        face=(0, -0.3, 0.95),
        el=8,
    )
    for s, k in LR:
        b.leg(s, (46 * k, 4.8, 13), (0, 1, 0), (0.1 * k, 1, 0.1), (k, 0, 0.3))
        b.arm(s, (37 * k, 15, 17), (0, 1, -0.2), (0.95 * k, -0.25, -0.1))
    return b, ['thighR', 'thighL', 'shankR', 'shankL', 'torso', 'head', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('urdhva-upavistha-konasana', 'Ūrdhva Upaviṣṭa Koṇāsana')
def f():
    b = Figure((0, 7, -2), (0, 1, -0.35), (0, 1, 0), left0=X, face=(0, 0.2, 1), el=4)
    for s, k in LR:
        b.leg(s, (34 * k, 40, 11), (0, 1, 0), (0.72 * k, 0.68, 0.1), (0.6 * k, -0.7, -0.2))
        b.arm(s, (35 * k, 44, 11), (0.3 * k, -1, 0), (0.5 * k, 0.75, 0.2))
    return b, ['head', 'torso', 'thighR', 'thighL', 'shankR', 'shankL', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


# ---- forward bends
FB = dict(bulge=0.6, neck=(1, -0.2, 0), head=(1, -0.15, 0), face=(-0.1, -1, 0))


def bend(near, far=((48.8, 4.8, -3), (0, 1, 0), (0.1, 1, 0), (1, 0, 0)), w=(50, 13.5), p=7.3):
    b = Figure((0, p, 0), (0.62, 0.78, 0), (1, -0.22, 0), **FB)
    b.leg('L', *far)
    b.leg('R', *near)
    both(b, None, lambda z: A((*w, 6 * z - 2), (0, 1, 0.3 * z), (1, -0.2, 0)))
    return b


@pose('janu-sirsasana-b', 'Jānu Śīrṣāsana B')
def f():
    return (
        bend(((6, 3.4, -1), (0.8, -0.1, 0.8), (0.8, -0.2, -0.5), (0.3, -0.9, 0)), p=11, w=(48.5, 14)),
        ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'uparmR', 'farmR', 'thighR'],
        ('farmL', 'uparmL'),
    )


@pose('janu-sirsasana-c', 'Jānu Śīrṣāsana C')
def f():
    return (
        bend(((11, 9.6, 1), (0.9, -0.05, 1), (0.05, -1, 0), (-1, 0, 0.2), (1, 0.05, 0))),
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR'],
        ('farmL', 'uparmL'),
    )


@pose('parivrtta-janu-sirsasana', 'Parivṛtta Jānu Śīrṣāsana')
def f():
    b = Figure(
        (-12, 7.3, 0),
        (0.45, 0.9, 0),
        (0.95, 0.28, 0),
        left0=(0.6, -0.3, -0.7),
        left1=(0.3, -0.95, 0),
        neck=(0.95, 0.1, 0),
        head=(0.97, 0, 0),
        face=(0, 0.8, 0.6),
    )
    b.leg('L', (36.5, 4.8, -2), (0, 1, 0), (0.1, 1, 0), (1, 0, 0))
    b.leg('R', (-8, 3.2, 10), (-0.8, -0.05, 0.8), (0.9, 0, 0.3), (0, -0.2, -1))
    b.arm('L', (36, 13, 4), (0, -0.4, 1), (0.9, 0.1, -0.3))
    b.arm('R', (35, 24, 0), (0, 1, 0), (0.75, -0.65, 0), shift=(1, 1, 0))
    return b, ['thighL', 'shankL', 'uparmR', 'farmR', 'thighR', 'shankR', 'torso', 'head', 'uparmL', 'farmL'], ()


@pose('ardha-baddha-padma-paschimottanasana', 'Ardha Baddha Padma Paścimottānāsana')
def f():
    b = Figure((0, 7.3, 0), (0.62, 0.78, 0), (1, -0.22, 0), **FB)
    b.leg('L', (48.8, 4.8, -3), (0, 1, 0), (0.1, 1, 0), X)
    b.leg('R', (7.5, 10.5, -4), (1, -0.3, 0.7), (0.3, 0.4, -0.9), (0.6, 0.6, 0))
    b.arm('L', (50, 13.5, -5), (0, 1, 0), (1, -0.2, 0))
    c, u, l, fw = b.at(0.3)
    b.arm('R', c - fw * 5.5, (-1, 0.5, 0.8), (0.6, 0.3, -0.6))
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'thighR', 'uparmR', 'farmR'], ()


@pose('trianga-mukhaikapada-paschimottanasana', 'Triaṅga Mukhaikapāda Paścimottānāsana')
def f():
    return (
        bend(((-1.5, 3, 8), (1, 0.02, 0.1), (-1, 0, 0), Y)),
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR'],
        ('farmL', 'uparmL'),
    )


@pose('krounchasana', 'Krauñcāsana')
def f():
    b = Figure((0, 7, 0), (0.18, 1, 0), (0.3, 0.95, 0), neck=(0.3, 0.95, 0), head=(0.3, 0.95, 0), face=(0.95, -0.3, 0))
    b.leg('L', (-1, 3, -8), (1, 0.02, 0), (-1, 0, 0), Y)
    b.leg('R', (18, 52, 2), (1, 0, 0), (0.15, 0.97, 0), (0.95, -0.2, 0))
    both(b, None, lambda z: A((21.5, 53.5, 4 * z), (0.6, -1, 0.3 * z), (0.1, 1, 0)))
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'], FAR


def marichi(twist, lotus_leg):
    if twist:
        b = Figure((0, 7.3, 0), (0.1, 1, 0), (0.02, 1, 0), left1=(0.97, 0, 0.1), neck=Y, face=(-1, 0.05, 0.2))
    else:
        b = Figure((0, 7.3, 0), (0.75, 0.66, 0), (0.96, -0.28, 0), **FB)
    b.leg('R', (12, 4, 6), (0, 1, 0), X, -Y)
    if lotus_leg:
        b.leg('L', (6, 8, 1), (1, -0.25, -0.6), (-0.2, 0.3, 0.9), (0.5, 0.8, 0))
    else:
        b.leg('L', (49, 4.6, -4), (0, 1, 0), (0.12, 1, 0), X)
    return b


@pose('marichyasana-a', 'Marīcyāsana A')
def f():
    b = marichi(0, 0)
    c, u, l, fw = b.at(0.25)
    b.arm('R', c - fw * 6 + V(0, 0, 2), (0.6, -0.6, 1), (-1, 0.4, -0.4))
    b.arm('L', c - fw * 6, (0, 0.6, -1), (0.4, 0.3, 0.6))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('marichyasana-b', 'Marīcyāsana B')
def f():
    b = marichi(0, 1)
    c, u, l, fw = b.at(0.25)
    b.arm('R', c - fw * 6 + V(0, 0, 2), (0.6, -0.6, 1), (-1, 0.4, -0.4))
    b.arm('L', c - fw * 6, (0, 0.6, -1), (0.4, 0.3, 0.6))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('marichyasana-d', 'Marīcyāsana D')
def f():
    b = marichi(1, 1)
    b.arm('L', (0, 15.5, 13), (1, -0.2, 0.3), (-1, 0.1, -0.3))
    b.arm('R', (-7, 16, -10), (-1, -0.3, 0), X)
    return (
        b,
        ['farmR', 'uparmR', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmL', 'farmL'],
        ('farmR', 'uparmR'),
    )


@pose('kurmasana', 'Kūrmāsana')
def f():
    b = Figure(
        (0, 9, 0), (0, 0.1, 1), (0, -0.25, 1), left0=X, neck=(0, -0.1, 1), head=(0, 0.15, 1), face=(0, -1, 0.1), el=11
    )
    for s, k in LR:
        b.leg(s, (30 * k, 5, 34), (0.2 * k, 1, 0), (0.1 * k, 0.9, 0.3), (0.6 * k, 0, 0.8))
        b.arm(s, (39 * k, 2.5, 12), (0, 0, 1), (0.95 * k, 0, -0.3), wide=Z)
    return b, ['uparmL', 'uparmR', 'farmL', 'farmR', 'torso', 'thighR', 'thighL', 'shankR', 'shankL', 'head'], ()


@pose('supta-kurmasana', 'Supta Kūrmāsana')
def f():
    b = Figure(
        (0, 9, 0), (0, 0.1, 1), (0, -0.3, 1), left0=X, neck=(0, -0.3, 1), head=(0, -0.1, 1), face=(0, -1, -0.1), el=26
    )
    for s, k in LR:
        b.leg(s, (-3 * k, 11 + 2 * k, 42), (k, 0.4, 0), (-0.95 * k, 0.1, 0.2), (0, 1, 0.3))
        b.arm(s, (-1.5 * k, 16, 5), (k, 0.1, -0.1), (-0.9 * k, 0, 0))
    return b, ['uparmL', 'uparmR', 'torso', 'farmL', 'farmR', 'head', 'thighR', 'thighL', 'shankR', 'shankL'], ()


@pose('akarna-dhanurasana', 'Ākarṇa Dhanurāsana')
def f():
    b = Figure((0, 7.3, 0), (0.05, 1, 0), (0.1, 1, 0), left1=(0.5, 0, -0.85), neck=(0.1, 1, 0), face=(1, 0, 0.2))
    b.leg('L', (48.8, 4.8, -4), (0, 1, 0), (0.1, 1, 0), X)
    b.leg('R', (-6, 30, 10), (-1, 0.3, 0.5), (0.05, 1, 0), (1, 0, 0))
    b.arm('L', (37, 17, -4), (0, -1, 0), (0.95, -0.3, 0))
    b.arm('R', (-10, 38, 11), (-1, 0.6, 0.2), (0.9, 0.1, 0))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('ubhaya-padangusthasana', 'Ubhaya Pādāṅguṣṭhāsana')
def f():
    b = Figure((0, 7, 0), (-0.45, 0.9, 0), (-0.05, 1, 0), neck=(-0.1, 1, 0), head=(-0.3, 0.95, 0), face=(0.95, 0.3, 0))
    both(
        b,
        lambda z: ((22, 50.5, z), (0, 1, 0), (0.4, 0.92, 0), (0.9, -0.4, 0)),
        lambda z: A((18, 53, 5 * z), (0.3, -1, 0), (0.8, 0.6, 0)),
    )
    return b, NEARLAST, FAR


@pose('urdhva-mukha-paschimottanasana', 'Ūrdhva Mukha Paścimottānāsana')
def f():
    b = Figure(
        (0, 7, 0),
        (0.05, 1, 0),
        (0.42, 0.9, 0),
        neck=(0.42, 0.9, 0),
        head=(0.42, 0.9, 0),
        face=(0.9, -0.42, 0),
        bulge=0.6,
    )
    both(
        b,
        lambda z: ((26, 48.5, z), (0, 1, 0), (0.3, 0.95, 0), (0.95, -0.3, 0)),
        lambda z: A((30.5, 49, 6 * z), (-0.6, 0.6, 0.8 * z), (0.3, 0.95, 0)),
    )
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'thighR', 'shankR', 'torso', 'head', 'uparmR', 'farmR'], FAR


@pose('ardha-navasana', 'Ardha Nāvāsana')
def f():
    b = Figure(
        (0, 6.6, 0), (-0.9, 0.42, 0), (-0.72, 0.7, 0), neck=(-0.6, 0.8, 0), head=(-0.4, 0.9, 0), face=(0.9, 0.4, 0)
    )
    both(
        b,
        lambda z: ((46.5, 21.5, z), (0, 1, 0), (0.9, 0.42, 0), (0.42, -0.9, 0)),
        lambda z: A((-18.5, 33, 2 * z), (0, 0, z), (-0.2, 0.3, -z), shift=(0, 0, 0)),
    )
    return b, NEARLAST, FAR


@pose('parivrtta-surya-yantrasana', 'Parivṛtta Sūrya Yantrāsana')
def f():
    b = seat(6.8, 8)
    shin(b, 'R', 2, 3, 10)
    b.leg('L', (32, 45, 0), (0.6, 0.3, -0.5), (0.55, 0.83, 0), (0.83, -0.5, 0))
    b.arm('L', (19, 3, 8), (1, 0.3, 0), (0.6, -0.12, 0.7), wide=Z)
    b.arm('R', (20, 49, -2), (-0.4, 1, 0), (0.9, -0.1, 0.2), shift=(1, 2.5, 0))
    return b, ['uparmR', 'farmR', 'head', 'torso', 'thighR', 'shankR', 'thighL', 'shankL', 'uparmL', 'farmL'], ()


# ---- twists
@pose('ardha-matsyendrasana', 'Ardha Matsyendrāsana')
def f():
    b = Figure((0, 8, 0), (0.05, 1, 0), Y, left1=(0.97, 0, 0.1), neck=Y, face=(-1, 0.05, 0.2))
    b.leg('R', (15, 4, 5), (0, 1, 0.1), X, -Y)
    b.leg('L', (-3, 3.4, 4), (1, 0.02, -0.2), (-1, 0, 0), (0, 0.3, 1))
    b.arm('L', (14, 13, 11), (0.8, 0.1, 0.5), (0.1, -1, 0))
    b.arm('R', (-17, 6.5, -3), (-1, 0, 0), (-0.4, -1, 0))
    return (
        b,
        ['farmR', 'uparmR', 'thighL', 'torso', 'head', 'shankL', 'thighR', 'shankR', 'uparmL', 'farmL'],
        ('farmR', 'uparmR'),
    )


@pose('paripurna-matsyendrasana', 'Paripūrṇa Matsyendrāsana')
def f():
    b = Figure((0, 7.3, 0), (0.05, 1, 0), Y, left1=(0.97, 0, 0.1), neck=Y, face=(-1, 0.05, 0.2))
    b.leg('R', (19, 4, 5), (-0.1, 1, 0.1), X, -Y)
    b.leg('L', (5.5, 11, 0), (1, -0.12, -0.3), (-0.4, 0.3, 0.8), (0.4, 0.9, 0))
    b.arm('L', (20, 12, 11), (1, 0.3, 0.3), (0, -1, 0))
    b.arm('R', (-5, 15, -9), (-1, -0.4, 0), X)
    return (
        b,
        ['farmR', 'uparmR', 'thighL', 'torso', 'shankL', 'head', 'thighR', 'shankR', 'uparmL', 'farmL'],
        ('farmR', 'uparmR'),
    )


@pose('bharadvajasana', 'Bharadvājāsana')
def f():
    b = Figure((0, 6.8, 0), Y, Y, left0=X, left1=(0.72, 0, -0.7), el=14, face=(-0.95, 0, 0.3))
    b.leg('L', (15, 3, -4), (-0.1, 0, 1), (0.8, 0, -0.6), (0, 0.4, -1))
    b.leg('R', (2, 9, 12), (-1, -0.3, 0.3), (0.96, 0.05, -0.28), (0, 0.5, 0.86))
    b.arm('L', (-17, 9, 13), (0.2, -0.6, 1), (-0.8, -0.4, 0.1))
    b.arm('R', (-2, 17, -10), (-1, -0.3, -0.2), (1, -0.3, 0.2))
    return b, ['shankL', 'farmR', 'uparmR', 'head', 'torso', 'thighL', 'thighR', 'shankR', 'uparmL', 'farmL'], ()


@pose('bharadvajasana-ii', 'Bharadvājāsana II')
def f():
    b = Figure((0, 7.5, 0), Y, Y, left0=X, left1=(0.72, 0, 0.7), el=14, face=(-0.9, 0.1, 0.3))
    b.leg('L', (-15, 3, 6), (1, -0.1, 0.9), (-0.9, 0, -0.3), (0, 0.2, -1))
    b.leg('R', (-13, 3.2, -4), (-0.5, 0, 1), (-0.8, 0, -0.6), (0, 0.4, -1))
    b.arm('L', (-13, 13, 14), (0, -0.6, 1), (-0.7, -0.5, 0.1))
    b.arm('R', (-21, 6, -9), (-1, 0, 0), (-0.4, -1, 0))
    return b, ['farmR', 'uparmR', 'shankR', 'head', 'torso', 'thighR', 'thighL', 'shankL', 'uparmL', 'farmL'], ()


@pose('pasasana', 'Pāśāsana')
def f():
    b = Figure((0, 13.5, 0), (0.25, 0.97, 0), (0.05, 1, 0), left1=(0.97, 0, 0.1), neck=Y, face=(-1, 0.05, 0.2))
    both(b, lambda z: ((6, 4, 2 * z), (1, 0.75, 0), X, -Y))
    b.arm('L', (5, 16, 12), (1, -0.4, 0.3), (-1, 0.1, -0.3))
    b.arm('R', (-8, 21, -10), (-1, -0.3, 0), X)
    return (
        b,
        ['farmR', 'uparmR', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmL', 'farmL'],
        ('farmR', 'uparmR'),
    )


@pose('supta-matsyendrasana', 'Supta Matsyendrāsana')
def f():
    b = Figure(
        (0, 7, 0),
        (-1, 0.0, 0),
        (-1, -0.03, 0),
        left0=(0, -0.9, -0.45),
        left1=(0, 0, -1),
        neck=(-1, 0.04, 0),
        head=(-1, 0, 0),
        face=(0, 0.6, -0.8),
        bulge=0.6,
        az=-90,
        el=64,
    )
    b.leg('L', (48.5, 3.5, -2), (0, 1, 0), (0.9, 0.3, 0.3), (0.3, -0.9, 0))
    b.leg('R', (18, 3.5, 23), (-0.3, 0.1, 1), (0.9, 0, 0.4), (0, -0.5, -1))
    b.arm('R', (-27, 2.6, 40), (0, 0, 1), (0, 0, 1), wide=X)
    b.arm('L', (-27, 2.6, -40), (0, 0, -1), (0, 0, -1), wide=X)
    return b, ['farmL', 'uparmL', 'thighL', 'shankL', 'head', 'torso', 'thighR', 'shankR', 'uparmR', 'farmR'], ()


@pose('jathara-parivartanasana', 'Jaṭhara Parivartanāsana')
def f():
    b = Figure(
        (0, 7, 0),
        (-1, 0.0, 0),
        (-1, -0.03, 0),
        left0=(0, -0.95, -0.3),
        left1=(0, 0, -1),
        neck=(-1, 0.04, 0),
        head=(-1, 0, 0),
        face=Y,
        bulge=0.6,
        az=-90,
        el=64,
    )
    b.leg('L', (-6, 3.5, 48), (0, 1, 0), (-0.3, 0, 1), (0.8, 0, 0.4))
    b.leg('R', (-3, 8.5, 48), (0, 1, 0), (-0.3, 0, 1), (0.8, 0, 0.4))
    b.arm('R', (-27, 2.6, 40), (0, 0, 1), (0, 0, 1), wide=X)
    b.arm('L', (-27, 2.6, -40), (0, 0, -1), (0, 0, -1), wide=X)
    return b, ['farmL', 'uparmL', 'head', 'torso', 'uparmR', 'farmR', 'thighL', 'shankL', 'thighR', 'shankR'], ()


# ---- hips and splits
def pigeon(up, up1, near, far, **k):
    b = Figure((0, 7.2, 0), up, up1, **k)
    b.leg('R', *near)
    b.leg('L', *far)
    return b


PG = ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'thighR', 'uparmR', 'farmR']


@pose('adho-mukha-kapotasana', 'Adho Mukha Kapotāsana')
def f():
    b = pigeon(
        (0.9, 0.4, 0),
        (0.97, -0.25, 0),
        ((4, 3.2, -8), (1, -0.1, 0.5), (-0.6, 0, -0.8), (0, 0.2, -1)),
        ((-48.6, 3, -3), (0, 1, 0), (-1, 0, 0), Y),
        neck=(0.9, -0.4, 0),
        head=(0.95, -0.3, 0),
        face=(-0.3, -0.95, 0),
        bulge=0.6,
    )
    both(b, None, lambda z: A((37, 2.8, 2 * z), (0.6, 0, z), (0.3, 0, -z)))
    return b, PG, ('farmL', 'uparmL')


@pose('eka-pada-rajakapotasana-ii', 'Eka Pāda Rājakapotāsana II')
def f():
    b = Figure((0, 21, 0), (0.35, 0.93, 0), (-0.72, 0.72, 0), neck=(-0.8, 0.6, 0), head=(-1, 0.0, 0), face=Y)
    b.leg('R', (23, 4, 3), (1, 1, 0), X, -Y)
    b.leg('L', (-25, 28, -3), (-1, -1, 0), (0.45, 0.9, 0), (-0.9, 0.45, 0))
    both(b, None, lambda z: A((-15, 57, 4 * z), (0.3, 1, 0), (-0.75, -0.45, 0), shift=(0, 2.5, 0)))
    return b, PG, ('farmL', 'uparmL')


@pose('rajakapotasana', 'Rājakapotāsana')
def f():
    b = Figure(
        (0, 6.4, 0),
        (0.55, 0.84, 0),
        (-0.85, 0.5, 0),
        mid=(0.1, 1, 0),
        neck=(-0.95, 0.1, 0),
        head=(-1, -0.3, 0),
        face=(-0.3, 0.95, 0),
    )
    both(
        b,
        lambda z: ((-17.5, 27.5, 3 * z), (-1, -0.8, 0), (0.75, 0.66, 0), (-0.66, 0.75, 0)),
        lambda z: A((-19, 7, 9 * z), (-1, 0.2, 0.2 * z), (-0.8, -0.4, 0)),
    )
    return b, NEARLAST, FAR


@pose('naginyasana', 'Nāginyāsana')
def f():
    b = pigeon(
        (0.3, 0.95, 0),
        (-0.05, 1, 0),
        ((3, 3.2, -5), (1, -0.1, 0.3), (-0.75, -0.1, -0.65), (0, 0.2, -1)),
        ((-14, 25, -5), (-1, -0.45, 0), (0.6, 0.8, 0), (-0.8, 0.6, 0)),
        left1=(-0.5, 0, -0.85),
        neck=(-0.05, 1, 0),
        face=(0.9, 0.2, 0.4),
    )
    b.arm('L', (-9, 25, -3), (-1, 0.2, 0), (0.7, 0.5, 0.3))
    b.arm('R', (-3, 45, -4), (0.8, 1, 0.2), (-0.7, -0.7, 0), shift=(0, 2.5, 0))
    return b, ['shankL', 'thighL', 'farmL', 'uparmL', 'farmR', 'shankR', 'torso', 'head', 'thighR', 'uparmR'], ()


@pose('hanumanasana', 'Hanumānāsana')
def f():
    b = Figure((0, 7, 0), (0.08, 1, 0), (-0.05, 1, 0))
    b.leg('R', (48.7, 4.4, 3), (0, 1, 0), (0.25, 1, 0), (1, -0.2, 0))
    b.leg('L', (-48.7, 3.4, -3), (0, 1, 0), (-1, -0.05, 0), Y)
    both(b, None, lambda z: A((1, 66, 3 * z), (1, 0, 0), (0, 1, 0), shift=(0, 2.5, 0)))
    return b, NEARLAST, ('farmL', 'uparmL')


@pose('samakonasana', 'Samakoṇāsana')
def f():
    b = seat(7, 8)
    for s, k in LR:
        b.leg(s, (53 * k, 4.6, 0), (0, 1, 0), (0.12 * k, 1, 0.15), (k, 0, 0))
        b.arm(s, (1.7 * k, 27, 11), (k, -0.5, 0.3), (0, 1, 0), wide=Z)
    return b, FRONT, ()


@pose('utthan-pristhasana', 'Utthāna Pṛṣṭhāsana')
def f():
    b = Figure(
        (0, 21, 0),
        (0.92, 0.1, 0),
        (0.95, -0.12, 0),
        neck=(0.9, 0.25, 0),
        head=(0.75, 0.66, 0),
        face=(0.66, -0.75, 0),
        bulge=0.7,
    )
    b.leg('R', (22, 4, 12), (0.7, 1, 0.5), X, -Y)
    b.leg('L', (-42, 9.4, -3), (0, 1, 0), (0.25, -1, 0), (-1, -0.25, 0), X)
    both(b, None, lambda z: A((41, 2.6, 6 * z), (-0.4, -1, 0), (1, 0, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR'],
        ('farmL', 'uparmL'),
    )


@pose('eka-pada-sirsasana', 'Eka Pāda Śīrṣāsana')
def f():
    b = Figure((0, 7.3, 0), (0.1, 1, 0), (0.12, 1, 0), neck=(0.4, 0.92, 0), head=(0.1, 1, 0))
    b.leg('L', (48.8, 4.8, -3), (0, 1, 0), (0.1, 1, 0), X)
    b.leg('R', (-1, 42.5, 2), (-1, 0.2, 0.5), (0.35, 0.25, -0.9), (-0.8, 0.5, 0))
    both(b, None, lambda z: A((16, 27, 1.6 * z), (0, -1, 0.6 * z), (0.1, 1, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('dwi-pada-sirsasana', 'Dvi Pāda Śīrṣāsana')
def f():
    b = seat(7.3, 4)
    for s, k in LR:
        b.leg(s, (-4 * k, 39.5 + k, -7), (k, 0.35, -0.2), (-0.9 * k, 0.15, -0.2), (0, 0.2, -1))
        b.arm(s, (1.7 * k, 27, 12), (k, -0.6, 0.3), (0, 1, 0), wide=Z)
    return b, ['shankL', 'shankR', 'torso', 'head', 'thighL', 'thighR', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('yoganidrasana', 'Yoganidrāsana')
def f():
    b = Figure(
        (0, 9, 0),
        (-1, -0.08, 0),
        (-1, -0.05, 0),
        neck=(-1, 0.25, 0),
        head=(-1, 0.1, 0),
        face=(-0.1, 1, 0),
        bulge=0.6,
        az=-90,
        el=70,
    )
    both(
        b,
        lambda z: ((-38, 4, -4 * z), (-0.1, 0.2, z), (-0.2, 0.1, -z), (-1, 0, 0)),
        lambda z: A((-6, 13, 8 * z), (0.2, 0.4, z), (0.4, 0.3, -z)),
    )
    return b, ['shankL', 'shankR', 'torso', 'head', 'uparmL', 'uparmR', 'thighL', 'thighR', 'farmL', 'farmR'], ()


@pose('bhairavasana', 'Bhairavāsana')
def f():
    b = Figure(
        (0, 6.5, 0), (-1, 0.0, 0), (-1, -0.03, 0), neck=(-1, 0.2, 0), head=(-1, 0.1, 0), face=(-0.1, 1, 0), bulge=0.6
    )
    b.leg('L', (48.8, 4.4, -3), (0, 1, 0), (0.4, 0.9, 0), (0.9, -0.4, 0))
    b.leg('R', (-37, 11, 3), (-0.2, 1, 0.5), (-0.3, -0.4, -0.9), (-1, 0.2, 0))
    both(b, None, lambda z: A((-13, 21, 1.6 * z), (1, -0.2, 0.7 * z), (0.1, 1, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'shankR', 'head', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('anantasana', 'Anantāsana')
def f():
    b = Figure(
        (0, 9.2, 0),
        (-1, 0.0, 0),
        (-0.97, 0.22, 0),
        left0=(0, -1, 0),
        left1=(-0.15, -1, 0),
        neck=(-0.8, 0.6, 0),
        head=(-0.8, 0.6, 0),
        face=(0, 0.1, 1),
    )
    b.leg('L', (48.5, 4.5, 0), (0, 1, 0), (0.95, -0.1, 0.3), (0, -0.3, -1))
    b.leg('R', (4, 62.5, 0), (1, 0, 0), (-0.1, 1, 0), (1, 0.1, 0))
    b.arm('L', (-40, 14, 0), (-0.5, -1, 0.1), (0.1, 1, 0.1))
    b.arm('R', (-6, 47, 1), (0, 1, 0), (0.5, 0.85, 0))
    return b, ['thighL', 'shankL', 'thighR', 'shankR', 'uparmL', 'farmL', 'torso', 'head', 'uparmR', 'farmR'], ()


def supine(**k):
    return Figure(
        (0, 6.3, 0), (-1, 0.0, 0), (-1, -0.03, 0), neck=(-1, 0.04, 0), head=(-1, 0, 0), face=Y, bulge=0.6, **k
    )


@pose('supta-padangusthasana', 'Supta Pādāṅguṣṭhāsana')
def f():
    b = Figure(
        (0, 6.3, 0),
        (-1, 0.0, 0),
        (-0.95, 0.25, 0),
        neck=(-0.8, 0.55, 0),
        head=(-0.75, 0.65, 0),
        face=(0.65, 0.75, 0),
        bulge=0.6,
    )
    b.leg('L', (48.8, 4.5, -4), (0, 1, 0), (0.35, 0.93, 0), (0.93, -0.35, 0))
    b.leg('R', (-19, 50.5, 3), (1, 0, 0), (-0.9, -0.1, 0), (0.1, 1, 0))
    b.arm('R', (-27.5, 40.5, 6), (1, 0, 0), (0, 1, 0))
    b.arm('L', (4, 10, -9), (0, 1, 0), (1, -0.1, 0))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('supta-parsvasahita', 'Supta Pārśvasahita')
def f():
    b = supine(az=-90, el=64)
    b.leg('L', (48.8, 4.5, -4), (0, 1, 0), (0.35, 0.93, 0), (0.93, -0.35, 0))
    b.leg('R', (-14, 5, 51), (0, 1, 0), (-0.8, 0.3, 0.4), (0.3, 0.1, 1))
    b.arm('R', (-24, 6, 40), (0, 1, 0), (0.7, 0, 0.7))
    b.arm('L', (3, 8, -7), (0, 1, 0), (1, -0.1, 0))
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'head', 'torso', 'thighR', 'shankR', 'uparmR', 'farmR'], ()


@pose('supta-trivikramasana', 'Supta Trivikramāsana')
def f():
    b = supine()
    b.leg('L', (48.8, 4.5, -4), (0, 1, 0), (0.35, 0.93, 0), (0.93, -0.35, 0))
    b.leg('R', (-47, 13, 8), (0, 1, 0), (-0.95, -0.2, 0), (0.2, -1, 0))
    both(b, None, lambda z: A((-54, 13, 8 + 4 * z), (0, 1, 0.4 * z), (-0.8, 0.1, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('parivrtta-upavistha-konasana', 'Parivṛtta Upaviṣṭa Koṇāsana')
def f():
    b = Figure(
        (0, 7, 0),
        (0.4, 0.92, 0),
        (0.95, 0.3, 0),
        left0=X,
        left1=(0.3, -0.95, 0),
        neck=(0.95, 0.1, 0),
        head=(0.97, 0, 0),
        face=(0, 0.8, 0.6),
        el=10,
    )
    for s, k in LR:
        b.leg(s, (49 * k, 4.8, 12), (0, 1, 0), (0.1 * k, 1, 0.1), (k, 0, 0.3))
    b.arm('L', (47, 11, 16), (0, -0.4, 1), (0.95, 0.1, -0.2))
    b.arm('R', (46, 25, 6), (0, 1, 0), (0.75, -0.65, 0), shift=(1, 1, 0))
    return b, ['thighL', 'shankL', 'thighR', 'shankR', 'uparmR', 'farmR', 'torso', 'head', 'uparmL', 'farmL'], ()


@pose('mulabandhasana', 'Mūlabandhāsana')
def f():
    b = seat(9.5, 17)
    for s, k in LR:
        b.leg(s, (2.4 * k, 3.6, 7), (k, -0.08, 0.6), (0, -0.1, -1), (-k, 0.1, 0))
        b.arm(s, (20 * k, 11, 14), (0.55 * k, -0.1, -1), (0.05 * k, -0.5, 0.8), wide=X, palm=0.6)
    return b, SEATF, ()
