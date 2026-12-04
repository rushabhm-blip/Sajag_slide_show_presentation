/* Depth: the pages that show how Sajag works underneath, in the way strong service-design case studies do.
   Per problem: a service blueprint and a lifecycle (after the user flow), then what happens off the happy path
   and the trade-offs with how I would measure it (after the screens).
   Across the project: the system end to end, the loop it tries to start, design principles, and what is still open.
   Everything here describes the app as built (sajag/app) or as designed in the case study. Where something is
   only designed, or still an open question, the page says so. Measures are proposals, not results. */
(function () {
  const { html } = window.DG;
  const INK = '#0f172a', MUTED = '#53616C', SOFT = '#64748b', BLUE = '#0066ff', GREEN = '#287C55', RED = '#C54343', PINK = '#F5BFDF', LINE = '#e2e8f0';
  const world = document.getElementById('world');

  document.head.insertAdjacentHTML('beforeend', `<style>
    .dp .kick{font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:${MUTED};margin-bottom:12px}
    .dp .hd{font:700 56px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px;color:${INK}}
    .dp .hd em{font-weight:400;font-style:italic}
    .dp .sub{font:500 22px/1.45 Inter,sans-serif;color:${MUTED};margin-top:14px;max-width:1500px}
    .dp .note{font:500 17px/1.4 Inter,sans-serif;color:${SOFT}}
    .dp .num{display:inline-flex;align-items:center;justify-content:center;min-width:32px;height:32px;border-radius:999px;background:${PINK};color:${INK};font:800 15px 'Plus Jakarta Sans',sans-serif;flex:none}
    /* blueprint */
    .dp .bp-col{font:800 22px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK};display:flex;gap:10px;align-items:center}
    .dp .bp-row{font:800 19px/1.25 'Plus Jakarta Sans',sans-serif;letter-spacing:.3px;padding-left:14px;border-left:5px solid}
    .dp .bp-row small{display:block;font:500 15px/1.35 Inter,sans-serif;color:${SOFT};margin-top:6px;letter-spacing:0}
    .dp .bp-cell{box-sizing:border-box;height:112px;border-radius:12px;padding:12px 16px;display:flex;align-items:center;font:700 21px/1.28 'Plus Jakarta Sans',sans-serif;color:${INK};background:#fff;box-shadow:0 4px 14px rgba(15,23,42,.08)}
    .dp .bp-line{border-top:2px dashed #94a3b8;height:0}
    .dp .bp-line span{position:absolute;right:0;top:-12px;background:#fff;padding:0 0 0 10px;font:700 13px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#94a3b8}
    .dp .bp-time{height:0;border-top:2px solid ${INK};position:relative}
    .dp .bp-time::after{content:'';position:absolute;right:-2px;top:-8px;border:7px solid transparent;border-left:12px solid ${INK};border-right:0}
    .dp .bp-tick{font:700 16px Inter,sans-serif;color:${INK};padding-left:16px;position:relative;white-space:nowrap;transform:translateY(-8px)}
    .dp .bp-tick::before{content:'';position:absolute;left:0;top:23px;width:10px;height:10px;border-radius:50%;background:${INK}}
    .dp .bp-fail{box-sizing:border-box;min-height:84px;border-radius:12px;padding:12px 14px 12px 50px;display:flex;align-items:center;position:relative;background:#fbefef;border:1.5px solid #e8b4b4;font:700 19px/1.3 'Plus Jakarta Sans',sans-serif;color:#7f1d1d}
    .dp .bp-fail i{position:absolute;left:12px;top:12px;width:26px;height:26px;border-radius:50%;background:${RED};color:#fff;font:800 16px/26px 'Plus Jakarta Sans',sans-serif;text-align:center;font-style:normal}
    .dp .bp-down{width:18px;height:26px;position:relative}
    .dp .bp-down::before{content:'';position:absolute;left:8px;top:0;width:2px;height:16px;background:#64748b}
    .dp .bp-down::after{content:'';position:absolute;left:3px;top:14px;border:6px solid transparent;border-top:9px solid #64748b;border-bottom:0}
    .dp .bp-right{height:18px;position:relative}
    .dp .bp-right::before{content:'';position:absolute;left:0;top:8px;right:8px;height:2px;background:#c084a8}
    .dp .bp-right::after{content:'';position:absolute;right:0;top:3px;border:6px solid transparent;border-left:9px solid #c084a8;border-right:0}
    /* lifecycle */
    .dp .lc{box-sizing:border-box;width:250px;height:112px;border-radius:18px;background:#fff;border:2px solid;padding:13px 15px;display:flex;flex-direction:column;justify-content:center}
    .dp .lc b{font:800 20px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}}
    .dp .lc span{font:500 15px/1.35 Inter,sans-serif;color:${SOFT};margin-top:5px}
    .dp .lc.end{background:#f8fafc}
    .dp .lc-lab{font:600 15px Inter,sans-serif;color:${MUTED};background:#fff;padding:2px 8px;border-radius:8px;white-space:nowrap}
    .dp .lane{font:700 16px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#94a3b8}
    /* states table */
    .dp table.st{border-collapse:collapse;width:100%;font:500 20px/1.38 Inter,sans-serif;color:${INK}}
    .dp table.st th{text-align:left;font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${SOFT};padding:0 18px 12px 0;border-bottom:2px solid ${INK}}
    .dp table.st td{padding:15px 18px 15px 0;border-bottom:1px solid ${LINE};vertical-align:top}
    .dp table.st td:first-child{font:700 20px/1.3 'Plus Jakarta Sans',sans-serif;width:30%}
    .dp .chip{display:inline-block;white-space:nowrap;font:700 14px Inter,sans-serif;padding:5px 12px;border-radius:999px;border:1.5px solid}
    .dp .chip.P{color:${GREEN};border-color:${GREEN};background:#eef7f2}
    .dp .chip.D{color:${BLUE};border-color:${BLUE};background:#eef4ff}
    .dp .chip.O{color:${RED};border-color:${RED};background:#fbefef}
    /* trade-offs and measures */
    .dp .to{border:1px solid ${LINE};border-radius:18px;padding:16px 20px;background:#fff;margin-bottom:14px}
    .dp .to b{display:block;font:800 21px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK}}
    .dp .to p{margin:7px 0 0;font:500 18px/1.38 Inter,sans-serif;color:${INK};display:flex;gap:10px}
    .dp .to p i{font-style:normal;flex:none;width:100px;font:700 13px/1.9 Inter,sans-serif;letter-spacing:1.4px;text-transform:uppercase}
    .dp .ms h4{margin:0 0 10px;font:800 21px 'Plus Jakarta Sans',sans-serif;display:flex;align-items:center;gap:10px}
    .dp .ms h4 s{text-decoration:none;width:12px;height:12px;border-radius:50%;display:inline-block}
    .dp .ms ul{margin:0 0 24px;padding:0 0 0 22px;font:500 19px/1.42 Inter,sans-serif;color:${INK}}
    .dp .ms li{margin-bottom:7px}
    .dp .flag{display:inline-block;font:700 14px Inter,sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:${MUTED};border:1.5px dashed #94a3b8;border-radius:999px;padding:6px 14px}
    /* cards */
    .dp .card{border:1px solid ${LINE};border-radius:22px;padding:24px 26px;background:#fff;box-shadow:0 12px 24px -4px rgba(16,24,40,.10),0 4px 8px -2px rgba(16,24,40,.05);box-sizing:border-box}
    .dp .card h3{margin:14px 0 10px;font:800 28px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}}
    .dp .card p{margin:0;font:500 20px/1.45 Inter,sans-serif;color:${MUTED}}
    .dp .card .seen{margin-top:16px;font:600 18px/1.4 Inter,sans-serif;color:${BLUE}}
  </style>`);

  const head = (sc, kicker, h, sub, w = 1700) =>
    html(sc, 60, 30, w, `<div class="kick">${kicker}</div><div class="hd">${h}</div>${sub ? `<div class="sub">${sub}</div>` : ''}`, 't');
  const CHIP = { P: 'In the prototype', D: 'Designed, not built', O: 'Open question' };

  // line icons for the diagram pages (24 x 24, stroke)
  const IC = {
    msg: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M9 12l2 2 4-4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 21h14M12 3v2M4.2 6.2l1.4 1.4M19.8 6.2l-1.4 1.4"/>',
    two: '<circle cx="8" cy="7" r="3"/><circle cx="16.5" cy="7" r="3"/><path d="M3 21v-3a5 5 0 0 1 10 0v3M12 21v-3a4.5 4.5 0 0 1 9 0v3"/>',
    badge: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    flag: '<path d="M5 21V4h12l-2 4 2 4H5"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M12 8v4M12 15.5v.5"/>',
    wave: '<path d="M2 12h3l2-5 3 10 3-8 2 3h7"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h4M7 14h7"/>',
    snatch: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 9l4 4M14 9l-4 4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M9 8h3"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M12 8v4M12 15.5v.5"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    down: '<path d="M12 4v16M5 13l7 7 7-7"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19l7-7"/>',
    rupee: '<path d="M7 5h10M7 9h10M7 5c6 0 6 8 0 8l7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  };
  const icon = (k, c, s = 28, w = 2.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="display:block">${IC[k]}</svg>`;
  const ARROW = (c = '#94a3b8', w = 46) => `<svg width="${w}" height="24" viewBox="0 0 ${w} 24" style="display:block"><path d="M3 12h${w - 8}M${w - 15} 4l9 8-9 8" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* ---------------- service blueprint ---------------- */
  const ROWS = [
    ['The person', 'what they do', PINK],
    ['Sajag, on screen', 'what they see', BLUE],
    ['Behind the screen', 'what Sajag does', MUTED],
    ['What it depends on', 'people, data, partners', '#94a3b8'],
  ];
  const LINES = ['Line of interaction', 'Line of visibility', 'Line of internal interaction'];
  function blueprint(sec, t, B) {
    return (tt, x, y) => {
      const X0 = 330, CW = 300, G = 14, RH = 150, W5 = 5 * CW + 4 * G;
      const TY = 262, BY = 362, Y0 = 486;          // time axis, where it breaks today, then the four lanes
      const sc = sec(`${t.key}-blueprint`, x, y, 1900, Y0 + 4 * RH + 70, `Service blueprint for problem ${t.n}`);
      sc.classList.add('dp');
      head(sc, `Moment ${t.n} · service blueprint`, B.h, B.sub, 1780);
      // time: one arrow across, a tick and a label per column
      html(sc, 60, TY - 4, 240, `<div class="bp-row" style="border-color:${INK}">Time<small>${B.timeNote}</small></div>`, 't pop', .1);
      html(sc, X0, TY + 14, W5, `<div class="bp-time"></div>`, 't pop', .1);
      B.time.forEach((tm, i) => html(sc, X0 + i * (CW + G), TY - 6, CW, `<div class="bp-tick">${tm}</div>`, 't pop', .12 + i * .06));
      B.cols.forEach((c, i) => html(sc, X0 + i * (CW + G), TY + 44, CW, `<div class="bp-col"><span class="num">${i + 1}</span>${c}</div>`, 't pop', .15 + i * .08));
      // where it breaks today: sparse, only where the research found a break
      html(sc, 60, BY + 22, 240, `<div class="bp-row" style="border-color:${RED};color:${RED}">Where it breaks today<small>from the research</small></div>`, 't pop', .2);
      B.fail.forEach((f, i) => f && html(sc, X0 + i * (CW + G), BY, CW, `<div class="bp-fail"><i>!</i>${f}</div>`, 't pop', .25 + i * .06));
      ROWS.forEach(([lab, small, col], r) => {
        // what exists today: the screens are in the prototype; everything out of sight is designed, not built
        const st = r === 1 ? 'P' : r >= 2 ? 'D' : '';
        html(sc, 60, Y0 + r * RH + 18, 240, `<div class="bp-row" style="border-color:${col}">${lab}<small>${small}</small>${st ? `<span class="chip ${st}" style="margin-top:10px">${CHIP[st]}</span>` : ''}</div>`, 't pop', .3 + r * .25);
        B.rows[r].forEach((txt, i) => html(sc, X0 + i * (CW + G), Y0 + r * RH, CW,
          `<div class="bp-cell" style="background:${['#fde4f1', '#e3eeff', '#eef1f4', '#fff'][r]};${r === 3 ? 'border:1.5px dashed #c3cbd4;box-shadow:none;font-weight:600;color:' + MUTED : ''}">${txt}</div>`, 't pop', .35 + r * .25 + i * .05));
        if (r < 3) {
          html(sc, X0, Y0 + r * RH + 131, W5, `<div class="bp-line"><span>${LINES[r]}</span></div>`, 't pop', .5 + r * .25);
          // each step hands down to the lane below it
          B.rows[r].forEach((_, i) => html(sc, X0 + i * (CW + G) + 18, Y0 + r * RH + 116, 18, `<div class="bp-down"></div>`, 't pop', .55 + r * .25 + i * .05));
        }
      });
      // what the person does flows left to right
      B.rows[0].forEach((_, i) => i < 4 && html(sc, X0 + i * (CW + G) + CW - 4, Y0 + 47, G + 8, `<div class="bp-right"></div>`, 't pop', .4 + i * .05));
      return sc;
    };
  }

  /* ---------------- lifecycle (states and transitions) ---------------- */
  const NW = 250, NH = 112;
  function lifecycle(sec, t, L) {
    return (tt, x, y) => {
      const W = 1800, H = L.H || 1000;
      const sc = sec(`${t.key}-lifecycle`, x, y, W, H, `Lifecycle for problem ${t.n}`);
      sc.classList.add('dp');
      head(sc, `Moment ${t.n} · lifecycle`, L.h, L.sub);
      const N = {};
      L.nodes.forEach(([id, nx, ny, b, s, end]) => { N[id] = { x: nx, y: ny, cx: nx + NW / 2, cy: ny + NH / 2 }; });
      const col = t.col, mk = `ah-${t.key}`;
      let svg = `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0;overflow:visible"><defs>
        <marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${INK}"/></marker>
        <marker id="${mk}-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${RED}"/></marker></defs>`;
      const labs = [];
      L.edges.forEach(([a, b, lab, kind = '']) => {
        const A = N[a], Bn = N[b], dash = kind.includes('dash');
        let d, lx, ly;
        if (kind.includes('arc')) {          // a loop back, drawn over the top of the row
          const up = kind.includes('under') ? 1 : -1, ay = up < 0 ? A.y : A.y + NH, by = up < 0 ? Bn.y : Bn.y + NH, cy = Math.min(ay, by) + up * 95;
          d = `M${A.cx},${ay} C${A.cx},${cy} ${Bn.cx},${cy} ${Bn.cx},${by}`; lx = (A.cx + Bn.cx) / 2; ly = cy + up * -22;
        } else if (Math.abs(A.y - Bn.y) < 5) {   // same row
          const s = Bn.x > A.x ? 1 : -1;
          d = `M${s > 0 ? A.x + NW : A.x},${A.cy} L${s > 0 ? Bn.x : Bn.x + NW},${Bn.cy}`; lx = (A.cx + Bn.cx) / 2; ly = A.cy - 30;
        } else if (Math.abs(A.cx - Bn.cx) < 5) {  // same column
          const s = Bn.y > A.y ? 1 : -1;
          d = `M${A.cx},${s > 0 ? A.y + NH : A.y} L${Bn.cx},${s > 0 ? Bn.y : Bn.y + NH}`; lx = A.cx + 14; ly = (A.cy + Bn.cy) / 2;
        } else {                              // down (or up) from A, then across to B
          const s = Bn.y > A.y ? 1 : -1, h = Bn.x > A.x ? 1 : -1;
          d = `M${A.cx},${s > 0 ? A.y + NH : A.y} L${A.cx},${Bn.cy} L${h > 0 ? Bn.x : Bn.x + NW},${Bn.cy}`; lx = A.cx + 14; ly = (A.y + NH + Bn.cy) / 2 - (s > 0 ? 8 : 0);
          if (s < 0) ly = (A.y + Bn.cy + NH) / 2;
        }
        svg += `<path d="${d}" fill="none" stroke="${dash ? RED : INK}" stroke-width="2.4" ${dash ? 'stroke-dasharray="8 7"' : ''} marker-end="url(#${mk}${dash ? '-d' : ''})"/>`;
        if (lab) labs.push([lx, ly, lab, dash, kind.includes('arc') || Math.abs(A.y - Bn.y) < 5]);
      });
      svg += '</svg>';
      html(sc, 0, 0, W, svg, 't pop', .3);
      (L.lanes || []).forEach(([txt, ly]) => html(sc, 60, ly, 1700, `<div class="lane">${txt}</div>`, 't pop', .2));
      L.nodes.forEach(([id, nx, ny, b, s, end], i) => html(sc, nx, ny, NW,
        `<div class="lc ${end ? 'end' : ''}" style="border-color:${end ? '#94a3b8' : col}"><b>${b}</b><span>${s}</span></div>`, 't pop', .4 + i * .09));
      labs.forEach(([lx, ly, lab, dash, centred]) => html(sc, lx, ly - 12, 0,
        `<div class="lc-lab" style="${centred ? 'transform:translateX(-50%);' : ''}${dash ? 'color:' + RED : ''}">${lab}</div>`, 't pop', 1.2));
      return sc;
    };
  }

  /* ---------------- off the happy path ---------------- */
  function states(sec, t, S) {
    // The happy path as a rail; each thing that can go wrong hangs under the moment it happens, with Sajag's answer.
    return (tt, x, y) => {
      const sc = sec(`${t.key}-states`, x, y, 1800, 1060, `Off the happy path, problem ${t.n}`);
      sc.classList.add('dp');
      head(sc, `Moment ${t.n} · off the happy path`, S.h, null);
      const n = S.stages.length, CW = 395, GAP = 40, X0 = 60, RY = 250, CY = 330, CH = 168;
      const cx = i => X0 + i * (CW + GAP) + CW / 2;
      const DOT = { P: GREEN, D: BLUE, O: RED };
      html(sc, 1060, 120, 680, `<div style="display:flex;gap:22px;justify-content:flex-end;font:600 16px Inter,sans-serif;color:${MUTED}">${Object.entries(CHIP).map(([k, v]) => `<span style="display:flex;align-items:center;gap:8px"><i style="width:12px;height:12px;border-radius:50%;background:${DOT[k]}"></i>${v}</span>`).join('')}</div>`, 't pop', .2);
      const cnt = S.stages.map((_, i) => S.rows.filter(r => r[0] === i).length);
      html(sc, 0, 0, 1800, `<svg width="1800" height="1060" style="position:absolute;left:0;top:0"><defs><marker id="st-r${t.key}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L10,5L0,10z" fill="${INK}"/></marker></defs>
        <path d="M${X0},${RY} H${X0 + n * (CW + GAP) - GAP}" stroke="${INK}" stroke-width="4" fill="none" marker-end="url(#st-r${t.key})"/>
        ${S.stages.map((_, i) => `<path d="M${cx(i)},${RY + 20} V${CY + (cnt[i] - 1) * (CH + 18) + 30}" stroke="${RED}" stroke-width="2.5" stroke-dasharray="5 6" fill="none"/>`).join('')}</svg>`, 't pop', .25);
      S.stages.forEach((st, i) => html(sc, cx(i) - CW / 2, RY - 52, CW, `<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
          <span style="font:800 22px 'Plus Jakarta Sans',sans-serif;color:${INK};background:#fff;padding:0 10px">${st}</span>
          <i style="width:26px;height:26px;border-radius:50%;background:#fff;border:5px solid ${INK};box-sizing:border-box"></i></div>`, 't pop', .3 + i * .1));
      S.stages.forEach((_, i) => S.rows.filter(r => r[0] === i).forEach(([, w, a2, stt], k) => {
        const d = .6 + i * .25 + k * .12;
        html(sc, cx(i) - CW / 2, CY + k * (CH + 18), CW, `<div style="height:${CH}px;box-sizing:border-box;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 6px 18px rgba(15,23,42,.1);display:flex;flex-direction:column">
            <div style="flex:1;background:#fbefef;padding:14px 18px;display:flex;align-items:center;gap:10px;font:700 20px/1.25 'Plus Jakarta Sans',sans-serif;color:#7f1d1d"><i style="flex:none;width:24px;height:24px;border-radius:50%;background:${RED};color:#fff;font:800 15px/24px Inter,sans-serif;text-align:center;font-style:normal">!</i>${w}</div>
            <div style="flex:1;padding:14px 18px;display:flex;align-items:center;gap:10px;font:600 19px/1.3 Inter,sans-serif;color:${INK}"><span style="flex:none;color:${GREEN};font-weight:800">↳</span><span style="flex:1">${a2}</span><i title="${CHIP[stt]}" style="flex:none;width:14px;height:14px;border-radius:50%;background:${DOT[stt]}"></i></div></div>`, 't pop', d);
      }));
      return sc;
    };
  }

  /* ---------------- trade-offs and measures ---------------- */
  function tradeoffs(sec, t, T) {
    return (tt, x, y) => {
      const sc = sec(`${t.key}-tradeoffs`, x, y, 1900, 1080, `Trade-offs and measures, problem ${t.n}`);
      sc.classList.add('dp');
      head(sc, `Moment ${t.n} · trade-offs and measures`, T.h, 'What each choice cost, what eased it, and the one number for each kind of check.', 1780);
      html(sc, 60, 280, 1100, `<div style="display:grid;grid-template-columns:300px 1fr 40px 1fr;gap:20px 12px;align-items:center">
        <span></span><i style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${RED};font-style:normal">Cost</i><span></span><i style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${GREEN};font-style:normal">Eased by</i>
        ${T.trade.map(([c, cost, ease]) => `<b style="font:800 22px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${c}</b>
          <div style="background:#fdf1f1;border-radius:14px;padding:18px 18px;font:600 19px/1.3 Inter,sans-serif;color:${INK}">${cost}</div>
          <div style="font:800 26px sans-serif;color:${MUTED};text-align:center">→</div>
          <div style="background:#eaf6ef;border-radius:14px;padding:18px 18px;font:600 19px/1.3 Inter,sans-serif;color:${INK}">${ease}</div>`).join('')}</div>`, 't pop', .3);
      html(sc, 1230, 280, 560, `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><div class="kick" style="margin:0">How I would know</div><span class="flag">Proposed</span></div>
        ${[['Success', GREEN, T.success[0]], ['Early signal', BLUE, T.early[0]], ['Must not get worse', RED, T.guard[0]]].map(([h, c, l]) =>
          `<div style="border-radius:16px;background:#fff;box-shadow:0 5px 18px rgba(15,23,42,.09);border-top:6px solid ${c};padding:18px 22px;margin-bottom:18px"><div style="font:800 14px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${c}">${h}</div><div style="font:800 23px/1.3 'Plus Jakarta Sans',sans-serif;color:${INK};margin-top:8px">${l}</div></div>`).join('')}`, 't pop', .6);
      return sc;
    };
  }

  /* ================= content, per problem ================= */
  const SIM = 'The service as designed. In the prototype, everything below the line of visibility is simulated: Sajag has no server yet.';
  const CONTENT = {
    t1: {
      bp: { h: 'A night trip home, <em>from the bus to the doorstep</em>',
        sub: 'Each part she touches, and what has to happen out of sight for her to get home without walking alone.',
        cols: ['Before she leaves', 'On the bus', 'Off the bus', 'The last stretch', 'Home'],
        timeNote: 'one example night', time: ['9:45 pm, leaving work', '10:20 pm, Bus #502', '10:40 pm, the stop', '10:45 pm, walking', '10:55 pm, the door'],
        fail: ['Leaves early to feel safe', 'Nobody knows where she is', 'Home is a dim walk away', 'Unsafe after 9 PM: 12 of 18', 'Nobody knows she made it'],
        rows: [
          ['Checks tonight\'s options', 'Sees her regulars on board', 'Taps "walk with someone"', 'Walks together, or shares an auto', 'Confirms she is home'],
          ['Home: getting home tonight', 'Regulars: who is on the bus', 'Walk with me · Share an auto', 'Live walk · drop order', 'Both confirm · contact told'],
          ['Knows her usual bus and stop', 'Matches riders on the same bus', 'Asks only opted-in co-passengers', 'Watches the route; a detour alerts', 'Closes the trip; awards points'],
          ['Saved stop and time', 'Opted-in, verified profiles', 'Women-only by default', 'Verified auto stand · emergency contact', 'Green points'],
        ], foot: SIM },
      lc: { h: 'The trip home, <em>state by state</em>', H: 1000,
        sub: 'What the app knows at each moment, and what moves it on. Getting off the bus is where Sajag starts asking who can go the rest of the way with her.',
        lanes: [['Walking home', 230], ['Too far to walk', 500], ['Nobody to share with', 760]],
        nodes: [
          ['bus', 60, 270, 'On the bus', 'Bus #502, 10:40 pm'], ['off', 350, 270, 'Got off', 'home is 620 m away'],
          ['ask', 640, 270, 'Asking to walk', 'only people from your bus'], ['acc', 930, 270, 'Accepted', 'you see who said yes'],
          ['walk', 1220, 270, 'Walking together', 'live; a contact can follow'], ['arr', 1510, 270, 'Arrived', '+15 points to the companion', 1],
          ['match', 930, 540, 'Matching', 'same stop, same direction'], ['matched', 1220, 540, 'Matched', 'drop order, each pays her share'],
          ['riding', 1510, 540, 'Riding', 'dropped one by one'], ['home', 1510, 790, 'Everyone home', '+10 points each', 1],
          ['stand', 1220, 790, 'Verified auto', 'from the stop\'s auto stand', 1],
        ],
        edges: [['bus', 'off'], ['off', 'ask'], ['ask', 'acc'], ['acc', 'walk'], ['walk', 'arr'],
          ['off', 'match', 'too far'], ['match', 'matched'], ['matched', 'riding'], ['riding', 'home'],
          ['match', 'stand', 'nobody heading your way', 'dash']],
        foot: 'States as built in the prototype (the Walk with me and Share an auto screens). Riders, buses and autos are simulated until Sajag has a server.' },
      st: { h: "When the night <em>does not go to plan</em>", stages: ["Before she leaves", "On the bus", "Off the bus", "The last stretch"],
        rows: [
          [0, "Her regulars are not on tonight", "Walk with me still asks the bus", "P"],
          [1, "The phone is about to die", "Her contact is told the trip started", "O"],
          [2, "Nobody can walk with her", "Share an auto, or the auto stand", "P"],
          [2, "A man asks to join", "Women-only, unless she changes it", "P"],
          [3, "The auto takes a detour", "Everyone in the auto is alerted", "P"],
          [3, "Someone gets off early", "Each pays the driver her own share", "P"],
          [3, "A regular stops coming", "Leaves quietly, no reason asked", "P"],
        ] },
      to: { h: 'What it costs, <em>and how I would know it works</em>',
        trade: [
          ["Women-only by default", "A longer wait at night", "She can widen it; auto stand as fallback"],
          ["Only people from your bus", "A smaller pool", "The same bus is the reason to trust"],
          ["Each pays the driver her share", "Harder to explain", "Each share shown before the ride"],
          ["Regulars suggested by Sajag", "Feels watched", "Everyone has to say yes; leave any time"],
        ],
        success: ["Fewer night walks home alone"], early: ["Walk requests accepted within 2 minutes"], guard: ["The shared-auto wait never longer than the walk"] }
    },
    t2: {
      bp: { h: 'A report, <em>from the pothole to the proof</em>',
        sub: 'People stop reporting when nobody replies, so this follows a report past the moment it is sent.',
        cols: ['Spot it', 'Add evidence', 'Send it', 'Follow it', 'Confirm the fix'],
        timeNote: 'one report', time: ['Day 0, on the way', 'Day 0, one minute', 'Day 0', 'Days 1 to 7', 'When the crew is done'],
        fail: ['0 of 23 had reported', 'Explain it all again', 'Fear of being identified', 'Nothing comes back', null],
        rows: [
          ['Sees a pothole', 'Category, photo, pin', 'Sends it', 'Watches the status', 'Confirms the fix'],
          ['One place to report', 'Category read from the photo', 'Ticket ID, who gets it', 'Reported → In progress', '"Still here?" within 30 m'],
          ['Joins duplicates', 'Blurs faces and plates', 'Checks the photo, routes it', 'Ward assigns a crew', 'Crew photo, citizen check'],
          ['Neighbours nearby', 'Category → department map', 'BBMP ward offices', 'Crews posting updates', 'Passers-by, points'],
        ], foot: SIM },
      lc: { h: 'A report, <em>state by state</em>', H: 960,
        sub: 'A report is only closed when someone who lives there says it is fixed, not when the crew says the work is done. A "not fixed" sends it back to the crew.',
        nodes: [
          ['draft', 60, 330, 'Draft', 'category, photo, pin'], ['rep', 350, 330, 'Reported', 'ticket ID to follow'],
          ['ack', 640, 330, 'Acknowledged', 'by the ward'], ['wip', 930, 330, 'In progress', 'a crew is assigned'],
          ['done', 1220, 330, 'Work completed', 'photo proof from the crew'], ['check', 1510, 330, 'Citizen check', '"Still here?" within 30 m'],
          ['dup', 350, 600, 'Joined a report', 'same spot: adds weight', 1], ['closed', 1510, 600, 'Closed', 'verified fixed', 1],
          ['sup', 640, 600, 'Supported', 'neighbours upvote and comment'],
        ],
        edges: [['draft', 'rep'], ['rep', 'ack'], ['ack', 'wip'], ['wip', 'done'], ['done', 'check'],
          ['check', 'closed', 'fixed'], ['check', 'wip', 'not fixed: reopen', 'arc dash'], ['draft', 'dup', 'already reported', 'dash'],
          ['sup', 'ack', 'more weight']],
        foot: 'Reported, Acknowledged and In progress are the statuses in the prototype. The citizen check is in the case study\'s flow; the screen for that final state is not built yet.' },
      st: { h: "When reporting <em>could go wrong</em>", stages: ["Spot it", "Report it", "Wait", "Fixed?"],
        rows: [
          [0, "Riding, cannot stop", "A jolt drafts it; riders confirm", "P"],
          [0, "Afraid of being named", "Stay anonymous; see who gets it", "D"],
          [1, "Fifty report one pothole", "One report; repeats add weight", "D"],
          [1, "A fake or reused photo", "Checked; doubtful ones held", "P"],
          [1, "No network at the spot", "Saved, sent once online", "D"],
          [2, "The report goes quiet", "The status is always visible", "P"],
          [2, "Nobody comes back", "\"Still here?\" within 30 m", "P"],
          [3, "\"Done\", but it is not", "A citizen check reopens it", "D"],
        ] },
      to: { h: 'What it costs, <em>and how I would know it works</em>',
        trade: [
          ["Categories, not free text", "Some problems fit none", "The rest still reach the ward"],
          ["Showing who receives it", "Slow departments become visible", "Visibility brings people back"],
          ["A citizen check before closing", "Closing takes longer", "\"Still here?\" asks people already there"],
          ["Points for checking a fix", "Confirming just for points", "Only asked within 30 m"],
        ],
        success: ["People report a second time"], early: ["A first status change within a day"], guard: ["Reports marked \"done\" that reopen"] }
    },
    t3: {
      bp: { h: 'A call for help, <em>and the place it happened</em>',
        sub: 'Two intentions, kept apart: getting help now, and warning others later.',
        cols: ['Something is wrong', 'Ask for help', 'Help on the way', 'Mark the place', 'Others are warned'],
        timeNote: 'seconds, then days', time: ['0 s', 'Within 5 s', 'The first minutes', 'Later, once safe', 'Days after'],
        fail: ['Unsure anyone will help', 'No time to type', null, 'Dim lights nobody reports', 'The next person, unwarned'],
        rows: [
          ['Feels unsafe, or falls', 'Taps Emergency', 'Waits, sees who comes', 'Marks the spot', 'Warned in advance'],
          ['A hard fall: "Are you okay?"', '112, a contact, Nearby Help', 'Name, role, arrival time', 'Hold for severity, drag for area', 'Spoken or vibration warning'],
          ['Sends location by SMS', 'Alerts rings: 100 m to 1 km', 'First to accept is shown', 'Pins it on the shared map', 'Checks hazards on each route'],
          ['112, a contact', 'Verified responders', 'Responder locations', 'People confirming it', 'Phones, watches, earphones'],
        ], foot: SIM },
      lc: { h: 'Help and hazards, <em>state by state</em>', H: 1130,
        sub: 'Two lifecycles. A call for help widens until someone answers, with 112 in the loop throughout. A marked hazard lives until people nearby say it is gone.',
        lanes: [['Asking for help', 290], ['A hazard someone marked', 790]],
        nodes: [
          ['sos', 60, 330, 'Emergency', 'one tap, top-right'], ['r1', 350, 330, 'Ring 1 · 100 m', 'verified people alerted'],
          ['r2', 640, 330, 'Ring 2 · 300 m', 'if nobody answers ring 1'], ['r3', 930, 330, 'Ring 3 · 1 km', 'if nobody answers ring 2'],
          ['acc', 1220, 330, 'Accepted', 'name, role, arrival time'], ['safe', 1510, 330, 'Safe', '+25 points to the responder', 1],
          ['e112', 350, 560, '112 alongside', 'call, or SMS with location'],
          ['mark', 60, 840, 'Marked', 'hold: severity · drag: area'], ['map', 350, 840, 'On the map', 'others nearby see it'],
          ['warn', 640, 840, 'Warning others', 'spoken, or a vibration'], ['still', 930, 840, '"Still here?"', 'asked within 30 m'],
          ['conf', 1220, 840, 'Confirmed', 'still there · +10 points'], ['gone', 1510, 840, 'Gone', 'closed once fixed', 1],
        ],
        edges: [['sos', 'r1'], ['r1', 'r2'], ['r2', 'r3'], ['r3', 'acc'], ['acc', 'safe'],
          ['r1', 'acc', 'someone accepts, in any ring', 'arc'], ['sos', 'e112', 'always'],
          ['mark', 'map'], ['map', 'warn'], ['warn', 'still'], ['still', 'conf'], ['still', 'gone', 'fixed', 'arc under']],
        foot: 'As built in the prototype (Nearby Help, the marking gesture, Heads-up, "Still here?"). Responders and hazards are simulated until Sajag has a server.' },
      st: { h: "When help <em>is hardest to ask for</em>", stages: ["Before", "In danger", "Waiting for help", "After"],
        rows: [
          [0, "Riding a two-wheeler", "A vibration rhythm per hazard", "P"],
          [0, "A worry, not an emergency", "\"Report a concern\" is separate", "P"],
          [1, "No time to type", "One tap: 112, a contact, nearby", "P"],
          [1, "A crash; phone out of reach", "\"Are you okay?\" starts help", "P"],
          [1, "Cannot speak, or be seen", "A silent shortcut", "O"],
          [2, "Nobody nearby accepts", "Rings widen; 112 always in", "P"],
          [2, "Not sure who is coming", "Name, badge, arrival time", "P"],
          [3, "The marker outlives the hazard", "\"Still here?\" closes it", "P"],
        ] },
      to: { h: 'What it costs, <em>and how I would know it works</em>',
        trade: [
          ["Emergency apart from reporting", "Two buttons to choose from", "Emergency always top-right"],
          ["People nearby, not only 112", "A stranger may arrive first", "Verified only; 112 always called"],
          ["Severity by how long you hold", "A gesture nobody can see", "Visible controls and labels too"],
          ["Vibration rhythms for riders", "Rhythms must be learned", "Only three; feel each before riding"],
        ],
        success: ["Less time to the first person accepting"], early: ["Alerts accepted in the first ring"], guard: ["Responders who accept and never arrive"] }
    },
  };

  /* ---------------- the three moments together: what goes wrong, and what it costs ---------------- */
  const MOM = [['t1', '01', 'On the way home'], ['t3', '02', 'In the moment'], ['t2', '03', 'After it happens']];
  const PICK = { t1: [1, 2, 3, 4], t2: [0, 1, 3, 7], t3: [2, 3, 4, 5] }, TPICK = { t1: [0, 1], t2: [2, 1], t3: [1, 0] };
  const DOT = { P: GREEN, D: BLUE, O: RED };
  function wrongAll(sec) {
    return (tt, x, y) => {
      const sc = sec('all-states', x, y, 1800, 1060, 'When things go wrong, across the three moments');
      sc.classList.add('dp');
      head(sc, 'Across the three moments · off the happy path', 'When things <em>go wrong</em>', null);
      html(sc, 1000, 60, 740, `<div style="display:flex;gap:22px;justify-content:flex-end;font:600 16px Inter,sans-serif;color:${MUTED}">${Object.entries(CHIP).map(([k, v]) => `<span style="display:flex;align-items:center;gap:8px"><i style="width:12px;height:12px;border-radius:50%;background:${DOT[k]}"></i>${v}</span>`).join('')}</div>`, 't pop', .2);
      MOM.forEach(([k, n, when], c) => {
        const X = 60 + c * 590, rows = PICK[k].map(i => CONTENT[k].st.rows[i]);
        html(sc, X, 190, 540, `<div style="display:flex;align-items:baseline;gap:14px;border-bottom:4px solid ${RED};padding-bottom:12px"><b style="font:800 40px 'Plus Jakarta Sans',sans-serif;color:${RED}">${n}</b><b style="font:700 17px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${INK}">${when}</b></div>`, 't pop', .3 + c * .2);
        rows.forEach(([, w, a2, st], i) => html(sc, X, 275 + i * 180, 540, `<div style="height:180px;box-sizing:border-box;border-bottom:1.5px solid ${LINE};padding-top:22px">
          <div style="display:flex;gap:12px;align-items:flex-start"><span style="flex:none;margin-top:3px">${icon('alert', RED, 26)}</span><b style="font:800 24px/1.22 'Plus Jakarta Sans',sans-serif;color:${INK}">${w}</b></div>
          <div style="display:flex;gap:12px;align-items:flex-start;margin-top:14px"><span style="flex:none;width:26px;font:800 22px/1.2 Inter,sans-serif;color:${GREEN};text-align:center">↳</span><span style="flex:1;font:500 20px/1.38 Inter,sans-serif;color:${MUTED}">${a2}</span><i title="${CHIP[st]}" style="flex:none;margin-top:6px;width:14px;height:14px;border-radius:50%;background:${DOT[st]}"></i></div></div>`, 't pop', .45 + c * .2 + i * .08));
      });
      return sc;
    };
  }
  function costAll(sec) {
    return (tt, x, y) => {
      const sc = sec('all-tradeoffs', x, y, 1800, 1060, 'Trade-offs and measures, across the three moments');
      sc.classList.add('dp');
      head(sc, 'Across the three moments · trade-offs and measures', 'What it costs, <em>and how I would know it works</em>', null);
      html(sc, 1300, 60, 440, `<div style="text-align:right"><span class="flag">Measures are proposed</span></div>`, 't pop', .2);
      MOM.forEach(([k, n, when], c) => {
        const X = 60 + c * 590, T = CONTENT[k].to, [ch, cost, ease] = T.trade[TPICK[k][0]];
        html(sc, X, 190, 540, `<div style="display:flex;align-items:baseline;gap:14px;border-bottom:4px solid ${INK};padding-bottom:12px"><b style="font:800 40px 'Plus Jakarta Sans',sans-serif;color:${INK}">${n}</b><b style="font:700 17px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${INK}">${when}</b></div>`, 't pop', .3 + c * .2);
        // the balance: what I chose weighs more than what it costs
        html(sc, X, 280, 540, `<svg width="540" height="190" viewBox="0 0 540 190" style="display:block">
          <path d="M270 46 V168 M220 172 H320" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <path d="M80 72 L460 26" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="270" cy="49" r="9" fill="${INK}"/>
          <path d="M80 72 L30 140 M80 72 L130 140 M460 26 L410 94 M460 26 L510 94" stroke="#94a3b8" stroke-width="2"/>
          <path d="M20 140 H140 A60 26 0 0 1 20 140 Z" fill="${GREEN}"/><path d="M400 94 H520 A60 26 0 0 1 400 94 Z" fill="${RED}"/></svg>`, 't pop', .4 + c * .2);
        html(sc, X, 480, 540, `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
          <div><div style="font:800 14px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${GREEN}">I chose</div><div style="font:800 23px/1.22 'Plus Jakarta Sans',sans-serif;color:${INK};margin-top:6px">${ch}</div></div>
          <div><div style="font:800 14px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${RED}">It costs</div><div style="font:600 20px/1.3 Inter,sans-serif;color:${INK};margin-top:6px">${cost}</div></div></div>
          <div style="display:flex;gap:10px;align-items:flex-start;margin-top:22px;font:500 18px/1.38 Inter,sans-serif;color:${MUTED}"><span style="flex:none">${icon('leaf', GREEN, 22)}</span><span><b style="color:${GREEN}">Eased by</b> · ${ease}</span></div>`, 't pop', .55 + c * .2);
        html(sc, X, 690, 540, `<div style="border-top:1.5px solid ${LINE};padding-top:20px;display:flex;gap:14px;align-items:flex-start"><span style="flex:none">${icon('target', GREEN, 30)}</span><div><div style="font:800 13px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${GREEN}">Works if</div><div style="font:700 21px/1.3 'Plus Jakarta Sans',sans-serif;color:${INK};margin-top:3px">${T.success[0]}</div></div></div>
          <div style="padding-top:18px;display:flex;gap:14px;align-items:flex-start"><span style="flex:none">${icon('down', RED, 30)}</span><div><div style="font:800 13px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${RED}">Must not get worse</div><div style="font:600 19px/1.3 Inter,sans-serif;color:${INK};margin-top:3px">${T.guard[0]}</div></div></div>`, 't pop', .8 + c * .2);
      });
      return sc;
    };
  }

  /* ---------------- a stress test across the moments: the phone itself is gone (ideas to test, not from the interviews) ---------------- */
  function phoneGone(sec) {
    return (tt, x, y) => {
      const sc = sec('all-phone', x, y, 1800, 1060, 'When the phone itself is gone');
      sc.classList.add('dp');
      head(sc, 'Across the three moments · a stress test', 'When the phone <em>itself is gone</em>', null);
      html(sc, 1300, 60, 440, `<div style="text-align:right"><span class="flag">Ideas to test · not from my interviews</span></div>`, 't pop', .2);
      html(sc, 60, 190, 1680, `<div style="font:500 26px/1.4 Inter,sans-serif;color:${INK}"><b style="color:${RED}">The weak spot.</b> A snatch takes Sajag with it, and a login code would go to the stolen SIM.</div>`, 't pop', .3);
      const N = [
        ['card', '01 · Before', MUTED, 'Emergency card', 'IMEI, operator, two numbers by heart'],
        ['snatch', '', RED, 'Snatched', ''],
        ['two', '02 · Right after', BLUE, '“Lend my phone”', 'a sealed screen on a stranger’s phone'],
        ['globe', '03 · Right after', BLUE, 'Sajag in any browser', 'a trusted contact confirms it is her'],
        ['doc', '04 · Reporting', BLUE, 'One report, three blocks', 'police complaint · CEIR · SIM'],
        ['chat', '05 · Protecting her', GREEN, 'Warn her contacts', '“Don’t send money to this number”'],
        ['alert', '06 · Warning others', RED, 'Snatching on Heads-up', 'the next person is warned'],
      ];
      const LY = 520, cx = k => 180 + k * 240;
      html(sc, 0, 0, 1800, `<svg width="1800" height="1060" style="position:absolute;left:0;top:0"><path d="M90 ${LY} H${cx(1)}" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="8 8"/><path d="M${cx(1)} ${LY} H1720" stroke="${INK}" stroke-width="4"/><path d="M1706 ${LY - 10} l14 10 -14 10" stroke="${INK}" stroke-width="4" fill="none"/></svg>`, 't pop', .35);
      N.forEach(([ic, stage, c, h, p], k) => {
        const ev = k === 1, R = ev ? 64 : 50;
        html(sc, cx(k) - 110, LY - R - 52, 220, `<div style="text-align:center;font:700 14px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:${c};height:20px">${stage}</div>`, 't pop', .4 + k * .1);
        html(sc, cx(k) - R, LY - R, R * 2, `<div style="width:${R * 2}px;height:${R * 2}px;box-sizing:border-box;border-radius:50%;background:${ev ? RED : '#fff'};border:3px solid ${c};display:flex;align-items:center;justify-content:center">${icon(ic, ev ? '#fff' : c, ev ? 52 : 40)}</div>`, 't pop', .4 + k * .1);
        html(sc, cx(k) - 115, LY + R + 22, 230, `<div style="text-align:center"><div style="font:800 23px/1.2 'Plus Jakarta Sans',sans-serif;color:${ev ? RED : INK}">${h}</div><div style="font:500 17px/1.38 Inter,sans-serif;color:${MUTED};margin-top:8px">${p}</div></div>`, 't pop', .45 + k * .1);
      });
      html(sc, 60, 820, 1680, `<div style="display:grid;grid-template-columns:1.75fr 1fr;gap:30px;border-top:1.5px solid ${LINE};padding-top:24px">
        <div><div class="kick" style="font-size:15px;margin-bottom:10px">What exists · Sajag links to it, not rebuilds it</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px">${['112 from any phone', 'CEIR · Sanchar Saathi', 'Android Theft Detection Lock', 'iPhone Stolen Device Protection'].map(a => `<span style="background:#f1f5f9;border-radius:999px;padding:8px 16px;font:600 17px Inter,sans-serif;color:${INK}">${a}</span>`).join('')}</div></div>
        <div><div class="kick" style="font-size:15px;margin-bottom:10px">The same answers cover</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px">${['Bag snatched', 'Battery dead', 'No signal', 'No smartphone'].map(a => `<span style="border:1.5px solid ${LINE};border-radius:999px;padding:7px 16px;font:600 17px Inter,sans-serif;color:${INK}">${a}</span>`).join('')}</div></div></div>`, 't pop', 1.2);
      return sc;
    };
  }

  /* ---------------- a snatching, step by step: IMEI at sign-up, stranger mode on a borrowed phone, a police card (idea to test) ---------------- */
  function snatchSteps(sec) {
    return (tt, x, y) => {
      const sc = sec('all-snatch', x, y, 1800, 1060, 'A snatching, step by step');
      sc.classList.add('dp');
      head(sc, 'When the phone itself is gone · step by step', 'Her phone is snatched. <em>A stranger’s phone helps</em>', null);
      html(sc, 1300, 60, 440, `<div style="text-align:right"><span class="flag">In the prototype · not yet tested with people</span></div>`, 't pop', .2);
      const step = (X, n, c, t) => `<div style="display:flex;align-items:center;gap:12px"><span style="flex:none;width:40px;height:40px;border-radius:50%;background:${c};color:#fff;font:800 18px/40px 'Plus Jakarta Sans',sans-serif;text-align:center">${n}</span><b style="font:800 25px 'Plus Jakarta Sans',sans-serif;color:${INK}">${t}</b></div>`;
      const row = (k, v, strong) => `<div style="display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-top:1px solid ${LINE};font:500 17px Inter,sans-serif;color:${MUTED}"><span>${k}</span><b style="color:${strong || INK};font-weight:700">${v}</b></div>`;
      const ok = t => `<div style="display:flex;gap:10px;align-items:center;font:600 18px/1.3 Inter,sans-serif;color:${INK};margin-top:10px">${icon('check', GREEN, 22, 3)}${t}</div>`;
      const no = t => `<div style="display:flex;gap:10px;align-items:center;font:600 18px/1.3 Inter,sans-serif;color:${MUTED};margin-top:10px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>${t}</div>`;

      // 01 · at sign-up: the IMEI is kept with her account, so it survives the snatch
      html(sc, 60, 200, 470, step(60, 1, MUTED, 'At sign-up'), 't pop', .3);
      html(sc, 60, 262, 470, `<div style="background:#fff;border-radius:22px;box-shadow:0 0 0 1.5px ${LINE},0 18px 40px -26px rgba(15,23,42,.35);padding:22px 24px">
        <div style="font:700 13px Inter,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:${MUTED}">Emergency card</div>
        <div style="margin-top:12px;border:2px solid ${BLUE};border-radius:14px;padding:10px 14px"><div style="font:600 13px Inter,sans-serif;color:${BLUE}">Phone IMEI</div><div style="font:700 22px ui-monospace,Consolas,monospace;color:${INK};letter-spacing:1px;margin-top:2px">35 209 811 · · · · · ·</div></div>
        <div style="font:500 15px Inter,sans-serif;color:${MUTED};margin:8px 0 6px">Dial *#06# to see it</div>
        ${row('Operator', 'Jio')}${row('Numbers by heart', '2 contacts')}</div>`, 't pop', .4);
      html(sc, 60, 562, 470, `<div style="font:500 19px/1.45 Inter,sans-serif;color:${INK}">Kept with her account, not only on the phone, so it is still there <b>after the snatch</b>.</div>`, 't pop', .5);

      // 02 · stranger mode: why the owner says yes
      html(sc, 610, 200, 620, step(610, 2, BLUE, 'Stranger mode'), 't pop', .6);
      html(sc, 610, 262, 270, `<div style="width:258px;height:520px;box-sizing:border-box;border:9px solid ${INK};border-radius:40px;background:#F4F3F0;padding:22px 16px;position:relative;overflow:hidden">
        <div style="display:flex;justify-content:space-between;align-items:center;font:700 12px Inter,sans-serif;color:${MUTED}"><span>STRANGER MODE</span><span style="color:${BLUE}">9:41 left</span></div>
        <div style="font:800 21px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK};margin-top:14px">You are using<br>Ravi’s phone</div>
        <div style="margin-top:18px;display:grid;gap:10px">
          <div style="background:${INK};color:#fff;border-radius:16px;padding:13px 14px;font:700 16px Inter,sans-serif">📞 Call my contact</div>
          <div style="background:${RED};color:#fff;border-radius:16px;padding:13px 14px;font:700 16px Inter,sans-serif">112 · Police</div>
          <div style="background:#fff;color:${INK};border-radius:16px;padding:13px 14px;font:700 16px Inter,sans-serif;box-shadow:inset 0 0 0 1.5px ${LINE}">Raise a police card</div></div>
        <div style="position:absolute;left:16px;right:16px;bottom:18px;display:flex;gap:8px;align-items:center;background:#fff;border-radius:12px;padding:9px 12px;font:600 13px Inter,sans-serif;color:${MUTED}">🔕 Notifications silenced</div></div>`, 't pop', .7);
      html(sc, 910, 262, 330, `<div class="kick" style="font-size:15px;color:${GREEN}">She can</div>${ok('Call one of her numbers')}${ok('Call 112')}${ok('Raise a police card')}
        <div class="kick" style="font-size:15px;color:${RED};margin-top:26px">Locked</div>${no('Photos, messages, other apps')}${no('Notifications, silenced')}${no('Codes and bank alerts')}`, 't pop', .8);
      html(sc, 910, 640, 330, `<div style="background:#eef4ff;border-radius:16px;padding:14px 16px;font:500 17px/1.4 Inter,sans-serif;color:${INK}"><b style="color:${BLUE}">Why Ravi says yes.</b> Nothing of his is visible, it ends in 10 minutes or with one tap, and the phone stays in his hand.</div>`, 't pop', .9);

      // 03 · the police card: place, time, number and IMEI arrive together
      html(sc, 1300, 200, 440, step(1300, 3, RED, 'A police card'), 't pop', 1.0);
      html(sc, 1300, 262, 440, `<div style="background:#fff;border-radius:22px;box-shadow:0 0 0 1.5px ${LINE},0 18px 40px -26px rgba(15,23,42,.35);padding:22px 24px;border-top:6px solid ${RED}">
        <div style="font:700 13px Inter,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:${RED}">Police card · phone snatched</div>
        <div style="font:800 22px 'Plus Jakarta Sans',sans-serif;color:${INK};margin:8px 0 10px">Near Peenya metro, exit B</div>
        ${row('Time', '9:48 pm')}${row('Her number', '98••• ••210')}${row('IMEI', 'from her card', BLUE)}${row('Raised by', 'her, or a bystander')}</div>`, 't pop', 1.1);
      html(sc, 1300, 582, 440, `<div style="display:flex;flex-wrap:wrap;gap:8px"><span style="background:${RED};color:#fff;border-radius:999px;padding:8px 16px;font:700 16px Inter,sans-serif">Nearest station</span><span style="background:#f1f5f9;color:${INK};border-radius:999px;padding:8px 16px;font:700 16px Inter,sans-serif">CEIR block request</span></div>`, 't pop', 1.2);

      // arrows between the three steps
      html(sc, 0, 0, 1800, `<svg width="1800" height="1060" style="position:absolute;left:0;top:0">${[[548, 590], [1250, 1285]].map(([a, b]) => `<path d="M${a} 220 H${b - 8}" stroke="#cbd5e1" stroke-width="3"/><path d="M${b - 16} 213 l9 7 -9 7" stroke="#cbd5e1" stroke-width="3" fill="none"/>`).join('')}</svg>`, 't pop', .5);

      // bottom: why this speeds things up, and what it is built on
      html(sc, 60, 850, 1680, `<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:30px;border-top:1.5px solid ${LINE};padding-top:24px">
        <div style="font:500 22px/1.45 Inter,sans-serif;color:${INK}"><b style="color:${RED}">Faster to resolve.</b> Place, time, her number and the IMEI reach the police together, while it is still fresh. Anyone who saw it can raise the card too.</div>
        <div><div class="kick" style="font-size:15px;margin-bottom:10px">Built on what exists</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px">${['Android app pinning', 'iOS Guided Access', 'CEIR · Sanchar Saathi'].map(a => `<span style="background:#f1f5f9;border-radius:999px;padding:8px 16px;font:600 17px Inter,sans-serif;color:${INK}">${a}</span>`).join('')}</div></div></div>`, 't pop', 1.3);
      return sc;
    };
  }

  /* ---------------- more of the city, the same buttons: new situations folded into existing options ---------------- */
  function moreCity(sec) {
    return (tt, x, y) => {
      const sc = sec('all-more', x, y, 1800, 1060, 'More of the city, the same buttons');
      sc.classList.add('dp');
      head(sc, 'Across the three moments · more situations', 'More of the city, <em>the same buttons</em>', null);
      html(sc, 1240, 60, 500, `<div style="text-align:right"><span class="flag">In the prototype · not yet tested with people</span></div>`, 't pop', .2);
      const COLS = [
        ['more-mark', 'Mark an unsafe area', 'Six answers to “What happened?”', ['Snatching', 'Stray dogs', 'Flood', 'Tree or live wire'], 'Stray dogs: 13,831 attacks in Bengaluru, Jan–Jun 2025.'],
        ['more-cats', 'Report an issue', 'Stray Dogs and Tree / Wire join the quick report', ['Animal control', 'Tree cell', 'Electricity'], 'Each category goes to the department that fixes it.'],
        ['more-safe', 'The safety map', 'A filter for places that are safe to wait', ['Lit', 'Staffed', 'Open late'], 'Waiting for the last bus is where the night starts going wrong.'],
        ['more-ride', 'The auto stand', '“Something wrong on this ride?”', ['Overcharging', 'Threats', 'Wrong route'], 'The plate, time and route are already attached.'],
      ];
      COLS.forEach(([img, where, what, chips, why], i) => {
        const X = 60 + i * 430;
        html(sc, X, 175, 400, `<div style="display:flex;align-items:center;gap:10px"><span class="num">0${i + 1}</span><b style="font:700 16px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${MUTED}">${where}</b></div>
          <img src="images/app/hi/${img}.jpg" alt="${where}" style="display:block;margin:16px 0 0 0;width:270px;height:584px;object-fit:cover;object-position:top;border-radius:30px;border:6px solid ${INK};box-sizing:content-box">`, 't pop', .3 + i * .15);
        html(sc, X, 838, 390, `<div style="font:800 21px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK}">${what}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${chips.map(c => `<span style="background:#eef4ff;color:${BLUE};border-radius:999px;padding:5px 12px;font:700 14px Inter,sans-serif">${c}</span>`).join('')}</div>
          <div style="font:500 16px/1.4 Inter,sans-serif;color:${MUTED};margin-top:10px">${why}</div>`, 't pop', .5 + i * .15);
      });
      html(sc, 60, 1000, 1680, `<div style="display:flex;align-items:center;gap:18px;background:#f8fafc;border-radius:14px;padding:12px 22px"><b style="flex:none;font:800 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${GREEN}">Heads-up needs nothing new</b><span style="font:600 18px/1.35 Inter,sans-serif;color:${INK}">Flooding buzzes as a pothole, dogs and snatching as an unsafe stretch, a fallen tree or wire as road closed.</span></div>`, 't pop', 1.2);
      return sc;
    };
  }

  window.DEPTH = {
    // per moment, the blueprint, lifecycle, states and trade-offs are kept in the code but not shown; to bring them back, return _perMoment(t, sec) from before/after
    before(t, sec) { return []; },
    _perMoment(t, sec) {
      const c = CONTENT[t.key]; if (!c) return [];
      return [
        [blueprint(sec, t, c.bp), { t: `Moment ${t.n}: the service blueprint`, els: [`${t.key}-blueprint`], n: '' }],
        [lifecycle(sec, t, c.lc), { t: `Moment ${t.n}: the lifecycle`, els: [`${t.key}-lifecycle`], n: '' }],
        [states(sec, t, c.st), { t: `Moment ${t.n}: off the happy path`, els: [`${t.key}-states`], n: '' }],
        [tradeoffs(sec, t, c.to), { t: `Moment ${t.n}: trade-offs and measures`, els: [`${t.key}-tradeoffs`], n: '' }],
      ];
    },
    // after the last moment: what goes wrong and what it costs, all three moments on one page each
    after(t, sec) {
      if (t.key !== 't2') return [];   // after the last moment (reporting, now third)
      return [
        [wrongAll(sec), { t: 'When things go wrong', els: ['all-states'], n: 'Off the happy path, all three moments together. Top half of each card: what goes wrong. Bottom: what Sajag does. The dot says how real it is: green is in the prototype, blue is designed but not built, red is still open, like a phone about to die or someone who cannot speak.' }],
        [moreCity(sec), { t: 'More of the city, the same buttons', els: ['all-more'], n: 'Beyond my research, Bengaluru has more ways to feel unsafe outside: stray dogs, flooded roads, fallen trees and live wires, nowhere safe to wait, a ride that goes wrong. None of them gets a new feature. Mark an unsafe area now has six answers. The quick report adds Stray Dogs and Tree or Wire, each routed to the department that fixes it. The map gets a Safe to wait filter. The auto stand gets one button for a ride that went wrong, with the plate and route already attached. Heads-up needs nothing new: each new hazard uses one of the three rhythms.' }],
        [phoneGone(sec), { t: 'When the phone itself is gone', els: ['all-phone'], n: 'A stress test: what if her phone is snatched? Sajag goes with it, and a login code would go to the stolen SIM. Six ideas, to test, not from my interviews. Before: an emergency card with her IMEI and two numbers she knows. Right after: borrow a phone through Lend my phone, or open Sajag in any browser with a trusted contact confirming it is her. Then one report starts the police complaint, the CEIR block and the SIM block, her contacts are warned about money requests, and the snatching shows on Heads-up for the next person. Sajag links to 112, CEIR and the phone makers\' own theft locks rather than rebuilding them.' }],
        [snatchSteps(sec), { t: 'A snatching, step by step', els: ['all-snatch'], n: 'The same idea, step by step. At sign-up, Sajag asks for the phone IMEI (dial *#06#) and keeps it with her account, so it survives the snatch. Right after, she asks a stranger to lend a phone. Stranger mode is why they say yes: she can only call one of her numbers, call 112 or raise a police card; photos, messages and other apps are locked, and notifications go silent so no code or bank alert shows. It ends in 10 minutes or with one tap, and the phone stays in the owner’s hand. The police card carries the place, time, her number and the IMEI to the nearest station, with a CEIR block request. A bystander who saw it can raise the card too. In the prototype, not yet tested with people.' }],
        [costAll(sec), { t: 'What it costs, and how I would know', els: ['all-tradeoffs'], n: 'Two trade-offs per moment, what each cost and what eased it. Under each, the one number that says it works, and the one that must not get worse. These measures are proposed, not results.' }],
      ];
    },
  };

  /* ================= across the project ================= */
  const GY = 30000;
  function gsec(id, x, w, h, label) {
    const s = document.createElement('section');
    s.className = 'scene diag dp'; s.id = id;
    s.style.cssText = `left:${x}px;top:${GY}px;width:${w}px;height:${h}px`;
    s.setAttribute('aria-label', label);
    world.appendChild(s);
    return s;
  }

  /* ---- the system, end to end ---- */
  let sc = gsec('dp-system', 0, 2000, 1200, 'The system, end to end');
  head(sc, 'The system, end to end', 'One app on top. <em>One shared map underneath.</em>', null, 1880);
  {
    const CX = 1000, CY = 640, HUB = 175, ORB = 330;
    const PEOPLE = ['Night commuters', 'Women travelling alone', 'Two-wheeler riders', 'Residents and vendors', 'Students and parents'];
    const CITY = ['BMTC buses and stops', 'Verified auto stands', 'BBMP wards', '112 and the police', 'Guards and volunteers'];
    const FEAT = [['home', 'Getting home', -90], ['flag', 'Report and follow', -30], ['shield', 'Help, fast', 30], ['wave', 'Heads-up', 150], ['star', 'Green points', 210]];
    const ly = i => 395 + i * 122;
    let svg = `<svg width="2000" height="1200" style="position:absolute;left:0;top:0">`;
    PEOPLE.forEach((_, i) => svg += `<path d="M440,${ly(i)} C560,${ly(i)} 560,${CY} ${CX - ORB},${CY}" fill="none" stroke="#f3c6dd" stroke-width="3"/>`);
    CITY.forEach((_, i) => svg += `<path d="M1560,${ly(i)} C1440,${ly(i)} 1440,${CY} ${CX + ORB},${CY}" fill="none" stroke="#cbd5e1" stroke-width="3"/>`);
    svg += `<circle cx="${CX}" cy="${CY}" r="${ORB}" fill="#f6f9ff" stroke="#cfe0ff" stroke-width="2.5" stroke-dasharray="6 8"/>`;
    svg += `<circle cx="${CX - ORB}" cy="${CY}" r="8" fill="#e78fbf"/><circle cx="${CX + ORB}" cy="${CY}" r="8" fill="#94a3b8"/>`;
    svg += `<circle cx="${CX}" cy="${CY}" r="${HUB}" fill="${INK}"/></svg>`;
    html(sc, 0, 0, 2000, svg, 't pop', .3);
    html(sc, CX - HUB, CY - 80, HUB * 2, `<div style="text-align:center;color:#fff"><div style="font:800 54px/1 'Plus Jakarta Sans',sans-serif">Sajag</div><div style="font:600 17px/1.45 Inter,sans-serif;opacity:.8;margin-top:12px">one map<br>one identity<br>trusted contacts</div></div>`, 't pop', .5);
    FEAT.forEach(([ic, label, deg], i) => { const r = deg * Math.PI / 180, x0 = CX + ORB * Math.cos(r), y0 = CY + ORB * Math.sin(r);
      html(sc, x0 - 100, y0 - 48, 200, `<div style="display:flex;flex-direction:column;align-items:center"><span style="width:96px;height:96px;box-sizing:border-box;border-radius:50%;background:#fff;border:3px solid ${BLUE};display:flex;align-items:center;justify-content:center">${icon(ic, BLUE, 40)}</span><b style="margin-top:10px;font:800 20px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK};background:#fff;padding:2px 8px;border-radius:8px;white-space:nowrap">${label}</b></div>`, 't pop', .6 + i * .1); });
    html(sc, 60, 320, 380, `<div class="kick" style="color:#b0367d;margin:0">People</div>`, 't pop', .2);
    html(sc, 1560, 320, 380, `<div class="kick" style="margin:0;text-align:right">The city behind it</div>`, 't pop', .2);
    PEOPLE.forEach((p, i) => html(sc, 60, ly(i) - 30, 380, `<div style="height:60px;box-sizing:border-box;border-radius:999px;background:#fdf2f8;display:flex;align-items:center;padding:0 24px;font:700 20px Inter,sans-serif;color:${INK}">${p}</div>`, 't pop', .3 + i * .05));
    CITY.forEach((p, i) => html(sc, 1560, ly(i) - 30, 380, `<div style="height:60px;box-sizing:border-box;border-radius:999px;background:#fff;border:1.5px solid ${LINE};display:flex;align-items:center;justify-content:flex-end;padding:0 24px;font:700 20px Inter,sans-serif;color:${INK}">${p}</div>`, 't pop', .3 + i * .05));
    html(sc, 60, 1060, 1880, `<div style="display:flex;align-items:center;justify-content:center;gap:18px;font:600 21px Inter,sans-serif;color:${INK}"><span style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${MUTED};margin-right:8px">One report, everywhere</span>${['A pothole reported', 'a rider on that road feels the buzz', 'a neighbour confirms the fix', 'and earns points for a ride home'].map((t, i) => `${i ? ARROW() : ''}<span style="background:#f1f5f9;border-radius:999px;padding:10px 18px">${t}</span>`).join('')}</div>`, 't pop', 1.3);
  }

  /* ---- the loop it tries to start ---- */
  sc = gsec('dp-loop', 2300, 1900, 1100, 'The loop Sajag tries to start');
  head(sc, 'Systems thinking · the counter-loop', 'The vicious loops, <em>turned around</em>',
    'Sajag is designed to start the opposite loop: each step makes the next one more likely.', 1000);
  {
    const STEPS = [
      ['Someone reports it', 'in seconds, without fear'],
      ['The right team gets it', 'routed by category and place'],
      ['They hear back', 'status they can follow'],
      ['It gets fixed', 'with photo proof'],
      ['A neighbour confirms it', '"Still here?" within 30 m'],
      ['Care is rewarded', 'green points for looking out'],
      ['More people report', 'because the last one worked'],
    ];
    const cx = 1420, cy = 600, R = 360, n = STEPS.length;
    const pts = STEPS.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    let svg = `<svg width="1900" height="1100" style="position:absolute;left:0;top:0"><defs><marker id="dpl-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" orient="auto"><path d="M0,0L10,5L0,10z" fill="${GREEN}"/></marker></defs>`;
    for (let i = 0; i < n; i++) {
      const a0 = -Math.PI / 2 + i * 2 * Math.PI / n + .3, a1 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n - .3;
      svg += `<path d="M${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} A${R},${R} 0 0 1 ${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}" fill="none" stroke="${GREEN}" stroke-width="3" marker-end="url(#dpl-a)"/>`;
    }
    svg += `<text x="${cx}" y="${cy - 8}" text-anchor="middle" style="font:800 34px 'Plus Jakarta Sans',sans-serif;fill:${INK}">Confidence</text><text x="${cx}" y="${cy + 30}" text-anchor="middle" style="font:500 20px Inter,sans-serif;fill:${MUTED}">grows each time round</text></svg>`;
    html(sc, 0, 0, 1900, svg, 't pop', .3);
    pts.forEach(([x, y], i) => html(sc, x - 130, y - 44, 260,
      `<div style="box-sizing:border-box;background:${i === 2 ? '#fdf1f1' : '#fff'};border:2px ${i === 2 ? 'dashed ' + RED : 'solid ' + GREEN};border-radius:16px;padding:10px 14px;text-align:center;position:relative">${i === 2 ? `<span style="position:absolute;top:-30px;right:0;font:800 13px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:${RED}">Breaks here today</span>` : ''}<div style="font:800 19px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${STEPS[i][0]}</div><div style="font:500 14px/1.3 Inter,sans-serif;color:${SOFT};margin-top:3px">${STEPS[i][1]}</div></div>`, 't pop', .5 + i * .15));
    html(sc, 60, 380, 760, `<div class="card" style="border-left:6px solid ${RED};padding:26px 30px"><div style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${RED}">Where it breaks today</div>
      <div style="display:flex;align-items:baseline;gap:16px;margin-top:10px"><b style="flex:none;white-space:nowrap;font:800 76px/1 'Plus Jakarta Sans',sans-serif;color:${RED}">0 / 23</b><span style="font:600 21px/1.35 Inter,sans-serif;color:${INK}">people I asked had ever reported the spot. No reply, so no next report.</span></div></div>`, 't pop', 1.5);
    html(sc, 60, 640, 760, `<div class="card" style="border-left:6px solid ${GREEN};padding:26px 30px"><div style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${GREEN}">Where Sajag pushes hardest</div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px">${['Visible status', 'A citizen check before closing', 'Points worth something'].map(t => `<span style="background:#eaf6ef;border-radius:999px;padding:10px 18px;font:700 19px Inter,sans-serif;color:${INK}">${t}</span>`).join('')}</div></div>`, 't pop', 1.7);
  }

  /* ---- design principles ---- */
  sc = gsec('dp-principles', 4500, 1800, 1100, 'Design principles');
  head(sc, 'From the research to the rules I designed by', 'Six principles, <em>each one earned</em>', null);
  {
    // a ring of six rules around the one finding they all serve; each rule is wired out to what I saw and where it shows
    const P = [['msg', 'Every report gets an answer.', 'Nobody replied', 'Status at every step'],
      ['pin', 'Explain it once.', 'Complaints had to be re-explained', 'Category, photo and pin'],
      ['siren', 'An emergency is not a worry.', 'Help now and a warning later differ', 'Emergency apart from reporting'],
      ['two', 'Nobody walks the last mile alone.', '12 of 18 felt it after 9 PM', 'Getting home together'],
      ['badge', 'Show trust, do not ask for it.', 'Fear of being identified', 'Verified responders and drivers'],
      ['eye', 'Eyes stay on the street.', 'Riders cannot look at a screen', 'Heads-up: voice and vibration']];
    const CX = 900, CY = 600, RO = 255, RI = 150, GAP = 3;
    const pt = (r, deg) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)];
    const ANG = [-60, 0, 60, 120, 180, 240];               // clockwise from top right
    const TINT = ['#fde8f3', '#fbd9ec'];
    let svg = `<svg width="1800" height="1100" viewBox="0 0 1800 1100" style="position:absolute;left:0;top:0;overflow:visible">
      <circle cx="${CX}" cy="${CY}" r="${RO + 46}" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="3 9"/>`;
    P.forEach((p, i) => {
      const a1 = ANG[i] - 30 + GAP, a2 = ANG[i] + 30 - GAP;
      const [o1x, o1y] = pt(RO, a1), [o2x, o2y] = pt(RO, a2), [i2x, i2y] = pt(RI, a2), [i1x, i1y] = pt(RI, a1);
      svg += `<path d="M${o1x},${o1y} A${RO},${RO} 0 0 1 ${o2x},${o2y} L${i2x},${i2y} A${RI},${RI} 0 0 0 ${i1x},${i1y} Z" fill="${TINT[i % 2]}"/>`;
      // leader: from the ring edge, straight out to the label
      const [px, py] = pt(RO + 46, ANG[i]), right = Math.cos(ANG[i] * Math.PI / 180) > 0.1;
      const ex = right ? 1250 : 550;
      svg += `<line x1="${px}" y1="${py}" x2="${ex}" y2="${py}" stroke="${INK}" stroke-width="1.6"/><circle cx="${px}" cy="${py}" r="6" fill="${INK}"/><circle cx="${ex}" cy="${py}" r="4" fill="${INK}"/>`;
    });
    svg += `<circle cx="${CX}" cy="${CY}" r="${RI - 14}" fill="${INK}"/></svg>`;
    html(sc, 0, 0, 1800, svg, 't pop', .3);

    // the centre: the finding every rule answers
    html(sc, CX - 120, CY - 62, 240, `<div style="text-align:center;color:#fff"><div style="font:800 64px/1 'Plus Jakarta Sans',sans-serif;letter-spacing:-1px">18<span style="opacity:.45">/24</span></div><div style="font:600 17px/1.3 Inter,sans-serif;opacity:.7;margin-top:8px">felt unsafe<br>somewhere</div></div>`, 't pop', .5);

    P.forEach(([ic, rule, saw, shows], i) => {
      const [ix, iy] = pt((RO + RI) / 2, ANG[i]);
      html(sc, ix - 26, iy - 26, 52, `<div style="width:52px;height:52px;display:flex;align-items:center;justify-content:center">${icon(ic, INK, 44)}</div>`, 't pop', .55 + i * .08);
      const [, py] = pt(RO + 46, ANG[i]), right = Math.cos(ANG[i] * Math.PI / 180) > 0.1;
      const X = right ? 1270 : 0, al = right ? 'left' : 'right';
      html(sc, X, py - 25, 530, `<div style="text-align:${al}">
        <div style="font:800 29px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.4px;color:${INK};white-space:nowrap"><span style="color:#c3cad5;margin-right:10px;font-size:22px;vertical-align:3px">0${i + 1}</span>${rule}</div>
        <div style="font:500 18px/1.4 Inter,sans-serif;color:${MUTED};margin-top:12px"><b style="color:${RED}">Saw</b> · ${saw}</div>
        <div style="font:500 18px/1.4 Inter,sans-serif;color:${MUTED};margin-top:2px"><b style="color:${BLUE}">Shows as</b> · ${shows}</div></div>`, 't pop', .7 + i * .1);
    });
  }

  /* ---- still open, and next ---- */
  sc = gsec('dp-open', 6600, 1800, 1080, 'What is still open, and what I would do next');
  head(sc, 'Being honest about the prototype', 'What is still open, <em>and what I would do next</em>',
    'It shows how Sajag should feel. It does not yet prove that it works.');
  {
    const card = (c, h, p, mark) => `<div style="display:flex;gap:16px;align-items:center;height:104px;box-sizing:border-box;background:#fff;border-radius:16px;box-shadow:0 5px 18px rgba(15,23,42,.08);border-left:7px solid ${c};padding:0 22px;margin-bottom:16px">${mark}<div><b style="font:800 23px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</b><div style="font:500 18px/1.35 Inter,sans-serif;color:${MUTED};margin-top:4px">${p}</div></div></div>`;
    const q = `<span style="flex:none;width:40px;height:40px;border-radius:50%;background:#fdf1f1;color:${RED};font:800 22px/40px 'Plus Jakarta Sans',sans-serif;text-align:center">?</span>`;
    html(sc, 60, 270, 820, `<div class="kick" style="color:${RED};margin-bottom:16px">Open questions</div>${[
      ['Nobody from the bus is free', 'how soon to offer the auto stand?'],
      ['The phone dies on the way home', 'can her contact be told on its own?'],
      ['The silent shortcut', 'can an app read the power button?'],
      ['"Citizen verified"', 'the final screen is not built'],
    ].map(([h, p]) => card(RED, h, p, q)).join('')}`, 't pop', .3);
    html(sc, 960, 270, 780, `<div class="kick" style="color:${GREEN};margin-bottom:16px">What I would do next</div>${[
      ['Test the night trip where it happens', 'at the stops women named as least safe'],
      ['Pilot reporting with one ward', 'does visible status bring people back?'],
      ['Build the shared layer first', 'one map, one identity, trusted contacts'],
    ].map(([h, p], i) => card(GREEN, h, p, `<span class="num" style="flex:none">${i + 1}</span>`)).join('')}
      <div style="margin-top:22px;background:#f1f6ff;border-radius:14px;padding:16px 22px;font:500 18px/1.4 Inter,sans-serif;color:${INK}"><b>Simulated today:</b> other riders, responders, autos and wards. Sajag has no server yet.</div>`, 't pop', .6);
  }

  /* ---- what already exists in Bengaluru, and the gap ---- */
  sc = gsec('dp-compete', 8900, 1900, 1080, 'What already exists, and the gap');
  head(sc, 'Before choosing a path · what already exists', 'Each app covers one slice. <em>Nobody covers the gaps.</em>',
    'People in Bengaluru already have apps for complaints, SOS and autos. Sajag should not replace them. Its job is the part none of them do: connecting one to the next.', 1780);
  html(sc, 60, 290, 1780, (() => {
    const CAPS = [['Report a civic problem', 'civic'], ['See its status', 'civic'], ['Proof it was fixed', 'civic'], ['SOS to police or 112', 'help'],
      ['Help from people nearby', 'help'], ['Warn the next person', 'help'], ['Share the last stretch', 'move'], ['A verified auto at night', 'move']];
    const GROUP = { civic: ['Swacch · reporting', BLUE], help: ['Surakshit · help', RED], move: ['Sanchar · moving', GREEN] };
    const GAP = [2, 4, 5, 6];   // columns no existing app fully covers
    const APPS = [
      ['BBMP Sahaaya', 'city complaints', 'FF0', 'A complaint can be marked "resolved" with nothing fixed (Deccan Herald).'],
      ['Suraksha', 'Bengaluru police', '000F', ''],
      ['112 India', 'national emergency', '000F', ''],
      ['Namma Yatri', 'autos', '0000000H', 'Books an auto; not shared with people from your bus, not rated for night rides.'],
      ['Safecity, SafeYelli, ichangemycity', 'from my audit', 'F0000H', 'Unsafe places are marked on a map, not sent to the next person on that street.'],
    ];
    const dot = (k, c) => k === 'F' ? `<span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:${c}"></span>`
      : k === 'H' ? `<span style="display:inline-block;width:24px;height:24px;border-radius:50%;border:2.5px solid ${c};background:linear-gradient(90deg,${c} 50%,#fff 50%)"></span>`
      : `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#cbd5e1"></span>`;
    const W0 = 330, CW = 140;
    const cell = (i, inner, extra = '') => `<div style="width:${CW}px;flex:none;text-align:center;${GAP.includes(i) ? 'background:#fbeeee;' : ''}${extra}">${inner}</div>`;
    let groups = '', prev = '', span = 0, out = [];
    CAPS.forEach(([, g], i) => { if (g !== prev && prev) { out.push([prev, span]); span = 0; } prev = g; span++; }); out.push([prev, span]);
    groups = out.map(([g, n]) => `<div style="width:${n * CW}px;flex:none;border-bottom:3px solid ${GROUP[g][1]};font:800 13px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:${GROUP[g][1]};padding:0 0 8px 6px">${GROUP[g][0]}</div>`).join('');
    const hdr = CAPS.map(([c], i) => cell(i, `<div style="font:700 16px/1.25 Inter,sans-serif;color:${INK};padding:12px 8px 14px">${c}</div>`)).join('');
    const rows = APPS.map(([a, s, m, note]) => `<div style="display:flex;align-items:center;border-top:1px solid ${LINE}">
        <div style="width:${W0}px;flex:none;padding:12px 16px 12px 0"><b style="font:800 20px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${a}</b><div style="font:500 15px Inter,sans-serif;color:${MUTED}">${s}</div></div>
        ${CAPS.map((c, i) => cell(i, dot(m[i] || '0', INK), 'padding:16px 0')).join('')}
        <div style="flex:1;font:500 15px/1.35 Inter,sans-serif;color:${MUTED};padding-left:22px">${note}</div></div>`).join('');
    const sajag = `<div style="display:flex;align-items:center;border:2.5px solid ${BLUE};border-radius:12px;margin-top:8px">
        <div style="width:${W0 - 5}px;flex:none;padding:12px 16px"><b style="font:800 22px/1.2 'Plus Jakarta Sans',sans-serif;color:${BLUE}">Sajag</b><div style="font:500 15px Inter,sans-serif;color:${MUTED}">connects them, on top</div></div>
        ${CAPS.map((c, i) => cell(i, dot('F', BLUE), 'padding:16px 0')).join('')}
        <div style="flex:1;font:500 15px/1.35 Inter,sans-serif;color:${MUTED};padding-left:22px">All in the prototype. Police, ward crews, responders and other riders are simulated.</div></div>`;
    const legend = `<div style="display:flex;gap:30px;align-items:center;margin-top:22px;font:500 16px Inter,sans-serif;color:${MUTED}">
        <span>${dot('F', INK)} &nbsp;does this</span><span>${dot('H', INK)} &nbsp;does part of it</span><span>${dot('0')} &nbsp;does not</span>
        <span><span style="display:inline-block;width:40px;height:20px;background:#fbeeee;vertical-align:middle"></span> &nbsp;<b style="color:${RED}">the gap:</b> no app here does it fully</span></div>`;
    return `<div style="width:1780px"><div style="display:flex;margin-left:${W0}px">${groups}</div><div style="display:flex;margin-left:${W0}px">${hdr}</div>${rows}${sajag}${legend}</div>`;
  })(), 't pop', .3);
  html(sc, 60, 1000, 1780, `<div class="note">Sources: Deccan Herald on BBMP Sahaaya; Bengaluru City Police on Suraksha (launched 2017); Namma Yatri.</div>`, 't pop', .8);

  /* ---- trust, safety and privacy ---- */
  sc = gsec('dp-trust', 11200, 1800, 1080, 'Trust, safety and privacy');
  head(sc, 'Across the three moments · trust, safety and privacy', 'Bringing strangers together <em>can be misused</em>', null);
  {
    const R = [
      ['A fake responder', 'Verified only; name and role shown; 112 always alerted', 'P'],
      ['Regulars feel watched', 'Suggested from your own trips; nobody told until all say yes', 'P'],
      ['Someone unwanted in a group', 'All must say yes; leave silently; report a member', 'D'],
      ['Live location on a walk', 'Only for that walk; it stops on arrival', 'P'],
      ['A fake or reused photo', 'Checked before it goes public; doubtful ones held, never deleted', 'P'],
      ['Personal data', 'First names only; faces and plates blurred; kept in India (DPDP Act 2023)', 'D'],
    ];
    const COLS = '560px 90px 1fr';
    html(sc, 60, 200, 1680, `<div style="display:grid;grid-template-columns:${COLS};font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;padding-bottom:12px"><span style="color:${RED}">The risk</span><span></span><span style="color:${GREEN}">How the design answers it</span></div>`, 't pop', .2);
    R.forEach(([risk, ans, st], i) => html(sc, 60, 240 + i * 92, 1680, `<div style="display:grid;grid-template-columns:${COLS};align-items:center;height:92px;border-top:1.5px solid ${LINE}">
      <div style="display:flex;align-items:center;gap:14px">${icon('alert', RED, 26)}<b style="font:800 24px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${risk}</b></div>
      <div>${ARROW(st === 'O' ? RED : '#94a3b8', 54)}</div>
      <div style="font:500 21px/1.35 Inter,sans-serif;color:${st === 'O' ? RED : INK}">${ans}</div></div>`, 't pop', .3 + i * .07));
  }

  /* ---- what ships first ---- */
  sc = gsec('dp-mvp', 13500, 1900, 980, 'What ships first');
  head(sc, 'Scope · what ships first, and what waits', 'Not everything at once. <em>First, what answers the research.</em>',
    'First, what needs almost no partners. Then what needs people to sign up. Later, what needs everyone to agree.', 1780);
  {
    const COLS = [
      ['First release', GREEN, 'Needs almost no partners', [
        ['Report, follow, verify', "uses the city's own system"],
        ['Emergency', '112, a contact, location by SMS'],
        ['Walk with someone', 'riders who opt in']]],
      ['Next', BLUE, 'Needs people or partners first', [
        ['Nearby Help', 'verified responders'],
        ['Heads-up', 'enough marked hazards'],
        ['Share an auto, auto stand', 'verified drivers'],
        ['Green points', 'someone to fund rewards']]],
      ['Later, or parked', MUTED, 'Slow, or off the three questions', [
        ['Tickets, routes, parking', 'parked: transit apps cover it'],
        ['Kannada lessons', 'parked']]],
    ];
    html(sc, 0, 0, 1900, `<svg width="1900" height="980" style="position:absolute;left:0;top:0"><defs><marker id="mv-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L10,5L0,10z" fill="#c3cbd4"/></marker></defs><path d="M120,330 H1830" stroke="#c3cbd4" stroke-width="5" fill="none" marker-end="url(#mv-a)"/>${COLS.map(([, c], i) => `<circle cx="${130 + i * 610}" cy="330" r="22" fill="${c}"/><text x="${130 + i * 610}" y="338" text-anchor="middle" style="font:800 22px 'Plus Jakarta Sans',sans-serif;fill:#fff">${i + 1}</text>`).join('')}</svg>`, 't pop', .2);
    COLS.forEach(([h, c, why, items], i) => {
      html(sc, 60 + i * 610, 370, 560, `<div style="font:800 30px/1.1 'Plus Jakarta Sans',sans-serif;color:${c}">${h}</div><div style="font:500 19px/1.3 Inter,sans-serif;color:${MUTED};margin:6px 0 18px">${why}</div>${items.map(([a, b]) =>
        `<div style="display:flex;align-items:center;gap:14px;background:#fff;border-radius:14px;box-shadow:0 4px 16px rgba(15,23,42,.09);border-left:6px solid ${c};padding:12px 18px;margin-bottom:12px"><b style="font:800 21px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${a}</b><span style="font:500 17px/1.3 Inter,sans-serif;color:${MUTED};margin-left:auto;text-align:right">${b}</span></div>`).join('')}`, 't pop', .3 + i * .2);
    });
    html(sc, 60, 850, 1780, `<div style="display:flex;gap:34px;align-items:center;background:#f1f6ff;border-radius:18px;padding:18px 30px"><div class="kick" style="margin:0;color:${INK};flex:none">One number to judge it by</div><b style="font:800 34px 'Plus Jakarta Sans',sans-serif;color:${BLUE}">Repeat reporting</b><span style="font:500 19px/1.4 Inter,sans-serif;color:${MUTED}">report once, then again within 30 days. Baseline from my interviews: 0 of 23 had reported at all.</span></div>`, 't pop', 1);
  }

  /* ---- how it launches, and who pays ---- */
  sc = gsec('dp-launch', 15800, 1900, 1120, 'How it launches, and who pays');
  head(sc, 'Adoption · the biggest risk in option C', 'Why the city would join, <em>and who pays</em>',
    'Sajag cannot start by asking the city. It starts on top of what exists, proves itself in one ward, then asks.', 1780);
  {
    const PH = [['Work on top of what exists', 'Reports go into the city\'s own system. No agency changes anything.'],
      ['Prove it in one ward', 'Visible status brings people back; cleaner reports.'],
      ['Then ask for integration', 'Status straight from the ward; verified stands with the auto unions.']];
    html(sc, 60, 260, 940, `<div class="kick">Three phases</div>`, 't', .2);
    PH.forEach(([h, p], i) => html(sc, 60 + i * 300, 640 - i * 120, 280,
      `<div style="height:${190 + i * 120}px;box-sizing:border-box;background:${['#eaf6ef', '#dfeeff', '#fde8f3'][i]};border-radius:18px 18px 0 0;padding:18px 18px"><span class="num">${i + 1}</span><b style="display:block;font:800 21px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK};margin-top:10px">${h}</b><div style="font:500 16px/1.4 Inter,sans-serif;color:${MUTED};margin-top:8px">${p}</div></div>`, 't pop', .3 + i * .2));
    html(sc, 60, 830, 900, `<div style="height:4px;background:#c3cbd4;border-radius:2px"></div><div class="kick" style="margin-top:24px">What is in it for each of them</div><div style="display:flex;gap:14px">${[
      ['Ward offices', 'fewer duplicates, exact locations'],
      ['BMTC buses', 'more women riding at night'],
      ['Auto drivers', 'steady, rated night rides'],
    ].map(([a, b]) => `<div style="flex:1;background:#f6f8fb;border-radius:14px;padding:12px 14px"><b style="font:800 18px 'Plus Jakarta Sans',sans-serif;color:${INK}">${a}</b><div style="font:500 16px/1.35 Inter,sans-serif;color:${MUTED};margin-top:4px">${b}</div></div>`).join('')}</div>`, 't pop', .9);
    html(sc, 1100, 260, 740, `<div style="display:flex;justify-content:space-between;align-items:center"><div class="kick" style="margin:0">Who pays</div><span class="flag">Options to test · nothing agreed</span></div>`, 't', .3);
    [['A city contract', 'Municipal or smart-city budget; Sajag as the front door for reports and safety.', BLUE],
     ['Partners fund the points', 'Points are spent on shared autos home, so the stands that gain riders chip in.', GREEN],
     ['CSR for safety', 'Nearby Help and Getting home together suit company safety budgets.', RED]].forEach(([h, p, c], i) =>
      html(sc, 1100, 330 + i * 190, 740, `<div style="height:166px;box-sizing:border-box;display:flex;gap:18px;align-items:center;background:#fff;border-radius:18px;box-shadow:0 6px 22px rgba(15,23,42,.1);padding:0 24px;border-left:8px solid ${c}"><span style="flex:none;width:54px;height:54px;border-radius:50%;background:${c};color:#fff;font:800 28px/54px 'Plus Jakarta Sans',sans-serif;text-align:center">₹</span><div><b style="font:800 24px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</b><div style="font:500 18px/1.4 Inter,sans-serif;color:${MUTED};margin-top:6px">${p}</div></div></div>`, 't pop', .6 + i * .2));
  }

  /* ---- one person, today and with Sajag: the emotion curve ---- */
  sc = gsec('dp-feel', 18100, 1900, 1200, 'Her trip home, today and with Sajag');
  head(sc, 'The woman commuter · today, and with Sajag', 'Same bus, same night. <em>A different way home.</em>',
    'Her six moments from the research, and what Sajag puts at each one. The curve is how safe she feels: today from her own account, with Sajag as the design intends. It does not stop the staring; it means she is not alone with it.', 1780);
  {
    const X0 = 300, CW = 260, N = 6, CY = 330, CH = 360, MID = CY + CH / 2, AMP = CH / 2 - 30;
    const STAGES = ['Boards the bus', 'Staring', 'It continues', 'Looks for help', 'Gets off', 'Afterwards'];
    const today = [-.15, -.6, -.8, -.9, -.45, -.7];
    const sajag = [.35, -.35, -.05, .3, .6, .75];
    const TODAY = ['Little room to choose where to stand.', 'Another passenger makes her feel targeted.', 'Crowding leaves no way to make distance.', 'Fears a scene; unsure anyone will step in.', 'Gets off early, into an unfamiliar last mile.', 'Does not report: fear of exposure, no discreet way.'];
    const SAJAG = [['Her regulars are on the bus tonight.', 'P'], ['Marks it quietly in Safety, without a word.', 'P'], ['Emergency, one tap: 112 or her contact.', 'P'], ['Nearby Help: she sees who is coming.', 'P'], ['Gets off at her stop. Walk with me, or a shared auto.', 'P'], ['Reports anonymously and follows the status.', 'P']];
    const px = i => X0 + i * CW + CW / 2, py = v => MID - v * AMP;
    const pts = vals => vals.map((v, i) => [px(i), py(v)]);
    const smooth = (vals, P = pts(vals)) => { let d = `M${P[0][0]},${P[0][1]}`;
      for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
        d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`; }
      return d; };
    const face = (cx, cy, mood, col) => `<circle cx="${cx}" cy="${cy}" r="17" fill="#fff" stroke="${col}" stroke-width="2.5"/><circle cx="${cx - 6}" cy="${cy - 4}" r="2.2" fill="${col}"/><circle cx="${cx + 6}" cy="${cy - 4}" r="2.2" fill="${col}"/>` +
      (mood > 0 ? `<path d="M${cx - 7},${cy + 5} Q${cx},${cy + 12} ${cx + 7},${cy + 5}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>` : `<path d="M${cx - 7},${cy + 10} Q${cx},${cy + 3} ${cx + 7},${cy + 10}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`);
    // stage headers
    STAGES.forEach((s, i) => html(sc, X0 + i * CW + 10, CY - 70, CW - 20, `<div class="bp-col" style="font-size:20px"><span class="num">${i + 1}</span>${s}</div>`, 't pop', .1 + i * .05));
    // the chart: columns, zero line, the gap between the two curves, the curves, the points
    let svg = `<svg width="1900" height="${CH + 20}" viewBox="0 ${CY - 10} 1900 ${CH + 20}" style="display:block;overflow:visible">`;
    for (let i = 0; i <= N; i++) svg += `<line x1="${X0 + i * CW}" y1="${CY}" x2="${X0 + i * CW}" y2="${CY + CH}" stroke="${LINE}" stroke-width="1.5"/>`;
    svg += `<line x1="${X0}" y1="${MID}" x2="${X0 + N * CW}" y2="${MID}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 6"/>`;
    svg += `<path d="${smooth(sajag)} ${smooth(null, pts(today).reverse()).replace(/^M/, 'L')} Z" fill="${GREEN}" fill-opacity=".07"/>`;
    svg += `<path d="${smooth(today)}" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>`;
    svg += `<path d="${smooth(sajag)}" fill="none" stroke="${GREEN}" stroke-width="5" stroke-linecap="round"/>`;
    today.forEach((v, i) => svg += `<circle cx="${px(i)}" cy="${py(v)}" r="9" fill="#fff" stroke="${RED}" stroke-width="3.5"/>`);
    sajag.forEach((v, i) => svg += `<circle cx="${px(i)}" cy="${py(v)}" r="10" fill="${GREEN}" stroke="#fff" stroke-width="3"/>`);
    svg += face(250, CY + 34, 1, GREEN) + face(250, CY + CH - 34, -1, RED);
    svg += `<text x="222" y="${CY + 40}" text-anchor="end" font-family="Inter" font-weight="700" font-size="17" fill="${GREEN}">Safer</text>`;
    svg += `<text x="222" y="${CY + CH - 28}" text-anchor="end" font-family="Inter" font-weight="700" font-size="17" fill="${RED}">Unsafe</text>`;
    svg += '</svg>';
    html(sc, 0, CY - 10, 1900, svg, 't pop', .3);
    // legend
    html(sc, 60, CY + 120, 200, `<div style="font:700 16px/1.5 Inter,sans-serif;color:${INK}">
      <div style="display:flex;align-items:center;gap:8px"><svg width="34" height="8"><line x1="0" y1="4" x2="34" y2="4" stroke="${RED}" stroke-width="4" stroke-dasharray="8 6"/></svg>Today</div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:6px"><svg width="34" height="8"><line x1="0" y1="4" x2="34" y2="4" stroke="${GREEN}" stroke-width="5"/></svg>With Sajag</div></div>`, 't pop', .4);
    // rows under the chart
    const RY = CY + CH + 40;
    html(sc, 60, RY + 20, 220, `<div class="bp-row" style="border-color:${RED};color:${RED}">Today<small>what she told me</small></div>`, 't pop', .5);
    html(sc, 60, RY + 200, 220, `<div class="bp-row" style="border-color:${GREEN};color:${GREEN}">With Sajag<small>what is there for her</small></div>`, 't pop', .7);
    TODAY.forEach((t, i) => html(sc, X0 + i * CW + 6, RY, CW - 12, `<div class="bp-fail" style="min-height:150px;padding-left:14px;font-weight:500;font-size:18px">${t}</div>`, 't pop', .55 + i * .05));
    SAJAG.forEach(([t, c], i) => html(sc, X0 + i * CW + 6, RY + 176, CW - 12, `<div class="bp-cell" style="height:150px;background:#eef7f2;border-color:#b9dcc8;display:flex;flex-direction:column;justify-content:space-between">${t}<span><span class="chip ${c}" style="font-size:12px;padding:3px 9px">${CHIP[c]}</span></span></div>`, 't pop', .75 + i * .05));
  }

  /* ---------------- what ships first, and how it launches: one page ---------------- */
  sc = gsec('dp-ship', 20400, 1900, 1100, 'What ships first, and how it launches');
  head(sc, 'Scope and adoption', 'Not everything at once. <em>First, what answers the research.</em>', null, 1800);
  [['Now', GREEN, 'First release', 'Work on top of what exists', [['Report, follow, verify', ''], ['Emergency: 112, a contact, SMS', ''], ['Walk with someone', '']]],
   ['Next', BLUE, 'One ward', 'Prove it in one ward', [['Nearby Help', 'needs verified responders'], ['Heads-up', 'needs enough reports'], ['Share an auto, auto stand', 'needs verified drivers'], ['Green points', 'needs a funder']]],
   ['Later', MUTED, 'Or parked', 'Ask the city to integrate', [['Tickets, routes, parking', 'parked'], ['Kannada lessons', 'parked']]],
  ].forEach(([name, c, sub, how, items], i) => {
    const X = 60 + i * 600, notch = i ? 'polygon(0 0,calc(100% - 26px) 0,100% 50%,calc(100% - 26px) 100%,0 100%,26px 50%)' : 'polygon(0 0,calc(100% - 26px) 0,100% 50%,calc(100% - 26px) 100%,0 100%)';
    html(sc, X, 200, 590, `<div style="height:84px;background:${c};clip-path:${notch};display:flex;align-items:center;gap:16px;padding:0 0 0 ${i ? 52 : 28}px;color:#fff"><b style="font:800 40px 'Plus Jakarta Sans',sans-serif">${name}</b><span style="font:700 16px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;opacity:.9">${sub}</span></div>
      <div style="padding-right:40px"><div style="font:800 26px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK};margin:26px 0 14px">${how}</div>
      ${items.map(([a, b]) => `<div style="display:flex;align-items:center;gap:12px;border-top:1.5px solid ${LINE};padding:13px 0"><span style="flex:none">${icon(b === 'parked' ? 'down' : 'check', c, 24, 2.6)}</span><b style="font:700 21px/1.25 'Plus Jakarta Sans',sans-serif;color:${b === 'parked' ? MUTED : INK}">${a}</b><span style="margin-left:auto;font:500 16px Inter,sans-serif;color:${SOFT};text-align:right">${b}</span></div>`).join('')}</div>`, 't pop', .3 + i * .25);
  });

  /* ---------------- what testing changed, and what is still open: one page ---------------- */
  sc = gsec('dp-next', 22700, 1900, 1100, 'What testing changed, and what is still open');
  head(sc, 'Being honest about the prototype', 'What testing changed, <em>and what is still open</em>', null, 1800);
  html(sc, 60, 200, 860, `<div class="kick" style="color:${GREEN}">What I tested, and what it changed</div>
    ${[['Make reporting clearer', 'What should I report?', 'Category → pin → duplicate check'], ['Build trust through transparency', 'Who sees my report?', 'See the recipient before you send'],
       ['Make progress visible', 'What happens next?', 'Received → assigned → updates'], ['Support everyday situations', 'Can I do this my way?', 'Local language, save and resume, voice']].map(([h, q, a], i) =>
      `<div style="display:flex;gap:16px;align-items:flex-start;border-top:1.5px solid ${LINE};padding:14px 0"><span class="num">0${i + 1}</span><div><b style="font:800 22px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</b><div style="font:500 18px/1.35 Inter,sans-serif;margin-top:4px"><span style="color:${RED}">"${q}"</span> <span style="color:${MUTED}">→ ${a}</span></div></div></div>`).join('')}
    <div class="note" style="margin-top:12px"><b style="color:${INK}">Not yet tested with people:</b> getting home together, Nearby Help, Heads-up, "Still here?", points, the fall check and the photo checks. I built these after this round.</div>`, 't pop', .3);
  html(sc, 1000, 200, 840, `<div class="kick" style="color:${RED}">Open questions</div>
    ${[['Nobody from the bus is free', 'how soon to offer the auto stand?'], ['The phone dies on the way home', 'can her contact be told on its own?'], ['The silent shortcut', 'can an app read the power button?'], ['"Citizen verified"', 'the final screen is not built']].map(([a, b]) =>
      `<div style="border-left:4px solid ${RED};background:#fff;box-shadow:0 4px 14px rgba(15,23,42,.08);border-radius:10px;padding:10px 16px;margin-bottom:10px"><b style="font:800 19px 'Plus Jakarta Sans',sans-serif;color:${INK}">${a}</b> <span style="font:500 16px Inter,sans-serif;color:${MUTED}">· ${b}</span></div>`).join('')}
    <div class="kick" style="color:${GREEN};margin-top:26px">What I would do next</div>
    ${[['Test the night trip where it happens', 'at the stops women named as least safe'], ['Pilot reporting with one ward', 'does visible status bring people back?'], ['Build the shared layer first', 'one map, one identity, trusted contacts']].map(([a, b], i) =>
      `<div style="display:flex;gap:12px;align-items:center;border-left:4px solid ${GREEN};background:#fff;box-shadow:0 4px 14px rgba(15,23,42,.08);border-radius:10px;padding:10px 16px;margin-bottom:10px"><span class="num">${i + 1}</span><div><b style="font:800 19px 'Plus Jakarta Sans',sans-serif;color:${INK}">${a}</b> <span style="font:500 16px Inter,sans-serif;color:${MUTED}">· ${b}</span></div></div>`).join('')}
    <div class="note" style="margin-top:8px">Simulated today: other riders, responders, autos and wards. Sajag has no server yet.</div>`, 't pop', .6);

  window.depthGlobalSteps = {
    after: {
      'Ideas & Solutions: the first sketches': [
        { t: 'The system, end to end', els: ['dp-system'], n: 'Four columns: people, what Sajag gives them, the shared layer, and the city behind it. The point is the dark column: one map, one identity, one set of trusted contacts. The three cards at the bottom show why that matters.' },
      ],
      'Nobody faces the city alone': [
        { t: 'Six design principles', els: ['dp-principles'], n: 'Each principle comes from something in the research. Read the headline, then where it shows up in the app.' },
      ],
    },
    before: {
      'Back to the news': [
        { t: 'Her trip home, today and with Sajag', els: ['dp-feel'], n: 'One person, start to end. Red dashed: how safe she felt today, from her own account. Green: the same six moments with Sajag. Point at moment 2: it still dips. Sajag does not stop the staring; it means she is not alone with it.' },
        { t: 'Trust, safety and privacy', els: ['dp-trust'], n: 'Features that bring strangers together can be misused. Walk through each risk and the answer.' },
        { t: 'What ships first, and how it launches', els: ['dp-ship'], n: 'Three phases. First release needs almost no partners: report, follow and verify on top of the city\'s own system, emergency, and walking with someone. Next, prove it in one ward: Nearby Help, Heads-up, shared autos, points. Later, ask the city to integrate; transport stays parked. Who pays is open: a city contract, partners funding points, or CSR. The one number: repeat reporting, against a baseline of 0 of 23.' },
      ],
      'Closing: nobody faces the city alone': [
        { t: 'What testing changed, and what is still open', els: ['dp-next'], n: 'Left: the four things testing turned into decisions, from the questions people asked. Below it, honestly, what has not been tested with people yet. Right: what is still open, and the three things I would do next. Everything other people do in the app is simulated today.' },
      ],
    },
  };
})();
