"""Put the new app features inside the problem they solve, using real captures from the app."""
p = 'js/tracks.js'
s = open(p, encoding='utf-8').read()


def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a))
    s = s.replace(a, b)


rep("  function screens(t, x, y, from = 0, to = t.screens.length, gid = 0) {", "  function screens(t, x, y, from = 0, to = t.screens.length, gid = 0, list, head) {")
rep("    const items = t.screens.slice(from, to).map(", "    const items = (list || t.screens).slice(from, to).map(")
rep("    title(sc, `Problem ${t.n} · the screens`, 'How it works, <em style=\"font-weight:400\">step by step</em>', 60, 30, W - 120);",
    "    title(sc, head ? head[0] : `Problem ${t.n} · the screens`, head ? head[1] : 'How it works, <em style=\"font-weight:400\">step by step</em>', 60, 30, W - 120);")

rep("  /* ---------------- lay out the three rows ---------------- */", r"""  /* ---------------- going further: new in the app, captured from the running prototype ---------------- */
  TRACKS[0].next = [
    ['app/next-walk-ask', 585, 1266, 'Got off the bus? Ask who is going your way', [[0.03, 0.2, 0.97, 0.355, 'One question, only to people who were on your bus. Women only, if you prefer.'], [0.03, 0.36, 0.97, 0.53, 'They see your direction, never your address.']],
      'Matching with any stranger nearby. Rejected: the shared bus ride is what makes the offer trustworthy.'],
    ['app/next-walk-accepted', 585, 1266, 'A co-passenger accepts', [[0.03, 0.235, 0.97, 0.445, 'People accept or decline; you see who said yes.']], null],
    ['app/next-walk-live', 585, 1266, 'Walk together, live, until home', [[0.03, 0.205, 0.97, 0.36, 'A live walk, with the distance left.'], [0.03, 0.37, 0.97, 0.46, 'Your emergency contact can follow it too.']], null],
  ];
  TRACKS[0].nextNote = 'New in the app: the last mile does not have to be walked alone. After the bus, ask co-passengers who got off at the same stop; one accepts and you walk together, shared live.';
  TRACKS[1].next = [
    ['app/next-still-here', 585, 1266, 'Still here? One tap as you pass', [[0.03, 0.26, 0.97, 0.435, 'Within 30 m of a report, the app asks: still here, or fixed?']],
      'Asking people to file new reports. Our interviews found 0 of 23 had reported; confirming takes one tap.'],
    ['app/next-still-confirmed', 585, 1266, 'Confirmed: the report stays alive', [[0.22, 0.255, 0.8, 0.325, 'Every confirmation keeps the report current, and earns points.']], null],
    ['app/next-pothole-draft', 585, 1266, 'Report by driving over it', [[0.03, 0.46, 0.97, 0.71, 'The phone felt the jolt: place and time are already filled in.'], [0.03, 0.78, 0.97, 0.92, 'You only confirm it, or say it was a speed bump.']], null],
    ['app/next-points', 585, 1266, 'Green points you can spend', [[0.03, 0.1, 0.97, 0.26, 'Earned for helping: confirming, reporting, walking someone home.'], [0.03, 0.6, 0.97, 0.91, 'Spent on getting around: parking, metro, bus.']], null],
  ];
  TRACKS[1].nextNote = 'New in the app: reporting without reporting. A one-tap "Still here?" as you pass, a pothole drafted by the phone\'s motion sensor, and green points you can spend on parking and fares.';
  TRACKS[2].next = [
    ['app/next-help-entry', 585, 1266, 'Alert people nearby, next to 112', [[0.03, 0.54, 0.97, 0.645, 'Beside Call 112: alert verified people within 1 km.']], null],
    ['app/next-help-rings', 585, 1266, 'The alert widens in rings', [[0.15, 0.09, 0.85, 0.39, 'Rings widen: 100 m, then 300 m, then 1 km.'], [0.03, 0.495, 0.97, 0.74, 'Who was alerted, but not who they are, until one accepts.']],
      'Broadcasting to everyone nearby. Rejected: verified responders first, identity hidden until someone accepts.'],
    ['app/next-help-accepted', 585, 1266, 'One accepts; the rest stand down', [[0.03, 0.495, 0.97, 0.6, 'The first to accept gets the location and an ETA.'], [0.03, 0.605, 0.97, 0.71, '112 is always called as well.']], null],
  ];
  TRACKS[2].nextNote = 'New in the app: help from the people already there. Verified responders nearby are alerted in widening rings, alongside 112, so help can arrive before the emergency services.';

  /* ---------------- lay out the three rows ---------------- */""")

rep("""      steps.push({ t: 'Her walk, continued', els: ['storyboard'], sub: [0, .48, 1, 1], n: 'Panels 4 to 6. She submits and tracks the report, takes a better route while others see the alert, and later hears the light is working.' });
    }""", """      steps.push({ t: 'Her walk, continued', els: ['storyboard'], sub: [0, .48, 1, 1], n: 'Panels 4 to 6. She submits and tracks the report, takes a better route while others see the alert, and later hears the light is working.' });
    }
    if (t.next) {   // going further: new features built into the app for this problem
      const nt = t.next.length;
      for (let g = 0, k = 0; k < nt; g++, k += 2) {
        const sc = screens(t, x, y, k, Math.min(nt, k + 2), 'next-' + g, t.next,
          [`Problem ${t.n} · going further`, 'New in the app, <em style="font-weight:400">built since the case study</em>']);
        x += sc.offsetWidth + 300;
        steps.push({ t: `Problem ${t.n}: going further (${k + 1}–${Math.min(nt, k + 2)} of ${nt})`, els: [sc.id], n: t.nextNote });
      }
      if (t.key === 't3') steps.push({ t: 'Nearby Help: the radial call', els: ['next-help'], n: 'How it works: nearby verified people are alerted in widening rings, alongside 112. One accepts; the rest stand down.' });
    }""")
open(p, 'w', encoding='utf-8').write(s)

# extras.js: drop the drawn mockup scene (the real screens replace it); keep the radial diagram
p = 'js/extras.js'
e = open(p, encoding='utf-8').read()
a = e.index("  sc = nsec('next', 0, 2100, 1250,")
b = e.index("  /* ---- Nearby Help: the radial call, drawn live ---- */")
e = e[:a] + e[b:]
e = e.replace("nsec('next-help', 2500, 1800, 1040,", "nsec('next-help', 0, 1800, 1040,")
e = e.replace("What's next · Nearby Help", "Problem 03 · going further")
open(p, 'w', encoding='utf-8').write(e)

# index.html: remove the two end-of-deck steps
p = 'index.html'
h = open(p, encoding='utf-8').read()
i = h.index("""  {t:"What's next: five additions",""")
j = h.index("  {t:'Less uncertainty. More confidence to report.'")
h = h[:i] + h[j:]
open(p, 'w', encoding='utf-8').write(h)
print('ok')
