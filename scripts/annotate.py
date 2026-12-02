"""Annotated screens: callouts on each design detail, and some 'alternative we considered' cards."""
import json
p = 'js/tracks.js'
s = open(p, encoding='utf-8').read()

P = (585, 1266)
# [image, w, h, caption, [[x, y, note] ...] (x, y as fractions of the screen), alternative or None]
DATA = {
 't1': [
  ['app/transit-plan', *P, 'Set where you are going',
   [[.25, .22, 'From fills in from GPS; one tap swaps the two ends'], [.3, .45, 'Frequent places one tap away']], None],
  ['app/transit-route-map', *P, 'The whole route on the map',
   [[.55, .66, 'Both modes on one map, before choosing'], [.25, .84, 'Read Route Aloud, for when you cannot look at the screen']], None],
  ['app/transit-options', *P, 'Metro + feeder on one fare',
   [[.2, .22, 'Walk → metro → feeder shown as one chain'], [.85, .31, 'Time, distance and one fare, side by side'], [.15, .4, 'Crowding, before you board'],
    [.3, .56, 'Every connection: where to board, change and exit'], [.5, .66, 'Buy once, for every leg']],
   'A separate ticket for each mode: metro token, bus pass, auto fare. The last mile becomes a second purchase, at night, at the stop.'],
  ['app/transit-purchase', *P, 'One purchase, from the wallet',
   [[.8, .63, 'Up to six passengers on one ticket'], [.2, .73, 'Paid from the Smart Wallet: no card at the gate']],
   'Pay each operator in its own app. Three logins and three payments for one trip.'],
  ['app/transit-ticket', *P, 'One QR for metro and bus',
   [[.5, .47, 'One QR, scanned at metro turnstiles and bus scanners'], [.5, .74, 'Route and destination stay on the ticket']], None],
  ['app/home', *P, 'The ticket waits on the home screen',
   [[.25, .44, 'City Pass: one pass for city services'], [.3, .76, 'Next departure, line, platform and bay: the ticket becomes directions']], None],
 ],
 't2': [
  ['app/report-home', *P, 'City Makers: report an issue',
   [[.2, .35, 'One clear entry: Report an issue'], [.5, .55, 'The most common issues, one tap away'], [.2, .65, 'See what neighbours already reported']],
   'A single free-text complaint box. Without a category and a location, the report has to be explained again.'],
  ['app/report-form', *P, 'Category, photo and pinned location',
   [[.3, .14, 'Category first: routes it to the right department'], [.2, .31, 'Photos give the crew evidence to act on'],
    [.5, .58, 'Pin the exact spot, or use current location'], [.5, .88, 'Says who receives it: municipal maintenance']], None],
  ['app/report-tracking', *P, 'A ticket ID and a visible timeline',
   [[.2, .05, 'A ticket ID to follow up'], [.35, .18, 'Status badge: Acknowledged'], [.15, .73, 'Reported → acknowledged by the department → crew dispatched']],
   'A one-line "Thank you, your complaint is registered". Nothing comes back after that, and people stop reporting.'],
  ['app/report-feed', *P, 'Neighbours see and support reports',
   [[.3, .16, 'Filter by issue type'], [.2, .32, 'Status and urgency on every card'], [.15, .41, 'Upvote instead of filing a duplicate']], None],
 ],
 't3': [
  ['app/safety-map', *P, 'Nearby alerts on the safety map',
   [[.82, .04, 'Emergency stays top-right, apart from reporting'], [.35, .16, 'Street hazards, personal safety, travel'],
    [.2, .23, 'How many alerts are nearby'], [.75, .63, 'One visible control to mark an area'], [.3, .88, 'Each alert links to its repair status']], None],
  ['app/safety-emergency', *P, 'Emergency: call 112 or a contact',
   [[.5, .55, 'One large action: Call 112'], [.3, .65, 'Saved contacts as the second option'], [.5, .76, 'A clear way back']],
   'One SOS button for everything. Getting urgent help and sharing a concern have different next steps, so they are separate.'],
  ['app/safety-mark-start', *P, 'Mark an unsafe area: touch and drag',
   [[.45, .25, 'Touch and drag a circle to cover the area']],
   'Gesture-only marking. Refined: a visible "Mark unsafe area" button alongside the gesture. Discoverability is still untested.'],
  ['app/safety-mark-form', *P, 'Type, date and time make it specific',
   [[.3, .45, 'Severity and radius come from the circle'], [.3, .53, 'Date and time: a specific report, not an undated marker'],
    [.3, .64, 'What happened, in four categories'], [.5, .77, 'Description is optional: low effort']], None],
  ['safety-shortcut', 630, 680, 'Proposed: silent shortcut', [], None],
  ['screen-safety-saved', 440, 825, 'Proposed: location saved, report later', [], None],
 ],
}

for key, items in DATA.items():
    i = s.index("      screens: [", s.index(f"key: '{key}'"))
    j = s.index("      ]", i) + len("      ]")
    s = s[:i] + "      screens: " + json.dumps(items, ensure_ascii=False) + s[j:]

a = s.index("  function screens(t, x, y) {")
b = s.index("  /* ---------------- lay out the three rows")
s = s[:a] + r"""  function screens(t, x, y) {
    const H = 600, NOTE = 330, gap = 70, TOP = 200;
    const items = t.screens.map(([img, w, h, cap, notes, alt]) => {
      const hh = w / h > 1.2 ? 420 : (h < 500 ? 460 : H);
      return { img, w: Math.round(w * hh / h), h: hh, cap, notes: notes || [], alt };
    });
    const W = items.reduce((a, it) => a + it.w + NOTE, 0) + gap * (items.length - 1) + 120;
    const sc = section(`${t.key}-screens`, x, y, W, 1180, `Screens for problem ${t.n}`);
    title(sc, `Problem ${t.n} · the screens`, 'How it works, <em style="font-weight:400">step by step</em>', 60, 30, W - 120);
    const s = base(sc);
    let cx = 60; sc._items = [];
    items.forEach(({ img, w, h, cap, notes, alt }, k) => {
      const d = .3 + (k % 3) * .5, top = TOP + (H - h) / 2;
      sc._items.push([cx, cx + w + NOTE]);
      const app = img.startsWith('app/'), src = app ? `images/${img}.jpg` : `images/site/${img}.jpg`;
      html(sc, cx, top, w, `<img class="shot${app ? ' appshot' : ''}" src="${src}" alt="${cap}" style="width:${w}px;height:${h}px;object-fit:contain">`, 't pop', d);
      html(sc, cx, TOP + H + 22, w + NOTE - 20, `<div class="cap"><span>${k + 1}</span><div>${cap}</div></div>`, 't pop', d + .1);
      // callouts: a dot on the detail, a dotted leader, the note beside the phone
      let lastY = -1e9;
      notes.forEach(([fx, fy, txt], m) => {
        const px = cx + fx * w, py = top + fy * h, ty = Math.max(py, lastY + 66); lastY = ty;
        const nd = d + .35 + m * .25, tx = cx + w + 26;
        const ln = svgEl('path', { d: `M${px},${py} L${cx + w + 8},${py} L${tx - 6},${ty}`, fill: 'none', stroke: t.col, 'stroke-width': 2, 'stroke-dasharray': '3 5', class: 'pop' }, s);
        ln.style.setProperty('--dl', nd + 's');
        const c = svgEl('circle', { cx: px, cy: py, r: 8, fill: t.col, stroke: '#fff', 'stroke-width': 3, class: 'pop' }, s);
        c.style.setProperty('--dl', nd + 's');
        html(sc, tx, ty - 14, NOTE - 40, `<div style="font:500 19px/1.35 Inter,sans-serif;color:${INK}">${txt}</div>`, 't pop', nd + .05);
      });
      if (alt) html(sc, cx, TOP + H + 95, w + NOTE - 20,
        `<div style="border:1.5px dashed #cbd5e1;border-radius:16px;padding:14px 18px;background:#f8fafc">
          <div style="font:700 14px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:${RED};margin-bottom:6px">Alternative we considered</div>
          <div style="font:18px/1.4 Inter,sans-serif;color:#334155">${alt}</div></div>`, 't pop', d + 1.2);
      if (k < items.length - 1) html(sc, cx + w + NOTE - 8, TOP + H / 2 - 40, 60, '→', 'arr pop', d + .3);
      cx += w + NOTE + gap;
    });
    return sc;
  }

""" + s[b:]
open(p, 'w', encoding='utf-8').write(s)
print('ok')
