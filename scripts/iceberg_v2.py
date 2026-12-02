"""Redraw 'Beneath the events' as an actual iceberg: small tip above the waterline, large mass below."""
p = 'js/diagrams.js'
s = open(p, encoding='utf-8').read()
a = s.index("  /* ---------------- 2. Iceberg")
b = s.index("  /* ---------------- 3. Leverage points")
new = r"""  /* ---------------- 2. Iceberg (revealed layer by layer) ---------------- */
  function iceberg(scene) {
    const s = base(scene), WL = 330, AX = 560;
    html(scene, 60, 0, 1200, `<h2 style="font-size:66px;position:static">Beneath the <em>events</em></h2>`, 't');
    const defs = svgEl('defs', {}, s);
    const g1 = svgEl('linearGradient', { id: 'icesea', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    svgEl('stop', { offset: '0', 'stop-color': '#e8f1fd' }, g1); svgEl('stop', { offset: '1', 'stop-color': '#d3e3f8' }, g1);
    // the sea below the waterline
    svgEl('rect', { x: 0, y: WL, width: scene.offsetWidth, height: scene.offsetHeight - WL, fill: 'url(#icesea)' }, s);
    // iceberg: a small tip, and most of it under water
    const ICE = '330,330 410,214 455,232 530,118 600,204 650,178 770,330 905,430 1045,575 1085,770 1000,950 790,1035 450,1045 205,975 130,800 150,600 215,440';
    svgEl('clipPath', { id: 'iceclip' }, defs).appendChild(svgEl('polygon', { points: ICE }));
    svgEl('polygon', { points: ICE, fill: '#ffffff', 'fill-opacity': .92 }, s);
    const L = [
      { n: 'Events', q: 'what do we see?', col: C.red, y0: 110, y1: WL, cy: 250,
        tags: ['Uncollected garbage', 'Delayed buses', 'Unresolved complaints', 'Unsafe streets'] },
      { n: 'Patterns', q: 'what keeps repeating?', col: C.blue, y0: WL, y1: 520, cy: 425,
        tags: ['Recurring waste buildup', 'Declining reporting', 'Growing car dependence', 'Public-space avoidance'] },
      { n: 'System structures', q: 'what sustains the patterns?', col: C.olive, y0: 520, y1: 770, cy: 645,
        tags: ['Fragmented departments', 'Outdated information', 'Missing status updates', 'Unclear responsibility', 'Reactive maintenance', 'Unequal service access'] },
      { n: 'Mental models', q: 'what belief underpins them?', col: C.pink, y0: 770, y1: 1050, cy: 905,
        tags: ['"Nothing will change"', '"No complaints, no problem"', '"Someone else\'s responsibility"', '"Cars are more reliable"'] },
    ];
    let px = AX, py = 118;
    L.forEach((l, i) => {
      const g = svgEl('g', { class: 'rv', 'data-r': i + 1 }, s);
      // tint this layer of the ice
      svgEl('rect', { x: 0, y: l.y0, width: 1200, height: l.y1 - l.y0, fill: l.col, 'fill-opacity': .1, 'clip-path': 'url(#iceclip)' }, g);
      // the coloured line descending through the layer
      const ny = Math.min(l.y1, 1040), mx = AX + (i % 2 ? -26 : 26);
      svgEl('polyline', { points: `${px},${py} ${mx},${(py + ny) / 2} ${AX},${ny}`, fill: 'none', stroke: l.col, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
      px = AX; py = ny;
      svgEl('circle', { cx: AX, cy: l.cy, r: 12, fill: '#fff', stroke: l.col, 'stroke-width': 5 }, g);
      // dotted leader from the ice to this layer's tags
      svgEl('line', { x1: AX + 16, y1: l.cy, x2: 1100, y2: l.cy, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '2 7' }, g);
      const lx = i === 0 ? 110 : 250, ly = i === 0 ? l.cy - 40 : l.cy - 30;
      const lab = html(scene, lx, ly, 280, `<div style="font:700 32px/1.1 'Plus Jakarta Sans',sans-serif">${l.n}</div><div style="font:20px Inter,sans-serif;color:${MUTED}">${l.q}</div>`, 't rv');
      lab.dataset.r = i + 1;
      const rows = Math.ceil(l.tags.length / 2), top = l.cy - (rows * 58 - 12) / 2;
      l.tags.forEach((t, k) => {
        const p = html(scene, 1120 + (k % 2) * 335, top + Math.floor(k / 2) * 58, 0, t, 'dtag rv');
        p.dataset.r = i + 1; p.style.transitionDelay = (0.25 + k * 0.1) + 's';
        p.style.borderColor = l.col;
      });
    });
    // iceberg outline and waterline on top
    svgEl('polygon', { points: ICE, fill: 'none', stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '4 7', 'stroke-linecap': 'round' }, s);
    let w = `M0,${WL}`;
    for (let x = 0; x < scene.offsetWidth; x += 120) w += ` q30,-14 60,0 t60,0`;
    svgEl('path', { d: w, fill: 'none', stroke: '#3e63dd', 'stroke-width': 2.5, 'stroke-opacity': .6 }, s);
    const t = svgEl('text', { x: scene.offsetWidth - 20, y: WL - 16, 'text-anchor': 'end', 'font-family': 'Inter,sans-serif', 'font-size': 19, fill: MUTED }, s);
    t.textContent = 'the waterline: below it, what we do not see';
  }

"""
s = s[:a] + new + s[b:]
s = s.replace(".diag .dtag{position:absolute;border:1.5px solid ${INK};border-radius:22px;background:#fff;padding:7px 18px;font:500 21px Inter,sans-serif;white-space:nowrap}",
              ".diag .dtag{position:absolute;border:1.5px solid ${INK};border-radius:22px;background:#fff;padding:7px 16px;font:500 20px Inter,sans-serif;white-space:nowrap}")
open(p, 'w', encoding='utf-8').write(s)
print('ok')
