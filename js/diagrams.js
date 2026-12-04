/* Live, animated rebuilds of the Sajag case-study diagrams (rushworks.in/projects/sajag).
   Each diagram is drawn into an empty .scene. When a step targets the scene it gets
   the class "live" (draw-on animations run) and an optional reveal level (layers/steps). */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const INK = '#0f172a', MUTED = '#64748b', BLUE = '#0066ff';
  const C = { red: '#e5484d', blue: '#3e63dd', olive: '#b5a000', pink: '#d6409f', green: '#22a06b', teal: '#12a594', amber: '#f5a524' };
  let uid = 0;

  const css = `
  .diag{position:absolute}
  .diag svg.base{position:absolute;left:0;top:0;overflow:visible}
  .diag .t{position:absolute;font-family:'Plus Jakarta Sans',Inter,sans-serif;color:${INK}}
  .diag h2{font-family:'Plus Jakarta Sans',Inter,sans-serif;font-weight:700;letter-spacing:-2px;margin:0;position:absolute}
  .diag h2 em{font-weight:400;font-style:italic}
  .diag .lab{font-size:19px;letter-spacing:2px;text-transform:uppercase;color:${MUTED};margin-bottom:8px;font-family:Inter,sans-serif}
  .diag .txt{font-size:27px;line-height:1.38;font-family:Inter,sans-serif;color:#334155}
  .diag .txt b{color:${INK};font-weight:700}
  .diag .dtag{position:absolute;border:1.5px solid ${INK};border-radius:22px;background:#fff;padding:7px 16px;font:500 20px Inter,sans-serif;white-space:nowrap}
  .drawmask{transition:none}
  .live .drawmask{stroke-dashoffset:0 !important;transition:stroke-dashoffset var(--d,1.6s) cubic-bezier(.45,0,.2,1) var(--dl,0s)}
  .pop{opacity:0;transform:translateY(14px);transition:none}
  .live .pop{opacity:1;transform:none;transition:opacity .7s ease var(--dl,0s),transform .7s ease var(--dl,0s)}
  svg .pop{transform-box:fill-box;transform-origin:center}
  /* scenes already shown stay drawn (finished) while a neighbouring step is on screen */
  .done .pop{opacity:1;transform:none;transition:none}
  .done .drawmask{stroke-dashoffset:0 !important;transition:none}
  .done .ring .arc{stroke-dashoffset:0 !important;transition:none}
  .done .lp:not(.on) .pop{opacity:0}
  .done .lp:not(.on) .drawmask{stroke-dashoffset:var(--len) !important}
  .rv{opacity:0;transition:opacity .7s ease}
  .rv.on{opacity:1}
  .rv.gone{opacity:0}
  .beam{transform-box:view-box;transition:transform 0s}
  .live .beam{transform:rotate(0deg) !important;transition:transform 1.4s cubic-bezier(.3,1.4,.5,1) .3s}
  .spin{transform-box:view-box}
  .lp.on .spin{animation:loopspin 14s linear var(--dl,0s) infinite}
  .lp{transition:opacity .45s}
  .lp.gone{opacity:0;pointer-events:none}
  .live .lp:not(.on) .pop{opacity:0;transform:translateY(14px);transition:none}
  .live .lp:not(.on) .drawmask{stroke-dashoffset:var(--len) !important;transition:none}
  @keyframes loopspin{to{transform:rotate(360deg)}}
  .ring .arc{transition:none}
  .live .ring .arc{stroke-dashoffset:0 !important;transition:stroke-dashoffset 1.4s ease var(--dl,0s)}
  `;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  function svgEl(tag, attrs = {}, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function base(scene) {
    const w = scene.offsetWidth, h = scene.offsetHeight;
    const s = svgEl('svg', { class: 'base', width: w, height: h, viewBox: `0 0 ${w} ${h}` });
    scene.appendChild(s);
    return s;
  }
  function html(scene, x, y, w, inner, cls = 't pop', dl = 0, extra = '') {
    const d = document.createElement('div');
    d.className = cls;
    d.style.cssText = `left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}--dl:${dl}s;${extra}`;
    d.innerHTML = inner;
    scene.appendChild(d);
    return d;
  }
  // dotted (or solid) path that draws itself when the scene goes live
  function path(svg, d, { color = INK, w = 3, dash = '2 10', dur = 1.6, delay = 0, cls = '' } = {}) {
    const id = 'mk' + (++uid), root = svg.ownerSVGElement || svg;
    const W = root.viewBox.baseVal.width + 400, H = root.viewBox.baseVal.height + 400;
    const mask = svgEl('mask', { id, maskUnits: 'userSpaceOnUse', x: -200, y: -200, width: W, height: H }, svg);
    const mp = svgEl('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': w + 8, class: 'drawmask', 'stroke-linecap': 'round' }, mask);
    const len = mp.getTotalLength();
    mp.style.strokeDasharray = len; mp.style.strokeDashoffset = len; mp.style.setProperty('--len', len);
    mp.style.setProperty('--d', dur + 's'); mp.style.setProperty('--dl', delay + 's');
    const p = svgEl('path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', mask: `url(#${id})`, class: cls }, svg);
    if (dash) p.setAttribute('stroke-dasharray', dash);
    return p;
  }
  function dot(svg, x, y, r, fill, delay, ring) {
    const c = svgEl('circle', ring ? { cx: x, cy: y, r, fill: '#fff', stroke: fill, 'stroke-width': 4, class: 'pop' } : { cx: x, cy: y, r, fill, class: 'pop' }, svg);
    c.style.setProperty('--dl', delay + 's');
    return c;
  }

  /* ---------------- 1. Defining the challenge ---------------- */
  function challenge(scene) {
    // the problem statement first, then what / why / how: each card carries the evidence behind it
    html(scene, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C">Defining the challenge · problem statement</div>`, 't');
    html(scene, 0, 56, 1640, `<div style="font:800 54px/1.16 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.4px;color:${INK}">At home, we are safe. In the city, our safety rests on streets we do not control and people we do not know. So unsafe places <span style="color:#C54343;white-space:nowrap">go unreported</span>, and help is hard to find <em style="font-weight:400">when it is urgent.</em></div>`, 't pop', .2);
    const ico = {
      street: c => `<svg width="34" height="34" viewBox="0 0 34 34"><path d="M10,4 L4,30 M24,4 L30,30 M17,6 V10 M17,15 V19 M17,24 V28" stroke="${c}" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>`,
      people: c => `<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="11" r="6" fill="none" stroke="${c}" stroke-width="2.6"/><path d="M6,31 Q17,14 28,31" fill="none" stroke="${c}" stroke-width="2.6"/></svg>`,
      night: c => `<svg width="34" height="34" viewBox="0 0 34 34"><path d="M22,5 A12,12 0 1 0 29,23 A10,10 0 0 1 22,5 Z" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/></svg>`,
      mute: c => `<svg width="34" height="34" viewBox="0 0 34 34"><path d="M6,8 H28 V22 H15 L9,28 V22 H6 Z" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/><path d="M4,4 L30,30" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/></svg>`,
      loop: c => `<svg width="34" height="34" viewBox="0 0 34 34"><path d="M27,17 A10,10 0 1 1 22,8" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M18,4 L23,8 L18,12" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      warn: c => `<svg width="34" height="34" viewBox="0 0 34 34"><path d="M17,4 L31,29 H3 Z" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/><path d="M17,13 V20 M17,24 V25" stroke="${c}" stroke-width="2.8" stroke-linecap="round"/></svg>`,
    };
    const num = (n, c) => `<span style="flex:none;width:34px;height:34px;border-radius:50%;background:${c};color:#fff;font:800 15px/34px 'Plus Jakarta Sans',sans-serif;text-align:center">${n}</span>`;
    const card = (x, lab, lead, rows, col, bg, dl) => html(scene, x, 340, 520,
      `<div style="background:${bg};border:1.5px solid ${bg === '#fff' ? '#e2e8f0' : 'transparent'};border-radius:22px;padding:28px 30px;height:370px;box-sizing:border-box">
        <div style="font:700 17px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:${col}">${lab}</div>
        <div style="font:800 32px/1.15 'Plus Jakarta Sans',sans-serif;color:${INK};margin:10px 0 22px">${lead}</div>
        ${rows.map(([ic, h, t]) => `<div style="display:flex;gap:16px;align-items:flex-start;margin-bottom:18px"><span style="flex:none;display:flex">${ic}</span>
          <div><b style="font:700 20px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</b><div style="font:500 17px/1.35 Inter,sans-serif;color:#53616C;margin-top:2px">${t}</div></div></div>`).join('')}</div>`, 't pop', dl);
    card(0, 'What · where the risk comes from', 'Three things we cannot control', [
      [ico.street('#C54343'), 'The street', 'Dark stretches, open pits, potholes'],
      [ico.people('#C54343'), 'People we do not know', 'Staring, harassment, no one to step in'],
      [ico.night('#C54343'), 'The hour', '12 of 18 who felt unsafe: after 9 PM']], '#C54343', '#fff', 1.0);
    card(620, 'Why · it keeps happening', 'Nobody reports it, so nothing changes', [
      [ico.mute('#53616C'), '0 of 23 had ever reported', 'Not sure who to tell, or afraid to'],
      [ico.loop('#53616C'), 'No reply, no next report', 'Complaints vanish without a status'],
      [ico.warn('#53616C'), 'The next person walks into it', 'Nobody is warned before they get there']], '#53616C', '#fff', 1.3);
    card(1240, 'How · what Sajag does', 'Safety, shared<br>by all of us', [
      [num('01', '#287C55'), 'Getting home safely', 'Nobody walks the last stretch alone'],
      [num('02', '#0066ff'), 'Reporting without fear', 'A photo and a pin, followed to the fix'],
      [num('03', '#C54343'), 'Help, fast', '112, a contact and people nearby']], '#0066ff', '#f1f6ff', 1.6);
    [520, 1140].forEach((ax, i) => html(scene, ax + 22, 480, 80, '<div style="font:300 56px Inter,sans-serif;color:#94a3b8">→</div>', 't pop', 1.2 + i * .3));
  }

  /* ---------------- 2. Iceberg: the exact vector diagram from rushworks.in, uncovered layer by layer ---------------- */
  function iceberg(scene) {
    const W = scene.offsetWidth, k = W / 921;   // images/site/iceberg.svg is the original, 921 x 607 units
    html(scene, 0, 0, W, `<img src="images/site/iceberg.svg" alt="Iceberg model: events, patterns, system structures, mental models" style="width:${W}px;display:block">`, 't');
    // layer bands in the original (svg units); a white cover hides each layer until its step
    const BANDS = [[8, 168], [168, 309], [309, 446], [446, 607]];
    BANDS.forEach(([y0, y1], i) => {
      if (i === 0) return;
      const m = document.createElement('div');
      m.className = 'rv'; m.dataset.r = 1; m.dataset.hide = i + 1;
      m.style.cssText = `position:absolute;left:${318 * k}px;top:${y0 * k}px;width:${W - 318 * k}px;height:${(y1 - y0) * k + 2}px;background:#fff`;
      scene.appendChild(m);
    });
    // a fifth column: what Sajag does at each depth (the deeper, the harder, and the more it matters)
    const ACT = [
      ['Make it seen', 'A report in seconds, with a photo and an exact pin.'],
      ['Make it count', 'Many reports on one spot are seen together; a repeat adds weight, not noise.'],
      ['Make it owned', 'Routed to the right ward and department, on one shared map; the status cannot go quiet.'],
      ['Make it believable', '"Nothing will change" meets a fix a neighbour has confirmed.'],
    ];
    html(scene, 1370, 22, 400, `<div style="font:700 16px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#287C55">Where Sajag acts</div>`, 't pop', .3);
    BANDS.forEach(([y0, y1], i) => html(scene, 1370, (y0 + y1) / 2 * k - 52, 400,
      `<div style="border-left:4px solid #287C55;padding:4px 0 4px 16px"><div style="font:800 22px 'Plus Jakarta Sans',sans-serif;color:${INK}">${ACT[i][0]}</div>
        <div style="font:500 18px/1.4 Inter,sans-serif;color:${MUTED};margin-top:4px">${ACT[i][1]}</div></div>`, 't pop', .4 + i * .2));
  }

  /* ---------------- 2b. What I inferred: the five inferences the leverage points rest on ---------------- */
  function inferences(scene) {
    html(scene, 0, 0, 1800, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C">Systems thinking · what I inferred</div>
      <div style="font:800 64px/1.08 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px;color:${INK};margin-top:14px">Five inferences, <em style="font-weight:400">five leverage points</em></div>
      <div style="font:500 24px/1.4 Inter,sans-serif;color:${MUTED};margin-top:12px">What I took from the research, and the point on the seesaw each one led to.</div>`, 't');
    const INF = [
      ['The risk is the last stretch, at night', '12 of 18 who felt unsafe: after 9 PM. 8 of 17 on a lonely road.', 'A safe way home', 'Share an auto', '#2b2bff'],
      ['Company makes a street feel safe', 'The first help is someone nearby; empty streets feel even less safe.', 'Safer public spaces', 'Walk with me', '#2b2bff'],
      ['Locals know the risky spots first', 'People on the route know where it happens, long before any office does.', 'Proactive assessment', 'Still here?', '#b5a000'],
      ['Silence ends reporting', 'Complaints close as "resolved" with nothing fixed, so the next one is never made.', 'Verified solution', 'Fix confirmed', '#b5a000'],
      ['Care exists; the channel does not', '0 of 23 had ever reported: not sure who to tell, or afraid to.', 'Civic participation & shared ownership', 'City Makers', '#c0158f'],
    ];
    const CW = 324, GAP = 45, TOP = 270;
    INF.forEach(([h, ev, lp, pill, col], i) => {
      const x = i * (CW + GAP), d = .3 + i * .18;
      html(scene, x, TOP, CW, `<div style="height:520px;box-sizing:border-box;background:#fff;border:1.5px solid #e2e8f0;border-top:6px solid ${col};border-radius:20px;padding:26px 24px;display:flex;flex-direction:column;box-shadow:0 8px 24px rgba(15,23,42,.06)">
        <span style="width:40px;height:40px;border-radius:50%;background:#F5BFDF;font:800 17px/40px 'Plus Jakarta Sans',sans-serif;text-align:center">${i + 1}</span>
        <div style="font:800 30px/1.18 'Plus Jakarta Sans',sans-serif;color:${INK};margin-top:18px">${h}</div>
        <div style="font:500 19px/1.45 Inter,sans-serif;color:${MUTED};margin-top:14px">${ev}</div>
        <div style="margin-top:auto;border-top:1.5px dashed #cbd5e1;padding-top:16px">
          <div style="font:700 13px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#94a3b8">Leverage point</div>
          <div style="font:700 21px/1.25 'Plus Jakarta Sans',sans-serif;color:${col};margin-top:6px;min-height:52px">${lp}</div>
          <span style="display:inline-block;margin-top:12px;background:${col};color:#fff;border-radius:999px;padding:8px 18px;font:800 18px 'Plus Jakarta Sans',sans-serif">${pill}</span></div></div>`, 't pop', d);
    });
    // the same three brackets as the seesaw
    [[0, 1, 'Parameters', 'small shifts'], [2, 3, 'Design', 'how the system works'], [4, 4, 'Intent', 'moves it most']].forEach(([a, b, name, sub], k) => {
      const x0 = a * (CW + GAP), x1 = b * (CW + GAP) + CW;
      html(scene, x0, TOP + 545, x1 - x0, `<div style="border:2px solid #9ca3af;border-top:0;height:14px"></div>
        <div style="text-align:center;margin-top:10px;font:700 22px Inter,sans-serif;color:${INK}">${name} <span style="font-weight:500;color:${MUTED}">· ${sub}</span></div>`, 't pop', 1.3 + k * .15);
    });
  }

  /* ---------------- 3. Leverage points ---------------- */
  function leverage(scene) {
    // Style of the case-study original. The recurring problem sits on the left and holds that side down.
    // Each solution is added further out on the right; the further out, the more it tips the beam.
    const s = base(scene), F = [640, 790], GREY = '#555555';
    html(scene, 560, 70, 900, `<div style="display:flex;align-items:flex-start;gap:4px"><span style="font:800 170px/1 'Plus Jakarta Sans',sans-serif">L</span>
      <span style="margin-top:58px"><span style="font:400 60px/1 'Plus Jakarta Sans',sans-serif">e</span><span style="font:italic 400 76px/1 'Plus Jakarta Sans',sans-serif">verage</span><br>
      <span style="font:italic 400 38px 'Plus Jakarta Sans',sans-serif">Points</span><br>
      <span style="font:24px/1.35 Inter,sans-serif;color:${MUTED}">When can a small change<br>interrupt a recurring problem?</span></span></div>`, 't');
    const PTS = [[320, 'A safe way<br>home', '#2b2bff', 'Share an auto'], [475, 'Safer public<br>spaces', '#2b2bff', 'Walk with me'], [640, 'Proactive<br>assessment', '#b5a000', 'Still here?'],
      [790, 'Verified<br>solution', '#b5a000', 'Fix confirmed'], [965, 'Civic participation &<br>shared ownership', '#c0158f', 'City Makers']];
    const A0 = -12, SWING = 18, sumD = PTS.reduce((t, p) => t + p[0], 0);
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
      // what Sajag puts here, as a pill in the point's colour
      const fw = PTS[i][3].length * 11 + 28, py = i % 2 ? -312 : -262;
      if (i % 2) svgEl('line', { x1: 0, y1: -272, x2: 0, y2: -232, stroke: col, 'stroke-width': 2 }, u);
      svgEl('rect', { x: -fw / 2, y: py, width: fw, height: 40, rx: 20, fill: col }, u);
      const ft = svgEl('text', { x: 0, y: py + 27, 'text-anchor': 'middle', 'font-family': 'Plus Jakarta Sans,sans-serif', 'font-weight': 800, 'font-size': 19, fill: '#fff' }, u);
      ft.textContent = PTS[i][3];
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
    html(scene, 1140, 330, 560, `<div style="font:600 22px/1.4 Inter,sans-serif;color:#c0158f">Coloured pills: what Sajag puts at each point. Most of it sits at the far end, where a small push moves the most.</div>`, 't pop', 1.2);
  }

  /* ---------------- 4. Stakeholders: today vs with Sajag ---------------- */
  function intervene(scene) {
    const s = base(scene);
    html(scene, 60, 20, 1400, `<h2 style="font-size:64px;position:static">Where does Sajag <em>intervene?</em></h2>`, 't');
    const N = {
      p: [250, 590, 190, '01', 'People &amp; communities', 'residents, commuters, visitors, vendors, community groups'],
      s: [920, 590, 150, '02', 'SAJAG', 'Connect · Coordinate · Inform'],
      m: [1330, 270, 130, '04', 'Mobility &amp; amenities', 'buses, metro, parking, public facilities'],
      c: [1480, 560, 125, '03', 'Civic departments', 'ward offices, sanitation, roads, grievance team'],
      e: [1360, 840, 120, '05', 'Safety &amp; emergency', 'police, fire, ambulance'],
      y: [1090, 880, 100, '06', 'Payment &amp; access', 'tickets, passes, banks, merchants'],
      g: [1700, 230, 105, '07', 'Governance &amp; oversight', 'leaders, regulators, funders, auditors'],
    };
    const services = ['m', 'c', 'e', 'y'];
    // today: tangled direct lines from people to every service
    const today = svgEl('g', { class: 'rv', 'data-r': 1, 'data-hide': 2 }, s);
    services.forEach((k, i) => {
      const [x, y] = N[k], [px, py] = N.p;
      svgEl('path', { d: `M${px + 150},${py - 40 + i * 30} C${px + 500},${py - 300 + i * 160} ${x - 400},${y + 250 - i * 120} ${x - N[k][2]},${y}`, fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '2 8', 'stroke-linecap': 'round' }, today);
    });
    const tl = svgEl('text', { x: 60, y: 1040, 'font-family': 'Inter,sans-serif', 'font-size': 26, fill: C.red }, today);
    tl.textContent = 'Today: a different number, office or app for every need';
    // with Sajag: everything routes through one place
    const withS = svgEl('g', { class: 'rv', 'data-r': 2 }, s);
    services.forEach(k => {
      const [x, y, r] = N[k], [sx, sy, sr] = N.s;
      const a = Math.atan2(y - sy, x - sx);
      svgEl('line', { x1: sx + Math.cos(a) * sr, y1: sy + Math.sin(a) * sr, x2: x - Math.cos(a) * r, y2: y - Math.sin(a) * r, stroke: BLUE, 'stroke-width': 3, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }, withS);
    });
    svgEl('path', { d: `M450,560 L760,560`, stroke: INK, 'stroke-width': 2.5, fill: 'none' }, withS);
    svgEl('path', { d: `M760,625 L450,625`, stroke: INK, 'stroke-width': 2.5, fill: 'none' }, withS);
    svgEl('polygon', { points: '768,560 752,551 752,569', fill: INK }, withS);
    svgEl('polygon', { points: '442,625 458,616 458,634', fill: INK }, withS);
    const a1 = svgEl('text', { x: 605, y: 542, 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 19, fill: MUTED }, withS); a1.textContent = 'needs, requests, actions';
    const a2 = svgEl('text', { x: 605, y: 660, 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 19, fill: MUTED }, withS); a2.textContent = 'information, confirmation, progress';
    const tw = svgEl('text', { x: 60, y: 1040, 'font-family': 'Inter,sans-serif', 'font-size': 26, fill: '#287C55' }, withS);
    tw.textContent = 'With Sajag: one place to ask, and one place to hear back';
    // oversight lines
    ['m', 'c'].forEach(k => { const [x, y, r] = N[k], [gx, gy, gr] = N.g; svgEl('line', { x1: gx - gr * .7, y1: gy + gr * .7, x2: x + r * .7, y2: y - r * .3, stroke: '#cbd5e1', 'stroke-width': 2 }, s); });
    // nodes
    Object.entries(N).forEach(([k, [x, y, r, num, name, sub]]) => {
      const isS = k === 's';
      const g = svgEl('g', isS ? { class: 'rv', 'data-r': 2 } : {}, s);
      svgEl('circle', { cx: x, cy: y, r, fill: '#fff', stroke: isS ? BLUE : INK, 'stroke-width': isS ? 4 : 2 }, g);
      const d = html(scene, x - r * .82, y - r * .62, r * 1.64,
        `<div style="text-align:center;color:${isS ? BLUE : INK}"><div style="font:700 ${r > 140 ? 52 : 38}px/1 'Plus Jakarta Sans',sans-serif">${num}</div>
         <div style="font:700 ${r > 140 ? 27 : 21}px/1.2 'Plus Jakarta Sans',sans-serif;margin:6px 0 6px">${name}</div>
         <div style="font:${r > 140 ? 20 : 16}px/1.3 Inter,sans-serif;color:${isS ? BLUE : MUTED}">${sub}</div></div>`, isS ? 't rv' : 't');
      if (isS) d.dataset.r = 2;
    });
  }

  /* ---------------- 5. Design brief ---------------- */
  function brief(scene) {
    const s = base(scene), k = 1.1, ox = 70, oy = 20;
    const T = d => d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, (m, x, y) => `${ox + x * k},${oy + y * k}`);
    const P = (x, y) => [ox + x * k, oy + y * k];
    html(scene, ox + 175 * k, oy + 20 * k, 700, `<div style="font:800 96px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px">Design<br>Brief</div>`, 't');
    // upper strand: For whom → a small loop → To enable → What → off to the right
    path(s, T('M209,290 C240,250 330,240 420,320 C500,390 580,398 650,400 C720,405 725,450 690,478 C670,490 655,488 646,483 C600,450 560,300 600,180 C625,100 660,70 703,66 C800,30 1000,20 1130,90 C1250,150 1315,270 1280,380'), { color: '#555', w: 2.6, dash: '4 5', dur: 3.4, delay: .3 });
    // lower strand: For whom → round the left → Through → off to the right, joining the first
    path(s, T('M209,290 C150,320 120,420 170,480 C230,540 330,538 400,545 C520,560 600,610 630,690 C640,725 650,735 656,733 C720,760 800,730 870,714 C960,700 1020,770 1100,760 C1200,745 1290,640 1295,520 C1298,460 1290,420 1280,380'), { color: '#555', w: 2.6, dash: '4 5', dur: 3.4, delay: .3 });
    const L = (x, y, w, lab, txt, dl) => html(scene, ox + x * k, oy + y * k, w * k,
      `<div style="font:500 19px Inter,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:#111">${lab}</div><div style="font:500 27px/1.3 Inter,sans-serif;color:#111;margin-top:${lab ? 14 : 0}px">${txt}</div>`, 't pop', dl);
    [[209, 290, .3], [703, 66, 1.6], [646, 483, 2.3], [656, 733, 3]].forEach(([x, y, d]) => { const [px, py] = P(x, y); dot(s, px, py, 13, '#000', d); });
    L(205, 306, 190, 'For whom', '<b>Residents, commuters and visitors</b>', .6);
    L(718, 62, 220, 'What', '<b>An inclusive companion</b>', 1.8);
    L(662, 484, 300, 'To enable', '<b>Informed travel choices,</b> accessible city services and safer public spaces', 2.5);
    L(548, 722, 360, 'Through', '<b>Identifying</b> emerging needs. <b>Resolve</b> concerns with verified outcomes. <b>Build</b> participation and shared responsibility', 3.2);
  }

  /* ---------------- 6. Persona journeys (case study: "User journey and their problems") ---------------- */
  const JOURNEYS = {
    'jr-student': { img: 'char-student', h: 520, name: 'Student', end: 'Stops using the lane after dark', feel: [.1, -.9, -.3, -.4, -.6, -.8], steps: [
      ['Leaves an evening class', 'The direct route home includes a dark, quiet lane.'],
      ['Notices someone following closely', 'There are few open shops or other people nearby.'],
      ['Enters a shop and calls a friend', 'Reaching safety depends on an informal place to wait.'],
      ['Takes a longer, busier route home', 'Avoiding the lane adds travel time and cost.'],
      ['Considers making a report', 'Fear of being identified and not taken seriously discourages reporting.'],
      ['Stops using the lane after dark', 'The student changes daily life while the unsafe stretch stays unreported.']] },
    'jr-commuter': { img: 'char-commuter', h: 400, name: 'Woman commuter', end: 'Decides not to make a report', feel: [-.15, -.6, -.8, -.9, -.45, -.7], steps: [
      ['Boards a crowded bus after work', 'There is little room to choose where to stand.'],
      ['Notices persistent staring and comments', "Another passenger's behaviour makes her feel targeted."],
      ['Moves, but the behaviour continues', 'Crowding limits her ability to create distance.'],
      ['Looks towards staff and passengers', 'She fears a confrontation and is unsure anyone will help.'],
      ['Gets off before her stop', 'Leaving feels safer, but creates an unfamiliar last-mile trip.'],
      ['Decides not to make a report', 'Fear of retaliation or exposure, and an unclear discreet channel, discourage her.']] },
    // the case study only followed three people; the rest are illustrative journeys built from its one-line summaries, labelled as such
    'jr-delivery': { img: 'fig-delivery-worker', h: 430, name: 'Delivery worker', end: 'Rides the same stretch tomorrow', illus: 1, feel: [-.1, -.7, -.85, -.95, -.5, -.7], steps: [
      ['Picks up an order on a timer', 'The countdown starts before he reaches the road.'],
      ['Hits a pothole at speed', 'There is no warning before the stretch.'],
      ['Stops on the road to check the map', 'There is no safe place to pull over.'],
      ['A near miss with a bus', 'Stopping in the lane puts him in the traffic.'],
      ['Delivers late, rated down', 'The time pressure is his; the road is the city\'s.'],
      ['Rides the same stretch tomorrow', 'Nobody reports the pothole, so nothing changes.']] },
    'jr-older': { img: 'fig-older-adult', h: 400, name: 'Older adult', end: 'Stops making the trip alone', illus: 1, feel: [-.1, -.6, -.95, -.7, -.5, -.75], steps: [
      ['Walks to the pharmacy', 'The shop is across a wide, busy road.'],
      ['Waits where there is no signal', 'Traffic does not slow down.'],
      ['Starts across; traffic keeps coming', 'There is not enough time to cross.'],
      ['Turns back halfway', 'A stranger helps him back to the kerb.'],
      ['Asks family to fetch it later', 'A short errand now depends on others.'],
      ['Stops making the trip alone', 'The crossing stays as it is.']] },
    'jr-parent': { img: 'fig-parent', h: 340, name: 'Parent with a child', end: 'Starts driving instead', illus: 1, feel: [-.1, -.55, -.85, -.95, -.55, -.6], steps: [
      ['Walks the child to school', 'Ten minutes, on a road without a clear footpath.'],
      ['Vehicles crowd the school gate', 'Cars and vans stop wherever they can.'],
      ['Steps into the road with the child', 'The footpath is blocked.'],
      ['A two-wheeler brushes past', 'Nobody manages traffic at the gate.'],
      ['Asks other parents who to tell', 'Nobody knows where to report it.'],
      ['Starts driving instead', 'One more vehicle at the gate.']] },
    'jr-sanitation': { img: 'fig-sanitation-worker', h: 300, name: 'Sanitation worker', end: 'The same bags, the next day', illus: 1, feel: [-.1, -.5, -.95, -.7, -.6, -.75], steps: [
      ['Starts the morning collection', 'Bags are left in a heap by the road.'],
      ['Lifts a bag with broken glass', 'Nothing marks it as sharp.'],
      ['Cuts a hand', 'An injury that was avoidable.'],
      ['Keeps working the route', 'Stopping means falling behind.'],
      ['Gets it cleaned later', 'Care comes after the shift.'],
      ['The same bags, the next day', 'Nobody tells people how to put out sharp waste.']] },
  };
  function journey(scene) {
    const J = JOURNEYS[scene.id], s = base(scene);
    const img = html(scene, 30, 0, 0, `<img src="images/site/${J.img}.png" alt="${J.name}" style="height:${J.h}px;display:block">`, 't pop', 0, `top:${660 - J.h}px`);
    html(scene, 480, 0, 1200, `<div style="font:700 40px 'Plus Jakarta Sans',sans-serif;letter-spacing:-1px">${J.name} <span style="font-weight:400;font-style:italic;color:${MUTED}">· ${J.end.toLowerCase()}</span></div><div style="font:500 19px Inter,sans-serif;color:#94a3b8;margin-top:6px">${J.illus ? 'Illustrative journey · pain points to validate' : 'The line is how safe they felt at each moment, from their own account'}</div>`, 't');
    // the line is how safe they felt at each moment, not a decoration: higher is at ease, lower is unsafe
    const F = J.feel, CALM = 345, yOf = v => CALM - v * 170, LB = 296; // LB: the labels sit in one row above the curve
    const X = k => 520 + k * 278, Y = k => yOf(F[k]);
    const P = [[X(0) - 150, CALM], ...F.map((v, k) => [X(k), Y(k)])];
    let d = `M${P[0][0]},${P[0][1]}`;
    for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`; }
    // the at-ease line, for reference
    path(s, `M${X(0) - 150},${CALM} L${X(5) + 120},${CALM}`, { color: '#cbd5e1', w: 1.5, dash: '3 7', dur: .6, delay: 0 });
    const cl = svgEl('text', { x: X(5) + 120, y: CALM + 24, 'text-anchor': 'end', 'font-family': 'Inter,sans-serif', 'font-size': 15, 'font-weight': 700, 'letter-spacing': 1.5, fill: '#94a3b8', class: 'pop' }, s); cl.textContent = 'AT EASE';
    const ul = svgEl('text', { x: X(5) + 120, y: yOf(-1) + 6, 'text-anchor': 'end', 'font-family': 'Inter,sans-serif', 'font-size': 15, 'font-weight': 700, 'letter-spacing': 1.5, fill: '#e5484d', class: 'pop' }, s); ul.textContent = 'UNSAFE';
    path(s, d, { color: '#475569', w: 3.5, dash: '9 9', dur: 3, delay: .2 });
    J.steps.forEach(([t, desc], k) => {
      const x = X(k), y = Y(k), dl = .4 + k * .45;
      path(s, `M${x},${LB + 6} L${x},${y - 16}`, { color: '#cbd5e1', w: 1.5, dash: '2 5', dur: .3, delay: dl });
      dot(s, x, y, 13, F[k] <= -.75 ? '#e5484d' : F[k] <= -.4 ? '#c2410c' : '#4b5563', dl);
      const n = svgEl('text', { x: x + 16, y: y + 30, 'font-family': 'Inter,sans-serif', 'font-size': 22, 'font-weight': 700, fill: MUTED, class: 'pop' }, s); n.textContent = k + 1; n.style.setProperty('--dl', dl + 's');
      const box = `<div style="font:700 25px/1.25 Inter,sans-serif;color:${INK}" title="${desc}">${t}</div>`;   // the moment only; the why is in the speaker note
      html(scene, x - 125, 0, 250, box, 't pop', dl + .1, `top:auto;bottom:${scene.offsetHeight - LB}px`);
    });
    // the hand-drawn red circle around the last step, as in the case study
    const cx = X(5) + 12, cy = LB - 32, v = q => Math.round(q * .62);
    path(s, `M${cx - 168},${cy - v(8)} C${cx - 172},${cy - v(95)} ${cx + 160},${cy - v(108)} ${cx + 170},${cy - v(15)} C${cx + 182},${cy + v(75)} ${cx - 140},${cy + v(108)} ${cx - 170},${cy + v(25)} C${cx - 178},${cy - v(8)} ${cx - 135},${cy - v(50)} ${cx - 70},${cy - v(72)}`, { color: '#e5484d', w: 3, dash: '', dur: .9, delay: 3.2 });
  }

  /* ---------------- 7. Vicious loops: the three loops, then each loop's actual cycle ---------------- */
  // Cycles read off the case study's isometric loops map, in arrow order.
  const LOOPS = [
    ['loop-data', 'Data blind spots', 'Missing reports overlook neighborhoods, widening gaps in services.', C.red,
      ['Outdated information', 'Missing reports', 'Incomplete data', 'Misallocated resources', 'Unresolved needs', 'Lower trust']],
    ['loop-report', 'Reporting distrust', 'Unresolved complaints discourage reporting, letting problems grow.', C.blue,
      ['Unresolved issue', 'Lower trust', 'Less reporting', 'Reduced visibility', 'Weaker prioritization']],
    ['loop-unsafe', 'Unsafe streets', 'Feeling unsafe drives people away, isolating others.', C.olive,
      ['Reduced visibility', 'Perceived danger', 'Street avoidance', 'Lower footfall', 'Weaker formal oversight', 'Greater vulnerability']],
  ];
  const BREAKS = {
    'Data blind spots': [1, 'A report in one tap; many reports on one spot are seen together.'],
    'Reporting distrust': [1, 'Every report shows its status, and a neighbour confirms the fix.'],
    'Unsafe streets': [1, 'Walk with me: go together, instead of going around.'],
  };
  function loops(scene) {
    const s = base(scene), W = scene.offsetWidth;
    html(scene, 0, 0, W, `<div style="text-align:center"><h2 style="font-size:66px;position:static">The Vicious <em>Loops</em></h2>
      <div style="font:24px Inter,sans-serif;color:${MUTED};margin-top:6px">Identifying the vicious reinforcing loops in the system.</div></div>`, 't');
    LOOPS.forEach(([img, t, desc, col, nodes], i) => {
      // ---- the row of three: each lights up on its step and stays on
      const cx = 1000 + (i - 1) * 440, cy = 250, r = 78;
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
      // where Sajag cuts the loop: a mark on that link, and a note
      if (BREAKS[t][0] < 0) html(sbox, 110, 860, 520, `<div style="border-left:5px solid #94a3b8;padding:6px 0 6px 16px"><div style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#64748b">Not cut by Sajag</div>
          <div style="font:500 19px/1.4 Inter,sans-serif;color:${MUTED};margin-top:6px">${BREAKS[t][1]}</div></div>`, 't pop', 2.6);
      else { const [k, how] = BREAKS[t], th = (-90 + (k + .5) * 360 / n) * Math.PI / 180, bx = X + R * Math.cos(th), by = Y + R * Math.sin(th);
        svgEl('circle', { cx: bx, cy: by, r: 22, fill: '#fff', stroke: '#287C55', 'stroke-width': 4, class: 'pop' }, st).style.setProperty('--dl', '2.4s');
        const cut = svgEl('path', { d: `M${bx - 9},${by - 9} L${bx + 9},${by + 9} M${bx + 9},${by - 9} L${bx - 9},${by + 9}`, stroke: '#287C55', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none', class: 'pop' }, st);
        cut.style.setProperty('--dl', '2.5s');
        html(sbox, 110, 860, 520, `<div style="border-left:5px solid #287C55;padding:6px 0 6px 16px"><div style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#287C55">Where Sajag cuts it</div>
          <div style="font:700 21px/1.3 Inter,sans-serif;color:${INK};margin-top:6px">${nodes[k]} <span style="color:#287C55">✕</span> ${nodes[(k + 1) % n]}</div>
          <div style="font:500 19px/1.4 Inter,sans-serif;color:${MUTED};margin-top:4px">${how}</div></div>`, 't pop', 2.6); }
      html(sbox, 110, 600, 370, `<div style="font:italic 400 30px/1.35 'Plus Jakarta Sans',sans-serif;color:${INK}">${desc}</div>
        <div style="font:20px/1.4 Inter,sans-serif;color:${MUTED};margin-top:18px">A reinforcing loop: each step makes the next more likely, until the first step comes round again.</div>`, 't pop', .2);
    });
  }

  // the exact diagrams from rushworks.in (vector, cropped from the case-study section SVGs), faded in
  const original = (src, alt) => scene => html(scene, 0, 0, scene.offsetWidth,
    `<img src="images/site/${src}.svg" alt="${alt}" style="width:${scene.offsetWidth}px;display:block">`, 't pop', .15);
  const builders = { problem: challenge, 'sys-iceberg': iceberg, 'sys-infer': inferences,
    'sys-leverage': leverage, 'sys-eco': ecosystem, 'sys-intervene': original('intervene', 'Where does SAJAG intervene?'),
    brief,
    'jr-student': journey, 'jr-commuter': journey, 'jr-delivery': journey, 'jr-older': journey, 'jr-parent': journey, 'jr-sanitation': journey, 'sys-loops-live': loops };
  /* ---------------- Stakeholders: current ecosystem → where Sajag intervenes (positions from the originals) ---------------- */
  function ecosystem(scene) {
    // Redrawn around safety: who a person deals with today, and how Sajag joins them up.
    const BLUE = '#0656F4', W = scene.offsetWidth;
    // id: [x, y, r] in scene px, today and with Sajag
    const N = {
      '01': [[300, 1000, 188], [260, 960, 188], 'People &amp; communities', 'women commuters, students<br>delivery workers, older adults'],
      '02': [[880, 1020, 115], [900, 960, 140], 'Existing channels', 'helplines, portals<br>separate apps, counters'],
      '03': [[1370, 560, 135], [1430, 800, 115], 'Civic departments', 'ward office, street lights<br>roads, sanitation'],
      '04': [[820, 520, 135], [1250, 520, 115], 'Police &amp; emergency', '112, Hoysala patrols<br>Suraksha, ambulance'],
      '05': [[850, 1400, 100], [1400, 1150, 110], 'People nearby', 'shopkeepers, guards<br>auto drivers, regulars'],
      '06': [[330, 450, 105], [1000, 1420, 100], 'Community groups', 'RWAs, NGOs<br>Safecity, Janaagraha'],
      '07': [[1650, 980, 115], [1740, 400, 105], 'Governance &amp; oversight', 'councillors, commissioner<br>auditors, funders'],
    };
    // [from, to, label, bend, two-way]
    const TODAY = [
      ['01', '02', 'Complaints, then a wait', 0, 1], ['01', '04', '112 and SOS', 0, 1], ['01', '05', 'Help, if someone is there', 0, 1],
      ['01', '06', 'Safety maps &amp; workshops', 0, 0], ['02', '03', 'Routed by hand', 0, 1], ['02', '04', 'Incident details', 0, 0],
      ['04', '03', 'Unsafe spots, rarely shared', 0, 0], ['07', '03', 'Funding &amp; review', 0, 0], ['07', '02', 'Response standards', 0, 0]];
    const WITH = [
      ['01', '02', 'Report · walk with me · help', -70, 0], ['02', '01', 'Warnings · status · fixes', -70, 0],
      ['02', '04', '112 alert, with location', 0, 1], ['02', '03', 'Pinned reports · status back', 0, 1],
      ['02', '05', 'Nearby help · still here?', 0, 1], ['02', '06', 'One shared map', 0, 1],
      ['03', '07', 'Response times, public', 0, 0]];
    const NS = 'http://www.w3.org/2000/svg';
    const draw = (cls, st, edges, col) => {
      const w = document.createElement('div'); w.className = 'eco-img ' + cls;
      w.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${scene.offsetHeight}px;z-index:1;pointer-events:none`;
      const mid = cls + 'm';
      let svg = `<svg xmlns="${NS}" width="${W}" height="${scene.offsetHeight}" style="position:absolute;left:0;top:0;overflow:visible"><defs><marker id="${mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${col}"/></marker></defs>`;
      let labels = '';
      edges.forEach(([p, q, lab, bend, two]) => {
        const [x0, y0, r0] = N[p][st], [x1, y1, r1] = N[q][st];
        const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
        const cx = (x0 + x1) / 2 + nx * bend, cy = (y0 + y1) / 2 + ny * bend;
        const u0 = Math.hypot(cx - x0, cy - y0), u1 = Math.hypot(cx - x1, cy - y1);
        const ax = x0 + (cx - x0) / u0 * (r0 + 8), ay = y0 + (cy - y0) / u0 * (r0 + 8);
        const bx = x1 + (cx - x1) / u1 * (r1 + 8), by = y1 + (cy - y1) / u1 * (r1 + 8);
        svg += `<path d="M${ax},${ay} Q${cx},${cy} ${bx},${by}" fill="none" stroke="${col}" stroke-width="2.5" stroke-dasharray="3 6" marker-end="url(#${mid})"${two ? ` marker-start="url(#${mid})"` : ''}/>`;
        const mx = .25 * ax + .5 * cx + .25 * bx, my = .25 * ay + .5 * cy + .25 * by;
        let ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
        labels += `<div style="position:absolute;left:${mx}px;top:${my}px;transform:translate(-50%,-50%) rotate(${ang}deg);white-space:nowrap;background:#fff;padding:2px 8px;font:600 17px Inter,sans-serif;color:${col === BLUE ? BLUE : '#334155'}">${lab}</div>`;
      });
      w.innerHTML = svg + '</svg>' + labels; scene.appendChild(w);
    };
    draw('eco-a', 0, TODAY, '#475569'); draw('eco-b', 1, WITH, BLUE);
    html(scene, 1380, 1290, 410, `<div style="position:relative;height:150px">
      <div class="eco-t1" style="position:absolute;inset:0;transition:opacity .6s;border-left:5px solid #C54343;padding-left:16px"><div style="font:800 34px 'Plus Jakarta Sans',sans-serif;color:#C54343">9 links, 4 doors</div><div style="font:500 19px/1.4 Inter,sans-serif;color:${MUTED};margin-top:6px">People touch four. Along the other five a report stalls, and nothing links the people nearby to the next person on the route.</div></div>
      <div class="eco-t2" style="position:absolute;inset:0;transition:opacity .6s;border-left:5px solid ${BLUE};padding-left:16px"><div style="font:800 34px 'Plus Jakarta Sans',sans-serif;color:${BLUE}">One door</div><div style="font:500 19px/1.4 Inter,sans-serif;color:${MUTED};margin-top:6px">The departments and the police still do the work. People use one app, and the people nearby become part of the answer.</div></div></div>`, 't pop', .8);
    html(scene, 0, 215, W, `<div style="text-align:center;position:relative;height:150px">
      <div class="eco-t1" style="position:absolute;inset:0;transition:opacity .6s"><div style="font:800 56px/1.05 'Plus Jakarta Sans',sans-serif">Who keeps a street safe,</div><div style="font:italic 400 52px 'Plus Jakarta Sans',sans-serif">today</div></div>
      <div class="eco-t2" style="position:absolute;inset:0;transition:opacity .6s"><div style="font:800 56px/1.05 'Plus Jakarta Sans',sans-serif">Where does SAJAG</div><div style="font:italic 400 52px 'Plus Jakarta Sans',sans-serif">intervene?</div></div></div>`, 't');
    // the bubbles: html circles that move between the two layouts
    const nodes = {};
    Object.entries(N).forEach(([id, [, , name, sub]]) => {
      const d = document.createElement('div');
      d.className = 'eco-node';
      d.innerHTML = `<div class="eco-in"><b class="eco-num">${id}</b><div class="eco-name">${name}</div><div class="eco-sub">${sub}</div></div>`;
      scene.appendChild(d); nodes[id] = d;
    });
    nodes['05'].classList.add('eco-near');
    const hub = nodes['02']; hub.classList.add('eco-hub-host');
    hub.insertAdjacentHTML('beforeend', `<div class="eco-in eco-hub"><b class="eco-num">02</b><div class="eco-name">SAJAG</div><div class="eco-sub">Report · Warn · Help</div></div>`);
    scene._setLevel = lvl => {
      const st = lvl >= 2 ? 1 : 0;
      Object.keys(N).forEach(id => {
        const [x, y, r] = N[id][st], d = nodes[id];
        Object.assign(d.style, { left: x - r + 'px', top: y - r + 'px', width: 2 * r + 'px', height: 2 * r + 'px', fontSize: (r * 0.11) + 'px' });
      });
      scene.classList.toggle('eco-on', !!st);
    };
    scene._setLevel(1);
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
    .eco-node{position:absolute;border:2.5px solid #0f172a;border-radius:50%;background:#fff;transition:left 1.1s cubic-bezier(.65,0,.35,1),top 1.1s cubic-bezier(.65,0,.35,1),width 1.1s cubic-bezier(.65,0,.35,1),height 1.1s cubic-bezier(.65,0,.35,1),font-size 1.1s,border-color .6s .5s;z-index:2}
    .eco-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 8%;transition:opacity .5s .4s}
    .eco-num{font:700 2.4em/1 'Plus Jakarta Sans',sans-serif}
    .eco-name{font:700 1.15em/1.2 'Plus Jakarta Sans',sans-serif;margin:.3em 0 .25em}
    .eco-sub{font:.95em/1.4 Inter,sans-serif;color:#334155}
    .eco-hub{opacity:0;color:#0656F4}.eco-hub .eco-sub{color:#0656F4}
    .eco-on .eco-node:nth-of-type(n){}
    .eco-on .eco-hub{opacity:1}
    .eco-on .eco-hub-host > .eco-in:first-child{opacity:0}
    .eco-on .eco-hub-host{border-color:#0656F4}
    .eco-on .eco-near{border-color:#287C55;background:#f0f8f3}
    .eco-t2{opacity:0}
    .eco-on .eco-t1{opacity:0}.eco-on .eco-t2{opacity:1}
    .eco-img{transition:opacity .5s}
    .eco-b{opacity:0}
    .eco-on .eco-a{opacity:0}
    .eco-on .eco-b{opacity:1;transition:opacity .7s .9s}
  </style>`);

  window.DG = { svgEl, path, dot, html, base, C, INK, MUTED };
  window.buildDiagrams = function () {
    for (const id in builders) { const sc = document.getElementById(id); if (sc) builders[id](sc); }
  };

  // called by the board on every step
  window.onStepChange = function (step, all) {
    document.querySelectorAll('.scene.live').forEach(e => { e.classList.remove('live'); e.classList.add('done'); });
    if (!step) { // overview: show everything finished
      document.querySelectorAll('.rv, .lp').forEach(e => { e.classList.add('on'); e.classList.remove('gone'); });
      document.querySelectorAll('.scene').forEach(e => e._setLevel && e._setLevel(99));
      document.querySelectorAll('.scene').forEach(e => e.classList.add('live'));
      document.querySelectorAll('[data-hide]').forEach(e => e.classList.add('gone'));
      return;
    }
    const lvl = step.reveal || 99;
    step.els.forEach(id => {
      const sc = document.getElementById(id); if (!sc) return;
      // restart animations: force reflow before adding live
      sc.classList.remove('done'); void sc.offsetWidth; sc.classList.add('live');
      if (sc._setLevel) sc._setLevel(lvl);
      sc.querySelectorAll('.rv, .lp').forEach(e => {
        const r = +(e.dataset.r || e.getAttribute('data-r') || 1), h = +(e.dataset.hide || e.getAttribute('data-hide') || 0);
        e.classList.toggle('on', r <= lvl); e.classList.toggle('gone', !!h && lvl >= h);
      });
    });
  };
})();
