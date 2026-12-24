"""Polygon outlines to smooth cubic Bezier paths (corner aware)."""

import numpy as np
from scipy.ndimage import gaussian_filter1d

STEP = 0.12


def resample(P, closed):
    if closed:
        P = np.vstack([P, P[:1]])
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
    n = max(int(d[-1] / STEP), 8)
    t = np.linspace(0, d[-1], n + 1)
    Q = np.c_[np.interp(t, d, P[:, 0]), np.interp(t, d, P[:, 1])]
    return Q[:-1] if closed else Q


def corners(P, w=0.55, lim=58):
    k = max(int(w / STEP), 2)
    a, b = P - np.roll(P, k, 0), np.roll(P, -k, 0) - P
    ang = np.degrees(np.abs(np.arctan2(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0], (a * b).sum(1))))
    out, n = [], len(P)
    for i in np.where(ang > lim)[0]:
        w_ = [ang[(i + j) % n] for j in range(-k, k + 1)]
        if ang[i] >= max(w_) and (not out or min((i - out[-1]) % n, (out[-1] - i) % n) > k):
            out.append(i)
    return out


def smooth_open(P, sig):
    if len(P) < 6:
        return P
    m = min(len(P) - 1, int(4 * sig / STEP))
    E = np.vstack([2 * P[0] - P[m:0:-1], P, 2 * P[-1] - P[-2 : -m - 2 : -1]])
    S = gaussian_filter1d(E, sig / STEP, axis=0, mode='nearest')[m : m + len(P)]
    S[0], S[-1] = P[0], P[-1]
    return S


def fit(P, tol, t0=None, t1=None):
    """Schneider's recursive least-squares fit."""
    n = len(P)
    un = lambda v: v / (np.linalg.norm(v) + 1e-12)
    k = min(4, n - 1)
    t0 = un(P[k] - P[0]) if t0 is None else t0
    t1 = un(P[-1 - k] - P[-1]) if t1 is None else t1
    L = np.linalg.norm(P[-1] - P[0])
    if n < 4:
        return [np.array([P[0], P[0] + t0 * L / 3, P[-1] + t1 * L / 3, P[-1]])]
    u = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
    u /= u[-1]
    best = None
    for _it in range(6):
        b0, b1, b2, b3 = (1 - u) ** 3, 3 * u * (1 - u) ** 2, 3 * u * u * (1 - u), u**3
        A1, A2 = b1[:, None] * t0, b2[:, None] * t1
        T = P - (b0 + b1)[:, None] * P[0] - (b2 + b3)[:, None] * P[-1]
        C = np.array([[(A1 * A1).sum(), (A1 * A2).sum()], [(A1 * A2).sum(), (A2 * A2).sum()]])
        X = np.array([(A1 * T).sum(), (A2 * T).sum()])
        try:
            a, b = np.linalg.solve(C, X)
        except np.linalg.LinAlgError:
            a = b = L / 3
        if a < 1e-3 * L or b < 1e-3 * L or a > 6 * L + 1 or b > 6 * L + 1:
            a = b = L / 3
        c = np.array([P[0], P[0] + t0 * a, P[-1] + t1 * b, P[-1]])
        q = b0[:, None] * c[0] + b1[:, None] * c[1] + b2[:, None] * c[2] + b3[:, None] * c[3]
        e = np.hypot(*(q - P).T)
        if best is None or e.max() < best[0]:
            best = (e.max(), c, int(e.argmax()))
        if e.max() < tol:
            break
        d1 = (
            3 * ((1 - u) ** 2)[:, None] * (c[1] - c[0])
            + 6 * (u * (1 - u))[:, None] * (c[2] - c[1])
            + 3 * (u * u)[:, None] * (c[3] - c[2])
        )
        d2 = 6 * (1 - u)[:, None] * (c[2] - 2 * c[1] + c[0]) + 6 * u[:, None] * (c[3] - 2 * c[2] + c[1])
        den = (d1 * d1).sum(1) + ((q - P) * d2).sum(1)
        u = np.clip(u - np.where(np.abs(den) > 1e-9, ((q - P) * d1).sum(1) / np.where(den == 0, 1, den), 0), 0, 1)
        if (np.diff(u) <= 0).any():
            break
    if best[0] < tol or n < 8:
        return [best[1]]
    i = min(max(best[2], 3), n - 4)
    t = un(P[min(i + 3, n - 1)] - P[max(i - 3, 0)])
    return fit(P[: i + 1], tol, t0, -t) + fit(P[i:], tol, t, t1)


def ring(R, sig=0.95, tol=0.04, fine=()):
    """fine: [(x, y, radius)] zones (face, hands) that keep small features."""
    P = resample(np.asarray(R.coords)[:-1], True)
    C = corners(P)
    n = len(P)
    if len(C) > 0:
        P = np.roll(P, -C[0], 0)
        C = [c - C[0] for c in C]
        segs = [P[np.arange(a, b + 1) % n] for a, b in zip(C, C[1:] + [n], strict=False)]
        sm = [(smooth_open(S, sig), smooth_open(S, 0.3)) for S in segs]
    else:
        np.vstack([P, P[:1]])
        g = lambda q: np.vstack([q, q[:1]])
        sm = [
            (
                g(gaussian_filter1d(P, sig / STEP, axis=0, mode='wrap')),
                g(gaussian_filter1d(P, 0.3 / STEP, axis=0, mode='wrap')),
            )
        ]
    out = []
    for A, B in sm:
        w = np.zeros(len(A))
        for x, y, r in fine:
            d = np.hypot(B[:, 0] - x, B[:, 1] - y)
            w = np.maximum(w, np.clip((r * 1.5 - d) / (r * 0.5), 0, 1))
        w = (w * w * (3 - 2 * w))[:, None]
        S = A * (1 - w) + B * w
        if len(C) == 0:
            t = S[2] - S[-3]
            t /= np.linalg.norm(t)
            out += fit(S, tol, t, -t)
        else:
            out += fit(S, tol)
    return out


def beziers(g, **k):
    ps = list(g.geoms) if hasattr(g, 'geoms') else [g]
    return [ring(r, **k) for p in ps for r in [p.exterior, *p.interiors]]


def svg_path(B, nd=2):
    f = lambda v: (
        f'{v:.{nd}f}'.rstrip('0').rstrip('.').replace('-0.', '-.').replace(' 0.', ' .') if abs(v) > 5e-3 else '0'
    )
    o = ''
    for r in B:
        o += f'M{f(r[0][0][0])} {f(-r[0][0][1])}'
        for c in r:
            o += 'C' + ' '.join(f'{f(x)} {f(-y)}' for x, y in c[1:])
        o += 'Z'
    return o
