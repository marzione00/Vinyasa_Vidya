"""Twelve sample asanas. Side views face right, so the body's left is far (-z)."""

from body import *

X, Y, Z = V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)
POSES = {}


def pose(key, name):
    def w(f):
        POSES[key] = (name, f)
        return f

    return w


SIDE = ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR']
FAR = ('farmL', 'uparmL', 'shankL', 'thighL')
SIDEI = [n[:-1] + {'L': 'R', 'R': 'L'}[n[-1]] if n[-1] in 'LR' else n for n in SIDE]
FARI = SIDEI[:4]


@pose('padmasana', 'Padmāsana')
def f():
    b = Figure((0, 6.8, 0), Y, Y, left0=X, el=17, face=Z)
    b.leg('R', (4.5, 7.5, 13), (-1, -0.3, 0.3), (0.96, 0.05, -0.28), (0, 0.5, 0.86))
    b.leg('L', (-4.5, 11, 14.5), (1, -0.3, 0.3), (-0.96, 0.02, -0.28), (0, 0.5, 0.86))
    for s, k in (('L', 1), ('R', -1)):
        b.arm(s, (19 * k, 11.5, 12), (0.55 * k, -0.1, -1), (0.05 * k, -0.5, 0.8), wide=X, palm=0.6)
    return b, ['head', 'torso', 'uparmL', 'uparmR', 'thighR', 'thighL', 'shankR', 'shankL', 'farmL', 'farmR'], ()


@pose('adho-mukha-svanasana', 'Adho Mukha Śvānāsana')
def f():
    u = U((36, -44, 0))
    b = Figure((0, 48.4, 0), u, u, neck=(0.42, -0.9, 0), head=(0.4, -0.92, 0), face=(-0.9, -0.4, 0), bulge=0.8)
    for s in 'LR':
        b.leg(s, (-20.5, 4, 0), (1, 0, 0), X, -Y)
        b.arm(s, (38.5, 2.6, 0), (0, -1, 0), (1, -0.13, 0), shift=u * 1.5)
    return b, SIDE, FAR


@pose('trikonasana', 'Utthita Trikoṇāsana')
def f():
    b = Figure(
        (-4, 42, 0),
        (0.75, 0.66, 0),
        (0.985, 0.17, 0),
        left0=(0.62, -0.78, 0),
        left1=(0.17, -0.985, 0),
        neck=(0.97, 0.22, 0),
        head=(0.96, 0.28, 0),
        face=(-0.25, 0.9, 0.35),
    )
    b.leg('L', (30, 4, 0), (0, 0, 1), X, -Y)
    b.leg('R', (-32.5, 4, 0), (0, 0, 1), (-0.35, 0, 0.94), -Y)
    b.arm('L', (28.5, 11, 5), (0, 0, 1), (0.15, -1, 0), thumb=(-0.9, -0.3, 0), wide=X)
    b.arm('R', (20.5, 90, 0), (0, 0, 1), (0, 1, 0), thumb=(0.8, 0.6, 0), wide=X)
    return b, ['thighR', 'shankR', 'thighL', 'shankL', 'uparmR', 'farmR', 'torso', 'head', 'uparmL', 'farmL'], ()


@pose('natarajasana', 'Naṭarājāsana')
def f():
    b = Figure((0, 53, 0), (0.62, 0.78, 0), (-0.15, 1, 0), neck=(0.1, 1, 0), head=(-0.12, 1, 0))
    b.leg('R', (-0.5, 4, 2), (1, 0, 0), X, -Y)
    b.leg('L', (-15, 83, -4), (-1, 0.1, 0), (0.42, 0.9, 0), (-0.9, 0.42, 0))
    b.arm('L', (-7, 95, -5), (1, 0.55, 0), (-0.9, 0.1, 0), shift=(0, 2.5, 0))
    b.arm('R', (41, 86, 9), (0, -1, 0), (1, 0.12, 0))
    return b, ['shankL', 'farmL', 'uparmL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'], FAR


@pose('eka-pada-rajakapotasana', 'Eka Pāda Rājakapotāsana')
def f():
    b = Figure((0, 7.2, 0), (0.5, 0.87, 0), (-0.72, 0.75, 0), neck=(-0.8, 0.6, 0), head=(-1, 0.0, 0), face=(0, 1, 0))
    b.leg('R', (3, 3.2, -5), (1, -0.1, 0.3), (-0.75, -0.1, -0.65), (0, 0.2, -1))
    b.leg('L', (-25, 28, -3), (-1, -0.7, 0), (0.55, 0.84, 0), (-0.84, 0.55, 0))
    for s, z in (('L', -1), ('R', 1)):
        b.arm(s, (-14, 44.5, 4 * z), (0.3, 1, 0), (-0.8, -0.45, 0), shift=(0, 2.5, 0))
    return (
        b,
        ['farmL', 'uparmL', 'shankL', 'thighL', 'shankR', 'torso', 'head', 'thighR', 'uparmR', 'farmR'],
        ('farmL', 'uparmL'),
    )


@pose('setu-bandhasana', 'Setu Bandhāsana')
def f():
    b = Figure(
        (0, 21.4, 0), (-1, 0.16, 0), (-0.85, -0.6, 0), neck=(-0.55, -0.85, 0), head=(0.05, -1, 0), face=(-1, -0.1, 0)
    )
    b.leg('R', (45.9, 4, 1), (0, 1, 0), (0.75, 0, 0.66), -Y)
    b.leg('L', (45.9, 4, -1), (0, 1, 0), (0.75, 0, -0.66), -Y)
    c, u, l, fw = b.chest
    for s, k in (('R', 1), ('L', -1)):
        b.arm(s, c + l * 5 * k + fw * 5.6 - u * 2.5, V(1, 0.05, 0.7 * k), l * k + u * 0.5)
    return b, SIDE, FAR


@pose('supta-konasana', 'Supta Koṇāsana')
def f():
    b = Figure(
        (-4, 34, 0), (0.15, -1, 0), (0.1, -1, 0), neck=(-1, 0.0, 0), head=(-1, 0, 0), face=(0, 1, 0), az=66, el=0
    )
    for s, k in (('R', 1), ('L', -1)):
        b.leg(s, (-24, 11.6, 43 * k), (0, 1, 0), (-0.3, -0.75, 0.5 * k), (0.6, -0.4, -0.6 * k))
        b.arm(s, (-20, 8.5, 39 * k), (0, 1, 0), (-0.35, -0.1, 0.9 * k), shift=(-2, 0, 2 * k))
    return b, ['shankL', 'thighL', 'farmL', 'uparmL', 'torso', 'thighR', 'shankR', 'head', 'uparmR', 'farmR'], ()


@pose('sirsasana', 'Śīrṣāsana')
def f():
    b = Figure((0, 45.4, 0), -Y, -Y, left0=Z, neck=-Y, head=-Y, face=X, az=-90)
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (0, 94.2, z * 2.4), (1, 0, 0), (0.1, 1, 0), (-1, 0, 0))
        b.arm(s, (-5, 2, z * 4.5), (1, 0, z * 0.5), (-1, 0, -z), shift=(0, -0.5, 0))
    b.seams = [(0, 58, 120)]
    return b, ['farmR', 'farmL', 'shankR', 'thighR', 'torso', 'head', 'thighL', 'shankL', 'uparmL', 'uparmR'], ()


@pose('niralamba-sarvangasana', 'Nirālamba Sarvāṅgāsana')
def f():
    b = Figure((-2.5, 34, 0), (0.08, -1, 0), (0.02, -1, 0), left0=Z, neck=(1, 0.02, 0), head=X, face=Y)
    for s, z in (('R', -1), ('L', 1)):
        b.leg(s, (-8, 82.5, z), (1, 0, 0), (0.0, 1, 0), (-1, 0, 0))
        b.arm(s, (10.5, 37.3, z * 9), (1, 0, 0), (0.25, 1, 0))
    return b, ['farmR', 'uparmR', 'shankR', 'thighR', 'torso', 'head', 'thighL', 'shankL', 'uparmL', 'farmL'], FARI


@pose('marichyasana-c', 'Marīcyāsana C')
def f():
    b = Figure(
        (0, 7.3, 0),
        (0.1, 1, 0),
        (0.02, 1, 0),
        left0=(0, 0, -1),
        left1=(0.97, 0, 0.1),
        neck=(0, 1, 0),
        face=(-1, 0.05, 0.2),
    )
    b.leg('L', (49, 4.6, -4), (0, 1, 0), (0.12, 1, 0), (1, 0, 0))
    b.leg('R', (13, 4, 6), (0, 1, 0), X, -Y)
    b.arm('L', (0, 15.5, 13), (1, -0.2, 0.3), (-1, 0.1, -0.3))
    b.arm('R', (-7, 16, -10), (-1, -0.3, 0), (1, 0, 0))
    return (
        b,
        ['farmR', 'uparmR', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmL', 'farmL'],
        ('farmR', 'uparmR', 'shankL', 'thighL'),
    )


@pose('bakasana', 'Bakāsana')
def f():
    b = Figure(
        (-19, 34, 0), (0.8, 0.5, 0), (0.75, -0.6, 0), neck=(0.95, 0.1, 0), head=(0.55, 0.83, 0), face=(0.83, -0.5, 0)
    )
    for s, z in (('R', 1), ('L', -1)):
        b.arm(s, (3, 2.4, 8 * z), (0.2, 0, z), (1, -0.13, 0))
        b.leg(s, (-23, 24.5, 5 * z), (1, -0.3, 0), (-0.95, 0.3, 0), (0.3, 0.95, 0))
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'uparmR', 'farmR', 'thighR', 'shankR'], FAR


@pose('kapotasana', 'Kapotāsana')
def f():
    b = Figure(
        (28, 27.8, 0),
        (-0.72, 0.7, 0),
        (0.1, -1, 0),
        mid=(-0.95, -0.32, 0),
        neck=(0.1, -1, 0),
        head=(0.45, -0.9, 0),
        face=(-0.9, -0.45, 0),
    )
    for s, z in (('R', 1), ('L', -1)):
        b.leg(s, (2, 2.6, 5 * z), (1, -0.6, 0), (-1, 0.02, 0), (0, 1, 0))
        b.arm(s, (8.5, 5.8, 9 * z), (-1, -1, 0), (1, 0.0, 0), shift=(-1, -2.5, 0))
    return b, ['farmL', 'uparmL', 'shankL', 'thighL', 'torso', 'head', 'thighR', 'shankR', 'uparmR', 'farmR'], FAR
