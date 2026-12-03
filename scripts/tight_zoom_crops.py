"""Zoom cards that lift out one rounded element (a button, a field, a card) are cropped to the
element itself, with its own rounded corners: no white margin around it."""
import re, math
import numpy as np
from PIL import Image

p = 'js/tracks.js'
s = open(p, encoding='utf-8').read()
num = r'(-?\d*\.?\d+)'
img_re = re.compile(r'\[\s*["\']((?:app/)?[\w-]+)["\']\s*,\s*\d+\s*,\s*\d+\s*,')
z_re = re.compile(r'\[\s*' + r'\s*,\s*'.join([num] * 4) + r'\s*,\s*(["\'])')
imgs = [(m.start(), m.group(1)) for m in img_re.finditer(s)]

edits = []
for m in z_re.finditer(s):
    im = [n for q, n in imgs if q < m.start()][-1]
    x0, y0, x1, y1 = map(float, m.groups()[:4])
    # already cropped to its element (a corner radius follows the note): leave it
    qq, kk = m.group(5), m.end()
    while not (s[kk] == qq and s[kk - 1] != chr(92)):
        kk += 1
    if re.match(r'\s*,\s*\d+\s*\]', s[kk + 1:kk + 12]):
        continue
    I = np.asarray(Image.open(f"images/{im.replace('app/', 'app/hi/')}.jpg").convert('RGB')).astype(int)
    H, W, _ = I.shape
    X0, Y0, X1, Y1 = int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)
    R = I[Y0:Y1, X0:X1]
    border = np.concatenate([R[0], R[-1], R[:, 0], R[:, -1]])
    bg = np.median(border, axis=0)
    if (np.abs(border - bg).max(axis=1) < 14).mean() < .9:
        continue                                   # the element already fills the crop
    diff = np.abs(R - bg).max(axis=2) > 6         # faint outlines and soft shadows count as the edge
    ys, xs = np.where(diff)                        # everything drawn: the crop never cuts content
    bx0, by0, bx1, by1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    def inset(y):   # how far in from the left the shape's edge starts on row y (first run of 6 px)
        run = np.convolve(diff[y, bx0:bx1].astype(int), np.ones(6, int), 'valid')
        w = np.where(run == 6)[0]
        return w.min() if len(w) else 999
    rt, rb = inset(by0 + 1), inset(by1 - 2)
    if rt >= 90 or rb >= 90:
        continue                                   # loose text, not one rounded shape: keep it as it was
    r = (rt + rb) / 2
    rad = round(r + math.sqrt(r))                  # the corner radius, in hi-res pixels
    nb = [round((X0 + bx0) / W, 4), round((Y0 + by0) / H, 4), round((X0 + bx1) / W, 4), round((Y0 + by1) / H, 4)]
    # the note string ends at the next unescaped matching quote
    qch, k = m.group(5), m.end()
    while not (s[k] == qch and s[k - 1] != chr(92)):
        k += 1
    edits.append((m.start(), k + 1, nb, rad, s[m.end() - 1:k + 1]))

for a, b, nb, rad, note in reversed(edits):
    s = s[:a] + f'[{nb[0]}, {nb[1]}, {nb[2]}, {nb[3]}, {note}, {rad}' + s[b:]

# render: a tight card takes the element's own corners, with no dashed frame or white margin
old = """      const cards = zooms.map(([x0, y0, x1, y1, note]) => {"""
if s.count(old) == 0:
    open(p, 'w', encoding='utf-8').write(s); print(len(edits), 'cards cropped to their element'); raise SystemExit
assert s.count(old) == 1
s = s.replace(old, """      const cards = zooms.map(([x0, y0, x1, y1, note, rad]) => {""")
old = """        return { x0, y0, x1, y1, note, cw, ch };"""
assert s.count(old) == 1
s = s.replace(old, """        return { x0, y0, x1, y1, note, cw, ch, rad: rad ? rad * cw / ((x1 - x0) * HI.w) : 0 };""")
old = """overflow:hidden;border-radius:14px;border:1.5px dashed ${t.col};box-shadow:0 12px 24px -6px rgba(16,24,40,.18);background:#fff">"""
assert s.count(old) == 1
s = s.replace(old, """overflow:hidden;${c.rad ? `border-radius:${c.rad.toFixed(1)}px` : `border-radius:14px;background:#fff`};box-shadow:0 12px 24px -6px rgba(16,24,40,.18)">""")
open(p, 'w', encoding='utf-8').write(s)
print(len(edits), 'cards cropped to their element')
