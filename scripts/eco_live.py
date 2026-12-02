"""Live ecosystem: the seven bubbles from 'Current stakeholder ecosystem' glide into 'Where does SAJAG intervene?'."""
p = 'js/diagrams.js'
s = open(p, encoding='utf-8').read()
a = s.index("  window.DG = {")
s = s[:a] + r"""  /* ---------------- Stakeholders: current ecosystem → where Sajag intervenes (positions from the originals) ---------------- */
  function ecosystem(scene) {
    const K = scene.offsetWidth / 921, Y1 = 2590, Y2 = 3351;
    const BLUE = '#0656F4', s = base(scene);
    // id: [cx, cy, r] in the case-study SVG, before (ecosystem) and after (intervene)
    const N = {
      '01': [[136, 3066, 96], [162, 3834, 96], 'People & communities', 'residents, commuters<br>visitors, vendors<br>community groups'],
      '02': [[381, 3104, 62], [447, 3842, 83], 'Existing channels', 'counters, portals<br>Helplines, separate apps'],
      '03': [[616, 2888, 76], [689, 3790, 61], 'Civic departments', 'Ward offices, sanitation<br>Roads, grievance team'],
      '04': [[346, 2871, 78], [613, 3683, 63], 'Mobility & amenities', 'Buses, metro, parking<br>Public facilities'],
      '05': [[284, 3288, 58], [689, 3912, 52], 'Safety & emergency', 'Police, fire, ambulance'],
      '06': [[580, 3271, 57], [605, 3987, 52], 'Payment & access', 'Tickets, passes<br>Banks, merchants'],
      '07': [[807, 3088, 64], [815, 3657, 57], 'Governance & oversight', 'Leaders, regulators<br>Funders, auditors'],
    };
    const at = (id, st) => { const [cx, cy, r] = N[id][st]; return [cx * K, (cy - (st ? Y2 : Y1)) * K, r * K]; };
    const titles = html(scene, 0, 0, scene.offsetWidth, `<div style="text-align:center;position:relative;height:150px">
      <div class="eco-t1" style="position:absolute;inset:0;transition:opacity .6s"><div style="font:800 56px/1.05 'Plus Jakarta Sans',sans-serif">Current stakeholder</div><div style="font:italic 400 52px 'Plus Jakarta Sans',sans-serif">ecosystem</div></div>
      <div class="eco-t2" style="position:absolute;inset:0;opacity:0;transition:opacity .6s"><div style="font:800 56px/1.05 'Plus Jakarta Sans',sans-serif">Where does SAJAG</div><div style="font:italic 400 52px 'Plus Jakarta Sans',sans-serif">intervene?</div></div></div>`, 't');

    function link(g, a, b, label, st, curve) {
      const [x1, y1, r1] = at(a, st), [x2, y2, r2] = at(b, st), an = Math.atan2(y2 - y1, x2 - x1);
      const p1 = [x1 + Math.cos(an) * (r1 + 8), y1 + Math.sin(an) * (r1 + 8)], p2 = [x2 - Math.cos(an) * (r2 + 8), y2 - Math.sin(an) * (r2 + 8)];
      const d = curve ? `M${p1[0]},${p1[1]} Q${(p1[0] + p2[0]) / 2},${Math.max(p1[1], p2[1]) + curve} ${p2[0]},${p2[1]}` : `M${p1[0]},${p1[1]} L${p2[0]},${p2[1]}`;
      svgEl('path', { d, fill: 'none', stroke: st ? '#64748b' : '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round' }, g);
      [[p1, an + Math.PI], [p2, an]].forEach(([p, aa]) => {
        const h = (u, v) => `${p[0] + u * Math.cos(aa) - v * Math.sin(aa)},${p[1] + u * Math.sin(aa) + v * Math.cos(aa)}`;
        svgEl('polyline', { points: `${h(-10, -7)} ${h(0, 0)} ${h(-10, 7)}`, fill: 'none', stroke: '#64748b', 'stroke-width': 2.5 }, g);
      });
      if (label) {
        let mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2; if (curve) my = Math.max(p1[1], p2[1]) + curve / 2;
        let deg = an * 180 / Math.PI; if (deg > 90) deg -= 180; if (deg < -90) deg += 180; if (curve) deg = -8;
        const t = svgEl('text', { x: mx, y: my - 9, 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 19, fill: '#334155', transform: `rotate(${deg} ${mx} ${my})` }, g);
        t.textContent = label;
      }
    }
    const before = svgEl('g', { class: 'rv', 'data-r': 1, 'data-hide': 2 }, s);
    [['01', '04', 'Travel & facility use'], ['04', '03', 'Maintenance & access'], ['01', '02', 'Requests & updates'], ['04', '02', 'Service information'],
     ['03', '02', 'Complaints & status'], ['03', '07', 'Funding & review'], ['02', '05', 'Incident details'], ['03', '05', 'Hazards & restoration'],
     ['04', '06', 'Tickets & fares'], ['02', '06', 'Payment confirmation'], ['06', '07', 'Rules & oversight'], ['01', '05', 'Help & response']]
      .forEach(([a, b, l]) => link(before, a, b, l, 0));
    link(before, '05', '07', 'Response standards', 0, 190);
    const after = svgEl('g', { class: 'rv eco-after', 'data-r': 2 }, s);
    [['02', '04', 'Routes & availability'], ['02', '03', 'Reports & resolution updates'], ['02', '05', 'Assistance request & acknowledgement'], ['02', '06', 'Bookings & payment status']]
      .forEach(([a, b, l]) => link(after, a, b, l, 1));
    const [ax, ay, ar] = at('01', 1), [bx, by, br] = at('02', 1);
    [[-14, 'Needs, requests, actions', 1], [16, 'Information, confirmation, progress', -1]].forEach(([dy, l, dir]) => {
      const x1 = ax + ar + 8, x2 = bx - br - 8, y = ay + dy;
      svgEl('path', { d: `M${x1},${y} L${x2},${y}`, stroke: '#0f172a', 'stroke-width': 2 }, after);
      const tip = dir > 0 ? x2 : x1;
      svgEl('polygon', { points: `${tip},${y} ${tip - 12 * dir},${y - 6} ${tip - 12 * dir},${y + 6}`, fill: '#0f172a' }, after);
      const t = svgEl('text', { x: (x1 + x2) / 2, y: y + (dy < 0 ? -10 : 24), 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 18, fill: '#334155' }, after);
      t.textContent = l;
    });
    // oversight: 07 watches over the services
    const [gx, gy, gr] = at('07', 1), [c3x] = at('03', 1);
    const rx = gx + 10;
    svgEl('path', { d: ['04', '03', '05', '06'].map(id => { const [x, y, r] = at(id, 1); return `M${x + r + 6},${y} L${rx},${y}`; }).join(' ') + ` M${rx},${at('04', 1)[1]} L${rx},${at('06', 1)[1]} M${rx},${gy + gr + 6} L${rx},${at('04', 1)[1]}`,
      fill: 'none', stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '2 6' }, after);
    // the bubbles: html circles that move between the two layouts
    const nodes = {};
    Object.entries(N).forEach(([id, [, , name, sub]]) => {
      const d = document.createElement('div');
      d.className = 'eco-node';
      d.innerHTML = `<div class="eco-in"><b class="eco-num">${id}</b><div class="eco-name">${name}</div><div class="eco-sub">${sub}</div></div>`;
      scene.appendChild(d); nodes[id] = d;
    });
    const hub = nodes['02'];
    hub.insertAdjacentHTML('beforeend', `<div class="eco-in eco-hub"><b class="eco-num">02</b><div class="eco-name">SAJAG</div><div class="eco-sub">Connect, Coordinate, Inform</div></div>`);
    scene._setLevel = lvl => {
      const st = lvl >= 2 ? 1 : 0;
      Object.keys(N).forEach(id => {
        const [x, y, r] = at(id, st), d = nodes[id];
        Object.assign(d.style, { left: x - r + 'px', top: y - r + 'px', width: 2 * r + 'px', height: 2 * r + 'px', fontSize: (r / 60) + 'px' });
      });
      scene.classList.toggle('eco-on', !!st);
    };
    scene._setLevel(1);
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
    .eco-node{position:absolute;border:2.5px solid #0f172a;border-radius:50%;background:#fff;transition:left 1.1s cubic-bezier(.65,0,.35,1),top 1.1s cubic-bezier(.65,0,.35,1),width 1.1s cubic-bezier(.65,0,.35,1),height 1.1s cubic-bezier(.65,0,.35,1),font-size 1.1s,border-color .6s .5s;z-index:2}
    .eco-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 8%;transition:opacity .5s .4s}
    .eco-num{font:700 3.1em/1 'Plus Jakarta Sans',sans-serif}
    .eco-name{font:700 1.35em/1.2 'Plus Jakarta Sans',sans-serif;margin:.35em 0 .3em}
    .eco-sub{font:1.15em/1.45 Inter,sans-serif;color:#334155}
    .eco-hub{opacity:0;color:#0656F4}.eco-hub .eco-sub{color:#0656F4}
    .eco-on .eco-node:nth-of-type(n){}
    .eco-on .eco-hub{opacity:1}
    .eco-on .eco-hub-host > .eco-in:first-child{opacity:0}
    .eco-on .eco-t1{opacity:0}.eco-on .eco-t2{opacity:1}
    .eco-after.on{transition-delay:.9s}
  </style>`);

""" + s[a:]
s = s.replace("'sys-eco': original('ecosystem', 'Current stakeholder ecosystem'),", "'sys-eco': ecosystem,")
# mark the hub host after build
s = s.replace("    const hub = nodes['02'];", "    const hub = nodes['02']; hub.classList.add('eco-hub-host');")
s = s.replace("    .eco-on .eco-hub-host > .eco-in:first-child{opacity:0}", "    .eco-on .eco-hub-host > .eco-in:first-child{opacity:0}\n    .eco-on .eco-hub-host{border-color:#0656F4}")
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()
a = "  {t:'Current stakeholder ecosystem', els:['sys-eco'], n:"
assert h.count(a) == 1
h = h.replace(a, "  {t:'Current stakeholder ecosystem', els:['sys-eco'], reveal:1, n:")
a = "  {t:'Where Sajag intervenes', els:['sys-intervene'], n:"
assert h.count(a) == 1
h = h.replace(a, "  {t:'Where Sajag intervenes', els:['sys-eco'], reveal:2, n:")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
