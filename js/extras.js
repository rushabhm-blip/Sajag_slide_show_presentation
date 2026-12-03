/* Extra scenes from the case study: interviews, empathy map, ranking matrix, stakeholders,
   all nine journeys, hand-drawn idea sketches, and the "Then / Now" sketches. */
(function () {
  const { html } = window.DG;
  const INK = '#0f172a', MUTED = '#64748b';
  const world = document.getElementById('world');
  const Y = 17400;

  function section(id, x, w, h, label) {
    const s = document.createElement('section');
    s.className = 'scene diag'; s.id = id;
    s.style.cssText = `left:${x}px;top:${Y}px;width:${w}px;height:${h}px`;
    s.setAttribute('aria-label', label);
    world.appendChild(s);
    return s;
  }
  const head = (sc, kicker, h, x = 60, y = 20, w = 1700) => html(sc, x, y, w,
    `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:12px">${kicker}</div>
     <div style="font:700 58px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">${h}</div>`, 't');
  const img = (sc, x, y, w, src, alt, dl = .15, extra = '') =>
    html(sc, x, y, w, `<img src="${src}" alt="${alt}" style="width:${w}px;display:block;${extra}">`, 't pop', dl);

  /* ---- interviews ---- */
  let sc = section('interviews', 0, 1800, 1000, 'The interviews');
  head(sc, '03 / Research · interviews', 'I met people <em style="font-weight:400">where it happens</em>');
  [['interview-cut-1', 691, 60], ['interview-cut-3', 391, 840], ['interview-cut-5', 391, 1320]].forEach(([f, w, x], i) =>
    img(sc, x, 230, w, `images/site/${f}.png`, 'Interview in the field', .2 + i * .3, 'height:520px;object-fit:contain'));
  [['24', 'people interviewed on the street'], ['07', 'stationary stakeholders along the path: guards, vendors, drivers'], ['18 / 24', 'had felt unsafe, or wanted to leave a place']]
    .forEach(([b, t], i) => html(sc, 60 + i * 580, 800, 540,
      `<div style="border-top:3px solid ${INK};padding-top:14px"><div style="font:700 52px/1 'Plus Jakarta Sans',sans-serif">${b}</div>
       <div style="font:22px/1.4 Inter,sans-serif;color:${MUTED};margin-top:6px">${t}</div></div>`, 't pop', 1.2 + i * .2));

  /* ---- empathy map (original) ---- */
  sc = section('empathy', 2100, 1800, 1110, 'Empathy mapping, and what I inferred');
  // the map, framed to its content (the source file has stray marks at its corners)
  html(sc, 0, 0, 880, `<div style="width:880px;height:1110px;overflow:hidden"><img src="images/site/empathy.svg" alt="Empathy mapping: think, says, feel, do" style="display:block;width:1108px;max-width:none;margin-left:-128px"></div>`, 't pop', .15);
  { const INF = [
      ['Care is there; the channel is not.', 'They put stones by a hole and give first aid, but stay out of reporting.', 'Reporting as quick as the fix they already make.'],
      ['Slow replies end reporting.', '"Authorities take too long"; reporting "may not be worth the effort".', 'Show who receives a report and what happens next.'],
      ['Locals already know the risky spots.', '"I know when this street becomes risky."', 'Let people mark places and confirm them.'],
      ['The first help is someone nearby.', 'The guard gives first aid before formal help arrives.', 'Reach people close by, alongside 112.'],
    ];
    html(sc, 1000, 110, 800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C">What I inferred</div>`, 't pop', .3);
    INF.forEach(([h, why, so], i) => html(sc, 1000, 185 + i * 210, 800,
      `<div style="display:flex;gap:14px;align-items:flex-start">
        <div style="background:#F5BFDF;color:${INK};border-radius:999px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;font:800 16px 'Plus Jakarta Sans',sans-serif">${i + 1}</div>
        <div><div style="font:800 24px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</div>
          <div style="font:500 18px/1.4 Inter,sans-serif;color:#53616C;margin-top:5px">${why}</div>
          <div style="font:600 18px/1.35 Inter,sans-serif;color:#0066ff;margin-top:6px">→ ${so}</div></div></div>`, 't pop', .5 + i * .25));
  }

  /* ---- ranking matrix (original) ---- */
  sc = section('ranking', 4200, 1800, 1260, 'What feels unsafe, ranked');
  img(sc, 0, 20, 1800, 'images/site/ranking.svg', 'Ranking of what feels unsafe');
  html(sc, 40, 730, 540, `<div style="font:700 18px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C">What I asked</div>
    <div style="font:800 46px/1.08 'Plus Jakarta Sans',sans-serif;letter-spacing:-1px;color:${INK};margin-top:12px">What makes a street feel <em style="font-weight:400">unsafe?</em></div>
    <div style="font:500 20px/1.45 Inter,sans-serif;color:#53616C;margin-top:16px">Each person put five things in order. A number is how many people gave it that rank; the darker the circle, the more votes.</div>`, 't pop', .2);
  html(sc, 60, 1130, 1680, `<div style="border-top:2px solid #e2e8f0;padding-top:22px;font:500 24px/1.45 Inter,sans-serif;color:#53616C"><b style="color:${INK}">Narrow streets and stray dogs ranked first.</b> Neither has one owner who can fix it, so Sajag does not try to: people mark the spot, and others on that route are warned before they reach it.</div>`, 't pop', .6);

  /* ---- stakeholders: the case study's crowd illustration, large ---- */
  sc = section('stakeholders', 6300, 1900, 1180, 'The stakeholders');
  head(sc, 'The people behind these journeys', 'One city, <em style="font-weight:400">lived differently</em>');
  img(sc, 40, 170, 1820, 'images/site/people-crowd-hi.jpg', 'Line illustration of Bengaluru residents with their needs: street vendor, student, older adult, commuter, delivery worker, shopkeeper, office worker, parent, sanitation worker');

  /* ---- the other six journeys, animated like the first three (no invented steps: the case study ghosts them) ---- */
  const { svgEl, path, dot, base } = window.DG;
  const MORE = [
    ['older-adult', 'Older adult', 'a difficult crossing becomes an abandoned errand'],
    ['delivery-worker', 'Delivery worker', 'a rushed delivery produces unsafe stopping'],
    ['shopkeeper', 'Shopkeeper', 'repeated waterlogging keeps customers away'],
    ['office-worker', 'Office worker', 'an uncertain connection becomes an unreliable commute'],
    ['parent', 'Parent with a child', 'school-gate traffic makes a short walk unsafe'],
    ['sanitation-worker', 'Sanitation worker', 'unmarked sharp waste causes an avoidable injury'],
  ];
  // Six more pathways, faint, beside the three detailed journeys: shown together on "Every journey ends the same way".
  (function ghosts() {
    const sc = document.createElement('section');
    sc.className = 'scene diag'; sc.id = 'journeys-ghost'; sc.setAttribute('aria-label', 'Six more journeys');
    sc.style.cssText = 'left:2200px;top:3380px;width:2050px;height:1860px;opacity:.55';
    world.appendChild(sc);
    const s = base(sc);
    MORE.forEach(([f, name, end], r) => {
      const y0 = r * 310, d0 = .2 + r * .25;
      html(sc, 30, y0 + 40, 0, `<img src="images/site/fig-${f}.png" alt="${name}" style="height:200px;display:block">`, 't pop', d0);
      html(sc, 330, y0 + 20, 1600, `<div style="font:700 28px 'Plus Jakarta Sans',sans-serif;color:#334155">${name} <span style="font-weight:400;font-style:italic;color:${MUTED}">· ${end}</span></div>`, 't pop', d0);
      const X = k => 380 + k * 255, Yk = k => y0 + 190; // not followed closely: no feelings drawn, just the same ending
      const d = `M${X(0) - 80},${Yk(0)} L${X(5)},${Yk(5)}`;
      path(s, d, { color: '#64748b', w: 3, dash: '8 9', dur: 1.8, delay: d0 + .2 });
      for (let k = 0; k < 6; k++) dot(s, X(k), Yk(k), 10, '#64748b', d0 + .3 + k * .2);
      const cx = X(5), cy = Yk(5);
      path(s, `M${cx - 80},${cy - 4} C${cx - 82},${cy - 50} ${cx + 75},${cy - 56} ${cx + 82},${cy - 6} C${cx + 88},${cy + 42} ${cx - 70},${cy + 52} ${cx - 82},${cy + 12} C${cx - 86},${cy - 4} ${cx - 64},${cy - 28} ${cx - 34},${cy - 38}`,
        { color: '#e5484d', w: 3, dash: '', dur: .7, delay: d0 + 1.6 });
    });
  })();

  /* ---- Ideas & Solutions: the website's own sketches, workflow and screens, one frame each ---- */
  const FY = 21000;
  const frame4 = (id, x, w, h, label) => { const e = section(id, x, w, h, label); e.style.top = FY + 'px'; return e; };
  sc = frame4('sk-a', 0, 1500, 760, 'Ideas and solutions: sketches');
  html(sc, 0, 0, 1500, `<div style="text-align:center"><div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">04 / Ideation · by hand</div>
    <div style="font:800 66px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-2px">Ideas &amp; <em style="font-weight:400">Solutions</em></div></div>`, 't');
  img(sc, 100, 170, 1300, 'images/site/ideas-a.svg', 'Hand sketches: a city map and the phone ideas');
  sc = frame4('sk-b', 2000, 1500, 501, 'The workflow of the app');
  img(sc, 0, 0, 1500, 'images/site/ideas-b.svg', 'Workflow for the application (safety part)');
  html(sc, 0, 530, 1500, `<div style="font:500 22px/1.45 Inter,sans-serif;color:#53616C;border-top:2px solid #e2e8f0;padding-top:16px"><b style="color:${INK}">From sketch to app:</b> the sketch lists 101, 100 and 108. In the app these became one button for 112, the single emergency number, so nobody has to remember which to call.</div>`, 't pop', .5);
  sc = frame4('sk-c', 4000, 1500, 841, 'Unsecure area marker and report an incident');
  img(sc, 0, 0, 1500, 'images/site/ideas-c.svg', 'Unsecure area marker, report an incident, and the transport screens');
  sc = frame4('sk-d', 6000, 1500, 1174, 'Transportation screens, with the rest of the workflow for reference');
  img(sc, 0, 0, 1500, 'images/site/ideas-d.svg', 'The workflow and its screens, with the transportation block outlined');
  { const D = window.DG, os = D.base(sc);
    D.svgEl('path', { d: 'M857.7,47.6 L1500.0,47.6 L1500.0,1174.5 L932.8,1174.5 L932.8,586.0 L857.7,586.0 Z', fill: 'none', stroke: '#0066ff', 'stroke-width': 3, 'stroke-dasharray': '10 8', 'stroke-linejoin': 'round', class: 'pop' }, os).style.setProperty('--dl', '.6s');
    html(sc, 876, 20, 260, `<div style="display:inline-block;background:#fff;padding:0 12px;font:700 24px 'Plus Jakarta Sans',sans-serif;color:#0066ff">Transportation</div>`, 't pop', .7); }

  /* ---- then / now ---- */
  sc = section('then-now', 12700, 1800, 1330, 'Then and now');
  head(sc, 'What changes', 'Then, <em style="font-weight:400">and now</em>');
  img(sc, 160, 160, 1480, 'images/site/then-now.jpg', 'Hand-drawn then and now sketches of citizens using Sajag');

  /* ---- what's next: five additions, drawn as app screens in the prototype's own style ---- */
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
  const phone = (top, inner, on) => `<div style="width:330px;height:620px;border:7px solid ${A.ink};border-radius:38px;box-sizing:border-box;background:${A.bg};position:relative;overflow:hidden;${F};color:${A.ink}">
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

  /* ---- marking an area: hold, then drag (the case study's interaction, animated) ---- */
  sc = nsec('mark-drag', 2300, 1800, 1000, 'Marking an unsafe area: hold, then drag');
  html(sc, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">Problem 03 · marking an area</div>
    <div style="font:800 58px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">Hold to set how bad, <em style="font-weight:400">drag to set how far</em></div>`, 't');
  { const K = 1700 / 1460, TOPY = 190, CUT = 57;   // CUT: a stray dotted line at the top of the source   // the illustration is 1460 x 660; shown 1700 wide
    // three panels of the same image, each popping in on its own
    [[0, 560], [560, 1110], [1110, 1460]].forEach(([x0, x1], i) => html(sc, 50 + x0 * K, TOPY, (x1 - x0) * K,
      `<div style="width:${(x1 - x0) * K}px;height:${(660 - CUT) * K}px;overflow:hidden"><img src="images/site/safety-hold-steps.jpg" alt="" style="display:block;width:1700px;max-width:none;margin-left:${-x0 * K}px;margin-top:${-CUT * K}px"></div>`, 't pop', .3 + i * .7));
    // the gestures, on loop: hold pulses (phone 2), the circle grows along the drag (phone 3)
    const at = (x, y) => [50 + x * K, TOPY + (y - CUT) * K];
    const [hx, hy] = at(733, 405), [dx, dy] = at(1277, 400);
    html(sc, hx - 60, hy - 60, 120, `<div class="md-hold"></div>`, 't pop', 1.2);
    html(sc, dx - 60, dy - 60, 120, `<div class="md-drag"></div>`, 't pop', 1.9);
    html(sc, 50, TOPY + (660 - CUT) * K + 26, 1700, `<div style="display:grid;grid-template-columns:${560 * K}px ${550 * K}px 1fr;font:500 20px/1.4 Inter,sans-serif;color:#53616C">
      <div>A deliberate mode, so nothing is marked by accident.</div>
      <div>The longer you hold, the more serious: yellow, then orange, then red.</div>
      <div>Drag out to cover the stretch that feels unsafe.</div></div>`, 't pop', 2.4);
  }

  /* ---- Nearby Help: the radial call, drawn live ---- */
  sc = nsec('next-help', 0, 1800, 1040, 'Nearby Help: the radial call for help');
  html(sc, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">Problem 03 · how help is found</div>
    <div style="font:800 58px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">Help from the people <em style="font-weight:400">already there</em></div>`, 't');
  { const D = window.DG, sv = D.base(sc), cx = 470, cy = 590;
    [[360, '1 km'], [250, '300 m'], [130, '100 m']].forEach(([r, l], i) => {
      const c = D.svgEl('circle', { cx, cy, r, fill: `rgba(220,38,38,${.03 + i * .03})`, stroke: '#fca5a5', 'stroke-width': 2.5, 'stroke-dasharray': '4 8', class: 'pop' }, sv);
      c.style.setProperty('--dl', (.4 + (2 - i) * .5) + 's');
      html(sc, cx - r * .72 - 70, cy - r * .72 - 30, 90, `<div style="font:700 18px Inter,sans-serif;color:#C54343">${l}</div>`, 't pop', .5 + (2 - i) * .5);
    });
    D.dot(sv, cx, cy, 15, '#C54343', .2);
    html(sc, cx - 60, cy + 26, 120, `<div style="font:700 19px Inter,sans-serif;text-align:center">Incident</div>`, 't pop', .3);
    const R = [[-60, -105, 'v'], [95, -60, 'v'], [-190, 80, 'p'], [160, 170, 'p'], [-120, -260, 'p'], [250, -150, 'p'], [60, 320, 'p']];
    R.forEach(([dx, dy, k], i) => D.dot(sv, cx + dx, cy + dy, k === 'v' ? 13 : 10, k === 'v' ? '#2563eb' : '#94a3b8', 1.9 + i * .15));
    D.path(sv, `M${cx + 95},${cy - 60} C${cx + 70},${cy - 50} ${cx + 30},${cy - 20} ${cx + 8},${cy - 6}`, { color: '#287C55', w: 4, dash: '', dur: .9, delay: 3.4 });
    D.dot(sv, cx + 95, cy - 60, 17, '#287C55', 3.3, true);
    html(sc, cx + 125, cy - 130, 260, `<div style="background:#fff;padding:2px 0;font:700 20px Inter,sans-serif;color:#287C55">Accepted · 2 min away</div>`, 't pop', 3.5);
    html(sc, 60, 985, 800, `<div style="display:flex;gap:26px;font:600 18px Inter,sans-serif;color:#53616C"><span><i style="display:inline-block;width:13px;height:13px;border-radius:50%;background:#2563eb;margin-right:8px"></i>verified responder</span><span><i style="display:inline-block;width:13px;height:13px;border-radius:50%;background:#94a3b8;margin-right:8px"></i>trained volunteer</span></div>`, 't pop', 2); }
  html(sc, 960, 250, 800, [
    ['Runs with 112, never instead of it', 'The call to emergency services goes out at the same moment. This only closes the gap before they arrive.'],
    ['The nearest verified people first', 'Off-duty police, doctors and nurses, first-aid volunteers, guards at nearby gates; then other volunteers.'],
    ['One acceptance, the others stand down', 'The first to accept gets the exact location and an ETA. Everyone else is told it is covered.'],
    ['Safe by design', 'The alert says "call or stay on the line" before "go there". Identity stays hidden until someone accepts. Misuse is flagged and limited.'],
    ['Walk with me uses the same system', 'The same offer, asked quietly after a bus ride, from people who shared your ticket.']
  ].map(([h, t], i) => `<div style="border-top:3px solid #0f172a;padding:12px 0 22px;opacity:1"><div style="font:800 28px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px">${h}</div><div style="font:500 20px/1.45 Inter,sans-serif;color:#53616C;margin-top:6px">${t}</div></div>`).join(''), 't pop', 1.2);

  /* ---- the design process, step by step: what I did, and what each step led to ---- */
  const PY = 25000;
  const psec = (id, x, w, h, label) => { const e = section(id, x, w, h, label); e.style.top = PY + 'px'; return e; };
  sc = psec('process', 0, 2240, 1240, 'The design process');
  head(sc, 'How I got here · Double Diamond', 'The design <em style="font-weight:400">process</em>', 0, 0, 2200);
  { const PH = [
      ['01', 'Discover', 'discover', [
        ['1.1', 'Explore', 'Everyday city needs: keywords, the news, NCRB data.', 'safety, amenities and transport overlap'],
        ['1.2', 'Mapping', 'System mapping, reinforcing loops, iceberg, leverage points.', 'the loops that keep problems unreported'],
        ['1.3', 'Sense making', 'Street interviews, observations, affinity mapping, how might we.', '0 of 23 had reported'],
      ]],
      ['02', 'Define', 'define', [
        ['2.1', 'Frame', 'As-is and to-be mapping, personas, empathy mapping.', 'the student, the commuter, the vendor'],
        ['2.2', 'Evaluate', 'Competitor analysis, existing journeys, gap analysis.', 'the gaps between disconnected systems'],
      ]],
      ['03', 'Develop', 'develop', [
        ['3.1', 'Ideate', 'Brainstorming by hand, solution mapping, why Sajag.', 'one connected companion'],
        ['3.2', 'Structure', 'Site map, content sorting, information architecture.', 'one home for transit, safety, reporting, parking'],
        ['3.3', 'Design', 'User journeys, task flows, low- and mid-fidelity wireframes.', 'the flows and screens for three problems'],
      ]],
      ['04', 'Deliver', 'deliver', [
        ['4.1', 'Build', 'Prototyping the experience.', 'a working app'],
        ['4.2', 'Validate', 'Usability testing, then folding in the feedback.', 'questions turned into decisions'],
        ['4.3', 'Reflect', 'Learnings and next steps.', 'walk with me, still here, nearby help'],
      ]],
    ];
    const CW = 520, GAP = 40;
    // the two diamonds themselves: open out, then narrow down, twice
    { const D = (x0, lab) => { const w = 2 * CW + GAP, cx = x0 + w / 2;
        return `<path d="M${x0},290 L${cx},150 L${x0 + w},290 L${cx},400 Z" fill="#eef4ff" stroke="#bcd3ff" stroke-width="2"/>
          <text x="${cx}" y="136" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" letter-spacing="2.5" fill="#0066ff">${lab}</text>`; };
      html(sc, 0, 0, 2240, `<svg width="2240" height="420" style="display:block">${D(0, 'THE RIGHT PROBLEM')}${D(2 * CW + 2 * GAP, 'THE RIGHT SOLUTION')}</svg>`, 't pop', .1); }
    PH.forEach(([n, name, img, steps], c) => {
      const x = c * (CW + GAP), d0 = .3 + c * 1.1;
      html(sc, x, 170, CW, `<div style="height:210px;display:flex;align-items:flex-end;justify-content:center"><img src="images/site/dp-${img}.png" alt="${name}" style="mix-blend-mode:multiply;max-height:210px;max-width:${CW - 40}px;display:block"></div>`, 't pop', d0);
      html(sc, x, 410, CW, `<div style="border-top:3px solid ${INK};padding-top:14px;font:800 34px 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px;color:${INK}">${n} <span style="font-weight:400;font-style:italic">${name}</span></div>`, 't pop', d0 + .1);
      steps.forEach(([k, t, did, led], r) => html(sc, x, 490 + r * 205, CW,
        `<div style="display:flex;gap:14px;align-items:flex-start">
          <div style="background:#F5BFDF;color:${INK};border-radius:999px;min-width:50px;height:34px;display:flex;align-items:center;justify-content:center;font:800 16px 'Plus Jakarta Sans',sans-serif">${k}</div>
          <div><div style="font:800 26px/1.15 'Plus Jakarta Sans',sans-serif;color:${INK}">${t}</div>
            <div style="font:500 19px/1.42 Inter,sans-serif;color:#53616C;margin-top:7px">${did}</div>
            <div style="font:600 18px/1.35 Inter,sans-serif;color:#0066ff;margin-top:9px">→ ${led}</div></div></div>`, 't pop', d0 + .25 + r * .25));
      if (c < PH.length - 1) html(sc, x + CW + 2, 425, GAP, `<div style="font:700 28px Inter,sans-serif;color:#94a3b8;text-align:center">→</div>`, 't pop', d0 + .9);
    });
  }

  /* ---- the process in diagrams: one original diagram per step, briefly ---- */
  const PD = [
    ['pd-explore', '1.1 Explore', 'What already exists', 'Apps and sites for reporting city problems, each covering one slice.', 'images/site/audit-apps.jpg'],
    ['pd-mapping', '1.2 Mapping', 'Vicious loops in the system', 'Waste, blind spots, distrust and unsafe streets feed each other; reporting breaks the loop.', 'images/site/sys-loops.jpg'],
    ['pd-sense', '1.3 Sense making', 'What feels unsafe, ranked', 'Interview findings grouped and ranked: recognised risks, unreported places.', 'images/site/ranking.svg'],
    ['pd-frame', '2.1 Frame', 'Empathy mapping', 'What people think, say, feel and do on these streets.', 'images/site/empathy.svg'],
    ['pd-ideate', '3.1 Ideate', 'Ideas by hand', 'Press and hold to mark an unsafe area, pin a comment or voice note, and let police track them.', 'images/site/sketch-ideas.jpg'],
    ['pd-structure', '3.2 Structure', 'One home, connected paths', 'Transit, safety, amenities, City Pass, City Makers, voice, parking, profile and the silent shortcut.', 'images/site/info-design.jpg'],
    ['pd-design', '3.3 Design', 'Task flows', 'Each path drawn as a flow before any screen, here for safety.', 'images/site/flow-safety.jpg'],
  ];
  PD.forEach(([id, step, title, txt, src], i) => {
    const sc = psec(id, 5000 + i * 2200, 1900, 960, `Design process ${step}: ${title}`);
    html(sc, 0, 300, 560, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C">Design process · ${step}</div>
      <div style="font:800 54px/1.08 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px;color:${INK};margin-top:14px">${title}</div>
      <div style="font:500 24px/1.45 Inter,sans-serif;color:#53616C;margin-top:18px">${txt}</div>`, 't pop', .1);
    html(sc, 640, 0, 1260, `<div style="height:960px;display:flex;align-items:center;justify-content:center"><img src="${src}" alt="${title}" style="max-width:1260px;max-height:960px;display:block"></div>`, 't pop', .3);
  });

  /* ---- AI in the process: where it helped, what I weighed, where I kept it out ---- */
  sc = psec('ai-use', 2700, 1900, 920, 'How I used AI, and where I did not');
  head(sc, 'Authenticity', 'Where AI helped, <em style="font-weight:400">and where it did not belong</em>', 0, 0, 1900);
  { const COLS = [
      ['Where I used AI', '#0066ff', [
        ['Illustrating real incidents', 'The newspaper clippings are AI-made reconstructions of real, credited reports, and labelled as reconstructions.'],
        ['Building the prototype', 'AI coding tools turned my screens and flows into a working app, faster.'],
        ['Reading long sources, assembling the board', 'Pulling figures out of NCRB PDFs and laying out this presentation; every number checked against the source.'],
      ]],
      ['What I weighed', '#b45309', [
        ['Honesty', 'Anything generated is labelled. Nothing generated is shown as evidence.'],
        ['Privacy', 'No victims\' names, no real faces in the reconstructions.'],
        ['Accuracy', 'Every figure traces to NCRB, MoRTH or my interviews.'],
        ['People\'s voices', 'Quotes come from interviews, never written for them.'],
      ]],
      ['Where I kept AI out', '#287C55', [
        ['Talking to people', '24 interviews and field observation, in person.'],
        ['Making sense of it', 'Insights, journeys and the problem statement came from that research.'],
        ['Sketching and deciding', 'Ideas drawn by hand; design decisions made by me.'],
        ['Testing', 'Real people used the prototype; their reactions changed it.'],
      ]],
    ];
    COLS.forEach(([title, col, rows], c) => {
      const x = c * 640, d0 = .3 + c * .8;
      html(sc, x, 200, 580, `<div style="border-top:4px solid ${col};padding-top:16px;font:800 30px 'Plus Jakarta Sans',sans-serif;color:${col}">${title}</div>`, 't pop', d0);
      rows.forEach(([h, t], r) => html(sc, x, 290 + r * 150, 580,
        `<div style="font:700 23px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</div><div style="font:500 19px/1.45 Inter,sans-serif;color:#53616C;margin-top:6px">${t}</div>`, 't pop', d0 + .2 + r * .15));
    });
  }

  { const st = document.createElement('style');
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
  window.extraScenes = true;
})();
