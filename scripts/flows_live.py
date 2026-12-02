"""Replace flowchart images with live vector flowcharts, and track screens with real prototype captures."""
p = 'js/tracks.js'
s = open(p, encoding='utf-8').read()


def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---- flowchart data (from the case study's user-flow diagrams) ----
rep("      flow: ['flow-transit', 1140, 660, 'Transit, simplified', 'Plan → choose → pay → travel'],",
"""      flowDef: { name: 'Transit', title: 'Transit, <em style="font-weight:400">simplified</em>', sub: 'Plan → choose → pay → travel, with one ticket',
        nodes: [['open',165,330,'Open Transit','Home · Explore · Voice','s'], ['set',455,330,'Set city + trip','From · To · GPS · map'],
          ['dist',745,330,'Distance?','nearby or a city trip','q'], ['routes',1035,330,'City routes','Metro + feeder · bus · auto'],
          ['compare',1325,330,'Compare & choose','Time · fare · crowding'], ['pay',1615,330,'Passengers + pay','Smart wallet'],
          ['amen',745,570,'Find amenities','Nearby · navigate'], ['existing',1325,570,'Existing ticket','City Pass · active ticket'],
          ['qr',1615,570,'Open QR ticket','Ticket + validity'], ['scan',1615,810,'Scan & travel','Metro · bus · feeder','e']],
        edges: [['open','set'],['set','dist'],['dist','routes'],['routes','compare'],['compare','pay'],['dist','amen','nearby','R'],
          ['pay','qr'],['existing','qr'],['qr','scan']] },""")
rep("      flow: ['flow-civic', 800, 1200, 'Civic reporting', 'Report → track → verify'],",
"""      flowDef: { name: 'Civic reporting', title: 'Civic <em style="font-weight:400">reporting</em>', sub: 'Report → track → verify',
        nodes: [['spot',165,330,'Spot an issue','Open City Makers','s'], ['evid',455,330,'Add evidence','Category · photos · location'],
          ['submit',745,330,'Submit report','Ticket ID + tracking'], ['ward',1035,330,'Ward review','Route + acknowledge'],
          ['wip',1325,330,'Work in progress','Assign crew · updates'], ['fixed',1615,330,'Fix completed','Photo proof'],
          ['feed',745,570,'Local feed','Browse nearby reports'], ['support',1035,570,'Support report','Upvote · comment · share'],
          ['verify',1615,570,'Fix verified?','Citizen checks','q'], ['close',1615,810,'Close issue','Resolution confirmed','e']],
        edges: [['spot','evid'],['evid','submit'],['submit','ward'],['ward','wip'],['wip','fixed'],['fixed','verify'],
          ['verify','close','yes','R'],['submit','feed','community','R'],['feed','support'],
          ['support','wip','priority + evidence','hv@-35 L'],['verify','wip','no · re-inspect','hv@35 R dash']],
        lanes: [['AUTHORITY', 913, 254]] },""")
rep("      flow: ['flow-safety', 1540, 600, 'Safety, simplified', 'Get help · mark hazards · stay informed'],",
"""      flowDef: { name: 'Safety', title: 'Safety, <em style="font-weight:400">simplified</em>', sub: 'Get help · mark hazards · stay informed',
        nodes: [['open',165,570,'Open Safety','Map · GPS · City Pulse','s'],
          ['emerg',455,330,'Emergency','Tap emergency button'], ['sos',745,330,'SOS screen','Choose next action'],
          ['call',1035,330,'Call 112','or an emergency contact','e'],
          ['mark',455,570,'Mark hazard','Marking mode'], ['hold',745,570,'Hold + drag','Hold: severity · drag: area'],
          ['details',1035,570,'Incident details','Type · date · time · note'], ['confirm',1325,570,'Mark unsafe area','Confirm report'],
          ['onmap',1615,570,'Hazard on map','Others see the alert','e'],
          ['browse',455,810,'Browse map','City Pulse + alerts'], ['search',745,810,'Search / recenter','Corridor or GPS'],
          ['explore',1035,810,'Explore area','Keep browsing']],
        edges: [['open','emerg','get help'],['emerg','sos'],['sos','call'],['open','mark'],['mark','hold'],['hold','details'],
          ['details','confirm'],['confirm','onmap'],['open','browse','look around'],['browse','search'],['search','explore']] },""")

# ---- live flowchart renderer ----
a = s.index("  function flow(t, x, y) {")
b = s.index("  function screens(t, x, y) {")
s = s[:a] + r"""  function flow(t, x, y) {
    const F = t.flowDef, sc = section(`${t.key}-flow`, x, y, 1800, 1000, `${F.name} user flow`);
    title(sc, `Problem ${t.n} · user flow`, F.title);
    html(sc, 60, 150, 1600, `<div style="font:24px Inter,sans-serif;color:${MUTED}">${F.sub}</div>`, 't');
    const s = base(sc), HW = 122, HH = 44, N = {};
    F.nodes.forEach(([id, cx, cy, ti, sub, kind], i) => { N[id] = { cx, cy, kind, d: .2 + i * .18 }; });
    const side = (n, dir) => {
      const hw = n.kind === 'q' ? 120 : HW, hh = n.kind === 'q' ? 62 : HH;
      return dir === 'l' ? [n.cx - hw, n.cy] : dir === 'r' ? [n.cx + hw, n.cy] : dir === 't' ? [n.cx, n.cy - hh] : [n.cx, n.cy + hh];
    };
    F.edges.forEach(([a, b, label, opt = '']) => {
      const A = N[a], B = N[b], dx = B.cx - A.cx, dy = B.cy - A.cy, m = opt.match(/hv@(-?\d+)/), off = m ? +m[1] : 0;
      let pts;
      if (Math.abs(dy) < 4) pts = [side(A, dx > 0 ? 'r' : 'l'), side(B, dx > 0 ? 'l' : 'r')];
      else if (Math.abs(dx) < 4) pts = [side(A, dy > 0 ? 'b' : 't'), side(B, dy > 0 ? 't' : 'b')];
      else if (opt.includes('hv')) { const p = side(A, dx > 0 ? 'r' : 'l'), q = side(B, dy > 0 ? 't' : 'b'); q[0] += off; pts = [p, [q[0], p[1]], q]; }
      else { const p = side(A, dy > 0 ? 'b' : 't'), q = side(B, dx > 0 ? 'l' : 'r'); pts = [p, [p[0], q[1]], q]; }
      const dl = N[a].d + .25, dashed = opt.includes('dash'), col = dashed ? '#94a3b8' : '#475569';
      path(s, 'M' + pts.map(p => p.join(',')).join(' L'), { color: col, w: 2.5, dash: dashed ? '7 7' : '', dur: .4, delay: dl });
      const p1 = pts[pts.length - 2], p2 = pts[pts.length - 1], ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
      const hp = (u, v) => `${p2[0] + u * Math.cos(ang) - v * Math.sin(ang)},${p2[1] + u * Math.sin(ang) + v * Math.cos(ang)}`;
      svgEl('polygon', { points: `${hp(0, 0)} ${hp(-13, -7)} ${hp(-13, 7)}`, fill: col, class: 'pop' }, s).style.setProperty('--dl', (dl + .35) + 's');
      if (label) {
        const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, w = 230;
        const L = / L/.test(' ' + opt) && !/hv@-?\d+ ?L/.test('') ? 0 : 0; // placeholder
        const left = /(^| )L( |$)/.test(opt), right = /(^| )R( |$)/.test(opt);
        const lx = left ? mx - w - 12 : right ? mx + 12 : mx - w / 2, ly = (left || right) ? my - 10 : my - 32;
        html(sc, lx, ly, w, `<div style="text-align:${left ? 'right' : right ? 'left' : 'center'};font:600 15px Inter,sans-serif;letter-spacing:1px;text-transform:uppercase;color:${MUTED}">${label}</div>`, 't pop', dl + .3);
      }
    });
    F.nodes.forEach(([id, cx, cy, ti, sub, kind]) => {
      const d = N[id].d;
      if (kind === 'q') {
        svgEl('polygon', { points: `${cx},${cy - 62} ${cx + 120},${cy} ${cx},${cy + 62} ${cx - 120},${cy}`, fill: '#fff', stroke: t.col, 'stroke-width': 2.5, class: 'pop' }, s).style.setProperty('--dl', d + 's');
        html(sc, cx - 90, cy - 26, 180, `<div style="text-align:center"><div style="font:700 21px 'Plus Jakarta Sans',sans-serif">${ti}</div><div style="font:15px Inter,sans-serif;color:${MUTED}">${sub}</div></div>`, 't pop', d);
      } else {
        const st = kind === 's', en = kind === 'e';
        html(sc, cx - HW, cy - HH, HW * 2, `<div style="height:${HH * 2}px;box-sizing:border-box;border:${st || en ? 2.5 : 1.5}px solid ${st || en ? t.col : INK};border-radius:16px;background:${st ? t.col : '#fff'};display:flex;flex-direction:column;justify-content:center;text-align:center;padding:0 10px">
          <div style="font:700 22px/1.15 'Plus Jakarta Sans',sans-serif;color:${st ? '#fff' : INK}">${ti}</div>
          <div style="font:15px/1.3 Inter,sans-serif;color:${st ? 'rgba(255,255,255,.88)' : MUTED};margin-top:3px">${sub}</div></div>`, 't pop', d);
      }
    });
    (F.lanes || []).forEach(([txt, lx, ly]) => html(sc, lx, ly, 300, `<div style="font:700 15px Inter,sans-serif;letter-spacing:2px;color:${t.col}">${txt}</div>`, 't pop', .4));
    return sc;
  }

""" + s[b:]
s = s.replace("        const L = / L/.test(' ' + opt) && !/hv@-?\\d+ ?L/.test('') ? 0 : 0; // placeholder\n", "")

# ---- real prototype screens ----
def screens_for(key, items):
    global s
    i = s.index("      screens: [", s.index(f"key: '{key}'"))
    j = s.index("] },", i) + 1
    body = "      screens: [\n" + ",\n".join(f"        ['{a}', {w}, {h}, '{c}']" for a, w, h, c in items) + ",\n      ]"
    s = s[:i] + body + s[j:]

P = (585, 1266)
screens_for('t1', [('app/transit-plan', *P, 'Set where you are going'),
                   ('app/transit-route-map', *P, 'The whole route on the map'),
                   ('app/transit-options', *P, 'Metro + feeder, step by step, on one fare'),
                   ('app/transit-purchase', *P, 'One purchase, from the wallet'),
                   ('app/transit-ticket', *P, 'One QR for metro and bus'),
                   ('app/home', *P, 'The active ticket stays on the home screen')])
screens_for('t2', [('app/report-home', *P, 'City Makers: report an issue'),
                   ('app/report-form', *P, 'Category, photo and pinned location'),
                   ('app/report-tracking', *P, 'A ticket ID and a visible timeline'),
                   ('app/report-feed', *P, 'Neighbours see and support reports')])
screens_for('t3', [('app/safety-map', *P, 'Nearby alerts on the safety map'),
                   ('app/safety-emergency', *P, 'Emergency: call 112 or a contact'),
                   ('app/safety-mark-start', *P, 'Mark an unsafe area: touch and drag'),
                   ('app/safety-mark-form', *P, 'Type, date and time make it specific'),
                   ('safety-shortcut', 630, 680, 'Proposed: silent shortcut'),
                   ('screen-safety-saved', 440, 825, 'Proposed: location saved, report later')])

rep("""      html(sc, cx, top, w, `<img class="shot" src="images/site/${img}.jpg" alt="${cap}" style="width:${w}px;height:${h}px;object-fit:contain">`, 't pop', d);""",
"""      const app = img.startsWith('app/'), src = app ? `images/${img}.jpg` : `images/site/${img}.jpg`;
      html(sc, cx, top, w, `<img class="shot${app ? ' phone' : ''}" src="${src}" alt="${cap}" style="width:${w}px;height:${h}px;object-fit:contain">`, 't pop', d);""")
rep(".trk .shot{", ".trk .shot.phone{border:7px solid #0f172a;border-radius:34px;box-sizing:border-box}\n    .trk .shot{")
open(p, 'w', encoding='utf-8').write(s)
print('ok')
