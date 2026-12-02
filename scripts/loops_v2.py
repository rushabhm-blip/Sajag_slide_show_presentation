"""Rebuild the Vicious Loops scene: five loops in a row, then each loop's actual cycle drawn large."""
p = 'js/diagrams.js'
s = open(p, encoding='utf-8').read()
a = s.index("  /* ---------------- 7. Vicious loops (live) ---------------- */")
b = s.index("  const builders = {")
new = r"""  /* ---------------- 7. Vicious loops: the five loops, then each loop's actual cycle ---------------- */
  // Cycles read off the case study's isometric loops map, in arrow order.
  const LOOPS = [
    ['loop-waste', 'Waste accumulation', 'Uncollected waste normalizes neglect and encourages littering.', C.green,
      ['Lower usage', 'Perceived neglect', 'Visible litter', 'Waste accumulation', 'Increased littering', 'Reduced responsibility']],
    ['loop-data', 'Data blind spots', 'Missing reports overlook neighborhoods, widening gaps in services.', C.red,
      ['Outdated information', 'Missing reports', 'Incomplete data', 'Misallocated resources', 'Unresolved needs', 'Lower trust']],
    ['loop-report', 'Reporting distrust', 'Unresolved complaints discourage reporting, letting problems grow.', C.blue,
      ['Unresolved issue', 'Lower trust', 'Less reporting', 'Reduced visibility', 'Weaker prioritization']],
    ['loop-unsafe', 'Unsafe streets', 'Feeling unsafe drives people away, isolating others.', C.olive,
      ['Reduced visibility', 'Perceived danger', 'Street avoidance', 'Lower footfall', 'Weaker formal oversight', 'Greater vulnerability']],
    ['loop-traffic', 'Traffic congestion', 'Unreliable buses push commuters to private vehicles, worsening congestion.', C.pink,
      ['Traffic congestion', 'Bus delays', 'Unreliable commute', 'Car dependence', 'More vehicles']],
  ];
  function loops(scene) {
    const s = base(scene), W = scene.offsetWidth;
    html(scene, 0, 0, W, `<div style="text-align:center"><h2 style="font-size:66px;position:static">The Vicious <em>Loops</em></h2>
      <div style="font:24px Inter,sans-serif;color:${MUTED};margin-top:6px">Identifying the vicious reinforcing loops in the system.</div></div>`, 't');
    LOOPS.forEach(([img, t, desc, col, nodes], i) => {
      // ---- the row of five: each lights up on its step and stays on
      const cx = 280 + i * 360, cy = 250, r = 78;
      const lg = svgEl('g', { class: 'lp', 'data-r': i + 1 }, s);
      const box = document.createElement('div'); box.className = 'lp'; box.dataset.r = i + 1;
      box.style.cssText = 'position:absolute;left:0;top:0'; scene.appendChild(box);
      const g = svgEl('g', { class: 'spin' }, lg);
      g.style.transformOrigin = `${cx}px ${cy}px`;
      const a0 = -80 * Math.PI / 180, a1 = 250 * Math.PI / 180;
      const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
      path(g, `M${p0[0]},${p0[1]} A${r},${r} 0 1 1 ${p1[0]},${p1[1]}`, { color: col, w: 5, dash: '2 10', dur: .8, delay: .1 });
      svgEl('polygon', { points: `${p1[0]},${p1[1] - 12} ${p1[0] + 14},${p1[1] + 5} ${p1[0] - 9},${p1[1] + 9}`, fill: col, class: 'pop' }, g).style.setProperty('--dl', '.8s');
      svgEl('circle', { cx, cy, r: r - 16, fill: col, 'fill-opacity': .1, class: 'pop' }, lg);
      html(box, cx - 44, cy - 44, 88, `<img src="images/site/${img}.png" alt="" style="width:88px;height:88px;object-fit:contain;display:block">`, 't pop', .2);
      html(box, cx - 150, cy + r + 18, 300, `<div style="text-align:center;font:700 24px 'Plus Jakarta Sans',sans-serif">${t}</div>`, 't pop', .3);

      // ---- the big cycle for this loop, shown only while it is the current step
      const st = svgEl('g', { class: 'lp', 'data-r': i + 1, 'data-hide': i + 2 }, s);
      const sbox = document.createElement('div'); sbox.className = 'lp'; sbox.dataset.r = i + 1; sbox.dataset.hide = i + 2;
      sbox.style.cssText = 'position:absolute;left:0;top:0'; scene.appendChild(sbox);
      const X = 1020, Y = 735, R = 205, n = nodes.length;
      svgEl('circle', { cx: X, cy: Y, r: R - 40, fill: col, 'fill-opacity': .07, class: 'pop' }, st);
      // ring segments, with an arrowhead before each next step
      for (let k = 0; k < n; k++) {
        const t0 = (-90 + k * 360 / n + 9) * Math.PI / 180, t1 = (-90 + (k + 1) * 360 / n - 9) * Math.PI / 180;
        const q0 = [X + R * Math.cos(t0), Y + R * Math.sin(t0)], q1 = [X + R * Math.cos(t1), Y + R * Math.sin(t1)];
        const dl = .35 + k * .32;
        path(st, `M${q0[0]},${q0[1]} A${R},${R} 0 0 1 ${q1[0]},${q1[1]}`, { color: col, w: 4, dash: '2 9', dur: .3, delay: dl + .1 });
        const tang = t1 + Math.PI / 2, ax = q1[0], ay = q1[1];
        const hp = (dx, dy) => `${ax + dx * Math.cos(tang) - dy * Math.sin(tang)},${ay + dx * Math.sin(tang) + dy * Math.cos(tang)}`;
        svgEl('polygon', { points: `${hp(8, 0)} ${hp(-8, -8)} ${hp(-8, 8)}`, fill: col, class: 'pop' }, st).style.setProperty('--dl', (dl + .4) + 's');
      }
      nodes.forEach((label, k) => {
        const th = (-90 + k * 360 / n) * Math.PI / 180, nx = X + R * Math.cos(th), ny = Y + R * Math.sin(th);
        const dl = .3 + k * .32;
        dot(st, nx, ny, 12, col, dl);
        const lx = X + (R + 34) * Math.cos(th), ly = Y + (R + 34) * Math.sin(th);
        const right = Math.cos(th) > 0.25, left = Math.cos(th) < -0.25;
        const w = 280, x = right ? lx : left ? lx - w : lx - w / 2;
        const y = ly - (Math.sin(th) < -0.5 ? 40 : Math.sin(th) > 0.5 ? 0 : 18);
        const align = right ? 'left' : left ? 'right' : 'center';
        const weight = (label === t || k === 0) ? 700 : 500;
        html(sbox, x, y, w, `<div style="text-align:${align};font:${weight} 26px/1.2 Inter,sans-serif;color:${INK}">${label}</div>`, 't pop', dl + .05);
      });
      html(sbox, X - 90, Y - 92, 180, `<img src="images/site/${img}.png" alt="" style="width:120px;height:120px;object-fit:contain;display:block;margin:0 auto">
        <div style="text-align:center;font:700 22px 'Plus Jakarta Sans',sans-serif;color:${col};margin-top:6px">${t}</div>`, 't pop', .1);
      html(sbox, 110, 600, 420, `<div style="font:italic 400 30px/1.35 'Plus Jakarta Sans',sans-serif;color:${INK}">${desc}</div>
        <div style="font:20px/1.4 Inter,sans-serif;color:${MUTED};margin-top:18px">A reinforcing loop: each step makes the next more likely, until the first step comes round again.</div>`, 't pop', .2);
    });
  }

"""
s = s[:a] + new + s[b:]
old_css = "  .lp.on .spin{animation:loopspin 14s linear var(--dl,0s) infinite}"
assert s.count(old_css) == 1
s = s.replace(old_css, old_css + "\n  .lp{transition:opacity .45s}\n  .lp.gone{opacity:0;pointer-events:none}")
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()
a = 'id="sys-loops-live" style="left:-2400px;top:9200px;width:2000px;height:900px"'
assert h.count(a) == 1
h = h.replace(a, 'id="sys-loops-live" style="left:-2400px;top:9200px;width:2000px;height:1040px"')
open(p, 'w', encoding='utf-8').write(h)
print('ok')
