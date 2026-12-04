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
    { key: 't1', moment: 'On the way home', n: '01', col: C.teal, short: 'Getting home safely', char: 'char-commuter', charH: 430,
      hmw: 'How might we make sure <em>nobody walks the last stretch home alone?</em>',
      ev: [
        ['After 9 PM', '12 of 18 who felt unsafe: it was after 9 PM.', ''],
        ['Gets off early', 'Leaving feels safer, but the last mile is unfamiliar.', ''],
        ['The last stretch', 'The bus stops on the main road; home is a dim walk away.', ''],
      ],
      decided: [
        ['Ask the people from your bus', 'Co-passengers who got off at the same stop.'],
        ['Women-only by default', 'Unless she changes it herself.'],
        ['A verified auto when it is too far', 'Shared, with the number sent to a contact.'],
      ],
      avoided: [
        ['Location shared with family only', 'They are far away when it matters.'],
        ['Any stranger nearby', 'Unverified, so it feels less safe, not more.'],
      ],
      validate: [['Would she ask someone from her bus', 'to walk with her, at 11 PM?']],
      flowDef: { name: 'Getting home', title: 'Getting home, <em style="font-weight:400">not alone</em>', sub: 'Off the bus → ask → walk or share → home, seen by a contact',
        nodes: [['off',165,330,'Off the bus','Home · Walk with me','s'], ['dist',455,330,'How far?','walk, or too far','q'],
          ['ask',745,330,'Ask your bus','Co-passengers, same stop'], ['accept',1035,330,'Someone accepts','You see who said yes'],
          ['walk',1325,330,'Walk together','Live · contact can follow'], ['home',1615,330,'Home','Both confirm','e'],
          ['nobody',745,570,'No one free','Regulars, or a trusted contact'],
          ['share',455,810,'Share an auto','Women from your bus'], ['stand',745,810,'Verified stand','Permit checked · number sent'],
          ['ride',1035,810,'Ride together','Nearest drop first'], ['home2',1325,810,'Home','Each rider confirms','e']],
        edges: [['off','dist'],['dist','ask'],['ask','accept'],['accept','walk'],['walk','home'],['ask','nobody','no one','R'],
          ['dist','share','too far','R'],['share','stand'],['stand','ride'],['ride','home2']] },
      screens: [["app/home-safe", 585, 1266, "Getting home is on the home screen", [[0.04, 0.105, 0.96, 0.47, "Tonight’s way home, before she needs it."]], "A ticket and a route planner first. Getting there was never the hard part; getting home safely was."], ["app/next-walk-ask", 585, 1266, "Got off the bus? Ask who is going your way", [[0.02, 0.3, 0.98, 0.48, "Same bus only. Women only, by default."]], "Any stranger nearby. The shared bus is what makes it trustworthy."], ["app/next-walk-accepted", 585, 1266, "A co-passenger accepts", [[0.03, 0.345, 0.97, 0.54, "Only people who got off at her stop."]], null], ["app/next-walk-live", 585, 1266, "Walk together, live, until home", [[0.04, 0.085, 0.96, 0.3, "Live, with the distance left."]], null]] },
    { key: 't2', moment: 'After it happens', n: '02', col: C.blue, short: 'Reporting without fear', char: 'char-student', charH: 520,
      hmw: 'How might we report real-world problems, <em>without hesitation or fear?</em>',
      ev: [
        ['0 / 23', 'had reported the unsafe spot.', ''],
        ['54 vs 2,385', 'civic-negligence cases vs pothole deaths, India 2024.', 'NCRB 2024 · MoRTH'],
        ['Afraid to report', 'of being identified, or not taken seriously.', ''],
        ['11 / 18', 'said the light worked, but dim: nobody reports that.', ''],
      ],
      butterfly: true, storyboard: true,
      decided: [
        ['Make reporting clearer', 'Category, pin, duplicate check.'],
        ['Build trust through transparency', 'See who receives it, before sending.'],
        ['Make progress visible', 'Received → assigned → updates.'],
        ['Explain the issue once', 'Photo, pin and category say it all.'],
      ],
      avoided: [
        ['A free-text complaint box', 'It has to be explained again.'],
        ['Reports that vanish', 'No status means no next report.'],
      ],
      validate: [['"Work completed" or "citizen verified":', 'which one closes a report?']],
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
      screens: [["app/report-home", 585, 1266, "Report: what is it?", [[0.03, 0.38, 0.97, 0.655, "The common issues, one tap away."]], "A free-text box: every report explained from scratch."], ["app/report-form", 585, 1266, "The photo does the explaining", [[0.03, 0.17, 0.97, 0.37, "Category read from the photo; faces blurred."]], null], ["app/report-tracking", 585, 1266, "A timeline she can follow", [[0.03, 0.085, 0.97, 0.37, "Reported → assigned → crew today."]], "\"Complaint registered\", then silence. People stop reporting."], ["app/report-feed", 585, 1266, "Neighbours back a report", [[0.03, 0.21, 0.97, 0.385, "A +1 instead of a new report."]], null]] },
    { key: 't3', moment: 'In the moment', n: '03', col: C.red, short: 'Help, fast', char: 'char-vendor', charH: 470,
      hmw: 'How might we get help to someone fast, <em>whatever the emergency?</em>',
      ev: [
        ['First aid', 'from the guard, before formal help arrives.', ''],
        ['A shop', 'where the student, followed home, waited and called a friend.', ''],
        ['18 / 24', 'had felt unsafe, or wanted to leave a place.', ''],
      ],
      decided: [
        ['Separate two intentions', 'Urgent help and a concern differ.'],
        ['Help is one tap away', '112 or a contact, from Safety.'],
        ['Mark an unsafe area', 'Hold for severity, drag for area.'],
        ['Context makes it specific', 'Type, date and time.'],
      ],
      avoided: [
        ['One button for everything', 'An emergency is not a worry.'],
        ['Gesture-only controls', 'Visible controls sit alongside.'],
      ],
      validate: [['Silent shortcut:', 'can an app read the power button?']],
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
      screens: [["app/safety-map", 585, 1266, "Alerts nearby, SOS always in reach", [[0.72, 0.012, 0.975, 0.075, "SOS, always top-right."]], null], ["app/safety-mark-start", 585, 1266, "Mark a spot: touch and drag", [[0.29, 0.2, 0.71, 0.255, "Drag a circle over the area."]], "Gesture only. Now a visible button sits beside it."], ["app/safety-mark-form", 585, 1266, "What happened, in one tap", [[0.04, 0.545, 0.96, 0.715, "Six answers, a note is optional."]], null], ["safety-shortcut", 630, 680, "Proposed: silent shortcut", [], null], ["screen-safety-saved", 440, 855, "Proposed: location saved, report later", [], null]] },
  ];

  /* scenario clip: how she uses the feature, with the real prototype screens beside it (clip: prompts/scenario-videos.md) */
  const SCN = {
    t1: { video: "videos/walk-with-me.mp4", poster: "videos/walk-with-me.jpg", title: "Getting home together: how she uses it",
      kicker: "Moment 01 · getting home together", head: "She is not <em style=\"font-weight:400\">walking alone</em>",
      note: "The real prototype screens. The clip shows the design intent, not tested use; the other riders are simulated.",
      speaker: "One short clip, one continuous shot, with the real prototype beside it. She is uneasy after getting off the bus, asks who is going her way, someone from her bus says yes, and she relaxes. Design intent, not tested use.",
      beats: [ [0, "app/next-walk-ask", "Got off the bus, uneasy", "She asks who from her bus is going her way. Only people on her bus, only women if she prefers."],
               [3.4, "app/next-walk-accepted", "Someone says yes", "Asha, from the same bus, accepts. She can see who said yes before she walks."],
               [5.8, "app/next-walk-live", "Walking together, live", "The walk is live with the distance left, and her emergency contact can follow it."] ] },
    t2: { video: "videos/report-and-follow.mp4", poster: "videos/report-and-follow.jpg", title: "Reporting and following: how she uses it",
      kicker: "Moment 03 · report, then follow it", head: "She reports it, <em style=\"font-weight:400\">and hears back</em>",
      note: "The real prototype screens. The clip shows the design intent, not tested use; the city side of the ticket is simulated.",
      speaker: "One short clip with the real prototype beside it. She notices the dead streetlight, reports it with a photo and a pinned location, gets a ticket with a visible timeline, and sees neighbours supporting it. The relief at the end is the design intent, not tested use.",
      beats: [ [0, "app/report-form", "She reports it", "A category, a photo and a pinned location. No form to fill in free text."],
               [3.6, "app/report-tracking", "A ticket she can follow", "A ticket ID and a timeline: reported, acknowledged, crew dispatched."],
               [5.8, "app/report-feed", "Neighbours see it too", "Others in the area see the report and can support it, so one problem is one ticket."] ] },
    t3: { video: "videos/nearby-help.mp4", poster: "videos/nearby-help.jpg", title: "Nearby Help: how she uses it",
      kicker: "Moment 02 · help, fast", head: "Help is <em style=\"font-weight:400\">close by</em>",
      note: "The real prototype screens. The clip shows the design intent, not tested use; the responders are simulated until Sajag has a server.",
      speaker: "One short clip with the real prototype beside it. She is alone and afraid, taps Alert people nearby next to Call 112, the alert widens in rings, and a verified responder accepts. The relief at the end is the design intent, not tested use; responders are simulated in the prototype.",
      beats: [ [0, "app/next-help-entry", "She alerts people nearby", "Next to Call 112, never instead of it. Verified responders within 1 km."],
               [3.4, "app/next-help-rings", "The alert widens in rings", "100 m, then 300 m, then 1 km, and 112 stays one tap away."],
               [5.8, "app/next-help-accepted", "A responder accepts", "Someone verified is on the way and the rest stand down. Her exact location goes only to the person who accepts."] ] },
    t2_garbage: { video: "videos/report-garbage.mp4", poster: "videos/report-garbage.jpg", title: "Seeing garbage: report it in a photo",
      kicker: "Moment 03 · report, then follow it", head: "A photo, a pin, <em style=\"font-weight:400\">and it is reported</em>",
      speaker: "One short clip with the prototype beside it. She sees a garbage pile, takes a photo, the report is drafted with her location, and she follows it afterwards. Design intent, not tested use.",
      beats: [ [0, "app/report-form", "She takes a photo", "A category, a photo and a pinned location are the report. Nothing to type."],
               [3.6, "app/report-tracking", "It is sent, with a ticket", "The report goes to the city with its location and a ticket ID."],
               [5.8, "app/report-feed", "Neighbours see it too", "Others in the area can see and support it, so one problem is one ticket."] ] },
    t3_mark: { video: "videos/mark-spot.mp4", poster: "videos/mark-spot.jpg", title: "Mark the spot: how she uses it",
      kicker: "Moment 02 · help, fast", head: "Mark the spot, <em style=\"font-weight:400\">so others know</em>",
      speaker: "One short clip with the real prototype beside it. On a street that feels unsafe she opens the safety map, marks the area with a gesture and saves it with a time, so others see it. Design intent, not tested use.",
      beats: [ [0, "app/safety-map", "She checks the safety map", "Nearby alerts on the map. Emergency, always top-right."],
               [3.2, "app/safety-mark-start", "She marks the area", "Touch and drag a circle to cover the area."],
               [5.6, "app/safety-mark-form", "A specific, dated report", "Type, date and time, so it is a specific report and not an undated marker."] ] },
    t3_accident: { video: "videos/accident-help.mp4", poster: "videos/accident-help.jpg", title: "An accident: help in seconds",
      kicker: "Moment 02 · help, fast", head: "Someone is hurt, <em style=\"font-weight:400\">help is nearby</em>",
      speaker: "One short clip with the real prototype beside it. A bystander sees an accident and taps Alert people nearby; the alert widens in rings and a verified responder accepts. Design intent, not tested use; responders are simulated in the prototype.",
      beats: [ [0, "app/next-help-entry", "He taps Alert people nearby", "Next to Call 112, never instead of it. Verified responders within 1 km."],
               [3.4, "app/next-help-rings", "The alert widens", "100 m, then 300 m, then 1 km, and 112 stays one tap away."],
               [5.8, "app/next-help-accepted", "A responder accepts", "Someone verified is on the way and the rest stand down."] ] },
    t3_fall: { video: "videos/fall-check.mp4", poster: "videos/fall-check.jpg", title: "A fall: the phone asks first",
      kicker: "Moment 02 · help, fast", head: "She falls, <em style=\"font-weight:400\">the phone asks if she is okay</em>",
      speaker: "One short clip with the real prototype beside it. She slips on a broken kerb and her phone lands out of reach. A hard impact and then stillness: the phone asks if she is okay. One tap cancels; if she cannot answer in 60 seconds, Nearby Help starts on its own. Design intent, not tested use.",
      beats: [ [0, "app/next-fall-check-60", "The phone felt a hard fall", "A hard impact, then stillness: are you okay? 60 seconds to answer."],
               [4.6, "app/next-help-rings", "She taps Get help now", "Nearby Help widens in rings, with 112 alongside. Had she not answered, it would start on its own."],
               [6.6, "app/next-help-accepted", "Someone is on the way", "A verified responder accepts. A dropped phone alone never sends anything."] ] },
    t3_snatch: { video: ["videos/snatch-1.mp4", "videos/snatch-2.mp4", "videos/snatch-3.mp4"], cuts: [6, 8, 4], poster: "videos/snatch.jpg", title: "Her phone is snatched: a stranger lends one",
      kicker: "Moment 02 · help, fast", head: "Her phone is gone, <em style=\"font-weight:400\">a stranger's phone helps</em>",
      note: "The real prototype screens. The clip shows the design intent, not tested use; the station, card ID and IMEI lookup are simulated.",
      speaker: "One short clip with the prototype beside it. A man walking behind her grabs her phone and runs. She asks a man at the bus stop for help; he starts stranger mode, so only a call, 112 or a police card work, and hands her his phone. She raises a police card with the place, the time and her number; the IMEI comes from her own account. It goes to the nearest station, and he gets his phone back with nothing saved. Design intent, not tested use.",
      beats: [ [0, "app/lend-start", "Her phone is snatched", "A stranger nearby opens Lend my phone. Nothing on his phone is shared."],
               [6, "app/lend-stranger", "He lends his phone", "Stranger mode: a call, 112 or a police card. Apps locked, notifications silent."],
               [10.5, "app/lend-card", "She raises a police card", "Place, time and her number; the IMEI comes from her account."],
               [14.8, "app/lend-sent", "Sent to the nearest station", "Her contacts are warned. He gets his phone back, nothing saved."] ] },
    t2_pothole: { video: ["videos/pothole-1.mp4", "videos/pothole-2.mp4", "videos/pothole-3.mp4"], cuts: [6.5, 6.5, 6], poster: "videos/pothole-1.jpg", title: "A pothole: many vehicles, one tap",
      kicker: "Moment 03 · reporting without fear", head: "Many vehicles feel it, <em style=\"font-weight:400\">one tap confirms it</em>",
      speaker: "Three short clips with the real prototype beside them. An auto and a car bounce over the same pothole. Then she rides over it too, eyes on the road: her phone feels the jolt and says nothing while she rides. Only when she is home does it ask: was there a pothole here? It shows the other vehicles that felt it today. She taps yes, and her report joins theirs. Design intent, not tested use; the other vehicles are simulated.",
      beats: [ [0, "app/next-pothole-many2", "Vehicle after vehicle jolts", "Each phone that feels a jolt at the same spot adds to one signal. One jolt alone sends nothing."],
               [6.5, "app/next-pothole-many2", "She rides over it too", "Her phone feels the jolt and stays quiet. She is riding."],
               [13.5, "app/next-pothole-many2", "At home, she is asked", "Was there a pothole here? Yes, speed bump, or not sure."],
               [16, "app/next-pothole-joined", "One tap, and it joins the rest", "Her yes joins the reports from the other vehicles. +10 green points."] ] } };
  const scnOf = t => Object.keys(SCN).filter(k => k === t.key || k.startsWith(t.key + "_"));
  function scenario(t, x, y, id) {
    id = id || t.key; const S = SCN[id], sc = section(id + "-scn", x, y, 1800, 960, "How she uses it");
    title(sc, S.kicker, S.head);
    html(sc, 60, 190, 1040, `<div style="width:1040px;height:585px;border-radius:22px;overflow:hidden;border:2px solid #e2e8f0;background:#fff;position:relative">
      <video class="scn-video" muted playsinline preload="none" poster="${S.poster}" src="${[].concat(S.video)[0]}" style="width:100%;height:100%;object-fit:cover;display:block"></video></div>`, "t pop", .2);
    html(sc, 60, 800, 1040, `<div class="scn-steps" style="display:flex;gap:14px">${S.beats.map(([, , h, p], i) => `<div class="scn-step" data-i="${i}" style="flex:1;border-top:4px solid #e2e8f0;padding-top:10px;opacity:.45;transition:all .4s">
      <b title="${p}" style="font:800 24px/1.25 Plus Jakarta Sans,sans-serif;color:${INK}">${i + 1} · ${h}</b></div>`).join("")}</div>`, "t pop", .5);
    html(sc, 1230, 150, 420, `<div class="scn-phone" style="width:400px;height:866px;position:relative;border:8px solid #0f172a;border-radius:44px;overflow:hidden;box-sizing:border-box;background:#fff">${S.beats.map(([, img], i) =>
      `<img data-i="${i}" src="images/${img}.jpg?v=4" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:${i ? 0 : 1};transition:opacity .5s">`).join("")}</div>`, "t pop", .35);
    const v = sc.querySelector("video"), set = i => sc.querySelectorAll("[data-i]").forEach(e => {
      const on = +e.dataset.i === i; if (e.tagName === "IMG") e.style.opacity = on ? 1 : 0; else { e.style.opacity = on ? 1 : .45; e.style.borderTopColor = on ? t.col : "#e2e8f0"; } });
    // S.video may be a list of clips played one after another; beat times count across the whole list
    // S.cuts trims each clip to its first n seconds
    const list = [].concat(S.video), cuts = S.cuts || list.map(() => 8), from = cuts.map((_, k) => cuts.slice(0, k).reduce((a, b) => a + b, 0)); let part = 0;
    const load = k => { part = k; v.src = list[k]; v.play().catch(() => {}); };
    const next = () => { if (part < list.length - 1) load(part + 1); else v.pause(); };
    if (list.length > 1) { v.addEventListener("ended", next);
      v.addEventListener("timeupdate", () => { if (S.cuts && v.currentTime >= cuts[part]) next(); });
      v.restart = () => { if (part) load(0); else { v.currentTime = 0; v.play().catch(() => {}); } }; }
    const sync = () => { const now = from[part] + v.currentTime; let i = 0; S.beats.forEach(([at], k) => { if (now >= at) i = k; }); set(i); };
    v.addEventListener("timeupdate", sync); v.addEventListener("seeked", sync); v.addEventListener("error", () => v.style.display = "none"); set(0);
    return sc;
  }

  /* ---------------- scene builders ---------------- */
  function problem(t, x, y) {
    const sc = section(`${t.key}-problem`, x, y, 1800, 960, `Moment ${t.n}`);
    html(sc, 60, 40, 600, `<span class="pnum" style="box-shadow:inset 0 0 0 2px ${t.col}">Moment ${t.n} of 03 · ${t.moment}</span>`, 't');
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

  // Each choice beside the option it beat, so the decision reads as a fork, not a list.
  const PAIRS = {
    t1: [[['Ask the people from your bus', 'They got off at your stop'], ['Any stranger nearby', 'Unverified, so less safe']],
         [['Someone walks with you', 'Live, and a contact can follow'], ['Location sent to family', 'They are far away when it matters']],
         [['Women-only by default', 'Unless she changes it'], null]],
    t2: [[['Explain it once', 'Photo, pin and category say it'], ['A free-text box', 'Explained again, every time']],
         [['Progress you can see', 'Received → assigned → fixed'], ['Reports that vanish', 'No status, no next report']],
         [['See who receives it', 'Before you send'], null]],
    t3: [[['Two intentions, two buttons', 'Help now is not a worry'], ['One button for everything', 'Different next steps, one door']],
         [['Mark an area by hand', 'Hold for how bad, drag for how far'], ['Gesture only', 'Nobody finds what they cannot see']],
         [['Help is one tap away', '112 or a contact, from Safety'], null]],
  };
  // what can go wrong, one per row, facing the decision that answers it
  const RISKS = {
    t1: [['Alone on the last stretch', 'A dim walk after the bus, late at night'], ['Nobody knows she got home', 'Family is far away when it matters'], ['The wrong person offers', 'Walking with a stranger can feel worse']],
    t2: [['Reporting takes too long', 'The same story, typed out every time'], ['The report vanishes', 'No reply, so no next report'], ['Afraid to report', 'Of being identified, or ignored']],
    t3: [['Panic, and the wrong button', 'A worry and an emergency need different help'], ['The danger stays unknown', 'The next person walks into the same spot'], ['Help is too far away', 'Formal help takes time; a guard was first']],
  };
  function decisions(t, x, y) {
    const sc = section(`${t.key}-decisions`, x, y, 1800, 1000, `Decisions for problem ${t.n}`);
    html(sc, 60, 30, 1700, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:${RED};margin-bottom:12px">Moment ${t.n} of 03 · ${t.moment}</div>
      <div style="font:700 54px/1.08 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px;max-width:1500px">${t.hmw}</div>`, 't');
    const TOP = 250, E = RISKS[t.key], RH0 = 190;
    // left: what can go wrong, row by row against the decisions on the right
    html(sc, 60, TOP, 480, `<div style="font:700 16px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:${RED};border-bottom:2px solid ${INK};padding-bottom:12px">What can go wrong</div>`, 't pop', .1);
    E.forEach(([p, cap], i) => html(sc, 60, TOP + 50 + i * RH0, 480, `<div style="height:${RH0}px;box-sizing:border-box;border-bottom:1.5px solid #e2e8f0;display:flex;align-items:center;gap:18px">
      <span style="flex:none;width:44px;height:44px;border-radius:50%;background:#fdecec;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg></span>
      <div><div style="font:800 28px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px;color:${RED}">${p}</div>
      <div style="font:500 18px/1.35 Inter,sans-serif;color:${MUTED};margin-top:6px">${cap}</div></div></div>`, 't pop', .2 + i * .1));
    // right: what I decided, and what it beat
    const P = PAIRS[t.key], X = 640, W = 1100, RH = 190;
    html(sc, X, TOP, W, `<div style="display:flex;justify-content:space-between;font:700 16px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;border-bottom:2px solid ${INK};padding-bottom:12px"><span style="color:${GREEN}">What I decided</span><span style="color:#94a3b8">Instead of</span></div>`, 't pop', .1);
    P.forEach(([c, v], i) => html(sc, X, TOP + 50 + i * RH, W, `<div style="height:${RH}px;box-sizing:border-box;border-bottom:1.5px solid #e2e8f0;display:flex;align-items:center;gap:26px">
      <span style="flex:none;width:58px;height:58px;border-radius:50%;background:${GREEN};color:#fff;display:flex;align-items:center;justify-content:center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
      <div style="flex:1"><div style="font:800 34px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.6px;color:${INK}">${c[0]}</div><div style="font:500 20px/1.35 Inter,sans-serif;color:${MUTED};margin-top:6px">${c[1]}</div></div>
      ${v ? `<div style="flex:none;width:330px;text-align:right"><div style="font:600 21px/1.25 Inter,sans-serif;color:#94a3b8;text-decoration:line-through;text-decoration-color:${RED};text-decoration-thickness:2px">${v[0]}</div><div style="font:500 16px/1.35 Inter,sans-serif;color:#94a3b8;margin-top:4px">${v[1]}</div></div>` : '<div style="flex:none;width:330px"></div>'}</div>`, 't pop', .4 + i * .3));
    const [q1, q2] = t.validate[0];
    html(sc, 60, 935, 1680, `<div style="display:flex;align-items:center;gap:16px"><span style="flex:none;width:40px;height:40px;border-radius:50%;border:2.5px solid ${AMBER};color:${AMBER};font:800 21px/36px 'Plus Jakarta Sans',sans-serif;text-align:center;box-sizing:border-box">?</span>
      <span style="font:700 15px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${AMBER};flex:none">Still to test</span><span style="font:600 23px/1.3 'Plus Jakarta Sans',sans-serif;color:${INK}">${q1} ${q2}</span></div>`, 't pop', 1.4);
    return sc;
  }

  function flow(t, x, y) {
    const F = t.flowDef, sc = section(`${t.key}-flow`, x, y, 1800, 1000, `${F.name} user flow`);
    title(sc, `Moment ${t.n} · user flow`, F.title);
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
    const sc = section(`${t.key}-screens-${gid}`, x, y, W, 1240, `Screens for moment ${t.n}`);
    title(sc, head ? head[0] : `Moment ${t.n} · the screens`, head ? head[1] : 'How it works, <em style="font-weight:400">step by step</em>', 60, 30, W - 120);
    const s = base(sc); s.style.zIndex = 5; s.style.pointerEvents = 'none';
    let cx = 60; sc._items = [];
    items.forEach(({ img, w, h, cap, zooms, alt }, k) => {
      const d = .3 + (k % 2) * .6, top = TOP + (H - h) / 2;
      sc._items.push([cx, cx + span({ w, zooms })]);
      const app = img.startsWith('app/'), src = app ? `images/${img}.jpg?v=4` : `images/site/${img}.jpg`;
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
        html(sc, zx, zy, ZW, `<div style="font:700 22px/1.3 'Plus Jakarta Sans',sans-serif;color:${INK}">${c.note}</div>`, 't pop', nd);
        const cy0 = zy + 52;
        html(sc, zx, cy0, c.cw, `<div style="width:${c.cw}px;height:${c.ch}px;overflow:hidden;${c.rad ? `border-radius:${c.rad.toFixed(1)}px` : `border-radius:14px;background:#fff`};box-shadow:0 12px 24px -6px rgba(16,24,40,.18)">
            <img src="images/${img.replace('app/', 'app/hi/')}.jpg?v=4" alt="" style="display:block;width:${big}px;margin-left:${-c.x0 * big}px;margin-top:${-c.y0 * big * HI.h / HI.w}px;max-width:none"></div>`, 't pop', nd + .1);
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
          <div style="font:700 14px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:${RED};margin-bottom:6px">Instead of</div>
          <div style="font:18px/1.4 Inter,sans-serif;color:#334155">${alt}</div></div>`, 't pop', d + 1.4);
      if (k < items.length - 1) html(sc, cx + span({ w, zooms }) + gap / 2 - 30, TOP + H / 2 - 40, 60, '→', 'arr pop', d + .3);
      cx += span({ w, zooms }) + gap;
    });
    return sc;
  }

  /* ---------------- more screens per problem, captured from the running prototype ---------------- */
  TRACKS[0].next = [
    ['app/next-ride-start', 585, 1266, 'Too far to walk? Share an auto', [[0.03, 0.3, 0.98, 0.48, 'Women only. Area shown, never the address.']],
      'An auto alone, via a ride app. The shared bus is the trust.'],
    ['app/next-ride-matched', 585, 1266, 'A group, in drop order, fare split', [[0.03, 0.34, 0.97, 0.6, 'Nearest drop first; each pays her share.']], null],
    ['app/next-ride-riding', 585, 1266, 'Together until everyone is home', [[0.03, 0.31, 0.97, 0.57, 'Each rider confirms she is home.']], null],
    ['app/next-regulars-suggest', 585, 1266, 'Same bus, same stop: your regulars', [[0.04, 0.085, 0.96, 0.39, 'The same women, most nights.']],
      'New strangers every night. Trust grows with the same faces.'],
    ['app/next-regulars-group', 585, 1266, 'Tonight: who is on the bus', [[0.03, 0.385, 0.97, 0.6, 'Who from the group is on board.']], null],
    ['app/next-auto-stand', 585, 1266, 'A verified auto stand at the stop', [[0.03, 0.455, 0.97, 0.715, 'Permits checked, rated by women at night.']], null],
  ];
  TRACKS[0].nextGroups = [3, 3];
  TRACKS[0].nextHeads = ['Getting home together · <em style="font-weight:400">share an auto</em>', 'Getting home together · <em style="font-weight:400">regulars and verified autos</em>'];
  TRACKS[0].nextNotes = ['When home is too far to walk, women who got off the same bus share one auto. Nearest drop first; each pays the driver for the distance she rides. The auto number goes to an emergency contact, a detour alerts everyone, and each rider confirms she is home.', 'People you know, and autos you can trust. Sajag notices the same women getting off the same night bus and suggests a standing group; everyone has to say yes. The stand at the stop is verified: permits checked, rated by women riding at night, and offered to women riders first.'];
  TRACKS[0].nextHead = 'Getting home, <em style="font-weight:400">not alone</em>';
  TRACKS[0].nextNote = 'When the walk is too long, or nobody is free, she still is not alone: a shared auto with women from her bus, or her regulars.';
  TRACKS[1].next = [
    ['app/next-still-here', 585, 1266, 'Still here? One tap as you pass', [[0.02, 0.185, 0.98, 0.43, 'Within 30 m: still here, or fixed?']],
      'Asking for new reports: 0 of 23 ever had. Confirming is one tap.'],
    ['app/next-still-confirmed', 585, 1266, 'Confirmed: the report stays alive', [[0.25, 0.258, 0.75, 0.335, 'It stays current, and earns points.']], null],
    ['app/next-pothole-many2', 585, 1266, 'The phone felt the jolt', [[0.03, 0.43, 0.97, 0.815, 'She only confirms, or says speed bump.']], null],
    ['app/next-points', 585, 1266, 'Green points you can spend', [[0.03, 0.09, 0.97, 0.575, 'Spent on the way home.']], null],
    ['app/report-checks', 585, 1266, 'Checked before it goes public', [[0.03, 0.505, 0.97, 0.875, 'Four checks before anyone sees it.']], null],
    ['app/report-held', 585, 1266, 'Unsure? A person checks it', [[0.03, 0.445, 0.97, 0.785, 'Held for a person, never deleted.']],
      'Auto-deleting doubtful reports. One wrong delete ends that person’s reporting.'],
  ];
  TRACKS[1].nextGroups = [4, 2];
  TRACKS[1].nextScn = { 0: 't2_pothole' };   // the vehicles-and-pothole clip plays before the reporting screens
  TRACKS[1].nextHeads = [null, 'Fake reports, <em style="font-weight:400">filtered without silencing anyone</em>'];
  TRACKS[1].nextNotes = [null, 'The worry about a reporting app is fake reports. Before a report goes public, Sajag checks it: is the photo reused, was it taken here today, does it show the category, is it already reported. Anything unclear is held for a person to review and the reporter is told why. Nothing is deleted on its own: a real report wrongly deleted is a voice lost.'];
  TRACKS[1].nextHead = 'Reporting, <em style="font-weight:400">without filing a report</em>';
  TRACKS[1].nextNote = 'Reporting without reporting. A one-tap "Still here?" as you pass, a pothole drafted by the phone\'s motion sensor, and green points you can spend on the way home.';
  TRACKS[2].next = [
    ['app/next-help-entry', 585, 1266, 'Alert people nearby, next to 112', [[0.03, 0.53, 0.5, 0.68, 'Verified people within 1 km.']], null],
    ['app/next-help-rings', 585, 1266, 'The alert widens in rings', [[0.1, 0.07, 0.9, 0.39, 'Rings widen: 100 m, 300 m, 1 km.']],
      'Broadcast to everyone nearby. Verified people only.'],
    ['app/next-help-accepted', 585, 1266, 'One accepts; the rest stand down', [[0.03, 0.5, 0.97, 0.715, 'The first to accept comes; 112 too.']], null],
    ['app/next-headsup-walk', 585, 1266, 'Walking: the hazard, spoken', [[0.04, 0.155, 0.96, 0.365, 'Spoken, before you reach it.']], null],
    ['app/next-headsup-ride', 585, 1266, 'On a two-wheeler: the hazard, felt', [[0.03, 0.415, 0.97, 0.69, 'One rhythm per hazard.']],
      'A pop-up or a sound. Riders cannot look; helmets muffle sound.'],
    ['app/next-fall-check-60', 585, 1266, 'A hard fall: "Are you okay?"', [[0.08, 0.285, 0.92, 0.705, 'No answer in 60 s: help starts.']],
      'Alerting on any drop. Phones fall all the time.'],
    ['app/lend-start', 585, 1266, 'A stranger lends a phone', [[0.03, 0.475, 0.97, 0.715, 'Three things work. Nothing else opens.']],
      'Handing over an unlocked phone. Few would.'],
    ['app/lend-stranger', 585, 1266, 'Stranger mode, on a borrowed phone', [[0.02, 0.235, 0.98, 0.515, 'Call, 112, or a police card.']], null],
    ['app/lend-card', 585, 1266, 'A police card, in a minute', [[0.03, 0.56, 0.97, 0.71, 'Her IMEI, from her account. CEIR blocks it.']], null],
    ['app/lend-sent', 585, 1266, 'Sent, and her contacts warned', [[0.03, 0.29, 0.97, 0.51, 'Contacts warned against scam calls.']], null],
  ];
  TRACKS[2].nextGroups = [3, 3, 2, 2];
  TRACKS[2].nextScn = { 3: 't3_snatch' };   // the snatch clip plays before the police card screens
  TRACKS[2].nextHeads = [null, 'Warned before, <em style="font-weight:400">and asked after</em>', 'Her phone is snatched · <em style="font-weight:400">a stranger lends one</em>', 'Her phone is snatched · <em style="font-weight:400">a police card</em>'];
  TRACKS[2].nextNotes = [null, 'Warned before, not after. Reported hazards on your route reach you before you reach them. Walking: a short spoken warning in your earphones. On a two-wheeler: the phone or watch buzzes in a rhythm, one per kind of hazard, so the rider keeps eyes on the road. After a crash, the person may not be able to reach the phone. A hard impact followed by stillness asks: are you okay? One tap cancels. If nobody answers in 60 seconds, Nearby Help starts on its own, with 112 alongside.', 'When her phone is snatched. A stranger lends a phone in stranger mode: only a call, 112 or a police card work; apps stay locked and notifications go silent, so the owner says yes. Three things work, nothing else opens. In the prototype; not yet tested with people.', 'On the lent phone she raises a police card: the place and time come from that phone, the IMEI from her own account, saved at sign-up. It goes to the nearest station with a request to block the phone through CEIR, and her contacts are warned not to send money to her number. Anyone who saw it can raise the card too.'];
  TRACKS[2].nextHead = 'Help from the people <em style="font-weight:400">already there</em>';
  TRACKS[2].nextNote = 'Help from the people already there. Verified responders nearby are alerted in widening rings, alongside 112, so help can arrive before the emergency services.';

  // Help, fast comes second: the most urgent moment goes before reporting
  TRACKS.splice(1, 2, TRACKS[2], TRACKS[1]);
  TRACKS.forEach((t, i) => { t.n = '0' + (i + 1); });

  /* ---------------- lay out the three rows ---------------- */
  const ROW0 = 12200, ROWGAP = 1400, steps = [];
  /* ---------------- one problem, one app: the three moments and their answers, side by side ---------------- */
  function overview() {
    const sc = section('solve-all', -2400, ROW0, 1800, 1070, 'One problem, one app');
    title(sc, 'How Sajag solves it', 'One app, <em style="font-weight:400">four levels of urgency</em>');
    // four levels of urgency: the worse it is, the faster and closer the help
    const LV = [
      ['1', 'Note it', 'within days', '#64748b', 'Pothole · broken light · stray dogs',
        [['Photo and pin'], ['Checked'], ['Sent to the ward'], ['A neighbour confirms the fix', 1]]],
      ['2', 'Warn others', 'within hours', '#D9921E', 'Open drain · dark stretch',
        [['Mark the spot'], ['"Still here?" keeps it fresh'], ['Heads-up warns people on the way', 1]]],
      ['3', 'Do not go alone', 'right now', '#E0662F', 'The last stretch at night',
        [['Walk with someone from the bus'], ['or share an auto'], ['A contact follows the trip', 1]]],
      ['4', 'Emergency', 'within seconds', RED, null, null],
    ];
    const EM = [
      ['Medical', 'fall · crash · injury', [['The phone asks, 60 s'], ['112'], ['Doctors and first-aiders nearby', 1]]],
      ['Police', 'harassment · snatching · threat', [['SOS'], ['112 · 1091'], ['Guards and police nearby', 1]]],
      ['Someone saw it', 'a snatching nearby', [['Raise a police card'], ['Place · time · her number'], ['Nearest station follows up', 1]]],
    ];
    const ARW = c => `<svg width="34" height="14" viewBox="0 0 34 14" style="flex:none"><path d="M1 7h28M24 2l6 5-6 5" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const chips = (list, c) => `<div style="display:flex;align-items:center;gap:12px;flex-wrap:nowrap">${list.map(([t, last], k) =>
      (k ? ARW('#cbd5e1') : '') + `<span style="flex:none;white-space:nowrap;border-radius:999px;padding:10px 18px;font:600 19px Inter,sans-serif;${last ? `background:${c};color:#fff` : `background:#fff;color:${INK};box-shadow:inset 0 0 0 1.5px #e2e8f0`}">${t}</span>`).join('')}</div>`;

    // the severity rail on the left: grey to red, top to bottom
    html(sc, 60, 238, 14, `<div style="width:12px;height:750px;border-radius:12px;background:linear-gradient(#94a3b8,#D9921E 40%,#E0662F 62%,${RED})"></div>`, 't pop', .15);
    html(sc, 40, 1002, 200, `<div style="font:700 14px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${RED}">More urgent ↓</div>`, 't pop', .15);

    const ROWY = [230, 375, 520, 665];
    LV.forEach(([n, name, when, c, eg, flow], i) => {
      const Y = ROWY[i], d = .3 + i * .2;
      html(sc, 110, Y, 420, `<div style="display:flex;gap:18px;align-items:flex-start">
        <span style="flex:none;width:56px;height:56px;border-radius:50%;background:${c};color:#fff;font:800 24px/56px 'Plus Jakarta Sans',sans-serif;text-align:center">${n}</span>
        <div><div style="font:800 32px/1.1 'Plus Jakarta Sans',sans-serif;letter-spacing:-.4px;color:${INK}">${name}</div>
        <div style="font:700 15px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:${c};margin-top:8px">${when}</div>
        ${eg ? `<div style="font:500 17px/1.35 Inter,sans-serif;color:${MUTED};margin-top:6px">${eg}</div>` : ''}</div></div>`, 't pop', d);
      if (flow) html(sc, 560, Y + 22, 1200, chips(flow, c), 't pop', d + .1);
      if (i < 3) html(sc, 110, Y + 128, 1650, `<div style="height:1px;background:#eef0f3"></div>`, 't pop', d);
    });
    EM.forEach(([kind, eg, flow], k) => {
      const Y = ROWY[3] + 8 + k * 105, d = 1.1 + k * .15;
      html(sc, 560, Y, 1200, `<div style="display:flex;align-items:center;gap:20px">
        <div style="flex:none;width:250px;white-space:nowrap"><div style="font:800 22px 'Plus Jakarta Sans',sans-serif;color:${RED}">${kind}</div><div style="font:500 15px Inter,sans-serif;color:${MUTED};margin-top:2px">${eg}</div></div>
        ${chips(flow, RED)}</div>`, 't pop', d);
    });
    html(sc, 560, ROWY[3] + 323, 1200, `<div style="font:500 17px Inter,sans-serif;color:${MUTED}">In her own emergencies, trusted contacts get the location by SMS.</div>`, 't pop', 1.5);
    return sc;
  }
  overview();
  steps.push({ t: 'One problem, one app', els: ['solve-all'], n: 'How Sajag handles a problem depends on how urgent it is. Level 1, note it: a photo and a pin, checked, sent to the ward, and a neighbour confirms the fix. Level 2, warn others: mark the spot, Still here? keeps it fresh, Heads-up warns people on the way. Level 3, do not go alone: walk with someone from the bus or share an auto, with a contact following. Level 4, emergency, in two kinds. Medical: the phone asks after a fall, then 112 and doctors and first-aiders nearby. Police: SOS, 112 and 1091, and guards and police nearby. And when someone else sees it happen, say a phone snatched nearby, they can raise a police card with the place, time and her number, so the nearest station can follow up faster. In her own emergencies, contacts get the location.' });
  TRACKS.forEach((t, r) => {
    const y = ROW0 + r * ROWGAP;
    let x = 0;
    const put = (fn, w) => { const sc = fn(t, x, y); x += sc.offsetWidth + 300; return sc; };
    // the moment's question and evidence sit on its decisions page (the old opener is not built)
    put(decisions);
    steps.push({ t: `Moment ${t.n}: ${t.short}`, els: [`${t.key}-decisions`], n: `${t.moment}. The question, the evidence behind it, and what I decided: what I chose, and what I chose it instead of. Then the one thing still to test.` });
    if (t.butterfly) {
      put(butterfly);
      steps.push({ t: 'If nobody reports it', els: [`${t.key}-butterfly`], reveal: 1, n: 'One broken light. Neglect persists, fear may increase, fewer people use the space, and a crime opportunity opens: possible, not inevitable.' });
      steps.push({ t: 'When it is reported, and heard back', els: [`${t.key}-butterfly`], reveal: 2, n: 'The same light, reported: routed to the right service, repaired, and the person who reported it hears back. Visible care supports confidence.' });
    }
    put(flow);
    steps.push({ t: `Moment ${t.n}: the user flow`, els: [`${t.key}-flow`], n: 'The flow from the case study. Trace one path out loud.' });
    if (window.DEPTH) DEPTH.before(t, section).forEach(([fn, st]) => { put(fn); steps.push(st); });
    // the clip comes first, so anyone arriving sees the story before the screens
    scnOf(t).filter(id => id === t.key).forEach(id => {   // one video per moment; the others (t2_garbage, t2_pothole, t3_mark, t3_accident, t3_fall) are kept in SCN
 const sc = scenario(t, x, y, id); x += sc.offsetWidth + 300; steps.push({ t: SCN[id].title, els: [id + '-scn'], n: SCN[id].speaker }); });
    const total = t.screens.length;
    const per = total <= 4 ? total : 3;   // up to four screens on a page
    for (let g = 0, k = 0; k < total; g++, k += per) {
      const sc = screens(t, x, y, k, Math.min(total, k + per), g); x += sc.offsetWidth + 300;
      steps.push({ t: `Moment ${t.n}: the screens (${k + 1}–${Math.min(total, k + per)} of ${total + (t.next ? t.next.length : 0)})`, els: [sc.id], n: 'Walk through these screens in order; each one appears as you talk.' });
    }
    if (t.storyboard) {
      steps.push({ t: 'Her walk, with Sajag', els: ['storyboard'], n: 'Six panels. A broken streetlight makes the walk unsafe. She opens Safety, checks the map and shares a poor-lighting warning. She submits and tracks the report, takes a better route while others see the alert, and later hears the light is working.' });
    }
    if (t.next) {   // the rest of the problem's screens
      const nt = t.next.length;
      for (let g = 0, k = 0, m = 0; k < nt; g++, k = m) { m = t.nextGroups ? Math.min(nt, k + t.nextGroups[g]) : (nt - k === 3 ? nt : Math.min(nt, k + 2));
        const S = t.screens.length;
        const sid = t.nextScn && t.nextScn[g];   // a clip for this group plays before its screens
        if (sid) { const ss = scenario(t, x, y, sid); x += ss.offsetWidth + 300; steps.push({ t: SCN[sid].title, els: [sid + '-scn'], n: SCN[sid].speaker }); }
        const sc = screens(t, x, y, S + k, S + m, 'next-' + g, [...t.screens, ...t.next],
          [`Moment ${t.n} · the screens`, (t.nextHeads && t.nextHeads[g]) || t.nextHead]);
        x += sc.offsetWidth + 300;
        steps.push({ t: `Moment ${t.n}: the screens (${S + k + 1}–${S + m} of ${S + nt})`, els: [sc.id], n: (t.nextNotes && t.nextNotes[g]) || t.nextNote });
      }
      if (t.key === 't3') steps.push({ t: 'Nearby Help: the radial call', els: ['next-help'], n: 'How it works: nearby verified people are alerted in widening rings, alongside 112. One accepts; the rest stand down.' });
    }
    if (window.DEPTH) DEPTH.after(t, section).forEach(([fn, st]) => { put(fn); steps.push(st); });
  });
  window.trackSteps = () => steps;
})();
