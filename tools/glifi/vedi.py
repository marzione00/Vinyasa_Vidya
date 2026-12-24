"""Contact sheet of some poses: python3 vedi.py out.png key key ... (or @module for a whole file)."""

import sys
import cairosvg
from outline import beziers, svg_path
import pose as C


def cell(k, W):
    b, o, far = C.POSES[k][1]()
    N, B = C.disegno(b, o, far)
    al = N if B is None or B.is_empty else N.union(B)
    x0, y0, x1, y1 = al.bounds
    miss = {a: round(v[2], 1) for a, v in b.report.items() if v[2] > 2}
    big = x1 - x0 > 121 or y1 - y0 > 123
    if miss or y0 < -1.2 and not b.el or y0 > 2 or big:
        print(k, f'y0 {y0:.1f} w {x1 - x0:.0f} h {y1 - y0:.0f}', miss)
    cx = (x0 + x1) / 2
    g = 0 if b.el == 0 else y0
    max(70, y1 - g + 6)
    s = (
        f'<line x1="{cx - 50}" x2="{cx + 50}" y1="{-g + 0.5}" y2="{-g + 0.5}" stroke="#d9c6bc"/>'
        + (
            f'<path d="{svg_path(beziers(B, fine=b.fine()))}" fill="#c49c8c"/>'
            if B is not None and not B.is_empty
            else ''
        )
        + f'<path d="{svg_path(beziers(N, fine=b.fine()))}" fill="#7a3e2a"/>'
    )
    return f'<svg x="%d" y="%d" width="{W}" height="{W}" viewBox="{cx - 57} {-g - 108} 114 118"><g>{s}</g><text x="{cx - 55}" y="{-g + 8}" font-size="7">{k[:30]}</text></svg>'


if __name__ == '__main__':
    ks = [
        k
        for a in sys.argv[2:]
        for k in ([k for k, v in C.POSES.items() if v[1].__module__ == a[1:]] if a[0] == '@' else [a])
    ]
    n = min(9, len(ks)) if len(ks) > 6 else max(1, len(ks))
    W = 1980 // n if len(ks) > 6 else 640
    s = ''.join(cell(k, W) % (i % n * W, i // n * W) for i, k in enumerate(ks))
    H = -(-len(ks) // n) * W
    cairosvg.svg2png(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{n * W}" height="{H}"><rect width="100%" height="100%" fill="#fff"/>{s}</svg>'.encode(),
        write_to=sys.argv[1],
    )
