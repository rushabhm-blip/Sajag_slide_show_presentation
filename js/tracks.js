/* Problem → solution tracks. One row on the board per problem:
   problem → (what I saw) → decisions (chosen / avoided / to validate) → user flow → feature screens.
   Content comes from the Sajag case study (rushworks.in/projects/sajag); items marked DRAFT in the
   speaker notes are my framing and need the author's confirmation. */
(function () {
  const { svgEl, path, dot, html, base, C } = window.DG;
  const INK = '#0f172a', MUTED = '#64748b', GREEN = '#287C55', RED = '#C54343', AMBER = '#b7791f';
  const world = document.getElementById('world');

  document.head.insertAdjacentHTML('beforeend', `<style>
    .trk .pnum{display:inline-block;font:700 20px 'Plus Jakarta Sans',sans-serif;letter-spacing:2px;text-transform:uppercase;padding:8px 18px;border-radius:999px;background:#F5BFDF;color:${INK}}
    .trk .phmw{font:700 68px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-2px;color:${INK}}
    .trk .phmw em{font-weight:400;font-style:italic}
    .trk .ev{border:1px solid #e2e8f0;border-radius:22px;padding:26px 28px;background:#fff;box-shadow:0 12px 24px -4px rgba(16,24,40,.12),0 4px 8px -2px rgba(16,24,40,.06)}
    .trk .ev b{display:block;font:700 46px/1 'Plus Jakarta Sans',sans-serif;margin-bottom:10px}
    .trk .ev p{margin:0;font:22px/1.4 Inter,sans-serif;color:${INK}}
    .trk .ev small{display:block;margin-top:12px;font:15px Inter,sans-serif;color:${MUTED}}
    .trk .col h3{font:700 30px 'Plus Jakarta Sans',sans-serif;margin:0 0 16px;display:flex;align-items:center;gap:12px}
    .trk .col h3 i{font-style:normal;width:40px;height:40px;border-radius:50%;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px}
    .trk .item{border-radius:18px;padding:18px 22px;margin-bottom:16px;font:22px/1.4 Inter,sans-serif;color:${INK};border:1px solid #e2e8f0;background:#fff}
    .trk .item b{display:block;font:700 23px/1.3 'Plus Jakarta Sans',sans-serif;margin-bottom:4px}
    .trk .cap{font:21px/1.35 Inter,sans-serif;color:${INK};margin-top:14px;display:flex;gap:10px;align-items:flex-start}
    .trk .cap span{flex:none;width:34px;height:34px;border-radius:50%;background:#F5BFDF;font:700 16px 'Plus Jakarta Sans',sans-serif;display:flex;align-items:center;justify-content:center}
    .trk .shot.appshot{border:7px solid #0f172a;border-radius:34px;box-sizing:border-box}
    .trk .shot{display:block;background:none;border-radius:0;box-shadow:none}
    .trk .arr{position:absolute;font:300 54px Inter,sans-serif;color:#94a3b8}
  </style>`);

  function section(id, x, y, w, h, label) {
    const s = document.createElement('section');
    s.className = 'scene diag trk'; s.id = id;
    s.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    s.setAttribute('aria-label', label);
    world.appendChild(s);
    return s;
  }
  const title = (sc, kicker, h, x = 60, y = 30, w = 1700) =>
    html(sc, x, y, w, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:12px">${kicker}</div>
      <div style="font:700 56px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">${h}</div>`, 't');

  /* ---------------- data ---------------- */
  const TRACKS = [
    { key: 't1', n: '01', col: C.teal, short: 'Last-mile connectivity', char: 'char-commuter', charH: 430,
      hmw: 'How can we improve <em>last-mile</em> connectivity?',
      ev: [
        ['Many sources', 'Planning a trip means checking different sources for routes, fares and timings; walking distances and transfers stay unclear.', ''],
        ['Gets off early', 'The woman commuter gets off before her stop. Leaving feels safer, but creates an unfamiliar last-mile trip.', ''],
        ['After 9 PM', '12 of 18 people who felt unsafe said it happened after 9 PM, when the last mile is hardest.', ''],
      ],
      decided: [
        ['One ticket for the whole trip', 'Metro, feeder bus and auto on one QR, paid once.'],
        ['Compare before committing', 'Time, fare and route details side by side, chosen by the traveller\'s priorities.'],
        ['Boarding steps on the ticket', 'Stop names, times and connections turn a route line into a journey.'],
      ],
      avoided: [
        ['A separate ticket for each mode', 'The last mile becomes a second purchase, at night, at the stop.'],
        ['Only the fastest route', 'Hides fare, walking and transfers, the things that decide the last mile.'],
      ],
      validate: [['Can someone explain their choice', 'and find the right boarding point without help?']],
      flowDef: { name: 'Transit', title: 'Transit, <em style="font-weight:400">simplified</em>', sub: 'Plan → choose → pay → travel, with one ticket',
        nodes: [['open',165,330,'Open Transit','Home · Explore · Voice','s'], ['set',455,330,'Set city + trip','From · To · GPS · map'],
          ['dist',745,330,'Distance?','nearby or a city trip','q'], ['routes',1035,330,'City routes','Metro + feeder · bus · auto'],
          ['compare',1325,330,'Compare & choose','Time · fare · crowding'], ['pay',1615,330,'Passengers + pay','Smart wallet'],
          ['amen',745,570,'Find amenities','Nearby · navigate'], ['existing',1325,570,'Existing ticket','City Pass · active ticket'],
          ['qr',1615,570,'Open QR ticket','Ticket + validity'], ['scan',1615,810,'Scan & travel','Metro · bus · feeder','e']],
        edges: [['open','set'],['set','dist'],['dist','routes'],['routes','compare'],['compare','pay'],['dist','amen','nearby','R'],
          ['pay','qr'],['existing','qr'],['qr','scan']] },
      screens: [["app/transit-plan", 585, 1266, "Set where you are going", [[0.05, 0.17, 0.95, 0.49, "From fills in from GPS; one tap swaps the two ends. Frequent places are one tap away."]], null], ["app/transit-route-map", 585, 1266, "The whole route on the map", [[0.05, 0.51, 0.95, 0.81, "Both modes on one map, before choosing a route."], [0.04, 0.82, 0.45, 0.865, "Read Route Aloud: for when you cannot look at the screen."]], null], ["app/transit-options", 585, 1266, "Metro + feeder on one fare", [[0.05, 0.21, 0.95, 0.335, "Walk → metro → feeder as one chain, with one time and one fare."], [0.05, 0.355, 0.95, 0.62, "Expand a route to check each connection before paying."], [0.05, 0.64, 0.95, 0.72, "Buy once, for every leg, including the last mile."]], "A separate ticket for each mode: metro token, bus pass, auto fare. The last mile becomes a second purchase, at night, at the stop."], ["app/transit-purchase", 585, 1266, "One purchase, from the wallet", [[0.0513, 0.5948, 0.9487, 0.6698, "Everyone travelling together, on one ticket.", 21], [0.0513, 0.6908, 0.9487, 0.769, "Paid from the Smart Wallet: no card or cash at the gate.", 30]], "Pay each operator in its own app. Three logins and three payments for one trip."], ["app/transit-ticket", 585, 1266, "One QR for metro and bus", [[0.2, 0.36, 0.8, 0.65, "One QR, scanned at metro turnstiles and bus scanners."], [0.0513, 0.6706, 0.9487, 0.8096, "Route and destination stay on the ticket.", 24]], null], ["app/home", 585, 1266, "The ticket waits on the home screen", [[0.04, 0.72, 0.96, 0.835, "Boarding names and times turn the ticket into directions."], [0.0462, 0.3997, 0.953, 0.4799, "City Pass: one pass for city services.", 38]], null]] },
    { key: 't2', n: '02', col: C.blue, short: 'Reporting without fear', char: 'char-student', charH: 520,
      hmw: 'How might we report real-world problems, <em>without hesitation or fear?</em>',
      ev: [
        ['0 / 23', 'Nobody I interviewed had reported the unsafe spot to the authorities.', ''],
        ['54', 'cases of death due to negligence of civic bodies were registered in all of India in 2024, against 2,385 pothole deaths.', 'NCRB 2024 · MoRTH'],
        ['Afraid to report', 'The student considers reporting. Fear of being identified and not taken seriously discourages her.', ''],
        ['11 / 18', 'of those who felt unsafe said the light was working, but dim: a fault nobody thinks to report.', ''],
      ],
      saw: true, butterfly: true, storyboard: true,
      decided: [
        ['Make reporting clearer', 'Choose a category, pin the location, check for duplicates.'],
        ['Build trust through transparency', 'See who receives the report and review its visibility before sending.'],
        ['Make progress visible', 'Report received → assigned to a team → follow updates.'],
        ['Explain the issue once', 'Structured evidence gives the service location and context.'],
      ],
      avoided: [
        ['A free-text complaint box', 'No category or location: the report has to be explained again.'],
        ['Reports that vanish', 'No status after sending; this is what stops the next report.'],
      ],
      validate: [['"Work completed" vs "citizen verified"', 'The flow proposes verification; the current screen does not yet show that final state.']],
      flowDef: { name: 'Civic reporting', title: 'Civic <em style="font-weight:400">reporting</em>', sub: 'Report → track → verify',
        nodes: [['spot',165,330,'Spot an issue','Open City Makers','s'], ['evid',455,330,'Add evidence','Category · photos · location'],
          ['submit',745,330,'Submit report','Ticket ID + tracking'], ['ward',1035,330,'Ward review','Route + acknowledge'],
          ['wip',1325,330,'Work in progress','Assign crew · updates'], ['fixed',1615,330,'Fix completed','Photo proof'],
          ['feed',745,570,'Local feed','Browse nearby reports'], ['support',1035,570,'Support report','Upvote · comment · share'],
          ['verify',1615,570,'Fix verified?','Citizen checks','q'], ['close',1615,810,'Close issue','Resolution confirmed','e']],
        edges: [['spot','evid'],['evid','submit'],['submit','ward'],['ward','wip'],['wip','fixed'],['fixed','verify'],
          ['verify','close','yes','R'],['submit','feed','community','R'],['feed','support'],
          ['support','wip','priority + evidence','hv@-35 L'],['verify','wip','no · re-inspect','hv@35 R dash']],
        lanes: [['AUTHORITY', 913, 254]] },
      screens: [["app/report-home", 585, 1266, "City Makers: report an issue", [[0.0496, 0.2397, 0.9496, 0.3997, "One clear entry point to report.", 0], [0.05, 0.43, 0.95, 0.585, "The most common issues, one tap away."], [0.05, 0.61, 0.95, 0.69, "See what neighbours already reported."]], "A single free-text complaint box. Without a category and a location, the report has to be explained again."], ["app/report-form", 585, 1266, "Category, photo and pinned location", [[0.041, 0.0999, 0.9598, 0.1797, "Category first: it routes the report to the right department.", 19], [0.041, 0.2022, 0.959, 0.4281, "Photos give the crew evidence to act on.", 46], [0.03, 0.81, 0.97, 0.895, "It says who receives it: municipal maintenance."]], null], ["app/report-tracking", 585, 1266, "A ticket ID and a visible timeline", [[0.04, 0.1, 0.96, 0.2, "A ticket ID and a status badge to follow."], [0.0393, 0.5999, 0.9598, 0.8199, "Reported → acknowledged by the department → crew dispatched.", 19]], "A one-line \"Thank you, your complaint is registered\". Nothing comes back after that, and people stop reporting."], ["app/report-feed", 585, 1266, "Neighbours see and support reports", [[0.04, 0.145, 0.96, 0.18, "Filter by issue type."], [0.04, 0.22, 0.96, 0.445, "Status and urgency on every card; upvote instead of a duplicate."]], null]] },
    { key: 't3', n: '03', col: C.red, short: 'Help, fast', char: 'char-vendor', charH: 470,
      hmw: 'How might we get help to someone fast, <em>whatever the emergency?</em>',
      ev: [
        ['First aid', 'The NID guard gives first aid after crashes, before formal help arrives.', ''],
        ['A shop', 'The student, followed home, enters a shop and calls a friend. Safety depends on an informal place to wait.', ''],
        ['18 / 24', 'people I interviewed had felt unsafe, or wanted to leave a place.', ''],
      ],
      decided: [
        ['Separate two intentions', 'Getting urgent help and sharing a concern have different next steps.'],
        ['Help is one tap away', 'Call 112 and emergency contacts from the Safety screen.'],
        ['Mark an unsafe area', 'Hold to set severity, drag to show how far it extends.'],
        ['Context changes interpretation', 'Type, date and time make a report more specific than an area marker.'],
      ],
      avoided: [
        ['One button for everything', 'An emergency and a worry need different responses.'],
        ['Gesture-only controls', 'Refined to "Report a safety concern" and visible controls alongside gestures.'],
      ],
      validate: [['Silent shortcut', 'Save a location now, add details later once safe. Hardware access and reliability still need validation.']],
      flowDef: { name: 'Safety', title: 'Safety, <em style="font-weight:400">simplified</em>', sub: 'Get help · mark hazards · stay informed',
        nodes: [['open',165,570,'Open Safety','Map · GPS · City Pulse','s'],
          ['emerg',455,330,'Emergency','Tap emergency button'], ['sos',745,330,'SOS screen','Choose next action'],
          ['call',1035,330,'Call 112','or an emergency contact','e'],
          ['mark',455,570,'Mark hazard','Marking mode'], ['hold',745,570,'Hold + drag','Hold: severity · drag: area'],
          ['details',1035,570,'Incident details','Type · date · time · note'], ['confirm',1325,570,'Mark unsafe area','Confirm report'],
          ['onmap',1615,570,'Hazard on map','Others see the alert','e'],
          ['browse',455,810,'Browse map','City Pulse + alerts'], ['search',745,810,'Search / recenter','Corridor or GPS'],
          ['explore',1035,810,'Explore area','Keep browsing']],
        edges: [['open','emerg','get help'],['emerg','sos'],['sos','call'],['open','mark'],['mark','hold'],['hold','details'],
          ['details','confirm'],['confirm','onmap'],['open','browse','look around'],['browse','search'],['search','explore']] },
      screens: [["app/safety-map", 585, 1266, "Nearby alerts on the safety map", [[0.66, 0.02, 0.97, 0.06, "Emergency stays top-right, apart from reporting."], [0.54, 0.61, 0.97, 0.655, "One visible control to mark an area."], [0.03, 0.715, 0.97, 0.9, "Each alert links to its repair status."]], null], ["app/safety-emergency", 585, 1266, "Emergency: call 112 or a contact", [[0.05, 0.515, 0.95, 0.7, "One large action, Call 112; saved contacts as the second option."]], "One SOS button for everything. Getting urgent help and sharing a concern have different next steps, so they are separate."], ["app/safety-mark-start", 585, 1266, "Mark an unsafe area: touch and drag", [[0.25, 0.21, 0.75, 0.27, "Touch and drag a circle to cover the area."]], "Gesture-only marking. Refined: a visible \"Mark unsafe area\" button alongside the gesture. Discoverability is still untested."], ["app/safety-mark-form", 585, 1266, "Type, date and time make it specific", [[0.04, 0.495, 0.96, 0.56, "Date and time: a specific report, not an undated marker."], [0.04, 0.575, 0.96, 0.7, "What happened, in four categories. Description is optional."]], null], ["safety-shortcut", 630, 680, "Proposed: silent shortcut", [], null], ["screen-safety-saved", 440, 855, "Proposed: location saved, report later", [], null]] },
  ];

  /* ---------------- scene builders ---------------- */
  function problem(t, x, y) {
    const sc = section(`${t.key}-problem`, x, y, 1800, 960, `Problem ${t.n}`);
    html(sc, 60, 40, 600, `<span class="pnum" style="box-shadow:inset 0 0 0 2px ${t.col}">Problem ${t.n} of 03 · ${t.short}</span>`, 't');
    html(sc, 60, 120, 1180, `<div class="phmw">${t.hmw}</div>`, 't pop', .1);
    html(sc, 1340, 520 - t.charH, 0, `<img src="images/site/${t.char}.png" alt="" style="height:${t.charH + 60}px;display:block">`, 't pop', .2);
    const EW = Math.floor(1710 / t.ev.length);   // three cards, or four
    t.ev.forEach(([big, txt, src], i) =>
      html(sc, 60 + i * EW, 600, EW - 40, `<div class="ev"><b style="color:${t.col}">${big}</b><p>${txt}</p>${src ? `<small>${src}</small>` : ''}</div>`, 't pop', .5 + i * .25));
    return sc;
  }

  function saw(t, x, y) {
    const sc = section(`${t.key}-saw`, x, y, 1800, 960, 'What I saw in interviews');
    title(sc, 'What I saw in the interviews', 'People fix it themselves, <em style="font-weight:400">but don\'t report it</em>');
    const DO = [
      ['Places stones near a footpath hole', 'The fruit seller creates a makeshift warning.'],
      ['Gives first aid after crashes', 'The NID guard helps before formal help arrives.'],
      ['Notices hazards but avoids reporting', 'The tea-stall vendor stays out of reporting issues.'],
    ];
    DO.forEach(([b, s], i) => html(sc, 60 + i * 570, 260, 530, `<div class="ev"><div style="font:600 18px Inter,sans-serif;letter-spacing:2px;color:${MUTED};margin-bottom:10px">DOES</div>
      <div style="font:700 30px/1.2 'Plus Jakarta Sans',sans-serif;margin-bottom:10px">${b}</div><p style="color:${MUTED}">${s}</p></div>`, 't pop', .2 + i * .3));
    const SAYS = [['"Authorities take too long to respond."', 'Tea-stall vendor'], ['"Reporting may not be worth the effort."', 'What people think'], ['"The street used to be dark; a nearby light helped."', 'Fruit seller']];
    SAYS.forEach(([q, who], i) => html(sc, 60 + i * 570, 610, 530, `<div style="font:italic 400 32px/1.3 'Plus Jakarta Sans',sans-serif">${q}</div>
      <div style="font:18px Inter,sans-serif;color:${MUTED};margin-top:10px">${who}</div>`, 't pop', 1.2 + i * .3));
    html(sc, 60, 860, 1700, `<div style="font:22px Inter,sans-serif;color:${MUTED}">From the empathy map: care is already there. What is missing is a channel that feels worth using.</div>`, 't pop', 2.2);
    return sc;
  }

  function butterfly(t, x, y) {
    const sc = section(`${t.key}-butterfly`, x, y, 1900, 960, 'Butterfly effect');
    html(sc, 260, 20, 1380, `<div style="text-align:center;font:italic 400 34px/1.35 'Plus Jakarta Sans',sans-serif">"<b style="font-style:normal">The incidents we see around us might be small in nature</b>, but their consequences can lead to far more than what we can think of."</div>`, 't');
    const s = base(sc);
    const gNo = svgEl('g', { class: 'lp', 'data-r': 1 }, s);
    const gYes = svgEl('g', { class: 'lp', 'data-r': 2 }, s);
    const boxNo = document.createElement('div'); boxNo.className = 'lp'; boxNo.dataset.r = 1; boxNo.style.cssText = 'position:absolute;left:0;top:0'; sc.appendChild(boxNo);
    const boxYes = document.createElement('div'); boxYes.className = 'lp'; boxYes.dataset.r = 2; boxYes.style.cssText = 'position:absolute;left:0;top:0'; sc.appendChild(boxYes);
    const S0 = [150, 300];
    html(sc, 40, 215, 240, `<div style="text-align:center;font:600 24px/1.25 Inter,sans-serif">Litter or<br>broken lighting</div>`, 't');
    svgEl('circle', { cx: S0[0], cy: S0[1], r: 11, fill: '#fff', stroke: INK, 'stroke-width': 3 }, s);
    // unreported: the space slowly empties
    const NO = [[360, 640, 'Neglect persists'], [720, 690, 'Fear may increase'], [1120, 740, 'Fewer people use the space'], [1560, 790, 'Possible crime opportunity', 'Not inevitable']];
    path(gNo, `M${S0[0]},${S0[1]} C220,600 260,640 ${NO[0][0]},${NO[0][1]} C520,640 600,690 ${NO[1][0]},${NO[1][1]} C900,690 980,740 ${NO[2][0]},${NO[2][1]} C1300,740 1420,790 ${NO[3][0]},${NO[3][1]}`, { color: '#64748b', w: 3.5, dash: '', dur: 2.4, delay: .2 });
    NO.forEach(([px, py, l, sub], i) => {
      dot(gNo, px, py, 11, '#fff', .5 + i * .45, true).setAttribute('stroke', '#475569');
      html(boxNo, px - 150, py + 22, 300, `<div style="text-align:center;font:500 24px/1.25 Inter,sans-serif;color:#334155">${l}${sub ? `<div style="font-size:18px;color:${MUTED}">${sub}</div>` : ''}</div>`, 't pop', .6 + i * .45);
    });
    html(boxNo, 1460, 880, 420, `<div style="font:700 20px Inter,sans-serif;color:${MUTED};text-align:right">IF NOBODY REPORTS IT</div>`, 't pop', 2.4);
    // reported: the loop closes back to the citizen
    const YES = [[480, 500, 'Informed incident'], [820, 455, 'Route to the right service'], [1160, 400, 'Clean, repair and update'], [1480, 330, 'Visible care supports confidence'], [1790, 250, 'Safer public spaces', 'A goal, not a guarantee']];
    path(gYes, `M${S0[0]},${S0[1]} C200,560 330,560 ${YES[0][0]},${YES[0][1]} C650,470 700,455 ${YES[1][0]},${YES[1][1]} C980,455 1040,400 ${YES[2][0]},${YES[2][1]} C1300,400 1380,330 ${YES[3][0]},${YES[3][1]} C1620,330 1700,250 ${YES[4][0]},${YES[4][1]}`, { color: '#0066ff', w: 4, dash: '', dur: 2.4, delay: .2 });
    path(gYes, `M1150,425 C1080,560 650,600 500,520`, { color: '#0066ff', w: 3, dash: '8 8', dur: 1, delay: 2.4 });
    svgEl('polygon', { points: '494,516 514,514 506,532', fill: '#0066ff', class: 'pop' }, gYes).style.setProperty('--dl', '3.3s');
    html(boxYes, 700, 575, 360, `<div style="text-align:center;font:italic 22px Inter,sans-serif;color:#0066ff">Feedback to the user</div>`, 't pop', 3);
    YES.forEach(([px, py, l, sub], i) => {
      dot(gYes, px, py, 11, '#0066ff', .5 + i * .4, true);
      const right = i === YES.length - 1;
      html(boxYes, right ? px - 300 : px - 150, py - 82, 300, `<div style="text-align:${right ? 'right' : 'center'};font:600 24px/1.25 Inter,sans-serif;color:#0066ff">${l}${sub ? `<div style="font:400 18px Inter,sans-serif;color:${MUTED}">${sub}</div>` : ''}</div>`, 't pop', .6 + i * .4);
    });
    html(boxYes, 1380, 120, 500, `<div style="font:700 20px Inter,sans-serif;color:#0066ff;text-align:right">WHEN IT IS REPORTED, AND HEARD BACK</div>`, 't pop', 2.6);
    return sc;
  }

  function decisions(t, x, y) {
    const sc = section(`${t.key}-decisions`, x, y, 1800, 1000, `Decisions for problem ${t.n}`);
    title(sc, `Problem ${t.n} · ${t.short}`, 'Design decisions');
    const cols = [['I decided', '✓', GREEN, t.decided], ['I avoided', '✕', RED, t.avoided], ['Still to validate', '?', AMBER, t.validate]];
    let d = .2;
    cols.forEach(([h, ic, col, items], ci) => {
      const x0 = 60 + ci * 580;
      html(sc, x0, 190, 540, `<div class="col"><h3><i style="background:${col}">${ic}</i>${h}</h3></div>`, 't pop', d);
      items.forEach(([b, s], k) => {
        d += .2;
        html(sc, x0, 260 + k * 150, 540, `<div class="item" style="border-left:6px solid ${col}"><b>${b}</b>${s}</div>`, 't pop', d);
      });
    });
    return sc;
  }

  function flow(t, x, y) {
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

  function screens(t, x, y, from = 0, to = t.screens.length, gid = 0, list, head) {
    // Like the case study: the phone, and each design detail lifted out, enlarged, with the reason above it.
    const H = 600, ZW = 460, ZG = 70, gap = 110, TOP = 200, HI = { w: 1170, h: 2532 };
    const items = (list || t.screens).slice(from, to).map(([img, w, h, cap, zooms, alt]) => {
      const hh = w / h > 1.2 ? 420 : (h < 500 ? 460 : H);
      return { img, w: Math.round(w * hh / h), h: hh, cap, zooms: zooms || [], alt };
    });
    const span = it => it.w + (it.zooms.length ? ZG + ZW : 0);
    const W = items.reduce((a, it) => a + span(it), 0) + gap * (items.length - 1) + 120;
    const sc = section(`${t.key}-screens-${gid}`, x, y, W, 1240, `Screens for problem ${t.n}`);
    title(sc, head ? head[0] : `Problem ${t.n} · the screens`, head ? head[1] : 'How it works, <em style="font-weight:400">step by step</em>', 60, 30, W - 120);
    const s = base(sc); s.style.zIndex = 5; s.style.pointerEvents = 'none';
    let cx = 60; sc._items = [];
    items.forEach(({ img, w, h, cap, zooms, alt }, k) => {
      const d = .3 + (k % 2) * .6, top = TOP + (H - h) / 2;
      sc._items.push([cx, cx + span({ w, zooms })]);
      const app = img.startsWith('app/'), src = app ? `images/${img}.jpg` : `images/site/${img}.jpg`;
      html(sc, cx, top, w, `<img class="shot${app ? ' appshot' : ''}" src="${src}" alt="${cap}" style="width:${w}px;height:${h}px;object-fit:contain">`, 't pop', d);
      html(sc, cx - 10, TOP + H + 22, w + 60, `<div class="cap"><span>${from + k + 1}</span><div>${cap}</div></div>`, 't pop', d + .1);
      // enlarged detail cards, stacked beside the phone
      const zx = cx + w + ZG;
      const cards = zooms.map(([x0, y0, x1, y1, note, rad]) => {
        let cw = ZW, ch = cw * ((y1 - y0) * HI.h) / ((x1 - x0) * HI.w);
        if (ch > 300) { cw = cw * 300 / ch; ch = 300; }
        return { x0, y0, x1, y1, note, cw, ch, rad: rad ? rad * cw / ((x1 - x0) * HI.w) : 0 };
      });
      const total = cards.reduce((a, c) => a + c.ch + 70, 0) - 18;
      let zy = Math.max(TOP - 10, TOP + H / 2 - total / 2);
      cards.forEach((c, m) => {
        const nd = d + .45 + m * .35, big = c.cw / (c.x1 - c.x0);
        html(sc, zx, zy, ZW, `<div style="font:700 19px/1.3 'Plus Jakarta Sans',sans-serif;color:${INK}">${c.note}</div>`, 't pop', nd);
        const cy0 = zy + 52;
        html(sc, zx, cy0, c.cw, `<div style="width:${c.cw}px;height:${c.ch}px;overflow:hidden;${c.rad ? `border-radius:${c.rad.toFixed(1)}px` : `border-radius:14px;background:#fff`};box-shadow:0 12px 24px -6px rgba(16,24,40,.18)">
            <img src="images/${img.replace('app/', 'app/hi/')}.jpg" alt="" style="display:block;width:${big}px;margin-left:${-c.x0 * big}px;margin-top:${-c.y0 * big * HI.h / HI.w}px;max-width:none"></div>`, 't pop', nd + .1);
        // outline the source region on the phone, and connect it to the card
        const rx = cx + c.x0 * w, ry = top + c.y0 * h, rw = (c.x1 - c.x0) * w, rh = (c.y1 - c.y0) * h;
        const r = svgEl('rect', { x: rx, y: ry, width: rw, height: rh, rx: 6, fill: 'none', stroke: t.col, 'stroke-width': 2.5, 'stroke-dasharray': '4 4', class: 'pop' }, s);
        r.style.setProperty('--dl', nd + 's');
        const ln = svgEl('path', { d: `M${rx + rw},${ry + rh / 2} C${zx - 30},${ry + rh / 2} ${zx - 40},${cy0 + c.ch / 2} ${zx - 4},${cy0 + c.ch / 2}`, fill: 'none', stroke: t.col, 'stroke-width': 2, 'stroke-dasharray': '3 6', class: 'pop' }, s);
        ln.style.setProperty('--dl', nd + 's');
        zy = cy0 + c.ch + 18;
      });
      if (alt) html(sc, cx, Math.max(TOP + H + 100, zy + 20), span({ w, zooms }),
        `<div style="border:1.5px dashed #cbd5e1;border-radius:16px;padding:14px 18px;background:#f8fafc">
          <div style="font:700 14px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:${RED};margin-bottom:6px">Alternative I considered</div>
          <div style="font:18px/1.4 Inter,sans-serif;color:#334155">${alt}</div></div>`, 't pop', d + 1.4);
      if (k < items.length - 1) html(sc, cx + span({ w, zooms }) + gap / 2 - 30, TOP + H / 2 - 40, 60, '→', 'arr pop', d + .3);
      cx += span({ w, zooms }) + gap;
    });
    return sc;
  }

  /* ---------------- more screens per problem, captured from the running prototype ---------------- */
  TRACKS[0].next = [
    ['app/next-walk-ask', 585, 1266, 'Got off the bus? Ask who is going your way', [[0.0299, 0.201, 0.9692, 0.3472, 'One question, only to people who were on your bus. Women only, if you prefer.', 77], [0.03, 0.36, 0.97, 0.53, 'They see your direction, never your address.']],
      'Matching with any stranger nearby. Rejected: the shared bus ride is what makes the offer trustworthy.'],
    ['app/next-walk-accepted', 585, 1266, 'A co-passenger accepts', [[0.0462, 0.2397, 0.9573, 0.4372, 'People accept or decline; you see who said yes.', 50]], null],
    ['app/next-walk-live', 585, 1266, 'Walk together, live, until home', [[0.0513, 0.2073, 0.9487, 0.3598, 'A live walk, with the distance left.', 36], [0.0513, 0.3756, 0.9487, 0.4538, 'Your emergency contact can follow it too.', 40]], null],
    ['app/next-ride-start', 585, 1266, 'Too far to walk? Share an auto', [[0.04, 0.285, 0.96, 0.35, 'Women only, by default.'], [0.04, 0.362, 0.96, 0.548, 'Only people from your bus and stop; they see your area, never your address.']],
      'Booking an auto alone through a ride app. Rejected: the shared bus and stop are what make a stranger trustworthy.'],
    ['app/next-ride-matched', 585, 1266, 'A group, in drop order, fare split', [[0.0513, 0.2429, 0.9487, 0.4846, 'Nearest drop first; each pays for the distance they ride.', 42], [0.0513, 0.4988, 0.9487, 0.6126, 'The auto and driver are known before anyone gets in.', 42], [0.04, 0.718, 0.96, 0.795, 'Paid from the wallet, on the same ticket.']], null],
    ['app/next-ride-riding', 585, 1266, 'Together until everyone is home', [[0.0513, 0.2429, 0.9487, 0.4846, 'Each rider confirms when she is home.', 42], [0.0504, 0.498, 0.9496, 0.5774, 'A detour alerts everyone in the auto.', 46]], null],
    ['app/next-regulars-suggest', 585, 1266, 'Same bus, same stop: your regulars', [[0.05, 0.077, 0.95, 0.335, 'The app notices the same women getting off together.'], [0.05, 0.355, 0.95, 0.486, 'Everyone has to say yes; anyone can leave without a reason.']],
      'Matching strangers fresh every night. Rejected: trust grows with the same faces, week after week.'],
    ['app/next-regulars-group', 585, 1266, 'Tonight: who is on the bus', [[0.05, 0.323, 0.95, 0.566, 'Who from the group is on the bus tonight.'], [0.05, 0.584, 0.95, 0.646, 'Walk or share an auto, with people you know.']], null],
    ['app/next-auto-stand', 585, 1266, 'A verified auto stand at the stop', [[0.05, 0.243, 0.95, 0.441, 'Permit and licence checked; offered first to women at night.'], [0.05, 0.495, 0.95, 0.72, 'Rated by women riding at night.']], null],
  ];
  TRACKS[0].nextGroups = [3, 3, 3];
  TRACKS[0].nextHeads = ['Getting home together · <em style="font-weight:400">walk with someone</em>', 'Getting home together · <em style="font-weight:400">share an auto</em>', 'Getting home together · <em style="font-weight:400">regulars and verified autos</em>'];
  TRACKS[0].nextNotes = [null, 'When home is too far to walk, women who got off the same bus share one auto. Nearest drop first; each pays for the distance she rides, from the same ticket. The auto number goes to an emergency contact, a detour alerts everyone, and each rider confirms she is home.', 'People you know, and autos you can trust. Sajag notices the same women getting off the same night bus and suggests a standing group; everyone has to say yes. The stand at the stop is verified: permits checked, rated by women riding at night, and offered to women riders first.'];
  TRACKS[0].nextHead = 'The last mile, <em style="font-weight:400">not walked alone</em>';
  TRACKS[0].nextNote = 'The last mile does not have to be walked alone. After the bus, ask co-passengers who got off at the same stop; one accepts and you walk together, shared live.';
  TRACKS[1].next = [
    ['app/next-still-here', 585, 1266, 'Still here? One tap as you pass', [[0.03, 0.26, 0.97, 0.435, 'Within 30 m of a report, the app asks: still here, or fixed?']],
      'Asking people to file new reports. My interviews found 0 of 23 had reported; confirming takes one tap.'],
    ['app/next-still-confirmed', 585, 1266, 'Confirmed: the report stays alive', [[0.22, 0.255, 0.8, 0.325, 'Every confirmation keeps the report current, and earns points.']], null],
    ['app/next-pothole-draft', 585, 1266, 'Report by driving over it', [[0.03, 0.46, 0.97, 0.71, 'The phone felt the jolt: place and time are already filled in.'], [0.041, 0.7895, 0.9573, 0.9135, 'You only confirm it, or say it was a speed bump.', 56]], null],
    ['app/next-points', 585, 1266, 'Green points you can spend', [[0.041, 0.1007, 0.959, 0.2599, 'Earned for helping: confirming, reporting, walking someone home.', 35], [0.041, 0.5999, 0.959, 0.91, 'Spent on getting around: parking, metro, bus.', 26]], null],
  ];
  TRACKS[1].nextHead = 'Reporting, <em style="font-weight:400">without filing a report</em>';
  TRACKS[1].nextNote = 'Reporting without reporting. A one-tap "Still here?" as you pass, a pothole drafted by the phone\'s motion sensor, and green points you can spend on parking and fares.';
  TRACKS[2].next = [
    ['app/next-help-entry', 585, 1266, 'Alert people nearby, next to 112', [[0.03, 0.54, 0.97, 0.645, 'Beside Call 112: alert verified people within 1 km.']], null],
    ['app/next-help-rings', 585, 1266, 'The alert widens in rings', [[0.15, 0.09, 0.85, 0.39, 'Rings widen: 100 m, then 300 m, then 1 km.'], [0.0513, 0.4976, 0.9487, 0.737, 'Who was alerted, but not who they are, until one accepts.', 41]],
      'Broadcasting to everyone nearby. Rejected: verified responders first, identity hidden until someone accepts.'],
    ['app/next-help-accepted', 585, 1266, 'One accepts; the rest stand down', [[0.0513, 0.4976, 0.9487, 0.5948, 'The first to accept gets the location and an ETA.', 40], [0.03, 0.605, 0.97, 0.71, '112 is always called as well.']], null],
    ['app/next-headsup-walk', 585, 1266, 'Walking: the hazard, spoken', [[0.05, 0.152, 0.95, 0.344, 'A short spoken warning, before you reach it.'], [0.05, 0.447, 0.95, 0.687, "What is ahead on your walk, from people's reports."]], null],
    ['app/next-headsup-ride', 585, 1266, 'On a two-wheeler: the hazard, felt', [[0.05, 0.152, 0.95, 0.326, 'Felt, not seen: the phone or watch buzzes.'], [0.0496, 0.4739, 0.9496, 0.752, 'One rhythm per hazard, so you know which without looking.', 29]],
      'A sound or a pop-up on the screen. Rejected: a rider cannot look at the phone, and a helmet muffles sound.'],
  ];
  TRACKS[2].nextGroups = [3, 2];
  TRACKS[2].nextHeads = [null, 'Warned before, <em style="font-weight:400">not after</em>'];
  TRACKS[2].nextNotes = [null, 'Warned before, not after. Reported hazards on your route reach you before you reach them. Walking: a short spoken warning in your earphones. On a two-wheeler: the phone or watch buzzes in a rhythm, one per kind of hazard, so the rider keeps eyes on the road.'];
  TRACKS[2].nextHead = 'Help from the people <em style="font-weight:400">already there</em>';
  TRACKS[2].nextNote = 'Help from the people already there. Verified responders nearby are alerted in widening rings, alongside 112, so help can arrive before the emergency services.';

  /* ---------------- lay out the three rows ---------------- */
  const ROW0 = 12200, ROWGAP = 1400, steps = [];
  TRACKS.forEach((t, r) => {
    const y = ROW0 + r * ROWGAP;
    let x = 0;
    const put = (fn, w) => { const sc = fn(t, x, y); x += sc.offsetWidth + 300; return sc; };
    put(problem);
    steps.push({ t: `Problem ${t.n}: ${t.short}`, els: [`${t.key}-problem`], n: `The problem, in the case study's words, and the evidence behind it.` });
    if (t.saw) { put(saw); steps.push({ t: 'People fix it themselves, but don\'t report it', els: [`${t.key}-saw`], n: 'From the empathy map: the fruit seller places stones near a hole, the guard gives first aid, the tea-stall vendor notices hazards but stays out of reporting. Care exists; the channel does not.' }); }
    if (t.butterfly) {
      put(butterfly);
      steps.push({ t: 'If nobody reports it', els: [`${t.key}-butterfly`], reveal: 1, n: 'One broken light. Neglect persists, fear may increase, fewer people use the space, and a crime opportunity opens: possible, not inevitable.' });
      steps.push({ t: 'When it is reported, and heard back', els: [`${t.key}-butterfly`], reveal: 2, n: 'The same light, reported: routed to the right service, repaired, and the person who reported it hears back. Visible care supports confidence.' });
    }
    put(decisions);
    steps.push({ t: `Problem ${t.n}: design decisions`, els: [`${t.key}-decisions`], n: `What I decided, what I deliberately avoided, and what is still to validate. DRAFT: the "avoided" items for this problem are my framing from the case study; confirm or replace them.` });
    put(flow);
    steps.push({ t: `Problem ${t.n}: the user flow`, els: [`${t.key}-flow`], n: 'The flow from the case study. Trace one path out loud.' });
    if (window.DEPTH) DEPTH.before(t, section).forEach(([fn, st]) => { put(fn); steps.push(st); });
    const total = t.screens.length;
    for (let g = 0, k = 0; k < total; g++, k += 2) {   // two screens per step, each pair on its own, so nothing else shows
      const sc = screens(t, x, y, k, Math.min(total, k + 2), g); x += sc.offsetWidth + 300;
      steps.push({ t: `Problem ${t.n}: the screens (${k + 1}–${Math.min(total, k + 2)} of ${total + (t.next ? t.next.length : 0)})`, els: [sc.id], n: 'Walk through these screens in order; each one appears as you talk.' });
      if (t.screens.slice(k, k + 2).some(it => it[0] === 'app/safety-mark-start'))   // the gesture itself, from the case study
        steps.push({ t: 'Marking an area: hold, then drag', els: ['mark-drag'], n: 'The marking gesture, as in the case study. 1: enter marking mode deliberately. 2: hold, and the longer you hold the more serious it is, yellow to orange to red. 3: drag out to cover how far the concern extends.' });
    }
    if (t.storyboard) {
      steps.push({ t: 'Her walk, with Sajag', els: ['storyboard'], sub: [0, 0, 1, .56], n: 'Panels 1 to 3. A broken streetlight makes the walk unsafe. She opens Safety, checks the map, confirms the location and shares a poor-lighting warning.' });
      steps.push({ t: 'Her walk, continued', els: ['storyboard'], sub: [0, .48, 1, 1], n: 'Panels 4 to 6. She submits and tracks the report, takes a better route while others see the alert, and later hears the light is working.' });
    }
    if (t.next) {   // the rest of the problem's screens
      const nt = t.next.length;
      for (let g = 0, k = 0, m = 0; k < nt; g++, k = m) { m = t.nextGroups ? Math.min(nt, k + t.nextGroups[g]) : (nt - k === 3 ? nt : Math.min(nt, k + 2));
        const S = t.screens.length;
        const sc = screens(t, x, y, S + k, S + m, 'next-' + g, [...t.screens, ...t.next],
          [`Problem ${t.n} · the screens`, (t.nextHeads && t.nextHeads[g]) || t.nextHead]);
        x += sc.offsetWidth + 300;
        steps.push({ t: `Problem ${t.n}: the screens (${S + k + 1}–${S + m} of ${S + nt})`, els: [sc.id], n: (t.nextNotes && t.nextNotes[g]) || t.nextNote });
      }
      if (t.key === 't3') steps.push({ t: 'Nearby Help: the radial call', els: ['next-help'], n: 'How it works: nearby verified people are alerted in widening rings, alongside 112. One accepts; the rest stand down.' });
    }
    if (window.DEPTH) DEPTH.after(t, section).forEach(([fn, st]) => { put(fn); steps.push(st); });
  });
  window.trackSteps = () => steps;
})();
