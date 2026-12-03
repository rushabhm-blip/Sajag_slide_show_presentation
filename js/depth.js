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
    .dp .bp-cell{box-sizing:border-box;height:150px;border-radius:16px;padding:14px 16px;font:500 18px/1.38 Inter,sans-serif;color:${INK};border:1px solid ${LINE};background:#fff}
    .dp .bp-line{border-top:2px dashed #94a3b8;height:0}
    .dp .bp-line span{position:absolute;right:0;top:-12px;background:#fff;padding:0 0 0 10px;font:700 13px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#94a3b8}
    .dp .bp-time{height:0;border-top:2px solid ${INK};position:relative}
    .dp .bp-time::after{content:'';position:absolute;right:-2px;top:-8px;border:7px solid transparent;border-left:12px solid ${INK};border-right:0}
    .dp .bp-tick{font:700 16px Inter,sans-serif;color:${INK};padding-left:16px;position:relative;white-space:nowrap;transform:translateY(-8px)}
    .dp .bp-tick::before{content:'';position:absolute;left:0;top:23px;width:10px;height:10px;border-radius:50%;background:${INK}}
    .dp .bp-fail{box-sizing:border-box;min-height:108px;border-radius:14px;padding:12px 14px 12px 50px;position:relative;background:#fbefef;border:1.5px solid #e8b4b4;font:600 16.5px/1.36 Inter,sans-serif;color:#7f1d1d}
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
      const X0 = 330, CW = 300, G = 14, RH = 172, W5 = 5 * CW + 4 * G;
      const TY = 262, BY = 360, Y0 = 500;          // time axis, where it breaks today, then the four lanes
      const sc = sec(`${t.key}-blueprint`, x, y, 1900, Y0 + 4 * RH + 70, `Service blueprint for problem ${t.n}`);
      sc.classList.add('dp');
      head(sc, `Problem ${t.n} · service blueprint`, B.h, B.sub, 1780);
      // time: one arrow across, a tick and a label per column
      html(sc, 60, TY - 4, 240, `<div class="bp-row" style="border-color:${INK}">Time<small>${B.timeNote}</small></div>`, 't pop', .1);
      html(sc, X0, TY + 14, W5, `<div class="bp-time"></div>`, 't pop', .1);
      B.time.forEach((tm, i) => html(sc, X0 + i * (CW + G), TY - 6, CW, `<div class="bp-tick">${tm}</div>`, 't pop', .12 + i * .06));
      B.cols.forEach((c, i) => html(sc, X0 + i * (CW + G), TY + 44, CW, `<div class="bp-col"><span class="num">${i + 1}</span>${c}</div>`, 't pop', .15 + i * .08));
      // where it breaks today: sparse, only where the research found a break
      html(sc, 60, BY + 22, 240, `<div class="bp-row" style="border-color:${RED};color:${RED}">Where it breaks today<small>from the research</small></div>`, 't pop', .2);
      B.fail.forEach((f, i) => f && html(sc, X0 + i * (CW + G), BY, CW, `<div class="bp-fail"><i>!</i>${f}</div>`, 't pop', .25 + i * .06));
      ROWS.forEach(([lab, small, col], r) => {
        html(sc, 60, Y0 + r * RH + 30, 240, `<div class="bp-row" style="border-color:${col}">${lab}<small>${small}</small></div>`, 't pop', .3 + r * .25);
        B.rows[r].forEach((txt, i) => html(sc, X0 + i * (CW + G), Y0 + r * RH, CW,
          `<div class="bp-cell" style="${r === 0 ? 'background:#fdf2f8;border-color:#f9d7ea' : r === 1 ? 'border-color:#cfe0ff' : r === 3 ? 'background:#f8fafc' : ''}">${txt}</div>`, 't pop', .35 + r * .25 + i * .05));
        if (r < 3) {
          html(sc, X0, Y0 + r * RH + 161, W5, `<div class="bp-line"><span>${LINES[r]}</span></div>`, 't pop', .5 + r * .25);
          // each step hands down to the lane below it
          B.rows[r].forEach((_, i) => html(sc, X0 + i * (CW + G) + 18, Y0 + r * RH + 148, 18, `<div class="bp-down"></div>`, 't pop', .55 + r * .25 + i * .05));
        }
      });
      // what the person does flows left to right
      B.rows[0].forEach((_, i) => i < 4 && html(sc, X0 + i * (CW + G) + CW - 4, Y0 + 66, G + 8, `<div class="bp-right"></div>`, 't pop', .4 + i * .05));
      html(sc, 60, Y0 + 4 * RH + 10, 1780, `<div class="note">${B.foot} Red: where the trip, report or call breaks today, from my interviews and observations.</div>`, 't pop', 1.5);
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
      head(sc, `Problem ${t.n} · lifecycle`, L.h, L.sub);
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
      html(sc, 60, H - 60, 1700, `<div class="note">${L.foot}</div>`, 't pop', 1.4);
      return sc;
    };
  }

  /* ---------------- off the happy path ---------------- */
  function states(sec, t, S) {
    return (tt, x, y) => {
      const sc = sec(`${t.key}-states`, x, y, 1800, 1060, `Off the happy path, problem ${t.n}`);
      sc.classList.add('dp');
      head(sc, `Problem ${t.n} · off the happy path`, S.h, S.sub);
      html(sc, 60, 250, 1680, `<table class="st"><tr><th>When…</th><th>What Sajag does</th><th style="width:210px">Status</th></tr>${
        S.rows.map(([w, a, s]) => `<tr><td>${w}</td><td>${a}</td><td><span class="chip ${s}">${CHIP[s]}</span></td></tr>`).join('')}</table>`, 't pop', .3);
      return sc;
    };
  }

  /* ---------------- trade-offs and measures ---------------- */
  function tradeoffs(sec, t, T) {
    return (tt, x, y) => {
      const sc = sec(`${t.key}-tradeoffs`, x, y, 1900, 1080, `Trade-offs and measures, problem ${t.n}`);
      sc.classList.add('dp');
      head(sc, `Problem ${t.n} · trade-offs and measures`, T.h, null, 1780);
      html(sc, 60, 160, 940, `<div class="kick" style="margin-bottom:16px">What each choice cost</div>${T.trade.map(([c, cost, ease]) =>
        `<div class="to"><b>${c}</b><p><i style="color:${RED}">Cost</i><span>${cost}</span></p><p><i style="color:${GREEN}">Eased by</i><span>${ease}</span></p></div>`).join('')}`, 't pop', .3);
      html(sc, 1070, 160, 770, `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px"><div class="kick" style="margin:0">How I would know it works</div><span class="flag">Proposed · not yet measured</span></div>
        <div class="ms">${[['Success', GREEN, T.success], ['Early signals', BLUE, T.early], ['Guardrails: must not get worse', RED, T.guard]].map(([h, c, li]) =>
          `<h4><s style="background:${c}"></s>${h}</h4><ul>${li.map(l => `<li>${l}</li>`).join('')}</ul>`).join('')}</div>`, 't pop', .6);
      return sc;
    };
  }

  /* ================= content, per problem ================= */
  const SIM = 'The service as designed. In the prototype, everything below the line of visibility is simulated: Sajag has no server yet.';
  const CONTENT = {
    t1: {
      bp: { h: 'A night trip, <em>from the platform to the doorstep</em>',
        sub: 'The last mile is where the trip stops being one service. The blueprint shows each part a commuter touches, and what has to happen out of sight for it to feel like one journey.',
        cols: ['Plan the trip', 'Compare and choose', 'Pay once', 'Board and ride', 'The last stretch'],
        timeNote: 'one example night', time: ['9:30 pm, still at work', '9:45 pm, leaving', '10:05 pm, the station', '10:40 pm, on the bus', '11:05 pm, the stop'],
        fail: ['Routes, fares and timings sit in different sources.', 'Walking distances and transfers stay unclear.', 'The last leg is a second purchase, made at the stop, at night.', 'Crowded bus, staring; she gets off before her stop.', '12 of 18 who felt unsafe said it was after 9 PM. Nobody to walk with.'],
        rows: [
          ['Sets where they are going. From fills in by itself.', 'Weighs time, fare, walking and transfers.', 'Pays once for metro, feeder bus and auto.', 'Shows one QR at each gate and on the bus.', 'Gets off at a quiet stop, late at night.'],
          ['Frequent places one tap away; the whole route on a map.', 'Routes side by side, sorted by what the traveller cares about.', 'Smart wallet, passengers, one ticket.', 'QR ticket with validity and the boarding steps.', 'Walk with me · Share an auto · Your regulars · Auto stand.'],
          ['Combines metro, bus and feeder timetables into one plan.', 'Works out fare and time per leg, then for the whole trip.', 'Takes one payment and splits it between operators.', 'Each operator\'s reader checks the same QR.', 'Finds people who got off the same bus, heading the same way.'],
          ['Live timetables from BMRCL and BMTC.', 'Fare tables from every operator.', 'An agreement to share one ticket and settle fares.', 'QR readers at gates and on buses.', 'Verified profiles; women-only by default; verified autos.'],
        ], foot: SIM },
      lc: { h: 'The trip, <em>state by state</em>', H: 1000,
        sub: 'What the app knows at each moment, and what moves it on. Getting off the bus is not the end of the trip: it is where Sajag starts asking who can go the rest of the way with you.',
        lanes: [['Walking home', 230], ['Too far to walk', 500], ['Nobody to share with', 760]],
        nodes: [
          ['paid', 60, 270, 'Ticket paid', 'one QR: metro, bus, auto'], ['bus', 350, 270, 'On the bus', 'Bus #502, 10:40 pm'],
          ['off', 640, 270, 'Got off', 'the bus leg ends'], ['ask', 930, 270, 'Asking to walk', 'only people from your bus'],
          ['walk', 1220, 270, 'Walking together', 'once someone accepts'], ['arr', 1510, 270, 'Arrived', '+15 points to the companion', 1],
          ['match', 930, 540, 'Matching', 'same stop, same direction'], ['matched', 1220, 540, 'Matched', 'drop order, fare by distance'],
          ['riding', 1510, 540, 'Riding', 'dropped one by one'], ['home', 1510, 790, 'Everyone home', '+10 points each', 1],
          ['stand', 1220, 790, 'Verified auto', 'from the stop\'s auto stand', 1],
        ],
        edges: [['paid', 'bus'], ['bus', 'off'], ['off', 'ask'], ['ask', 'walk'], ['walk', 'arr'],
          ['off', 'match', 'too far'], ['match', 'matched'], ['matched', 'riding'], ['riding', 'home'],
          ['match', 'stand', 'nobody heading your way', 'dash']],
        foot: 'States as built in the prototype (the Walk with me and Share an auto screens). Riders, buses and autos are simulated until Sajag has a server.' },
      st: { h: 'When the night <em>does not go to plan</em>',
        sub: 'A trip at night has more ways to fail than a trip by day. These are the ones I designed for, and the two I have not answered yet.',
        rows: [
          ['Nobody from your bus can walk with you', 'Share an auto instead; if nobody is heading your way, a verified driver from the stop\'s auto stand.', 'P'],
          ['A man asks to join a women-only ride', 'Walks and shared autos are women-only by default. Only she can switch that off, for herself.', 'P'],
          ['Someone gets off the shared auto early', 'The fare is split by distance: each pays for the stretch they rode, shared with whoever was still in the auto.', 'P'],
          ['A member of your regular group stops coming', 'Anyone can leave a group at any time; the others are not told why.', 'P'],
          ['No network at the stop', 'The ticket is kept on the phone, so it still opens offline.', 'D'],
          ['A leg of the combined trip fails', 'Re-route live, and refund the leg that was not used.', 'O'],
          ['The phone dies mid-journey', 'An SMS ticket, or a ticket ID the conductor can check.', 'O'],
        ] },
      to: { h: 'What it costs, <em>and how I would know it works</em>',
        trade: [
          ['One ticket for every mode', 'Needs metro, buses and autos to agree on one ticket and on how to share the fare. Far harder to launch than one operator\'s app.', 'Starting with metro plus feeder bus, where BMRCL and BMTC already connect.'],
          ['Women-only by default', 'Fewer people to match late at night, so a longer wait.', 'She can widen it herself; the auto stand is the fallback.'],
          ['Only people from your own bus', 'A smaller pool than everyone nearby.', 'Everyone matched was on the same bus: a reason to trust them, not a stranger from an app.'],
          ['Fare split by distance', 'Harder to explain than an even split.', 'The drop order and each share are shown before the ride starts.'],
        ],
        success: ['More night trips taken on one ticket, end to end.', 'More women reach home with someone, by walk or shared auto.', 'Shorter time from getting off to reaching home.'],
        early: ['How many Walk with me requests are accepted within two minutes.', 'How many shared rides fill before the rider gives up waiting.'],
        guard: ['The wait for a shared auto must not exceed the walk it replaces.', 'No rise in complaints about behaviour inside shared rides.', 'A decline is never shown to the person who asked.'] },
    },
    t2: {
      bp: { h: 'A report, <em>from the pothole to the proof</em>',
        sub: 'The research said people stop reporting when nobody replies. So the blueprint follows a report past the moment it is sent: who receives it, what they do, and how the person who sent it hears back.',
        cols: ['Spot it', 'Add evidence', 'Send it', 'Follow it', 'Confirm the fix'],
        timeNote: 'one report', time: ['Day 0, on the way', 'Day 0, one minute', 'Day 0', 'Days 1 to 7', 'When the crew is done'],
        fail: ['0 of 23 had reported the spot. People walk around it.', 'A free-text box: the problem has to be explained again.', 'Fear of being identified, and of not being taken seriously.', 'No status after sending. Nothing comes back.', null],
        rows: [
          ['Sees a broken light or a pothole on the way.', 'Picks a category, adds a photo, pins the spot.', 'Checks who will receive it, then sends.', 'Watches the status instead of wondering.', 'Passes the spot, confirms it is fixed, or not.'],
          ['City Makers: one clear entry point to report.', 'The common issues one tap away; a pin they can drag.', 'A ticket ID and who it goes to.', 'Reported → Acknowledged → In progress.', '"Still here?" when they are within 30 m.'],
          ['Checks for open reports at the same spot; a repeat adds weight.', 'Reads category and location to find the right department.', 'Routes it to the ward and the department.', 'The ward acknowledges it and assigns a crew.', 'The crew adds a photo; a citizen check closes it.'],
          ['Neighbours who reported nearby.', 'A map of category to department, ward by ward.', 'BBMP ward offices: roads, lighting, waste.', 'Crews with a phone to post updates.', 'People who pass by, and points for checking.'],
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
      st: { h: 'When reporting <em>could go wrong</em>',
        sub: 'Every reason people gave me for not reporting is a row here: fear, effort, and the report that disappears.',
        rows: [
          ['Fifty people report one pothole', 'A duplicate check joins them into one report; every repeat adds weight to it.', 'D'],
          ['A false or malicious report', 'Officers are alerted only when several people report the same thing.', 'D'],
          ['Afraid of being identified', 'Choose how anonymous to be, and see who receives it, before sending.', 'D'],
          ['The report goes quiet', 'The status stays visible: reported, acknowledged, in progress.', 'P'],
          ['Marked "done", but it is not', 'A citizen check before closing; "not fixed" reopens it.', 'D'],
          ['Nobody comes back to check', '"Still here?" asks people already within 30 m: one tap confirms it or closes it.', 'P'],
          ['Riding, so they cannot stop', 'A sharp jolt drafts a pothole report with the location; the rider only confirms.', 'P'],
          ['No network at the spot', 'The report is saved and sent once back online.', 'D'],
        ] },
      to: { h: 'What it costs, <em>and how I would know it works</em>',
        trade: [
          ['Categories instead of a free-text box', 'Some problems fit no category, and need a person to sort them.', 'The common issues cover most reports; the rest still reach the ward.'],
          ['Showing who receives each report', 'Slow departments become visible, and may push back.', 'That visibility is what brings people back to report again.'],
          ['A citizen check before closing', 'Closing takes longer, and depends on someone passing by.', '"Still here?" asks the people already standing there.'],
          ['Points for checking a fix', 'People could confirm things just to earn points.', 'You are only asked when you are within 30 m of the report.'],
        ],
        success: ['More people report a second time: the behaviour the research said was missing.', 'Shorter time from report to a verified fix.', 'More reports acknowledged by the ward.'],
        early: ['How many reports get a first status change within a day.', 'How many "Still here?" prompts get an answer.'],
        guard: ['Reopened reports: "done" that was not fixed.', 'Duplicates that slip through as new reports.', 'Reports found to be false.'] },
    },
    t3: {
      bp: { h: 'A call for help, <em>and the place it happened</em>',
        sub: 'Two intentions, kept apart: getting help now, and warning others later. The first help is often someone already nearby, so Sajag reaches them alongside 112.',
        cols: ['Something is wrong', 'Ask for help', 'Help on the way', 'Mark the place', 'Others are warned'],
        timeNote: 'seconds, then days', time: ['0 s', 'Within 5 s', 'The first minutes', 'Later, once safe', 'Days after'],
        fail: ['She looks to staff and passengers, unsure anyone will help.', 'No time to type, or to look up the right number.', null, '11 of 18 said the light worked, but dim: a fault nobody reports.', 'The next person walks into the same place, unwarned.'],
        rows: [
          ['Feels unsafe, or sees a crash.', 'Taps Emergency.', 'Waits somewhere safe, sees who is coming.', 'Later, once safe, marks the spot.', 'Walks or rides past, warned in advance.'],
          ['Emergency stays top-right, apart from reporting.', '112, a contact, or Nearby Help.', 'The responder\'s name, role and arrival time.', 'Hold for severity, drag for the area; type, date, time.', 'A spoken warning, or a vibration rhythm.'],
          ['Sends the location by SMS to the chosen contact.', 'Alerts verified people in rings: 100 m, 300 m, 1 km.', 'The first to accept is shown; the rest stand down.', 'Puts the marker on the shared map.', 'Checks hazards along each person\'s route.'],
          ['112, and an emergency contact.', 'Verified guards, doctors, volunteers, off-duty police.', 'Responders\' phones and locations.', 'People confirming it is still there.', 'Phones, watches and earphones.'],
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
      st: { h: 'When help <em>is hardest to ask for</em>',
        sub: 'An emergency is the worst moment to learn an app. These are the situations where a normal flow would fail the person.',
        rows: [
          ['No time to type', 'One tap to Emergency: 112, a contact, or people nearby.', 'P'],
          ['Nobody nearby accepts', 'The rings widen to 1 km; 112 is in the loop the whole time.', 'P'],
          ['Not sure who is coming', 'The responder\'s name, role and verified badge, with an arrival time.', 'P'],
          ['A worry, not an emergency', '"Report a safety concern" is separate from Emergency, so neither is diluted.', 'P'],
          ['Riding a two-wheeler', 'One vibration rhythm per hazard, so eyes stay on the road.', 'P'],
          ['A marker outlives the hazard', '"Still here?" within 30 m: one tap closes it.', 'P'],
          ['Cannot speak, or be seen using the phone', 'A silent shortcut: press the power button twice, pause, twice. It saves the location now; details later, once safe.', 'O'],
        ] },
      to: { h: 'What it costs, <em>and how I would know it works</em>',
        trade: [
          ['Emergency kept apart from reporting', 'Two buttons, so a choice in a stressful moment.', 'Emergency always top-right; reporting is a visible control on the map.'],
          ['People nearby, not only 112', 'A stranger may arrive before the police.', 'Only verified responders, with name and role shown; 112 is always called too.'],
          ['Severity by how long you hold', 'A gesture nobody can see is easy to miss.', 'Visible controls alongside the gesture, and a label for each level.'],
          ['Vibration rhythms for riders', 'A rhythm has to be learned.', 'Only three rhythms, and you can feel each one before you ride.'],
        ],
        success: ['Shorter time from Emergency to the first person accepting.', 'More calls where help arrives before the emergency services.', 'More hazards confirmed by a second person.'],
        early: ['How many alerts are accepted in the first ring.', 'How many marked hazards get a "Still here?" answer within a week.'],
        guard: ['False alarms, and alerts nobody answers.', 'Responders who accept and do not arrive.', 'Markers left on the map after the hazard is gone.'] },
    },
  };

  window.DEPTH = {
    // the blueprint and lifecycle go after the user flow; the states and trade-offs after the screens
    before(t, sec) {
      const c = CONTENT[t.key]; if (!c) return [];
      return [
        [blueprint(sec, t, c.bp), { t: `Problem ${t.n}: the service blueprint`, els: [`${t.key}-blueprint`], n: 'Read it column by column. Top row: what the person does. Below the line of visibility: what has to happen out of sight. The bottom row is what it depends on, and where the hard work of launching it is.' }],
        [lifecycle(sec, t, c.lc), { t: `Problem ${t.n}: the lifecycle`, els: [`${t.key}-lifecycle`], n: 'Every state the app can be in, and what moves it on. Red dashed lines are the paths away from the happy path.' }],
      ];
    },
    after(t, sec) {
      const c = CONTENT[t.key]; if (!c) return [];
      return [
        [states(sec, t, c.st), { t: `Problem ${t.n}: off the happy path`, els: [`${t.key}-states`], n: 'What happens when it goes wrong. Green: in the prototype. Blue: designed, not built. Red: still an open question.' }],
        [tradeoffs(sec, t, c.to), { t: `Problem ${t.n}: trade-offs and measures`, els: [`${t.key}-tradeoffs`], n: 'What each decision cost, and how I eased it. On the right, how I would know it works: proposed measures, not results.' }],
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
  head(sc, 'The system, end to end', 'One app on top. <em>One shared map underneath.</em>',
    'Sajag is not four apps in one. Every part writes to, and reads from, the same layer: one place, one person, one map of what is wrong and who is near. That shared layer is what lets a report in one part protect someone in another.', 1880);
  {
    const COLS = [
      ['People', PINK, ['Commuters, late shifts', 'Women travelling at night', 'Two-wheeler riders', 'Residents and vendors', 'Students and parents']],
      ['What Sajag gives them', BLUE, ['Transit: plan, pay once, one QR', 'City Makers: report, follow, verify', 'Safety: SOS, Nearby Help, marking', 'Last mile: walk, share, regulars', 'Green points, spent on fares']],
      ['The shared layer', INK, ['Where you are, and your route', 'One verified identity', 'One map of reports and hazards', 'Who is nearby, and willing', 'One wallet, one ticket']],
      ['The city behind it', MUTED, ['BMRCL metro, BMTC buses', 'Autos at verified stands', 'BBMP wards and departments', '112 and Karnataka police', 'Guards, doctors, volunteers']],
    ];
    const CX = [60, 540, 1020, 1500], CWd = 420, TOP = 330;
    // the rows are not one-to-one: each box says which items in the next column it uses, so the links can be traced
    const FEAT = 'ABCDE', LAY = '12345';
    const USES = [
      [[0, 3], [3, 2], [2, 0], [1, 4], [0, 2]],                        // people -> features (A..E)
      [[0, 1, 4], [0, 1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 4]],          // features -> shared layer (1..5)
      null,
      [[0, 4], [1, 3, 4], [2], [0, 2, 3], [1, 3]],                      // city -> shared layer (1..5)
    ];
    const tag = (txt, dark) => `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;border-radius:7px;font:800 13px 'Plus Jakarta Sans',sans-serif;${dark ? `background:${INK};color:#fff` : `background:#eef4ff;color:${BLUE};border:1px solid #cfe0ff`}">${txt}</span>`;
    let svg = `<svg width="2000" height="1160" style="position:absolute;left:0;top:0"><defs><marker id="dps-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#94a3b8"/></marker></defs>`;
    // one arrow per pair of columns, not per row
    for (let i = 0; i < 3; i++) { const y = TOP + 76 + 2 * 106 + 30;
      svg += `<path d="M${CX[i] + CWd + 8},${y} L${CX[i + 1] - 10},${y}" stroke="#94a3b8" stroke-width="3" ${i === 2 ? 'marker-start="url(#dps-a)"' : ''} marker-end="url(#dps-a)"/>`; }
    svg += '</svg>';
    html(sc, 0, 0, 2000, svg, 't pop', .9);
    COLS.forEach(([h, col, items], i) => {
      html(sc, CX[i], TOP, CWd, `<div class="kick" style="color:${col === INK ? INK : col === PINK ? '#b0367d' : col};margin:0">${h}</div>`, 't pop', .2 + i * .2);
      items.forEach((it, r) => {
        const own = i === 1 ? tag(FEAT[r], false) + ' ' : i === 2 ? tag(LAY[r], true).replace('background:' + INK + ';color:#fff', 'background:#fff;color:' + INK) + ' ' : '';
        const uses = USES[i] ? `<span style="display:flex;gap:4px;margin-left:auto">${USES[i][r].map(k => tag(i === 0 ? FEAT[k] : LAY[k], i !== 0)).join('')}</span>` : '';
        html(sc, CX[i], TOP + 76 + r * 106, CWd,
          `<div style="box-sizing:border-box;height:62px;border-radius:14px;padding:0 12px 0 16px;display:flex;align-items:center;gap:8px;font:600 18px Inter,sans-serif;color:${i === 2 ? '#fff' : INK};background:${i === 2 ? INK : i === 0 ? '#fdf2f8' : '#fff'};border:1.5px solid ${i === 2 ? INK : i === 1 ? '#cfe0ff' : LINE}">${own}<span>${it}</span>${uses}</div>`, 't pop', .3 + i * .2 + r * .05);
      });
    });
    html(sc, 60, TOP + 76 + 5 * 106 - 8, 1880, `<div class="note">Read the tags: each person uses the features lettered beside them; each feature and each partner relies on the numbered parts of the shared layer. Number 1, where you are, is used by almost everything; that is why it is shared, not built four times.</div>`, 't pop', 1.2);
    html(sc, 60, 1000, 1880, `<div style="display:flex;gap:22px">${[
      ['A pothole reported in City Makers', 'becomes a vibration for a rider on that road, through Heads-up.'],
      ['A dark stretch marked in Safety', 'changes which way Walk with me suggests going home.'],
      ['A fix confirmed by a neighbour', 'earns points that pay for that neighbour\'s next metro ride.'],
    ].map(([a, b], i) => `<div class="card" style="flex:1;padding:20px 24px"><span class="num">${i + 1}</span><p style="margin-top:10px;color:${INK}"><b>${a}</b> ${b}</p></div>`).join('')}</div>`, 't pop', 1.4);
  }

  /* ---- the loop it tries to start ---- */
  sc = gsec('dp-loop', 2300, 1900, 1100, 'The loop Sajag tries to start');
  head(sc, 'Systems thinking · the counter-loop', 'The vicious loops, <em>turned around</em>',
    'The research found loops that make things worse: no reply, so no next report; empty streets, so emptier streets. Sajag is designed to start the opposite loop. Each step makes the next one more likely.', 1000);
  {
    const STEPS = [
      ['Someone reports it', 'in seconds, without fear'],
      ['The right team gets it', 'routed by category and place'],
      ['They hear back', 'status they can follow'],
      ['It gets fixed', 'with photo proof'],
      ['A neighbour confirms it', '"Still here?" within 30 m'],
      ['Care is rewarded', 'points that pay for fares'],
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
      `<div style="box-sizing:border-box;background:#fff;border:2px solid ${GREEN};border-radius:16px;padding:10px 14px;text-align:center"><div style="font:800 19px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${STEPS[i][0]}</div><div style="font:500 14px/1.3 Inter,sans-serif;color:${SOFT};margin-top:3px">${STEPS[i][1]}</div></div>`, 't pop', .5 + i * .15));
    html(sc, 60, 400, 820, `<div style="display:flex;flex-direction:column;gap:18px">${[
      ['Where it breaks today', 'Between "they hear back" and "more people report". 0 of the 23 people I asked had reported the unsafe spot, and "authorities take too long" was one of the reasons I heard.', RED],
      ['Where Sajag pushes hardest', 'Visible status, a citizen check before closing, and points that are worth something. Each one keeps the loop turning at the step where it used to stop.', GREEN],
    ].map(([h, p, c]) => `<div class="card" style="border-left:6px solid ${c}"><h3 style="margin-top:0">${h}</h3><p>${p}</p></div>`).join('')}</div>`, 't pop', 1.5);
  }

  /* ---- design principles ---- */
  sc = gsec('dp-principles', 4500, 1800, 1100, 'Design principles');
  head(sc, 'From the research to the rules I designed by', 'Six principles, <em>each one earned</em>',
    'Every decision on the following pages goes back to one of these. Each comes from something I saw or heard, not from a guideline.');
  [
    ['Every report gets an answer.', 'People stopped reporting because nobody replied. So status is never hidden.', 'Seen in: Reported → Acknowledged → In progress'],
    ['Explain it once.', 'A free-text complaint has to be explained again. Category, photo and pin carry it.', 'Seen in: the City Makers report form'],
    ['An emergency is not a worry.', 'Getting help now and warning others later need different next steps.', 'Seen in: Emergency apart from "Report a safety concern"'],
    ['Nobody does the last mile alone.', 'A lonely road was the main reason 8 of 17 felt unsafe; 12 of 18 said it was after 9 pm.', 'Seen in: Getting home together: walk, share an auto, regulars'],
    ['Show trust, do not ask for it.', 'Fear of being identified stopped the student reporting. People need to see who is on the other side.', 'Seen in: who receives a report; verified responders and drivers'],
    ['Eyes stay on the street.', 'Riders and walkers cannot look at a screen when it matters.', 'Seen in: Heads-up, spoken warnings and vibration rhythms'],
  ].forEach(([h, p, s], i) => html(sc, 60 + (i % 3) * 570, 290 + Math.floor(i / 3) * 380, 540,
    `<div class="card" style="height:330px"><span class="num">${i + 1}</span><h3>${h}</h3><p>${p}</p><div class="seen">${s}</div></div>`, 't pop', .3 + i * .15));

  /* ---- still open, and next ---- */
  sc = gsec('dp-open', 6600, 1800, 1080, 'What is still open, and what I would do next');
  head(sc, 'Being honest about the prototype', 'What is still open, <em>and what I would do next</em>',
    'The prototype shows how Sajag should feel. It does not prove that it works. These are the gaps, written down so they can be closed.');
  html(sc, 60, 290, 820, `<div class="kick" style="color:${RED}">Open questions</div><div style="display:flex;flex-direction:column;gap:14px">${[
    ['A leg of a combined trip fails.', 'Re-routing is designed; how the unused leg is refunded is not.'],
    ['The phone dies mid-journey.', 'An SMS ticket or a ticket ID, still to be decided.'],
    ['The silent shortcut.', 'Whether a phone lets an app read the power button reliably needs testing on real devices.'],
    ['"Work completed" vs "citizen verified".', 'The flow has it; the final screen is not built yet.'],
  ].map(([h, p]) => `<div class="to" style="margin:0"><b>${h}</b><p style="color:${MUTED}">${p}</p></div>`).join('')}</div>`, 't pop', .3);
  html(sc, 960, 290, 780, `<div class="kick" style="color:${BLUE}">What is simulated today</div><div class="to" style="margin:0 0 30px"><p style="margin:0">Other riders, co-passengers, responders, autos and wards are simulated: Sajag has no server yet. Every screen built for this case study says so at the bottom.</p></div>
    <div class="kick" style="color:${GREEN}">What I would do next</div><div style="display:flex;flex-direction:column;gap:14px">${[
    ['Test the night trip where it happens.', 'With women getting off late buses, at the stops where they said they feel least safe.'],
    ['Pilot reporting with one ward.', 'To see whether visible status brings people back to report a second time.'],
    ['Build the shared layer first.', 'One map, one identity, one ticket: every feature depends on it.'],
  ].map(([h, p], i) => `<div style="display:flex;gap:14px"><span class="num">${i + 1}</span><div><b style="font:800 21px/1.25 'Plus Jakarta Sans',sans-serif">${h}</b><div style="font:500 18px/1.4 Inter,sans-serif;color:${MUTED};margin-top:4px">${p}</div></div></div>`).join('')}</div>`, 't pop', .6);

  /* ---- what already exists in Bengaluru, and the gap ---- */
  sc = gsec('dp-compete', 8900, 1900, 960, 'What already exists, and the gap');
  head(sc, 'Before choosing a path · what already exists', 'Each app covers one slice. <em>None connects them.</em>',
    'People in Bengaluru already have apps for complaints, SOS, autos and metro tickets. Sajag should not replace them. Its job is the part none of them do: connecting one to the next.', 1780);
  html(sc, 60, 300, 1780, `<table class="st"><tr><th>App</th><th>What it covers</th><th>What it leaves open</th></tr>${[
    ['BBMP Sahaaya', 'Civic complaints to the city corporation, with a status.', 'Proof of the fix: Deccan Herald found complaints marked "resolved" with nothing done on the ground.'],
    ['Suraksha (Bengaluru police)', 'SOS to the police control room; the nearest patrol is sent.', 'Help from people already nearby, and warnings before anything happens.'],
    ['112 India', 'One number for every emergency.', 'The minutes before help arrives, and the place afterwards.'],
    ['Namma Yatri', 'Autos booked without commission for the driver.', 'Sharing the last stretch with people from your own bus, women-only.'],
    ['Namma Metro', 'Metro tickets on the phone.', 'The bus and auto legs of the same trip, on the same ticket.'],
    ['Safecity, SafeYelli, ichangemycity', 'Marking unsafe places, or reporting civic problems (from my competitive audit).', 'A report that turns into a warning for the next person on that street.'],
  ].map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td style="color:${MUTED}">${c}</td></tr>`).join('')}</table>`, 't pop', .3);
  html(sc, 60, 900, 1780, `<div class="note">Sources: Deccan Herald on BBMP Sahaaya; Bengaluru City Police on Suraksha (launched 2017); Namma Yatri; my competitive audit. Apps change: check before presenting.</div>`, 't pop', .8);

  /* ---- trust, safety and privacy ---- */
  sc = gsec('dp-trust', 11200, 1800, 1100, 'Trust, safety and privacy');
  head(sc, 'Across all three problems · trust, safety and privacy', 'Features that bring strangers together <em>can be misused</em>',
    'Walking with someone, sharing an auto and calling people nearby all depend on trust. Each one has a way it could be abused. This is how the design answers each, and what is still open.');
  html(sc, 60, 270, 1680, `<table class="st"><tr><th>The risk</th><th>How the design answers it</th><th style="width:210px">Status</th></tr>${[
    ['A fake responder answers a call for help', 'Only verified people: role and name shown before they arrive, and 112 is alerted every time.', 'P'],
    ['Who does the verifying', 'Police verification, a hospital, or an NGO: not decided. It decides how fast Nearby Help can grow.', 'O'],
    ['A man joins a women-only walk or auto', 'Women-only is the default. How to verify gender without excluding trans women is not solved.', 'O'],
    ['"Regulars" feels like being watched', 'A group is only suggested from your own trips; nobody is told anything until everyone says yes.', 'P'],
    ['Someone unwanted in a regular group', 'Every member must say yes; anyone can leave silently; a member can be reported.', 'D'],
    ['Live location on a shared walk', 'Shared only for that walk, and it stops on arrival.', 'P'],
    ['Personal data', 'Only first names and areas are shown to others. Stored in India, under the DPDP Act 2023.', 'D'],
  ].map(([w, a, s]) => `<tr><td>${w}</td><td>${a}</td><td><span class="chip ${s}">${CHIP[s]}</span></td></tr>`).join('')}</table>`, 't pop', .3);

  /* ---- what ships first ---- */
  sc = gsec('dp-mvp', 13500, 1900, 980, 'What ships first');
  head(sc, 'Scope · what ships first, and what waits', 'Not everything at once. <em>First, what answers the research.</em>',
    'The prototype shows the whole idea. A first release should answer the core finding with the fewest partners, then add what needs more people to agree.', 1780);
  {
    const COLS = [
      ['First release', GREEN, 'Answers the core finding; needs almost no partners.', [
        ['Report, follow, verify', 'Forwards into the city\'s own complaint system; status and a citizen check on top.'],
        ['Emergency', '112, a contact, and the location by SMS.'],
        ['Walk with someone', 'Needs only riders who opt in, nothing from the city.']]],
      ['Next', BLUE, 'Needs people or partners to sign up first.', [
        ['Nearby Help', 'Needs verified responders.'],
        ['Heads-up', 'Needs enough marked hazards to be useful.'],
        ['Share an auto, auto stand', 'Needs verified drivers at the stops.'],
        ['Green points', 'Needs someone to fund the rewards.']]],
      ['Later, or parked', MUTED, 'Valuable, but slow, or off the three questions.', [
        ['One ticket for every mode', 'Needs metro, buses and autos to agree on fares.'],
        ['Parking, Kannada lessons', 'Useful, but they answer none of the three questions. Parked.']]],
    ];
    COLS.forEach(([h, c, why, items], i) => html(sc, 60 + i * 610, 300, 580,
      `<div class="card" style="border-top:6px solid ${c};height:500px"><div class="kick" style="color:${c};margin:0">${h}</div><p style="margin-top:8px">${why}</p>${items.map(([a, b]) =>
        `<div style="margin-top:20px"><b style="font:800 21px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK}">${a}</b><div style="font:500 18px/1.4 Inter,sans-serif;color:${MUTED};margin-top:4px">${b}</div></div>`).join('')}</div>`, 't pop', .3 + i * .2));
    html(sc, 60, 840, 1780, `<div class="card" style="display:flex;gap:30px;align-items:center;padding:20px 28px"><div class="kick" style="margin:0;color:${INK};flex:none">One number to judge it by</div><p style="color:${INK}"><b>Repeat reporting:</b> of the people who report once, how many report again within 30 days. It measures the exact thing the research found missing. Today's baseline from my interviews: 0 of 23 had reported at all. The target is set after a pilot.</p></div>`, 't pop', 1);
  }

  /* ---- how it launches, and who pays ---- */
  sc = gsec('dp-launch', 15800, 1900, 1120, 'How it launches, and who pays');
  head(sc, 'Adoption · the biggest risk in option C', 'Why the city would join, <em>and who pays</em>',
    'Option C only works if the city takes part. So Sajag cannot start by asking for it. It starts by working on top of what exists, proves value in one ward, and only then asks for more.', 1780);
  html(sc, 60, 300, 940, `<div class="kick">Three phases</div>${[
    ['Work on top of what exists', 'Reports go into the city\'s own complaint system; emergencies go to 112. No agency has to change anything.'],
    ['Prove it in one ward', 'Show that visible status brings people back to report, and that the ward gets cleaner reports: merged duplicates, a photo, an exact pin.'],
    ['Then ask for integration', 'Status updates straight from the ward; one ticket with BMRCL and BMTC.'],
  ].map(([h, p], i) => `<div style="display:flex;gap:16px;margin-bottom:22px"><span class="num">${i + 1}</span><div><b style="font:800 22px/1.25 'Plus Jakarta Sans',sans-serif">${h}</b><div style="font:500 19px/1.45 Inter,sans-serif;color:${MUTED};margin-top:4px">${p}</div></div></div>`).join('')}
    <div class="kick" style="margin-top:34px">What is in it for each of them</div>${[
    ['Ward offices', 'fewer duplicate complaints, exact locations, fixes confirmed by residents.'],
    ['Metro and buses', 'more people ride at night when getting home feels safe.'],
    ['Auto drivers', 'steady night fares from a verified stand.'],
  ].map(([a, b]) => `<p style="margin:0 0 10px;font:500 19px/1.45 Inter,sans-serif;color:${INK}"><b>${a}:</b> ${b}</p>`).join('')}`, 't pop', .3);
  html(sc, 1080, 300, 760, `<div style="display:flex;justify-content:space-between;align-items:center"><div class="kick" style="margin:0">Who pays</div><span class="flag">Options to test · nothing agreed</span></div>${[
    ['A city contract', 'Sajag as the city\'s front door for reports and safety, paid by the municipal or smart-city budget.'],
    ['Operators fund the points', 'Points are spent on metro and bus fares, so the operators that gain riders fund them.'],
    ['CSR for safety', 'Nearby Help and Getting home together suit company safety and CSR budgets.'],
  ].map(([h, p]) => `<div class="to" style="margin-top:16px"><b>${h}</b><p style="color:${MUTED}">${p}</p></div>`).join('')}`, 't pop', .6);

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
    const SAJAG = [['One QR already covers the last leg home.', 'P'], ['Marks it quietly in Safety, without a word.', 'P'], ['Emergency, one tap: 112 or her contact.', 'P'], ['Nearby Help: she sees who is coming.', 'P'], ['Gets off at her stop. Walk with me, or a shared auto.', 'P'], ['Reports anonymously and follows the status.', 'P']];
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
    html(sc, 60, RY + 350, 1780, `<div class="note">The today points come from her account in my interviews; the with-Sajag curve is the design intent and has not yet been tested with people. Everything in the green row is in the prototype, where riders, responders and the city are simulated.</div>`, 't pop', 1.2);
  }

  window.depthGlobalSteps = {
    after: {
      'Why I chose this one: the last mile': [
        { t: 'The system, end to end', els: ['dp-system'], n: 'Four columns: people, what Sajag gives them, the shared layer, and the city behind it. The point is the dark column: one map, one identity, one ticket. The three cards at the bottom show why that matters.' },
        { t: 'The vicious loops, turned around', els: ['dp-loop'], n: 'The counter-loop. Go round once. Then point at where it breaks today: between hearing back and reporting again.' },
      ],
      'Design brief': [
        { t: 'Six design principles', els: ['dp-principles'], n: 'Each principle comes from something in the research. Read the headline, then where it shows up in the app.' },
      ],
    },
    before: {
      'The paths I could have taken': [
        { t: 'What already exists, and the gap', els: ['dp-compete'], n: 'Before the options: what people already use. Each app is good at one slice. The gap is the connection between them, which is why option C, and why Sajag builds on these instead of replacing them.' },
      ],
      'Back to the news': [
        { t: 'Her trip home, today and with Sajag', els: ['dp-feel'], n: 'One person, start to end. Red dashed: how safe she felt today, from her own account. Green: the same six moments with Sajag. Point at moment 2: it still dips. Sajag does not stop the staring; it means she is not alone with it.' },
        { t: 'Trust, safety and privacy', els: ['dp-trust'], n: 'Features that bring strangers together can be misused. Walk through each risk and the answer, and be honest about the two open ones: who verifies, and how to verify gender.' },
        { t: 'What ships first', els: ['dp-mvp'], n: 'Not everything at once. The first release answers the core finding with almost no partners. Then the one number I would judge it by: repeat reporting.' },
        { t: 'How it launches, and who pays', els: ['dp-launch'], n: 'The biggest risk in option C is that the city has to take part. So start on top of what exists, prove it in one ward, then ask. Who pays: three options to test, none agreed.' },
      ],
      'Closing: nobody faces the city alone': [
        { t: 'What is still open, and what I would do next', els: ['dp-open'], n: 'Be honest about the prototype: what is open, what is simulated, and the three next steps.' },
      ],
    },
  };
})();
