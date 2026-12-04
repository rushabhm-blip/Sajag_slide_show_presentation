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
    img(sc, x, 230, w, `images/site/${f}.webp`, 'Interview in the field', .2 + i * .3, 'height:520px;object-fit:contain'));
  [['24', 'people interviewed on the street'], ['07', 'stationary stakeholders along the path: guards, vendors, drivers'], ['18 / 24', 'had felt unsafe, or wanted to leave a place']]
    .forEach(([b, t], i) => html(sc, 60 + i * 580, 800, 540,
      `<div style="border-top:3px solid ${INK};padding-top:14px"><div style="font:700 52px/1 'Plus Jakarta Sans',sans-serif">${b}</div>
       <div style="font:22px/1.4 Inter,sans-serif;color:${MUTED};margin-top:6px">${t}</div></div>`, 't pop', 1.2 + i * .2));

  /* ---- empathy map (original) ---- */
  sc = section('empathy', 2100, 1800, 1120, 'Empathy mapping, and what I inferred');
  { // a classic empathy map: the people in the middle, four quadrants of short notes around them
    const Q = { Says: ['#C54343', '#fde4f1', 0, 0], Thinks: ['#0066ff', '#e3eeff', 1, 0], Does: ['#287C55', '#e3f4ea', 0, 1], Feels: ['#b45309', '#fdf0dc', 1, 1] };
    const N = {
      Says: [['"Authorities take too long"', 'tea-stall vendor'], ['"The street used to be dark"', 'fruit seller'], ['"Late nights are risky"', 'driver, guard']],
      Thinks: [['Reporting is not worth it'], ['I know the risky hours'], ['A quick fix protects others']],
      Does: [['Puts stones around a hole'], ['Gives first aid after crashes'], ['Sees hazards, never reports']],
      Feels: [['Frustrated by slow replies'], ['Worried for passers-by'], ['Alert at night']],
    };
    const X0 = 40, Y0 = 150, QW = 470, QH = 385, CX = X0 + QW, CY = Y0 + QH;
    html(sc, 40, 10, 1700, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">Empathy map · the people along the path</div>
      <div style="font:700 52px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">They already care. <em style="font-weight:400">They just have no channel.</em></div>`, 't');
    html(sc, 0, 0, 1800, `<svg width="1800" height="1120" style="position:absolute;left:0;top:0">
      <path d="M${X0},${CY} H${X0 + 2 * QW}" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="8 8"/><path d="M${CX},${Y0} V${Y0 + 2 * QH}" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="8 8"/>
      <circle cx="${CX}" cy="${CY}" r="92" fill="#fff" stroke="#0f172a" stroke-width="3"/></svg>`, 't pop', .1);
    html(sc, CX - 80, CY - 52, 160, `<div style="text-align:center"><div style="font:800 46px/1 'Plus Jakarta Sans',sans-serif;color:${INK}">5</div><div style="font:600 15px/1.25 Inter,sans-serif;color:#53616C;margin-top:4px">vendors, guards<br>and a driver</div></div>`, 't pop', .2);
    Object.entries(Q).forEach(([name, [col, bg, qx, qy]], qi) => {
      const ox = X0 + qx * QW, oy = Y0 + qy * QH, d = .3 + qi * .2;
      // quadrant name in the outer corner
      html(sc, qx ? ox + QW - 220 : ox + 10, qy ? oy + QH - 52 : oy + 8, 210,
        `<div style="font:800 30px 'Plus Jakarta Sans',sans-serif;color:${col};text-align:${qx ? 'right' : 'left'}">${name}</div>`, 't pop', d);
      // three notes, keeping clear of the centre circle
      const slots = qy ? [[0, 110], [1, 110], [qx ? 0 : 1, 240]] : [[0, 60], [1, 60], [qx ? 1 : 0, 185]];
      N[name].forEach(([t, who], k) => {
        const [c, y] = slots[k];
        html(sc, ox + 14 + c * 228, oy + y + (qy ? 0 : 0), 212,
          `<div style="height:108px;box-sizing:border-box;background:${bg};border-radius:6px;box-shadow:0 4px 12px rgba(15,23,42,.10);padding:12px 14px;display:flex;flex-direction:column;justify-content:center;transform:rotate(${k % 2 ? 1.2 : -1.2}deg)">
            <div style="font:700 19px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK}">${t}</div>${who ? `<div style="font:500 14px Inter,sans-serif;color:#53616C;margin-top:5px">${who}</div>` : ''}</div>`, 't pop', d + .1 + k * .08);
      });
    });
    // pains and gains, as pills
    [['Pains', '#C54343', '#fdf1f1', ['No reply', 'Dark streets at night', 'Unsafe footpaths']],
     ['Gains they want', '#287C55', '#eaf6ef', ['A fix as fast as their own', 'Know the risk first', 'Help close by']]].forEach(([t, c, bg, items], i) =>
      html(sc, 40, 955 + i * 66, 1000, `<div style="display:flex;align-items:center;gap:12px"><b style="width:200px;flex:none;font:800 15px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:${c}">${t}</b>${items.map(x =>
        `<span style="background:${bg};color:${INK};border-radius:999px;padding:9px 18px;font:600 18px Inter,sans-serif">${x}</span>`).join('')}</div>`, 't pop', 1.1 + i * .15));
  }
  { // what I inferred, and what Sajag does about it
    const QC = { Says: '#C54343', Thinks: '#0066ff', Does: '#287C55', Feels: '#b45309' };
    const INF = [
      ['Care exists; no channel', ['Does', 'Thinks'], 'Report in seconds'],
      ['Silence ends reporting', ['Says', 'Feels'], 'Visible status'],
      ['Locals know the risky spots', ['Thinks', 'Says'], 'Mark it, others confirm'],
      ['First help is someone nearby', ['Does'], 'Nearby Help, with 112'],
    ];
    html(sc, 1080, 150, 700, `<div style="display:flex;justify-content:space-between;font:700 18px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C"><span>What I inferred</span><span style="color:#0066ff;margin-right:20px">So Sajag…</span></div>`, 't pop', .9);
    html(sc, 0, 0, 1800, `<svg width="1800" height="1120" style="position:absolute;left:0;top:0;pointer-events:none"><defs><marker id="em-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L10,5L0,10z" fill="#0066ff"/></marker></defs>${INF.map((_, i) =>
      `<path d="M1478,${264 + i * 190} H1518" stroke="#0066ff" stroke-width="3" fill="none" marker-end="url(#em-a)"/>`).join('')}</svg>`, 't pop', 1.2);
    INF.forEach(([h, from, so], i) => {
      const y = 204 + i * 190, d = 1 + i * .2;
      html(sc, 1080, y, 390, `<div style="height:120px;box-sizing:border-box;background:#fff;border-radius:16px;box-shadow:0 5px 18px rgba(15,23,42,.09);padding:14px 18px;display:flex;flex-direction:column;justify-content:center">
        <div style="display:flex;gap:10px;align-items:center"><span style="flex:none;background:#F5BFDF;border-radius:999px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;font:800 15px 'Plus Jakarta Sans',sans-serif">${i + 1}</span><b style="font:800 22px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</b></div>
        <div style="display:flex;gap:8px;margin:10px 0 0 42px">${from.map(f => `<span style="font:700 13px Inter,sans-serif;color:${QC[f]};border:1.5px solid ${QC[f]};border-radius:999px;padding:2px 10px">${f}</span>`).join('')}</div></div>`, 't pop', d);
      html(sc, 1528, y + 22, 240, `<div style="height:76px;box-sizing:border-box;background:#0066ff;color:#fff;border-radius:14px;padding:0 18px;display:flex;align-items:center;font:800 20px/1.2 'Plus Jakarta Sans',sans-serif">${so}</div>`, 't pop', d + .1);
    });
  }

  /* ---- ranking matrix (original) ---- */
  sc = section('ranking', 4200, 1800, 1260, 'What feels unsafe, ranked');
  img(sc, 0, 20, 1800, 'images/site/ranking.webp', 'Ranking of what feels unsafe');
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
  // (the six faint ghost journeys are replaced by three illustrative journeys in js/diagrams.js, jr-older / jr-parent / jr-sanitation)

  /* ---- Ideas & Solutions: the website's own sketches, workflow and screens, one frame each ---- */
  const FY = 21000;
  const frame4 = (id, x, w, h, label) => { const e = section(id, x, w, h, label); e.style.top = FY + 'px'; return e; };
  // all the hand sketches on one page: the first idea, the safety sketches from the workflow sheet, and what each became
  sc = frame4('sk-a', 0, 1800, 1130, 'Ideas and solutions: the sketches');
  html(sc, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">04 / Ideation · by hand</div>
    <div style="font:800 66px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-2px">Ideas &amp; <em style="font-weight:400">Solutions</em></div>`, 't');
  // ideas-a has wide margins of its own: scale it up and crop to the drawing
  html(sc, 0, 180, 1000, `<div style="width:1000px;height:650px;overflow:hidden;position:relative"><img src="images/site/ideas-a.webp" alt="Hand sketches: a city map and the phone ideas" style="position:absolute;left:-240px;top:-10px;width:1500px;display:block"></div>`, 't pop', .15);
  { const k = 920 / 1084, X0 = 120, X1 = 920;   // ideas-d, cropped to the safety sketches; transport (right of x 920) is parked
    html(sc, 1090, 180, Math.round((X1 - X0) * k), `<div style="width:${Math.round((X1 - X0) * k)}px;height:920px;overflow:hidden;position:relative">
      <img src="images/site/ideas-d.webp" alt="Sketches: marking an unsafe area and reporting an incident" style="position:absolute;left:${-X0 * k}px;top:${-90 * k}px;width:${1500 * k}px;display:block"><div style="position:absolute;right:0;top:0;width:90px;height:130px;background:#fff"></div></div>`, 't pop', .4); }
  const FROM = [['Press and hold for intensity', 'Hold, then drag to mark an area'], ['Police track the notes', 'Others on the route are warned'],
    ['101, 100, 108', 'One button for 112'], ['Transportation', 'Parked: Sajag stays on safety']];
  html(sc, 0, 870, 1000, `<div style="border-top:2px solid #e2e8f0;padding-top:18px"><div style="font:700 17px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#0066ff;margin-bottom:12px">From sketch to app</div>
    <div style="display:grid;grid-template-columns:1fr;gap:10px">${FROM.map(([a, b]) => `<div style="font:500 20px/1.35 Inter,sans-serif;color:#53616C">${a} <span style="color:#0066ff">→</span> <b style="color:${INK}">${b}</b></div>`).join('')}</div></div>`, 't pop', .7);
  sc = frame4('sk-b', 2000, 1500, 501, 'The workflow of the app');
  img(sc, 0, 0, 1500, 'images/site/ideas-b.webp', 'Workflow for the application (safety part)');
  html(sc, 0, 530, 1500, `<div style="font:500 22px/1.45 Inter,sans-serif;color:#53616C;border-top:2px solid #e2e8f0;padding-top:16px"><b style="color:${INK}">From sketch to app:</b> the sketch lists 101, 100 and 108. In the app these became one button for 112, the single emergency number, so nobody has to remember which to call.</div>`, 't pop', .5);
  sc = frame4('sk-c', 4000, 1500, 841, 'Unsecure area marker and report an incident');
  img(sc, 0, 0, 1500, 'images/site/ideas-c.webp', 'Unsecure area marker, report an incident, and the transport screens');
  sc = frame4('sk-d', 6000, 1500, 1174, 'Transportation screens, with the rest of the workflow for reference');
  img(sc, 0, 0, 1500, 'images/site/ideas-d.webp', 'The workflow and its screens, with the transportation block outlined');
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
    ${['Home', 'Safety', 'Report', 'Profile'].map(n => `<span style="padding:6px 16px;border-radius:14px;${n === on ? 'background:#dbe7ff;color:' + A.blue : ''}">${n}</span>`).join('')}</div>`;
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
    <div style="font:13px/1.4 Inter,sans-serif;color:${A.mut};margin:12px 4px">Only people from your bus who opted in are asked. You can decline or end it any time.</div>`, 'Home');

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
    <div style="font:13px/1.4 Inter,sans-serif;color:${A.mut};margin:12px 4px">One tap as you walk past. No form, no typing.</div>`, 'Safety');

  const S5 = phone('Green points', `
    ${card(`<div style="font:600 13px Inter,sans-serif;color:${A.mut}">YOUR POINTS</div><div style="font:800 40px Inter,sans-serif;margin-top:2px">1,250 <span style="font-size:18px;color:${A.mut};font-weight:500">pts</span></div><div style="margin-top:8px;height:8px;border-radius:6px;background:#e2e8f0"><div style="width:72%;height:100%;border-radius:6px;background:${A.grn}"></div></div><div style="font:14px Inter,sans-serif;color:${A.mut};margin-top:6px">250 pts to your next reward</div>`)}
    <div style="font:600 13px Inter,sans-serif;color:${A.mut};letter-spacing:1px;margin:14px 4px 8px">EARNED THIS WEEK</div>
    ${card([['Confirmed a hazard', '+10'], ['Shared an auto home', '+10'], ['Walked a companion home', '+15']].map(([t, v]) => `<div style="display:flex;justify-content:space-between;padding:7px 0;font:600 16px Inter,sans-serif"><span>${t}</span><span style="color:${A.grn}">${v}</span></div>`).join(''), 'padding:8px 18px')}
    <div style="font:600 13px Inter,sans-serif;color:${A.mut};letter-spacing:1px;margin:14px 4px 8px">SPEND</div>
    <div style="display:flex;gap:10px"><div style="flex:1">${card(`<div style="font:800 17px Inter,sans-serif">₹20 off</div><div style="font:13px Inter,sans-serif;color:${A.mut}">a shared auto home</div>`, 'padding:12px 14px')}</div><div style="flex:1">${card(`<div style="font:800 17px Inter,sans-serif">₹15 off</div><div style="font:13px Inter,sans-serif;color:${A.mut}">metro fare</div>`, 'padding:12px 14px')}</div></div>`, 'Home');

  /* ---- marking an area: hold, then drag (the case study's interaction, animated) ---- */
  sc = nsec('mark-drag', 2300, 1800, 1000, 'Marking an unsafe area: hold, then drag');
  html(sc, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">Moment 02 · marking an area</div>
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
  html(sc, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">Moment 02 · how help is found</div>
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
    ['Runs with 112, never instead of it', '112 is called at the same moment.'],
    ['Nearest verified people first', 'Off-duty police, doctors, guards, then volunteers.'],
    ['One accepts, the rest stand down', 'Only that person sees her exact location.'],
    ['Safe by design', 'Identity hidden until someone accepts.'],
    ['Walk with me uses the same system', 'Asked quietly, of people from her bus.']
  ].map(([h, t], i) => `<div style="border-top:3px solid #0f172a;padding:12px 0 22px;opacity:1"><div style="font:800 28px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px">${h}</div><div style="font:500 21px/1.4 Inter,sans-serif;color:#53616C;margin-top:6px">${t}</div></div>`).join(''), 't pop', 1.2);

  /* ---- the design process, step by step: what I did, and what each step led to ---- */
  const PY = 25000;
  const psec = (id, x, w, h, label) => { const e = section(id, x, w, h, label); e.style.top = PY + 'px'; return e; };
  sc = psec('process', 0, 2240, 1180, 'The design process');
  head(sc, 'How I got here · Double Diamond', 'The design <em style="font-weight:400">process</em>', 0, 0, 2200);
  { const PH = [
      ['01', 'Discover', 'discover', [
        ['1.1', 'Explore', 'Everyday city needs: keywords, the news, NCRB data.', 'safety, transport and street upkeep overlap'],
        ['1.2', 'Mapping', 'System mapping, reinforcing loops, iceberg, leverage points.', 'the loops that keep problems unreported'],
        ['1.3', 'Sense making', 'Street interviews, observations, affinity mapping, how might we.', '0 of 23 had reported'],
      ]],
      ['02', 'Define', 'define', [
        ['2.1', 'Frame', 'As-is and to-be mapping, personas, empathy mapping.', 'the student, the commuter, the vendor'],
        ['2.2', 'Evaluate', 'Competitor analysis, existing journeys, gap analysis.', 'the gaps between disconnected systems'],
      ]],
      ['03', 'Develop', 'develop', [
        ['3.1', 'Ideate', 'Brainstorming by hand, solution mapping, why Sajag.', 'one connected companion'],
        ['3.2', 'Structure', 'Site map, content sorting, information architecture.', 'one home for getting home, safety and reporting'],
        ['3.3', 'Design', 'User journeys, task flows, low- and mid-fidelity wireframes.', 'the flows and screens for three problems'],
      ]],
      ['04', 'Deliver', 'deliver', [
        ['4.1', 'Build', 'Prototyping the experience.', 'a working app'],
        ['4.2', 'Validate', 'Usability testing, then folding in the feedback.', 'questions turned into decisions'],
        ['4.3', 'Reflect', 'Learnings and next steps.', 'walk with me, still here, nearby help'],
      ]],
    ];
    const CW = 520, GAP = 40;
    // the double diamond as a diagram: each diamond opens out (diverge) then narrows (converge);
    // each half sits exactly over its phase column, and the three points are the milestones
    { const MY = 300, HH = 125, W = 1100;
      const tone = [['#eef4ff', '#d6e5ff', '#0066ff'], ['#fdeef6', '#f9d5e9', '#b8327a']];
      const D = (x0, k, lab) => { const cx = x0 + W / 2, [a, b, s] = tone[k];
        return `<path d="M${x0},${MY} L${cx},${MY - HH} L${cx},${MY + HH} Z" fill="${a}"/>
          <path d="M${cx},${MY - HH} L${x0 + W},${MY} L${cx},${MY + HH} Z" fill="${b}"/>
          <path d="M${x0},${MY} L${cx},${MY - HH} L${x0 + W},${MY} L${cx},${MY + HH} Z" fill="none" stroke="${s}" stroke-width="2.5" stroke-linejoin="round"/>
          <line x1="${cx}" y1="${MY - HH}" x2="${cx}" y2="${MY + HH}" stroke="${s}" stroke-width="1.5" stroke-dasharray="5 6" opacity=".6"/>
          <text x="${cx}" y="${MY - HH - 20}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" letter-spacing="2.5" fill="${s}">${lab}</text>`; };
      // a phase name inside each half, with which way it moves
      const P = (x, name, how, col) => `<text x="${x}" y="${MY + 4}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="${INK}">${name}</text>
          <text x="${x}" y="${MY + 34}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="17" fill="${col}">${how}</text>`;
      const dot = (x, col) => `<circle cx="${x}" cy="${MY}" r="11" fill="#fff" stroke="${col}" stroke-width="4"/>`;
      html(sc, 0, 0, 2240, `<svg width="2240" height="460" style="display:block;overflow:visible">
        ${D(0, 0, 'THE RIGHT PROBLEM')}${D(W, 1, 'THE RIGHT SOLUTION')}
        ${P(360, 'Discover', '← go wide →', '#0066ff')}${P(740, 'Define', '→ narrow down ←', '#0066ff')}
        ${P(1460, 'Develop', '← go wide →', '#b8327a')}${P(1840, 'Deliver', '→ narrow down ←', '#b8327a')}
        ${dot(11, '#0066ff')}${dot(W, INK)}${dot(2 * W - 11, '#b8327a')}</svg>`, 't pop', .1);
      // the milestones under the three points
      const ms = (x, al, k, t) => html(sc, x, MY + HH + 22, 420, `<div style="text-align:${al};font:700 14px Inter,sans-serif;letter-spacing:1.8px;text-transform:uppercase;color:#53616C">${k}</div><div style="text-align:${al};font:800 21px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK};margin-top:4px">${t}</div>`, 't pop', .5);
      ms(0, 'left', 'Start', 'Everyday city problems');
      ms(W - 210, 'center', 'Problem defined', 'Nobody faces the city alone');
      ms(2 * W - 420, 'right', 'Outcome', 'Sajag, built and tested'); }
    PH.forEach(([n, name, img, steps], c) => {
      const x = c * (CW + GAP), d0 = .3 + c * 1.1;
      html(sc, x, 530, CW, `<div style="height:150px;display:flex;align-items:flex-end;justify-content:center"><img src="images/site/dp-${img}.png" alt="${name}" style="mix-blend-mode:multiply;max-height:150px;max-width:${CW - 40}px;display:block"></div>`, 't pop', d0);
      html(sc, x, 700, CW, `<div style="border-top:3px solid ${INK};padding-top:14px;font:800 34px 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px;color:${INK}">${n} <span style="font-weight:400;font-style:italic">${name}</span></div>`, 't pop', d0 + .1);
      steps.forEach(([k, t, did, led], r) => html(sc, x, 790 + r * 135, CW,
        `<div style="display:flex;gap:14px;align-items:flex-start">
          <div style="background:#F5BFDF;color:${INK};border-radius:999px;min-width:50px;height:34px;display:flex;align-items:center;justify-content:center;font:800 16px 'Plus Jakarta Sans',sans-serif">${k}</div>
          <div><div style="font:800 26px/1.15 'Plus Jakarta Sans',sans-serif;color:${INK}">${t}</div>
            <div style="font:600 23px/1.35 Inter,sans-serif;color:#0066ff;margin-top:10px">→ ${led}</div></div></div>`, 't pop', d0 + .25 + r * .25));
      if (c < PH.length - 1) html(sc, x + CW + 2, 715, GAP, `<div style="font:700 28px Inter,sans-serif;color:#94a3b8;text-align:center">→</div>`, 't pop', d0 + .9);
    });
  }

  /* ---- the process in diagrams: one original diagram per step, briefly ---- */
  const PD = [
    ['pd-explore', '1.1 Explore', 'What already exists', 'Apps and sites for reporting city problems, each covering one slice.', 'images/site/audit-apps.jpg'],
    ['pd-mapping', '1.2 Mapping', 'Vicious loops in the system', 'Blind spots, distrust and unsafe streets feed each other; reporting breaks the loop.', 'images/site/sys-loops.jpg'],
    ['pd-sense', '1.3 Sense making', 'What feels unsafe, ranked', 'Interview findings grouped and ranked: recognised risks, unreported places.', 'images/site/ranking.webp'],
    ['pd-frame', '2.1 Frame', 'Empathy mapping', 'What people think, say, feel and do on these streets.', 'images/site/empathy.webp'],
    ['pd-ideate', '3.1 Ideate', 'Ideas by hand', 'Press and hold to mark an unsafe area, pin a comment or voice note, and let police track them.', 'images/site/sketch-ideas.jpg'],
    ['pd-structure', '3.2 Structure', 'One home, connected paths', 'Getting home, safety, City Makers, voice, profile and the silent shortcut.', 'images/site/info-design.jpg'],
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
  sc = psec('ai-use', 2700, 1900, 900, 'How I used AI, and where I did not');
  head(sc, 'Authenticity', 'Where AI helped, <em style="font-weight:400">and where it did not belong</em>', 0, 0, 1900);
  { const COLS = [
      ['Where I used AI', '#0066ff', 'AI', [
        ['Reconstructing real incidents', 'labelled as reconstructions'],
        ['Building the prototype', 'from my screens and flows'],
        ['Reading long sources', 'every number checked'],
        ['Making the scenario clips', 'from real app screens'],
      ]],
      ['What I weighed', '#b45309', '⚖', [
        ['Honesty', 'generated ≠ evidence'],
        ['Privacy', 'no names, no real faces'],
        ['Accuracy', 'NCRB, MoRTH, interviews'],
        ['People\'s voices', 'quotes never written for them'],
      ]],
      ['Where I kept AI out', '#287C55', '✋', [
        ['Talking to people', '24 interviews, in person'],
        ['Making sense of it', 'insights from the research'],
        ['Sketching and deciding', 'by hand, by me'],
        ['Testing', 'real people, real reactions'],
      ]],
    ];
    COLS.forEach(([title, col, ic, rows], c) => {
      const x = c * 640, d0 = .3 + c * .6;
      html(sc, x, 200, 600, `<div style="display:flex;align-items:center;gap:16px"><span style="flex:none;width:64px;height:64px;border-radius:50%;background:${col};color:#fff;font:800 26px/64px 'Plus Jakarta Sans',sans-serif;text-align:center">${ic}</span><span style="font:800 32px 'Plus Jakarta Sans',sans-serif;color:${col}">${title}</span></div>`, 't pop', d0);
      rows.forEach(([h, t], r) => html(sc, x, 300 + r * 140, 600,
        `<div style="height:120px;box-sizing:border-box;border-left:7px solid ${col};background:#fff;border-radius:14px;box-shadow:0 5px 18px rgba(15,23,42,.08);padding:0 22px;display:flex;flex-direction:column;justify-content:center"><div style="font:800 25px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</div><div style="font:500 19px/1.35 Inter,sans-serif;color:#53616C;margin-top:5px">${t}</div></div>`, 't pop', d0 + .2 + r * .12));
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
  /* ---- from small to serious: the two cases told in the talk, as escalation paths (like the butterfly effect) ---- */
  { const s = document.createElement('section');
    s.className = 'scene diag'; s.id = 'escalate';
    s.style.cssText = 'left:0px;top:-2650px;width:1900px;height:980px';
    s.setAttribute('aria-label', 'From small to serious');
    world.appendChild(s);
    head(s, 'The two cases · from small to serious', 'Small things, left alone, <em style="font-weight:400">become serious</em>');
    // each step a little bigger and redder than the one before; the path climbs as it gets worse
    const R = [9, 13, 17, 22, 28], C = ['#94a3b8', '#a8868f', '#b96b70', '#c25856', '#C54343'];
    const XS = [440, 790, 1140, 1490, 1790], RISE = [0, -18, -40, -66, -96];
    const CASES = [
      ['The pothole', 'Budigere Cross, Bengaluru', 'Safety × Transportation × Street upkeep', 440, [
        ['Potholes on the road'], ['Left there'], ['She swerves, and falls', 'as early reports said'], ['A lorry runs her over'], ['A student, 22, dies', 'public anger over roads']]],
      ['The parked bus', 'Swargate depot, Pune', 'Safety × Transportation', 820, [
        ['A bus left unattended', 'in a busy depot yard'], ['Nobody answers for the yard'], ['She is misled about her bus'], ['Taken to the parked bus'], ['She is assaulted', 'inquiry into depot lapses']]],
    ];
    let svg = '<svg width="1900" height="980" style="position:absolute;left:0;top:0;overflow:visible">';
    CASES.forEach(([, , , by, st]) => {
      const P = XS.map((x, i) => [x, by + RISE[i]]);
      let d = `M${P[0][0]},${P[0][1]}`;
      for (let i = 1; i < P.length; i++) { const mx = (P[i - 1][0] + P[i][0]) / 2; d += ` C${mx},${P[i - 1][1]} ${mx},${P[i][1]} ${P[i][0]},${P[i][1]}`; }
      svg += `<path d="${d}" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>`;
      // where a report would have stopped it: between the first and second step
      const cx = (XS[0] + XS[1]) / 2;
      svg += `<line x1="${cx}" y1="${by - 92}" x2="${cx}" y2="${by + 30}" stroke="#0066ff" stroke-width="3" stroke-dasharray="7 7"/>
        <circle cx="${cx}" cy="${by - 8}" r="15" fill="#fff" stroke="#0066ff" stroke-width="3"/>
        <path d="M${cx - 6},${by - 14} L${cx + 6},${by - 2} M${cx + 6},${by - 14} L${cx - 6},${by - 2}" stroke="#0066ff" stroke-width="3" stroke-linecap="round"/>`;
      P.forEach(([x, y], i) => { svg += `<circle cx="${x}" cy="${y}" r="${R[i]}" fill="${i ? C[i] : '#fff'}" stroke="${C[i]}" stroke-width="4"/>`; });
    });
    svg += '</svg>';
    html(s, 0, 0, 1900, svg, 't pop', .2);
    CASES.forEach(([name, where, tag, by, st], k) => {
      const d0 = .4 + k * 1.4;
      html(s, 60, by - 70, 300, `<div style="font:800 32px/1.1 'Plus Jakarta Sans',sans-serif;color:${INK}">${name}</div>
        <div style="font:500 18px Inter,sans-serif;color:${MUTED};margin-top:6px">${where}</div>
        <div style="display:inline-block;margin-top:12px;border:1.5px solid ${INK};border-radius:20px;padding:3px 12px;font:600 14px Inter,sans-serif">${tag}</div>`, 't pop', d0);
      html(s, (XS[0] + XS[1]) / 2 - 150, by - 140, 300, `<div style="text-align:center;font:700 18px/1.3 Inter,sans-serif;color:#0066ff">Reported and fixed here,<br>it stops</div>`, 't pop', d0 + .3);
      st.forEach(([l, sub], i) => {
        const x = XS[i], y = by + RISE[i], last = i === st.length - 1;
        html(s, last ? x - 250 : x - 140, y + R[i] + 16, last ? 280 : 280, `<div style="text-align:${last ? 'right' : 'center'};font:${last ? 800 : 700} ${last ? 24 : 21}px/1.25 'Plus Jakarta Sans',sans-serif;color:${i >= 3 ? '#C54343' : INK}">${l}${sub ? `<div style="font:500 16px/1.3 Inter,sans-serif;color:${MUTED};margin-top:4px">${sub}</div>` : ''}</div>`, 't pop', d0 + .3 + i * .25);
      });
    });
    html(s, 60, 925, 1800, `<div style="display:flex;justify-content:space-between;font:700 16px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#94a3b8"><span>Small, and easy to fix</span><span style="color:#C54343">Serious, and too late</span></div>`, 't pop', 3.2);
  }

  /* ---- opportunity map: a hub-and-branch map (after Idea Couture's "Dining DIYversity"): safety at the hub,
     four opportunity areas on the inner ring, findings and what Sajag does as leaves, one news photo per area ---- */
  { const s = document.createElement('section');
    s.className = 'scene diag'; s.id = 'oppmap';
    s.style.cssText = 'left:0px;top:-3950px;width:1900px;height:1080px';
    s.setAttribute('aria-label', 'Opportunity map');
    world.appendChild(s);
    head(s, 'Opportunity map · what Sajag takes on', 'One focus: <em style="font-weight:400">people’s safety in the city</em>');
    const H = [950, 600], SX = 1.6;                       // the map is wider than it is tall
    const at = (deg, d) => [H[0] + Math.cos(deg * Math.PI / 180) * d * SX, H[1] + Math.sin(deg * Math.PI / 180) * d];
    // [angle, colour, area, photo, leaves: [text, isFeature]]
    const A = [
      [232, '#b45309', 'Know before<br>you go', 'news-dark', [['Dark streets'], ['Silent places'], ['Mark an area', 1], ['Heads-up warnings', 1]]],
      [308, '#0066ff', 'Report what<br>endangers people', 'news-pit', [['0 of 23 had reported'], ['Photo and pin report', 1], ['See it fixed', 1], ['Doubtful reports held', 1]]],
      [128, '#287C55', 'Never alone<br>on the way', 'news-lastmile', [['Late nights'], ['The last stretch home'], ['Walk with me', 1], ['Regulars', 1], ['Women-only shared auto', 1]]],
      [52, '#C54343', 'Help,<br>fast', 'news-swargate', [['Unsure help will come'], ['No time to type'], ['SOS and 112', 1], ['Nearby Help', 1], ['Fall check', 1]]],
    ];
    const OFF = { 4: [-27, -9, 9, 27], 5: [-30, -15, 0, 15, 30] };
    let svg = '<svg width="1900" height="1080" style="position:absolute;left:0;top:0;overflow:visible">';
    [175, 330].forEach(r => { svg += `<ellipse cx="${H[0]}" cy="${H[1]}" rx="${r * SX}" ry="${r}" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round"/>`; });
    A.forEach(([a, col, , , leaves]) => {
      const T = at(a, 175);
      svg += `<line x1="${H[0]}" y1="${H[1]}" x2="${T[0]}" y2="${T[1]}" stroke="${col}" stroke-width="2"/>`;
      const P = at(a, 440); svg += `<line x1="${T[0]}" y1="${T[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#cbd5e1" stroke-width="1.2"/>`;
      leaves.forEach((_, k) => { const L = at(a + OFF[leaves.length][k], k % 2 ? 350 : 285); svg += `<line x1="${T[0]}" y1="${T[1]}" x2="${L[0]}" y2="${L[1]}" stroke="#cbd5e1" stroke-width="1.2"/>`; });
    });
    svg += '</svg>';
    html(s, 0, 0, 1900, svg, 't pop', .1);
    const lab = at(180, 330);
    html(s, lab[0] - 200, lab[1] - 13, 400, `<div style="text-align:center"><span style="background:#fff;padding:0 12px;font:700 13px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#94a3b8">Our zone · safety</span></div>`, 't pop', .2);
    // the hub
    html(s, H[0] - 105, H[1] - 105, 210, `<div style="width:210px;height:210px;border-radius:50%;background:#0066ff;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
      <div style="font:800 22px/1.15 'Plus Jakarta Sans',sans-serif">People’s safety<br>in the city</div>
      <div style="font:500 13px Inter,sans-serif;opacity:.8;margin-top:8px">what Sajag is for</div></div>`, 't pop', .3);
    A.forEach(([a, col, t, photo, leaves], i) => {
      const d0 = .6 + i * .35, T = at(a, 175), P = at(a, 440);
      html(s, T[0] - 66, T[1] - 66, 132, `<div style="width:132px;height:132px;border-radius:50%;background:#fff;border:2.5px solid ${col};display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;padding:0 10px;font:700 16px/1.2 'Plus Jakarta Sans',sans-serif;color:${col}">${t}</div>`, 't pop', d0);
      html(s, P[0] - 62, P[1] - 62, 124, `<div style="width:124px;height:124px;border-radius:50%;background:url(images/${photo}.jpg) 50% 66% / 290% auto no-repeat;border:3px solid #fff;box-shadow:0 6px 18px rgba(15,23,42,.18)"></div>`, 't pop', d0 + .1);
      leaves.forEach(([txt, f], k) => {
        const L = at(a + OFF[leaves.length][k], k % 2 ? 350 : 285), r = f ? 56 : 50;
        html(s, L[0] - r, L[1] - r, 2 * r, `<div style="width:${2 * r}px;height:${2 * r}px;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 9px;${f
          ? `background:color-mix(in srgb,${col} 10%,#fff);border:1.5px solid ${col};color:${col};font:700 14px/1.2 Inter,sans-serif`
          : `background:#fff;border:1.5px dashed #94a3b8;color:#64748b;font:italic 500 13.5px/1.2 Inter,sans-serif`}">${txt}</div>`, 't pop', d0 + .2 + k * .08);
      });
    });
    html(s, 60, 1030, 900, `<div style="display:flex;gap:30px;align-items:center;font:600 15px Inter,sans-serif;color:#64748b">
      <span><b style="display:inline-block;width:16px;height:16px;border-radius:50%;border:1.5px dashed #94a3b8;vertical-align:-4px;margin-right:8px"></b>What I found</span>
      <span><b style="display:inline-block;width:16px;height:16px;border-radius:50%;border:1.5px solid #0066ff;background:#0066ff14;vertical-align:-4px;margin-right:8px"></b>What Sajag does about it</span></div>`, 't pop', 2.2);
  }

  window.extraScenes = true;
})();
