"""Leverage points as a working seesaw, plus the current stakeholder ecosystem scene."""
p = 'js/diagrams.js'
s = open(p, encoding='utf-8').read()


def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a))
    s = s.replace(a, b)


a = s.index("  function leverage(scene) {")
b = s.index("  /* ---------------- 4. Stakeholders")
s = s[:a] + r"""  function leverage(scene) {
    // Style of the case-study original. The recurring problem sits on the left and holds that side down.
    // Each solution is added further out on the right; the further out, the more it tips the beam.
    const s = base(scene), F = [640, 868], GREY = '#555555';
    html(scene, 560, 70, 900, `<div style="display:flex;align-items:flex-start;gap:4px"><span style="font:800 170px/1 'Plus Jakarta Sans',sans-serif">L</span>
      <span style="margin-top:58px"><span style="font:400 60px/1 'Plus Jakarta Sans',sans-serif">e</span><span style="font:italic 400 76px/1 'Plus Jakarta Sans',sans-serif">verage</span><br>
      <span style="font:italic 400 38px 'Plus Jakarta Sans',sans-serif">Points</span><br>
      <span style="font:24px/1.35 Inter,sans-serif;color:${MUTED}">When can a small change<br>interrupt a recurring problem?</span></span></div>`, 't');
    const PTS = [[320, 'Reliable public<br>transport', '#2b2bff'], [475, 'Safer public<br>spaces', '#2b2bff'], [640, 'Proactive<br>assessment', '#b5a000'],
      [790, 'Verified<br>solution', '#b5a000'], [965, 'Civic participation &<br>shared ownership', '#c0158f']];
    const A0 = -12, SWING = 22, sumD = PTS.reduce((t, p) => t + p[0], 0);
    const beam = svgEl('g', {}, s);
    beam.style.transformOrigin = '0 0';
    beam.style.transition = 'transform 1.3s cubic-bezier(.3,1.35,.5,1)';
    svgEl('line', { x1: -560, y1: 0, x2: 1170, y2: 0, stroke: GREY, 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
    const upright = [];
    // the recurring problem (the target), always on
    const tg = svgEl('g', { transform: 'translate(-250,0)' }, beam);
    const tu = svgEl('g', {}, tg); upright.push(tu);
    [[66, GREY], [50, '#fff'], [36, GREY], [22, '#fff'], [16, '#4a4a4a']].forEach(([r, f]) => svgEl('circle', { cx: 0, cy: -70, r, fill: f }, tu));
    const tl = svgEl('text', { x: 0, y: -158, 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 23, fill: MUTED }, tu);
    tl.textContent = 'the recurring problem';
    PTS.forEach(([d, label, col], i) => {
      const g = svgEl('g', { transform: `translate(${d},0)`, class: 'rv', 'data-r': i + 2 }, beam);
      const u = svgEl('g', {}, g); upright.push(u);
      svgEl('line', { x1: 0, y1: -18, x2: 0, y2: -120, stroke: GREY, 'stroke-width': 2, 'stroke-dasharray': '4 5' }, u);
      svgEl('circle', { cx: 0, cy: 0, r: 12, fill: '#fff', stroke: col, 'stroke-width': 8 }, u);
      const t = svgEl('text', { x: 0, y: -170, 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 23, fill: INK }, u);
      label.split('<br>').forEach((w, k) => { const sp = svgEl('tspan', { x: 0, dy: k ? 28 : 0 }, t); sp.textContent = w; });
    });
    // brackets under the beam, as in the original
    [[0, 1, 'Parameters'], [2, 3, 'Design'], [4, 4, 'Intent']].forEach(([i, j, name]) => {
      const x0 = PTS[i][0] - 70, x1 = PTS[j][0] + 70;
      const g = svgEl('g', { class: 'rv', 'data-r': j + 2 }, beam);
      svgEl('path', { d: `M${x0},28 L${x0},40 L${x1},40 L${x1},28`, fill: 'none', stroke: '#9ca3af', 'stroke-width': 2 }, g);
      const t = svgEl('text', { x: (x0 + x1) / 2, y: 72, 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 22, fill: INK }, g);
      t.textContent = name;
    });
    // the fulcrum stays put
    svgEl('path', { d: `M${F[0]},${F[1] - 4} L${F[0] + 58},${F[1] + 82} Q${F[0] + 62},${F[1] + 92} ${F[0] + 50},${F[1] + 92} L${F[0] - 50},${F[1] + 92} Q${F[0] - 62},${F[1] + 92} ${F[0] - 58},${F[1] + 82} Z`, fill: GREY }, s);
    upright.forEach(u => { u.style.transformOrigin = '0 0'; u.style.transition = beam.style.transition; });
    scene._setLevel = lvl => {
      const n = Math.max(0, Math.min(PTS.length, (lvl >= 99 ? PTS.length + 1 : lvl) - 1));
      let a = A0; for (let k = 0; k < n; k++) a += SWING * PTS[k][0] / sumD;
      beam.style.transform = `translate(${F[0]}px,${F[1]}px) rotate(${a}deg)`;
      upright.forEach(u => u.style.transform = `rotate(${-a}deg)`);
    };
    scene._setLevel(1);
  }

""" + s[b:]

rep("      document.querySelectorAll('.rv, .lp').forEach(e => { e.classList.add('on'); e.classList.remove('gone'); });",
    "      document.querySelectorAll('.rv, .lp').forEach(e => { e.classList.add('on'); e.classList.remove('gone'); });\n      document.querySelectorAll('.scene').forEach(e => e._setLevel && e._setLevel(99));")
rep("      sc.querySelectorAll('.rv, .lp').forEach(e => {", "      if (sc._setLevel) sc._setLevel(lvl);\n      sc.querySelectorAll('.rv, .lp').forEach(e => {")
rep("'sys-leverage': original('leverage', 'Leverage points'),", "'sys-leverage': leverage, 'sys-eco': original('ecosystem', 'Current stakeholder ecosystem'),")
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()
a = 'id="sys-leverage" style="left:1700px;top:10500px;width:1800px;height:967px"'
assert h.count(a) == 1
h = h.replace(a, 'id="sys-leverage" style="left:1700px;top:10500px;width:1800px;height:1000px"')
a = '<section class="scene diag" id="sys-intervene"'
assert h.count(a) == 1
h = h.replace(a, '<section class="scene diag" id="sys-eco" style="left:3800px;top:10620px;width:1800px;height:1602px" aria-label="Current stakeholder ecosystem"></section>\n  ' + a)
i = h.index("  {t:'Where a small change helps'")
j = h.index('\n', i) + 1
h = h[:i] + """  {t:'Leverage points: the problem', els:['sys-leverage'], reveal:1, n:'A seesaw. The recurring problem sits on the left and holds that side down. Leverage points are where a small push moves the most.'},
  {t:'Leverage: reliable public transport', els:['sys-leverage'], reveal:2, n:'Closest to the pivot, so the smallest shift. A parameter: it changes numbers, not the system.'},
  {t:'Leverage: safer public spaces', els:['sys-leverage'], reveal:3, n:'Another parameter. The beam moves a little more.'},
  {t:'Leverage: proactive assessment', els:['sys-leverage'], reveal:4, n:'Design: changing how problems are found, not just how they are fixed.'},
  {t:'Leverage: verified solution', els:['sys-leverage'], reveal:5, n:'Design: a fix only counts when citizens can confirm it.'},
  {t:'Leverage: civic participation & shared ownership', els:['sys-leverage'], reveal:6, n:'Intent: the furthest from the pivot, so it moves the system most. When people share ownership of their streets, the seesaw tips the other way. This is where Sajag aims.'},
""" + h[j:]
a = "  {t:'Where Sajag intervenes', els:['sys-intervene'], n:"
assert h.count(a) == 1
h = h.replace(a, "  {t:'Current stakeholder ecosystem', els:['sys-eco'], n:'Today, people reach seven groups through counters, portals, helplines and separate apps. Every line is a different channel to learn.'},\n" + a)
open(p, 'w', encoding='utf-8').write(h)
print('ok')
