"""Problem 03: the website's 'touch and drag' marking interaction, shown after the marking screens.
The three phones appear one by one; then the hold pulses and the circle grows along the drag, on loop."""
p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
a = "  /* ---- Nearby Help: the radial call, drawn live ---- */"
assert s.count(a) == 1
new = r"""  /* ---- marking an area: hold, then drag (the case study's interaction, animated) ---- */
  sc = nsec('mark-drag', 2300, 1800, 1000, 'Marking an unsafe area: hold, then drag');
  html(sc, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">Problem 03 · marking an area</div>
    <div style="font:800 58px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">Hold to set how bad, <em style="font-weight:400">drag to set how far</em></div>`, 't');
  { const K = 1700 / 1460, TOPY = 190;   // the illustration is 1460 x 660; shown 1700 wide
    // three panels of the same image, each popping in on its own
    [[0, 560], [560, 1110], [1110, 1460]].forEach(([x0, x1], i) => html(sc, 50 + x0 * K, TOPY, (x1 - x0) * K,
      `<div style="width:${(x1 - x0) * K}px;height:${660 * K}px;overflow:hidden"><img src="images/site/safety-hold-steps.jpg" alt="" style="display:block;width:1700px;max-width:none;margin-left:${-x0 * K}px"></div>`, 't pop', .3 + i * .7));
    // the gestures, on loop: hold pulses (phone 2), the circle grows along the drag (phone 3)
    const at = (x, y) => [50 + x * K, TOPY + y * K];
    const [hx, hy] = at(733, 405), [dx, dy] = at(1277, 400);
    html(sc, hx - 60, hy - 60, 120, `<div class="md-hold"></div>`, 't pop', 1.2);
    html(sc, dx - 60, dy - 60, 120, `<div class="md-drag"></div>`, 't pop', 1.9);
    html(sc, 50, TOPY + 660 * K + 26, 1700, `<div style="display:grid;grid-template-columns:${560 * K}px ${550 * K}px 1fr;font:500 20px/1.4 Inter,sans-serif;color:#53616C">
      <div>A deliberate mode, so nothing is marked by accident.</div>
      <div>The longer you hold, the more serious: yellow, then orange, then red.</div>
      <div>Drag out to cover the stretch that feels unsafe.</div></div>`, 't pop', 2.4);
  }

"""
s = s.replace(a, new + a)
# keyframes for the two gestures
b = "  window.extraScenes = true;"
assert s.count(b) == 1
s = s.replace(b, r"""  { const st = document.createElement('style');
    st.textContent = `
    .md-hold,.md-drag{position:relative;width:120px;height:120px}
    .md-hold::before,.md-hold::after{content:'';position:absolute;inset:30px;border-radius:50%;border:4px solid #f59e0b;animation:mdHold 1.8s ease-out infinite}
    .md-hold::after{animation-delay:.9s}
    @keyframes mdHold{0%{transform:scale(.6);opacity:.9;border-color:#facc15}60%{border-color:#f97316}100%{transform:scale(1.8);opacity:0;border-color:#ef4444}}
    .md-drag::before{content:'';position:absolute;left:50%;top:50%;width:100px;height:100px;margin:-50px 0 0 -50px;border-radius:50%;
      border:4px dashed #ea580c;background:rgba(249,115,22,.12);animation:mdDrag 2.6s ease-in-out infinite}
    @keyframes mdDrag{0%{transform:scale(.25);opacity:0}15%{opacity:1}70%{transform:scale(1.25);opacity:1}100%{transform:scale(1.25);opacity:0}}
    .static .md-hold::before,.static .md-hold::after,.static .md-drag::before{animation:none}`;
    document.head.appendChild(st); }
""" + b)
open(p, 'w', encoding='utf-8').write(s)

p = 'js/tracks.js'
t = open(p, encoding='utf-8').read()
a = """      steps.push({ t: `Problem ${t.n}: the screens (${k + 1}–${Math.min(total, k + 2)} of ${total + (t.next ? t.next.length : 0)})`, els: [sc.id], n: 'Walk through these screens in order; each one appears as you talk.' });
"""
assert t.count(a) == 1
t = t.replace(a, a + """      if (t.screens.slice(k, k + 2).some(it => it[0] === 'app/safety-mark-start'))   // the gesture itself, from the case study
        steps.push({ t: 'Marking an area: hold, then drag', els: ['mark-drag'], n: 'The marking gesture, as in the case study. 1: enter marking mode deliberately. 2: hold, and the longer you hold the more serious it is, yellow to orange to red. 3: drag out to cover how far the concern extends.' });
""")
open(p, 'w', encoding='utf-8').write(t)
print('ok')
