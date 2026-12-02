"""What's next: five new features as phone mockups in the app's own style, plus the Nearby Help radial diagram."""
p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
a = s.index("  /* ---- what's next")  if "  /* ---- what's next" in s else s.index("  window.extraScenes = true;")
b = s.index("  window.extraScenes = true;")
new = r"""  /* ---- what's next: five additions, drawn as app screens in the prototype's own style ---- */
  const NY = 23600;
  const nsec = (id, x, w, h, label) => { const e = section(id, x, w, h, label); e.style.top = NY + 'px'; return e; };
  const A = { ink: '#0f172a', mut: '#64748b', blue: '#2563eb', red: '#dc2626', grn: '#16a34a', line: '#e2e8f0', bg: '#f9fafb' };
  const F = "font-family:'Google Sans Flex','Google Sans',Inter,system-ui,sans-serif";
  const card = (inner, st = '') => `<div style="background:#fff;border:1px solid ${A.line};border-radius:22px;padding:16px 18px;${st}">${inner}</div>`;
  const chip = (t, c, bg) => `<span style="display:inline-block;font:600 13px Inter,sans-serif;color:${c};background:${bg};border-radius:999px;padding:4px 10px">${t}</span>`;
  const btn = (t, bg, c = '#fff', bd = 'none') => `<div style="background:${bg};color:${c};border:${bd};border-radius:18px;padding:15px;text-align:center;font:700 18px Inter,sans-serif">${t}</div>`;
  const avatar = (t, bg) => `<div style="width:46px;height:46px;border-radius:50%;background:${bg};color:#fff;display:flex;align-items:center;justify-content:center;font:700 19px Inter,sans-serif;flex:none">${t}</div>`;
  const nav = on => `<div style="position:absolute;left:0;right:0;bottom:0;height:66px;border-top:1px solid ${A.line};background:#fff;display:flex;justify-content:space-around;align-items:center;font:600 12px Inter,sans-serif;color:${A.mut}">
    ${['Home', 'Explore', 'Report', 'Profile'].map(n => `<span style="padding:6px 16px;border-radius:14px;${n === on ? 'background:#dbe7ff;color:' + A.blue : ''}">${n}</span>`).join('')}</div>`;
  const phone = (top, inner, on) => `<div style="width:330px;height:690px;border:7px solid ${A.ink};border-radius:38px;box-sizing:border-box;background:${A.bg};position:relative;overflow:hidden;${F};color:${A.ink}">
    <div style="padding:16px 18px 0;display:flex;justify-content:space-between;align-items:center;font:700 17px Inter,sans-serif"><span>${top}</span><span style="font-size:13px;letter-spacing:1.5px">SAJAG</span></div>
    <div style="padding:14px 16px">${inner}</div>${nav(on)}</div>`;

  const S1 = phone('‹ Trip ended', `
    ${card(`<div style="font:600 13px Inter,sans-serif;color:${A.mut}">YOU GOT OFF</div><div style="font:700 20px Inter,sans-serif;margin-top:4px">Peenya Stop · Bus #502</div><div style="font:15px Inter,sans-serif;color:${A.mut};margin-top:2px">Home is 620 m away · 8 min walk</div>`)}
    <div style="margin:14px 0">${btn('Anyone going my way?', A.blue)}</div>
    <div style="font:600 13px Inter,sans-serif;color:${A.mut};letter-spacing:1px;margin:6px 4px 8px">FROM YOUR BUS · OPTED IN</div>
    ${card(`<div style="display:flex;gap:12px;align-items:center">${avatar('A', '#7c3aed')}<div style="flex:1"><div style="font:700 17px Inter,sans-serif">Asha</div><div style="font:14px Inter,sans-serif;color:${A.mut}">Same bus · heading your way</div></div>${chip('Accepted', A.grn, '#dcfce7')}</div>
      <div style="margin-top:12px;height:8px;border-radius:6px;background:#e2e8f0"><div style="width:42%;height:100%;border-radius:6px;background:${A.blue}"></div></div>
      <div style="font:14px Inter,sans-serif;color:${A.mut};margin-top:6px">Walking together · 360 m left</div>`, 'padding:14px 16px')}
    <div style="font:13px/1.4 Inter,sans-serif;color:${A.mut};margin:12px 4px">Only people on your ticket's bus are asked. You can decline or end it any time.</div>`, 'Explore');

  const S2 = phone('‹ Help is nearby', `
    <div style="text-align:center;margin:2px 0 8px"><div style="position:relative;width:200px;height:200px;margin:0 auto">
      ${[96, 66, 36].map((r, i) => `<div style="position:absolute;left:${100 - r}px;top:${100 - r}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;border:2px solid #fca5a5;background:rgba(220,38,38,${.05 + i * .05})"></div>`).join('')}
      <div style="position:absolute;left:90px;top:90px;width:20px;height:20px;border-radius:50%;background:${A.red}"></div>
      <div style="position:absolute;left:128px;top:62px;width:14px;height:14px;border-radius:50%;background:${A.grn}"></div>
      <div style="position:absolute;left:46px;top:128px;width:12px;height:12px;border-radius:50%;background:${A.blue}"></div>
      <div style="position:absolute;left:150px;top:140px;width:12px;height:12px;border-radius:50%;background:${A.blue}"></div></div></div>
    <div style="font:800 24px Inter,sans-serif;text-align:center">3 responders alerted</div>
    <div style="font:15px Inter,sans-serif;color:${A.mut};text-align:center;margin:2px 0 12px">100 m · then 300 m · then 1 km</div>
    ${card(`<div style="display:flex;gap:12px;align-items:center">${avatar('M', A.grn)}<div style="flex:1"><div style="font:700 17px Inter,sans-serif">Dr. Meera</div><div style="font:14px Inter,sans-serif;color:${A.mut}">Verified doctor · accepted</div></div><div style="font:800 17px Inter,sans-serif;color:${A.grn}">2 min</div></div>`, 'padding:14px 16px;margin-bottom:10px')}
    ${card(`<div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font:700 17px Inter,sans-serif">Calling 112</div><div style="font:14px Inter,sans-serif;color:${A.mut}">at the same time</div></div><div style="width:40px;height:40px;border-radius:50%;background:${A.red};color:#fff;display:flex;align-items:center;justify-content:center;font-size:19px">✆</div></div>`, 'padding:14px 16px')}`, 'Explore');

  const S3 = phone('‹ Draft report', `
    ${card(`<div style="display:flex;gap:10px;align-items:center"><div style="width:42px;height:42px;border-radius:14px;background:#fff1d6;display:flex;align-items:center;justify-content:center;font-size:21px">⚠</div><div><div style="font:700 17px Inter,sans-serif">Possible pothole</div><div style="font:14px Inter,sans-serif;color:${A.mut}">Felt at 12:41 · Peenya Main Rd</div></div></div>`)}
    <div style="height:180px;border-radius:20px;margin:12px 0;background:#e8eef6;position:relative;overflow:hidden;border:1px solid ${A.line}">
      <div style="position:absolute;left:-20px;top:92px;width:400px;height:30px;background:#fff;transform:rotate(-8deg)"></div>
      <div style="position:absolute;left:150px;top:-10px;width:26px;height:240px;background:#fff;transform:rotate(14deg)"></div>
      <div style="position:absolute;left:150px;top:74px;width:30px;height:30px;border-radius:50%;background:rgba(220,38,38,.2);border:3px solid ${A.red}"></div></div>
    <div style="font:15px Inter,sans-serif;color:${A.mut};margin:0 2px 12px">3 other vehicles felt it on this stretch today. Confidence: <b style="color:${A.ink}">high</b></div>
    ${btn('Yes, send it', A.blue)}
    <div style="display:flex;gap:10px;margin-top:10px"><div style="flex:1">${btn('Speed bump', '#fff', A.ink, '1px solid ' + A.line)}</div><div style="flex:1">${btn('Not sure', '#fff', A.ink, '1px solid ' + A.line)}</div></div>`, 'Report');

  const S4 = phone('‹ Safety', `
    <div style="height:210px;border-radius:20px;background:#e8eef6;position:relative;overflow:hidden;border:1px solid ${A.line}">
      <div style="position:absolute;left:-30px;top:110px;width:420px;height:28px;background:#fff;transform:rotate(-12deg)"></div>
      <div style="position:absolute;left:170px;top:-10px;width:24px;height:260px;background:#fff;transform:rotate(8deg)"></div>
      <div style="position:absolute;left:120px;top:78px;width:96px;height:96px;border-radius:50%;background:rgba(37,99,235,.1);border:2px dashed ${A.blue}"></div>
      <div style="position:absolute;left:162px;top:120px;width:12px;height:12px;border-radius:50%;background:${A.blue}"></div>
      <div style="position:absolute;left:190px;top:84px;width:24px;height:24px;border-radius:50%;background:${A.red};color:#fff;text-align:center;font:800 14px/24px Inter,sans-serif">!</div></div>
    <div style="margin-top:14px">${card(`<div style="font:600 13px Inter,sans-serif;color:${A.mut}">25 M AHEAD</div><div style="font:800 21px Inter,sans-serif;margin:3px 0">Open manhole. Still here?</div><div style="font:14px Inter,sans-serif;color:${A.mut}">Last confirmed 2 h ago · 14 people</div>`)}</div>
    <div style="display:flex;gap:10px;margin-top:12px"><div style="flex:1">${btn('Still here', A.red)}</div><div style="flex:1">${btn('Fixed', A.grn)}</div></div>
    <div style="font:13px/1.4 Inter,sans-serif;color:${A.mut};margin:12px 4px">One tap as you walk past. No form, no typing.</div>`, 'Explore');

  const S5 = phone('Green points', `
    ${card(`<div style="font:600 13px Inter,sans-serif;color:${A.mut}">YOUR POINTS</div><div style="font:800 40px Inter,sans-serif;margin-top:2px">1,250 <span style="font-size:18px;color:${A.mut};font-weight:500">pts</span></div><div style="margin-top:8px;height:8px;border-radius:6px;background:#e2e8f0"><div style="width:72%;height:100%;border-radius:6px;background:${A.grn}"></div></div><div style="font:14px Inter,sans-serif;color:${A.mut};margin-top:6px">250 pts to your next reward</div>`)}
    <div style="font:600 13px Inter,sans-serif;color:${A.mut};letter-spacing:1px;margin:14px 4px 8px">EARNED THIS WEEK</div>
    ${card([['Confirmed a hazard', '+10'], ['Off-peak metro ride', '+5'], ['Walked a companion home', '+15']].map(([t, v]) => `<div style="display:flex;justify-content:space-between;padding:7px 0;font:600 16px Inter,sans-serif"><span>${t}</span><span style="color:${A.grn}">${v}</span></div>`).join(''), 'padding:8px 18px')}
    <div style="font:600 13px Inter,sans-serif;color:${A.mut};letter-spacing:1px;margin:14px 4px 8px">SPEND</div>
    <div style="display:flex;gap:10px"><div style="flex:1">${card(`<div style="font:800 17px Inter,sans-serif">₹20 off</div><div style="font:13px Inter,sans-serif;color:${A.mut}">parking</div>`, 'padding:12px 14px')}</div><div style="flex:1">${card(`<div style="font:800 17px Inter,sans-serif">₹15 off</div><div style="font:13px Inter,sans-serif;color:${A.mut}">metro fare</div>`, 'padding:12px 14px')}</div></div>`, 'Home');

  sc = nsec('next', 0, 2100, 1330, 'What is next: five additions');
  html(sc, 0, 0, 2100, `<div style="text-align:center"><div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">What's next</div>
    <div style="font:800 62px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-2px">Five things <em style="font-weight:400">to add</em></div>
    <div style="font:500 22px Inter,sans-serif;color:#53616C;margin-top:12px">Designed in the app's own style. Concept screens, not in the prototype yet.</div></div>`, 't');
  [['1', 'Walk with someone from your bus', 'Ask co-passengers who got off at your stop; they accept or decline.', S1],
   ['2', 'A radial call for help', 'Verified people nearby are alerted in rings, alongside 112.', S2],
   ['3', 'Report by driving over it', 'The phone feels the jolt and drafts the report; you confirm.', S3],
   ['4', 'Still here?', 'A one-tap check as you pass an existing report.', S4],
   ['5', 'Green points that mean something', 'Earn them for helping; spend them on parking and fares.', S5]].forEach(([n, t, d, ph], i) => {
    const x = 20 + i * 410;
    html(sc, x, 230, 330, ph, 't pop', .3 + i * .3);
    html(sc, x, 950, 340, `<div style="display:flex;gap:12px;align-items:flex-start"><div style="background:#F5BFDF;color:#0f172a;border-radius:999px;min-width:40px;height:40px;display:flex;align-items:center;justify-content:center;font:800 20px 'Plus Jakarta Sans',sans-serif">${n}</div>
      <div><div style="font:800 26px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px">${t}</div><div style="font:500 18px/1.4 Inter,sans-serif;color:#53616C;margin-top:8px">${d}</div></div></div>`, 't pop', .5 + i * .3);
  });

  /* ---- Nearby Help: the radial call, drawn live ---- */
  sc = nsec('next-help', 2500, 1800, 1000, 'Nearby Help: the radial call for help');
  html(sc, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">What's next · Nearby Help</div>
    <div style="font:800 58px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">Help from the people <em style="font-weight:400">already there</em></div>`, 't');
  { const D = window.DG, sv = D.base(sc), cx = 470, cy = 590;
    [[360, '1 km'], [250, '300 m'], [130, '100 m']].forEach(([r, l], i) => {
      const c = D.svgEl('circle', { cx, cy, r, fill: `rgba(220,38,38,${.03 + i * .03})`, stroke: '#fca5a5', 'stroke-width': 2.5, 'stroke-dasharray': '4 8', class: 'pop' }, sv);
      c.style.setProperty('--dl', (.4 + (2 - i) * .5) + 's');
      html(sc, cx + r * .72 - 20, cy - r * .72 - 30, 90, `<div style="font:700 18px Inter,sans-serif;color:#C54343">${l}</div>`, 't pop', .5 + (2 - i) * .5);
    });
    D.dot(sv, cx, cy, 15, '#C54343', .2);
    html(sc, cx - 60, cy + 26, 120, `<div style="font:700 19px Inter,sans-serif;text-align:center">Incident</div>`, 't pop', .3);
    const R = [[-60, -105, 'v'], [95, -60, 'v'], [-190, 80, 'p'], [160, 170, 'p'], [-120, -260, 'p'], [250, -150, 'p'], [60, 320, 'p']];
    R.forEach(([dx, dy, k], i) => D.dot(sv, cx + dx, cy + dy, k === 'v' ? 13 : 10, k === 'v' ? '#2563eb' : '#94a3b8', 1.9 + i * .15));
    D.path(sv, `M${cx + 95},${cy - 60} C${cx + 70},${cy - 50} ${cx + 30},${cy - 20} ${cx + 8},${cy - 6}`, { color: '#287C55', w: 4, dash: '', dur: .9, delay: 3.4 });
    D.dot(sv, cx + 95, cy - 60, 17, '#287C55', 3.3, true);
    html(sc, cx + 125, cy - 130, 260, `<div style="background:#fff;padding:2px 0;font:700 20px Inter,sans-serif;color:#287C55">Accepted · 2 min away</div>`, 't pop', 3.5);
    html(sc, 60, 940, 800, `<div style="display:flex;gap:26px;font:600 18px Inter,sans-serif;color:#53616C"><span><i style="display:inline-block;width:13px;height:13px;border-radius:50%;background:#2563eb;margin-right:8px"></i>verified responder</span><span><i style="display:inline-block;width:13px;height:13px;border-radius:50%;background:#94a3b8;margin-right:8px"></i>trained volunteer</span></div>`, 't pop', 2); }
  html(sc, 960, 250, 800, [
    ['Runs with 112, never instead of it', 'The call to emergency services goes out at the same moment. This only closes the gap before they arrive.'],
    ['The nearest verified people first', 'Off-duty police, doctors and nurses, first-aid volunteers, guards at nearby gates; then other volunteers.'],
    ['One acceptance, the others stand down', 'The first to accept gets the exact location and an ETA. Everyone else is told it is covered.'],
    ['Safe by design', 'The alert says "call or stay on the line" before "go there". Identity stays hidden until someone accepts. Misuse is flagged and limited.'],
    ['Walk with me uses the same system', 'The same offer, asked quietly after a bus ride, from people who shared your ticket.']
  ].map(([h, t], i) => `<div style="border-top:3px solid #0f172a;padding:12px 0 22px;opacity:1"><div style="font:800 28px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px">${h}</div><div style="font:500 20px/1.45 Inter,sans-serif;color:#53616C;margin-top:6px">${t}</div></div>`).join(''), 't pop', 1.2);

"""
s = s[:b] + new + s[b:]
open(p, 'w', encoding='utf-8').write(s)

# index.html: steps and voice line
p = 'index.html'
h = open(p, encoding='utf-8').read()
a = "  {t:'Less uncertainty. More confidence to report.'"
assert h.count(a) == 1
h = h.replace(a, """  {t:"What's next: five additions", els:['next'], n:'Five things to add, in the same style as the app: walk with a co-passenger, a radial call for help, reporting by driving over it, a one-tap Still here, and points you can spend. Concept screens, not in the prototype yet.'},
  {t:'Nearby Help: the radial call', els:['next-help'], n:'If someone is in trouble, nearby verified people are alerted in widening rings, alongside 112, so help can arrive before the emergency services. One accepts; the rest stand down.'},
""" + a)
old = "<tr><td>Not comfortable in English</td><td>Kannada, Hindi and English.<span class=\"src-tag\">case study</span></td></tr>"
assert h.count(old) == 1
h = h.replace(old, "<tr><td>Not comfortable in English</td><td>Kannada lessons and spoken Kannada today; Kannada and Hindi listening is planned.<span class=\"src-tag\">prototype</span></td></tr>")
old2 = "Voice · Kannada, Hindi and English</p>"
assert h.count(old2) == 1
h = h.replace(old2, "Voice · Kannada lessons</p>")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
