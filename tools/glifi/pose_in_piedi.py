"""Standing asanas and standing balances."""

import math
from shapely.geometry import Point, LineString
from pose_saluti import *

LR = (('L', 1), ('R', -1))


def feet_front(b, dx=3.6, out=0.22, y=4):
    for s, k in LR:
        b.leg(s, (dx * k, y, 0), (0, 0, 1), (out * k, 0, 1), -Y)


def fold_front(dx, py, wrist, pole, hand=(0, -0.3, 1), out=0.2, az=0, up1=(0, -1, -0.1), **k):
    b = Figure(
        (0, py, 0), (0, -0.55, 0.85), up1, left0=X, neck=(0, -1, -0.1), head=(0, -1, -0.15), face=(0, 0.1, -1), az=az
    )
    for s, q in LR:
        b.leg(s, (dx * q, 4, 0), (0, 0, 1), (out * q, 0, 1), -Y)
        f = lambda v: (v[0] * q, v[1], v[2])
        b.arm(s, f(wrist), f(pole), f(hand), wide=X, **k)
    return b


FOLD = ['shankR', 'shankL', 'thighR', 'thighL', 'head', 'torso', 'uparmL', 'uparmR', 'farmL', 'farmR']


@pose('padangusthasana', 'Pādāṅguṣṭhāsana')
def f():
    b = Figure(
        (-3, 53, 0),
        (0.8, -0.6, 0),
        (-0.16, -1, 0),
        neck=(-0.1, -1, 0),
        head=(-0.12, -1, 0),
        face=(-1, 0.1, 0),
        bulge=0.7,
    )
    both(
        b,
        lambda z: ((-1, 4, 3 * z), (1, 0, 0), X, -Y),
        lambda z: A((11.5, 9.5, 4 * z), (1, 0.25, 0.3 * z), (-0.35, -0.95, 0)),
    )
    return b, NEARLAST, FAR


@pose('padahastasana', 'Pādahastāsana')
def f():
    b = fold_front(5.2, 52.6, (7.2, 4, 8), (1, 0.7, 0), (-0.2, -0.2, -1), up1=(0, -1, -0.25))
    b.seams = [(0, 24, 47)]
    return b, ['thighR', 'thighL', 'farmL', 'farmR', 'shankR', 'shankL', 'head', 'torso', 'uparmL', 'uparmR'], ()


@pose('prasarita-padottanasana-b', 'Prasārita Pādottānāsana B')
def f():
    return fold_front(35, 41, (7.5, 41, 5), (1, -0.25, 0.3), (-0.8, 0.5, 0), out=0.35), FOLD, ()


@pose('prasarita-padottanasana-c', 'Prasārita Pādottānāsana C')
def f():
    b = fold_front(35, 41, (1.6, 31, 38), (1, 0, 0), (0, -0.7, 0.7), out=0.35, az=-52)
    return b, ['shankR', 'thighR', 'head', 'torso', 'thighL', 'shankL', 'uparmR', 'farmR', 'uparmL', 'farmL'], ()


@pose('prasarita-padottanasana-d', 'Prasārita Pādottānāsana D')
def f():
    return fold_front(34, 41.6, (30, 5.5, 8), (0.2, 1, 0.3), (0.6, -0.6, 0.2), out=0.35), FOLD, ()


@pose('parivrtta-utkatasana', 'Parivṛtta Utkaṭāsana')
def f():
    b = Figure(
        (-15, 33.5, 0),
        (0.75, 0.66, 0),
        (0.72, 0.69, 0),
        left1=(0.66, -0.72, -0.25),
        neck=(0.6, 0.8, 0),
        head=(0.45, 0.9, 0),
        face=(0.3, 0.3, 0.9),
    )
    both(b, lambda z: ((0, 4, z), (1, 0, 0), X, -Y))
    c, u, l, fw = b.chest
    m = c + fw * 9 - u * 5
    b.arm('L', m + V(0, -1, 0), (0.7, -0.7, 0), (-0.1, 0.9, 0.3))
    b.arm('R', m + V(0, 1.5, 1), (-0.6, 0.8, 0), (-0.1, -0.9, 0.3))
    return b, ['shankL', 'thighL', 'head', 'torso', 'thighR', 'shankR', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('utkata-konasana', 'Utkaṭa Koṇāsana')
def f():
    b = Figure((0, 30, 0), Y, Y, left0=X, face=Z)
    for s, k in LR:
        b.leg(s, (25 * k, 4, 2), (k, 0.5, 0.2), (0.95 * k, 0, 0.35), -Y)
        b.arm(s, (26 * k, 71, 0), (k, -0.5, 0), (0, 1, 0), wide=X)
    return b, FRONT, ()


@pose('malasana', 'Mālāsana')
def f():
    b = Figure((0, 13.5, -4), Y, Y, left0=X, face=Z, el=6)
    for s, k in LR:
        b.leg(s, (11 * k, 4, 6), (0.9 * k, 0.75, 0.5), (0.55 * k, 0, 1), -Y)
        b.arm(s, (1.7 * k, 34, 12), (k, -0.35, 0.3), (-0.02 * k, 1, 0), wide=Z)
    return b, ['head', 'torso', 'thighR', 'thighL', 'shankR', 'shankL', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('skandasana', 'Skandāsana')
def f():
    b = Figure((-16, 13.5, 0), (0.12, 1, 0), Y, left0=X, face=Z)
    b.leg('R', (-20, 4, 6), (-0.55, 0.85, 0.5), (-0.55, 0, 0.9), -Y)
    b.leg('L', (36.5, 4, 2), (0, 1, 0), (0.12, 1, 0.3), (1, 0, 0))
    b.arm('L', (-9.4, 32, 13), (1, -0.4, 0.3), (0, 1, 0), wide=Z)
    b.arm('R', (-12.6, 32, 13), (-1, -0.4, 0.3), (0, 1, 0), wide=Z)
    return b, ['head', 'torso', 'thighL', 'shankL', 'thighR', 'shankR', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('ashwa-sanchalanasana', 'Aśva Sañcalanāsana')
def f():
    b = Figure((0, 30.5, 0), (0.12, 1, 0), (-0.05, 1, 0), neck=(0, 1, 0), head=(0, 1, 0), face=X)
    b.leg('R', (24.5, 4, 3), (1, 0.3, 0), X, -Y)
    b.leg('L', (-38, 9.6, -3), (0, 1, 0), (0.25, -1, 0), (-1, -0.25, 0), (1, 0, 0))
    both(b, None, lambda z: A((6, 89, 6 * z), (1, 0, 0), (0.18, 1, 0), shift=(0, 2.5, 0)))
    return b, NEARLAST, FAR


@pose('virabhadrasana-iii', 'Vīrabhadrāsana III')
def f():
    b = Figure(
        (0, 53, 0), (1, 0.02, 0), (1, 0.04, 0), neck=(0.97, 0.2, 0), head=(0.8, 0.6, 0), face=(0.6, -0.8, 0), az=-38
    )
    b.leg('R', (0, 4, 3), (1, 0, 0), X, -Y)
    b.leg('L', (-48.8, 55, -3), (0, 1, 0), (-1, 0, 0), (0, 1, 0))
    both(b, None, lambda z: A((58, 57, 5 * z), (0, -1, 0), (1, 0.05, 0), shift=(2, 0, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('shankL', 'thighL'),
    )


@pose('viparita-virabhadrasana', 'Viparīta Vīrabhadrāsana')
def f():
    b = Figure(
        (0, 30.5, 0),
        (-0.1, 1, 0),
        (-0.62, 0.8, 0),
        left0=X,
        left1=(0.8, 0.62, 0),
        neck=(-0.5, 0.87, 0),
        head=(-0.5, 0.87, 0),
        face=(0.6, 0.5, 0.6),
    )
    b.leg('L', (28.5, 4, 0), (1, 0.4, 0), X, -Y)
    b.leg('R', (-45.5, 4, 0), (0, 0, 1), (-0.35, 0, 0.94), -Y)
    b.arm('L', (-12, 87, 0), (0.6, 0.6, 0), (-0.55, 0.85, 0))
    b.arm('R', (-34, 20, 4), (-1, 0.2, 0), (-0.6, -0.75, 0))
    return b, FRONT, ()


@pose('parivrtta-trikonasana', 'Parivṛtta Trikoṇāsana')
def f():
    b = Figure(
        (-2, 47, 0),
        (0.85, 0.5, 0),
        (0.985, 0.17, 0),
        left0=(0, -0.3, -1),
        left1=(-0.17, 0.985, 0),
        neck=(0.97, 0.22, 0),
        head=(0.96, 0.28, 0),
        face=(-0.25, 0.9, -0.2),
    )
    b.leg('R', (22, 4, 3), (0, 1, 0), X, -Y)
    b.leg('L', (-24, 4, -3), (0, 1, 0), (0.8, 0, 0.6), -Y)
    b.arm('R', (24, 12, 6), (0, 0, 1), (0.1, -1, 0), wide=X)
    b.arm('L', (21, 91, 0), (0, 0, 1), (0, 1, 0), thumb=(0.8, 0.6, 0), wide=X)
    return (
        b,
        ['shankL', 'thighL', 'uparmL', 'farmL', 'thighR', 'shankR', 'torso', 'head', 'uparmR', 'farmR'],
        ('shankL', 'thighL'),
    )


@pose('parivrtta-parsvakonasana', 'Parivṛtta Pārśvakoṇāsana')
def f():
    b = Figure(
        (0, 31, 0),
        (0.85, 0.52, 0),
        (0.88, 0.48, 0),
        left0=(0, 0, -1),
        left1=(-0.4, 0.75, 0.5),
        neck=(0.86, 0.5, 0),
        head=(0.8, 0.6, 0),
        face=(-0.5, 0.8, 0.3),
    )
    b.leg('R', (27, 4, 0), (1, 0.4, 0), X, -Y)
    b.leg('L', (-40, 4, -3), (0, 1, 0), (0.8, 0, 0.6), -Y)
    b.arm('R', (30, 6, 10), (0, 0, 1), (0.8, -0.35, 0.1))
    b.arm('L', (47, 71, -3), (0, 0, 1), (0.86, 0.5, 0), shift=(1.5, -4, 0))
    return (
        b,
        ['shankL', 'thighL', 'uparmL', 'farmL', 'head', 'torso', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('shankL', 'thighL'),
    )


@pose('parighasana', 'Parighāsana')
def f():
    b = Figure(
        (-12, 27, 0),
        (0.3, 0.95, 0),
        (0.92, 0.38, 0),
        left0=(0.95, -0.3, 0),
        left1=(0.38, -0.92, 0),
        neck=(0.92, 0.38, 0),
        head=(0.9, 0.42, 0),
        face=(-0.4, 0.85, 0.3),
    )
    b.leg('R', (-16.5, 3.6, -22), (0, -1, 0.4), (-0.1, 0, -1), Y)
    b.leg('L', (31, 4.5, 0), (0, 0, 1), (0.6, 0.5, 0.6), (0.6, -0.8, 0))
    b.arm('L', (34, 11, 5), (0, 0, 1), (0.8, -0.45, 0))
    b.arm('R', (36, 58, 0), (0, 0, 1), (0.95, -0.15, 0), shift=(1, 1, 0))
    return b, ['shankR', 'thighR', 'thighL', 'shankL', 'uparmR', 'farmR', 'torso', 'head', 'uparmL', 'farmL'], ()


# ---- balances
@pose('garudasana', 'Garuḍāsana')
def f():
    b = Figure((0, 49.5, -4), Y, Y, left0=X, face=Z)
    b.leg('R', (-1.5, 4, 0), (0.2, 0, 1), (0.05, 0, 1), -Y)
    b.leg('L', (-7.5, 13, -3), (-0.35, 0.1, 1), (0.5, -0.85, 0.3), (0.3, 0.3, -1))
    b.arm('L', (-2, 74, 9), (-0.55, -1, 0.6), (0.1, 1, 0), wide=Z)
    b.arm('R', (2, 74, 11), (0.5, -1.1, 0.8), (-0.1, 1, 0), wide=Z)
    return b, ['shankL', 'thighR', 'shankR', 'head', 'torso', 'thighL', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('ardha-chandrasana', 'Ardha Candrāsana')
def f():
    b = Figure(
        (0, 52.5, 0),
        (0.97, -0.1, 0),
        (0.97, -0.24, 0),
        left0=(-0.1, -0.97, 0),
        left1=(-0.24, -0.97, 0),
        neck=(0.97, -0.15, 0),
        head=(0.98, -0.05, 0),
        face=(0.05, 0.8, 0.6),
    )
    b.leg('L', (1, 4, 0), (0, 0, 1), X, -Y)
    b.leg('R', (-48, 63, 0), (0, 0, 1), (-0.25, 0.3, 0.92), (-1, 0.1, 0))
    b.arm('L', (26, 7, 2), (0, 0, 1), (0.5, -0.85, 0), wide=X)
    b.arm('R', (28, 87, 0), (0, 0, 1), (0.05, 1, 0), wide=X)
    return b, ['thighR', 'shankR', 'thighL', 'shankL', 'uparmR', 'farmR', 'torso', 'head', 'uparmL', 'farmL'], ()


@pose('parivrtta-ardha-chandrasana', 'Parivṛtta Ardha Candrāsana')
def f():
    b = Figure(
        (0, 52.5, 0),
        (0.97, -0.1, 0),
        (0.96, -0.27, 0),
        left0=(0, 0, -1),
        left1=(0.27, 0.96, 0),
        neck=(0.97, -0.15, 0),
        head=(0.98, -0.05, 0),
        face=(0.05, 0.8, -0.4),
    )
    b.leg('R', (1, 4, 3), (0, 1, 0), X, -Y)
    b.leg('L', (-48.5, 57, -3), (0, 1, 0), (-0.1, -1, 0), (-1, 0.1, 0))
    b.arm('R', (26, 6.5, 2), (0, 0, 1), (0.5, -0.85, 0), wide=X)
    b.arm('L', (28, 85, 0), (0, 0, 1), (0.05, 1, 0), wide=X)
    return (
        b,
        ['shankL', 'thighL', 'uparmL', 'farmL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('shankL', 'thighL'),
    )


@pose('parivrtta-hasta-padangusthasana', 'Parivṛtta Hasta Pādāṅguṣṭhāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left1=(0.8, 0, 0.6), face=(-1, 0.1, 0.2))
    b.leg('L', (0, 4, -2), (1, 0, 0), X, -Y)
    b.leg('R', (46, 68, 4), (0, 1, 0), (-0.3, 0.95, 0), (0.95, 0.3, 0))
    b.arm('L', (33, 80, 7), (0, -1, 0), (1, -0.1, 0))
    b.arm('R', (-37, 82, -6), (0, -1, 0), (-1, 0.05, 0))
    return b, ['uparmR', 'farmR', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmL', 'farmL'], ()


@pose('urdhva-prasarita-eka-padasana', 'Ūrdhva Prasārita Eka Pādāsana')
def f():
    b = Figure(
        (-2, 53, 0), (0.55, -0.8, 0), (-0.2, -1, 0), neck=(-0.1, -1, 0), head=(-0.05, -1, 0), face=(-1, 0, 0), bulge=0.7
    )
    b.leg('R', (0, 4, 1), (1, 0, 0), X, -Y)
    b.leg('L', (-14, 100, -2), (1, 0, 0), (-0.25, 1, 0), (-1, -0.2, 0))
    both(b, None, lambda z: A((12, 2.8, 8 * z), (1, 0.2, 0.2 * z), (1, -0.1, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('ardha-baddha-padma-vrksasana', 'Ardha Baddha Padma Vṛkṣāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    b.leg('R', (-1.5, 4, 0), (0, 0, 1), (-0.15, 0, 1), -Y)
    b.leg('L', (-4, 48, 7), (1, -0.55, 0.4), (-0.95, 0.12, 0), (0.1, 0.5, 0.86))
    b.arm('R', (-1, 110, 0), (-1, 0, -0.2), (0, 1, 0), shift=(1.2, 2.5, 0), wide=X)
    b.arm('L', (5, 55, -8), (1, -0.1, -0.4), (-1, -0.1, 0))
    return b, ['farmL', 'uparmL', 'head', 'torso', 'thighR', 'shankR', 'thighL', 'shankL', 'uparmR', 'farmR'], ()


@pose('ardha-baddha-padmottanasana', 'Ardha Baddha Padmottānāsana')
def f():
    b = Figure(
        (-3, 53, 0),
        (0.8, -0.6, 0),
        (-0.12, -1, 0),
        neck=(-0.05, -1, 0),
        head=(-0.05, -1, 0),
        face=(-1, 0, 0),
        bulge=0.7,
    )
    b.leg('L', (-1, 4, -2), (1, 0, 0), X, -Y)
    b.leg('R', (2.5, 47.5, -4), (0.15, -1, 0.75), (0.5, 0.5, -0.7), (0.8, 0.1, 0.3))
    b.arm('L', (10, 2.8, -7), (1, 0.2, 0), (1, -0.1, 0))
    b.arm('R', (9.5, 47, 2), (0.7, 0.35, 0.7), (-0.7, 0.4, -0.5))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'shankR', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('vatayanasana', 'Vātāyanāsana')
def f():
    b = Figure((0, 28.5, 0), Y, Y, face=X)
    b.leg('L', (15, 4, -2), (1, 0.8, 0), X, -Y)
    b.leg('R', (4.5, 27, -5), (0.12, -1, 0.25), (0.5, 0.3, -0.8), (0.8, 0.3, 0.3))
    b.arm('L', (13, 62, 1), (0.4, -1, 0), (0.1, 1, 0))
    b.arm('R', (12, 62, 4), (0.6, -1.1, 0.2), (0.05, 1, 0))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('svarga-dvijasana', 'Svarga Dvijāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    b.leg('R', (-1.5, 4, 0), (0, 0, 1), (-0.15, 0, 1), -Y)
    b.leg('L', (32, 92, 2), (1, -0.2, 0.3), (0.5, 0.87, 0), (0.87, -0.5, 0))
    b.arm('L', (8, 56, 9), (1, -0.15, 0.5), (-1, -0.2, -0.3))
    b.arm('R', (-4, 55, -8), (-1, 0, -0.4), (1, 0, 0))
    return b, ['farmR', 'uparmR', 'head', 'torso', 'thighR', 'shankR', 'thighL', 'shankL', 'uparmL', 'farmL'], ()


@pose('trivikramasana', 'Trivikramāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    b.leg('R', (-1.5, 4, 0), (0, 0, 1), (-0.15, 0, 1), -Y)
    b.leg('L', (11, 101.5, 3), (1, 0, 0), (-0.15, 1, 0), (1, 0, 0))
    b.arm('L', (9, 102, 6), (1, 0, 0.3), (0.2, 1, 0), shift=(0, 2, 0))
    b.arm('R', (4, 103, 5), (-1, 0.2, 0.2), (0.75, 0.6, 0), shift=(0, 2, 0))
    return b, ['head', 'torso', 'thighR', 'shankR', 'uparmL', 'thighL', 'shankL', 'uparmR', 'farmL', 'farmR'], ()


@pose('durvasasana', 'Durvāsāsana')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    b.leg('R', (-1.5, 4, 0), (0, 0, 1), (-0.15, 0, 1), -Y)
    b.leg('L', (4, 88, -7), (1, 0.35, -0.1), (-1, -0.05, 0), (0, 0, -1))
    for s, k in LR:
        b.arm(s, (1.7 * k, 72, 11), (k, -0.5, 0.3), (0, 1, 0), wide=Z)
    return b, ['shankL', 'head', 'torso', 'thighR', 'shankR', 'thighL', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


# ---- markers
def namaste(extra):
    b = Figure((0, 53, 0), Y, Y, left0=X, face=Z)
    feet_front(b)
    for s, k in LR:
        b.arm(s, (1.7 * k, 73, 10), (k, -0.55, 0.2), (0, 1, 0), wide=Z)
    b.seams = [(0, 47, 0)]
    b.extra = extra
    return b, FRONT, ()


def sun(x, y, r):
    return [Point(x, y).buffer(r, quad_segs=48)] + [
        LineString(
            [
                (x + math.cos(a) * r * 1.5, y + math.sin(a) * r * 1.5),
                (x + math.cos(a) * r * 2.05, y + math.sin(a) * r * 2.05),
            ]
        ).buffer(r * 0.15)
        for a in [math.pi / 6 * i for i in range(12)]
    ]


def moon(x, y, r):
    return [
        Point(x, y).buffer(r, quad_segs=48).difference(Point(x + r * 0.55, y + r * 0.2).buffer(r * 0.88, quad_segs=48))
    ]


@pose('surya-namaskara', 'Sūrya Namaskāra')
def f():
    return namaste(sun(33, 82, 7))


@pose('chandra-namaskara', 'Candra Namaskāra')
def f():
    return namaste(moon(33, 82, 11))


# ---- asanas that the first package did not have
@pose('pranamasana', 'Praṇāmāsana')
def f():
    return namaste([])


@pose('hasta-uttanasana', 'Hasta Uttānāsana')
def f():
    b = Figure(
        (3, 53, 0), (0.12, 1, 0), (-0.6, 0.8, 0), neck=(-0.6, 0.8, 0), head=(-0.75, 0.66, 0), face=(0.5, 0.87, 0)
    )
    both(
        b,
        lambda z: ((-1, 4, z), (1, 0, 0), X, -Y),
        lambda z: A((-28, 99, 6 * z), (0.4, 1, 0), (-0.75, 0.66, 0), shift=(-1, 2, 0)),
    )
    return b, NEARLAST, FAR


@pose('ashtanga-namaskara', 'Aṣṭāṅga Namaskāra')
def f():
    b = Figure(
        (0, 26.5, 0),
        (0.5, -0.87, 0),
        (0.98, -0.05, 0),
        neck=(0.95, 0.12, 0),
        head=(0.95, 0.3, 0),
        face=(0.3, -0.95, 0),
        bulge=0.7,
    )
    sx = b.S['R'][0]
    both(
        b,
        lambda z: ((-27, 9.4, 3 * z), (-0.4, -1, 0), (0.25, -1, 0), (-1, -0.25, 0), (1, 0, 0)),
        lambda z: A((sx - 9, 2.8, 9 * z), (-0.6, 1, 0.3 * z), (1, -0.13, 0)),
    )
    return b, NEARLAST, FAR


@pose('utthita-parsvasahita', 'Utthita Pārśvasahita')
def f():
    b = Figure((0, 53, 0), Y, Y, left0=X, face=(-1, 0.05, 0.2))
    b.leg('R', (-1.5, 4, 0), (0, 0, 1), (-0.2, 0, 1), -Y)
    b.leg('L', (45.5, 74, 2), (0, 0, 1), (0.1, 0.97, 0.2), (1, -0.1, 0))
    b.arm('L', (37, 83, 4), (0, -1, 0), (0.95, -0.1, 0))
    b.arm('R', (-8.5, 57, 5), (-1, 0, 0.1), (0.6, -0.7, 0.2))
    return b, ['head', 'torso', 'thighR', 'shankR', 'thighL', 'shankL', 'uparmR', 'farmR', 'uparmL', 'farmL'], ()


@pose('baddha-virabhadrasana', 'Baddha Vīrabhadrāsana')
def f():
    b = Figure(
        (0, 29, 0),
        (0.75, 0.5, 0),
        (0.8, -0.62, 0),
        neck=(0.7, -0.7, 0),
        head=(0.55, -0.84, 0),
        face=(-0.84, -0.55, 0),
        bulge=0.7,
    )
    b.leg('L', (-41, 4, -5), (0, 1, 0), (0.8, 0, -0.6), -Y)
    b.leg('R', (22, 4, 9), (1, 0.4, 0.4), X, -Y)
    both(b, None, lambda z: A((21.5, 62, 2 * z), (0.6, 0.4, 0.8 * z), (0.05, 1, 0)))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'thighR', 'shankR', 'torso', 'head', 'uparmR', 'farmR'],
        ('farmL', 'uparmL', 'shankL', 'thighL'),
    )


@pose('eka-pada-adho-mukha-svanasana', 'Eka Pāda Adho Mukha Śvānāsana')
def f():
    u = U((36, -44, 0))
    b = Figure((0, 48.4, 0), u, u, neck=(0.42, -0.9, 0), head=(0.4, -0.92, 0), face=(-0.9, -0.4, 0), bulge=0.8)
    b.leg('R', (-20.5, 4, 3), (1, 0, 0), X, -Y)
    b.leg('L', (-36, 81, -3), (1, 0, 0), (-0.72, 0.7, 0), (-0.7, -0.72, 0))
    both(b, None, lambda z: A((38.5, 2.6, 8 * z), (0, -1, 0), (1, -0.13, 0), shift=u * 1.5))
    return b, NEARLAST, FAR[:2]


@pose('parivrtta-anjaneyasana', 'Parivṛtta Āñjaneyāsana')
def f():
    b = Figure(
        (0, 24, 0),
        (0.6, 0.8, 0),
        (0.72, 0.69, 0),
        left1=(0.6, -0.62, -0.5),
        neck=(0.6, 0.8, 0),
        head=(0.5, 0.87, 0),
        face=(0.2, 0.4, 0.9),
    )
    b.leg('R', (25, 4, 0), (1, 1, 0), X, -Y)
    b.leg('L', (-38, 3, -3), (0, -1, 0), (-1, 0, 0), Y)
    c, u, l, fw = b.chest
    m = c + fw * 8.5 - u * 5
    b.arm('L', m + V(0, -1, 0), (0.7, -0.7, 0), (-0.1, 0.9, 0.3))
    b.arm('R', m + V(0, 1.5, 1), (-0.6, 0.8, 0), (-0.1, -0.9, 0.3))
    return b, ['shankL', 'thighL', 'head', 'torso', 'thighR', 'shankR', 'uparmL', 'uparmR', 'farmL', 'farmR'], ()


@pose('ardha-hanumanasana', 'Ardha Hanumānāsana')
def f():
    b = Figure(
        (0, 27, 0),
        (0.75, 0.66, 0),
        (0.98, 0.1, 0),
        neck=(0.95, 0.15, 0),
        head=(0.9, 0.35, 0),
        face=(0.35, -0.9, 0),
        bulge=0.7,
    )
    b.leg('R', (42.5, 4.4, 3), (0, 1, 0), (0.25, 1, 0), (1, -0.2, 0))
    b.leg('L', (-26, 3, -3), (0, -1, 0), (-1, 0, 0), Y)
    both(b, None, lambda z: A((26, 14, 9 * z), (-1, 0.1, 0.2 * z), (0.1, -1, 0)))
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'thighR', 'shankR', 'torso', 'head', 'uparmR', 'farmR'], FAR
