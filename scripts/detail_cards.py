"""Case-study style screens: the phone, plus each design detail pulled out and enlarged beside it with its reason."""
import json
p = 'js/tracks.js'
s = open(p, encoding='utf-8').read()

P = (585, 1266)
# zooms: [x0, y0, x1, y1, note]  (fractions of the screenshot)
DATA = {
 't1': [
  ['app/transit-plan', *P, 'Set where you are going',
   [[.05, .17, .95, .49, 'From fills in from GPS; one tap swaps the two ends. Frequent places are one tap away.']], None],
  ['app/transit-route-map', *P, 'The whole route on the map',
   [[.05, .51, .95, .81, 'Both modes on one map, before choosing a route.'],
    [.04, .82, .45, .865, 'Read Route Aloud: for when you cannot look at the screen.']], None],
  ['app/transit-options', *P, 'Metro + feeder on one fare',
   [[.05, .21, .95, .335, 'Walk → metro → feeder as one chain, with one time and one fare.'],
    [.05, .355, .95, .62, 'Expand a route to check each connection before paying.'],
    [.05, .64, .95, .72, 'Buy once, for every leg, including the last mile.']],
   'A separate ticket for each mode: metro token, bus pass, auto fare. The last mile becomes a second purchase, at night, at the stop.'],
  ['app/transit-purchase', *P, 'One purchase, from the wallet',
   [[.05, .595, .95, .67, 'Everyone travelling together, on one ticket.'],
    [.05, .69, .95, .77, 'Paid from the Smart Wallet: no card or cash at the gate.']],
   'Pay each operator in its own app. Three logins and three payments for one trip.'],
  ['app/transit-ticket', *P, 'One QR for metro and bus',
   [[.2, .36, .8, .65, 'One QR, scanned at metro turnstiles and bus scanners.'],
    [.05, .67, .95, .81, 'Route and destination stay on the ticket.']], None],
  ['app/home', *P, 'The ticket waits on the home screen',
   [[.04, .72, .96, .835, 'Boarding names and times turn the ticket into directions.'],
    [.04, .40, .96, .48, 'City Pass: one pass for city services.']], None],
 ],
 't2': [
  ['app/report-home', *P, 'City Makers: report an issue',
   [[.05, .24, .95, .40, 'One clear entry point to report.'],
    [.05, .43, .95, .585, 'The most common issues, one tap away.'],
    [.05, .61, .95, .69, 'See what neighbours already reported.']],
   'A single free-text complaint box. Without a category and a location, the report has to be explained again.'],
  ['app/report-form', *P, 'Category, photo and pinned location',
   [[.04, .10, .96, .18, 'Category first: it routes the report to the right department.'],
    [.04, .20, .96, .43, 'Photos give the crew evidence to act on.'],
    [.03, .81, .97, .895, 'It says who receives it: municipal maintenance.']], None],
  ['app/report-tracking', *P, 'A ticket ID and a visible timeline',
   [[.04, .10, .96, .20, 'A ticket ID and a status badge to follow.'],
    [.04, .60, .96, .82, 'Reported → acknowledged by the department → crew dispatched.']],
   'A one-line "Thank you, your complaint is registered". Nothing comes back after that, and people stop reporting.'],
  ['app/report-feed', *P, 'Neighbours see and support reports',
   [[.04, .145, .96, .18, 'Filter by issue type.'],
    [.04, .22, .96, .445, 'Status and urgency on every card; upvote instead of a duplicate.']], None],
 ],
 't3': [
  ['app/safety-map', *P, 'Nearby alerts on the safety map',
   [[.66, .02, .97, .06, 'Emergency stays top-right, apart from reporting.'],
    [.54, .61, .97, .655, 'One visible control to mark an area.'],
    [.03, .715, .97, .90, 'Each alert links to its repair status.']], None],
  ['app/safety-emergency', *P, 'Emergency: call 112 or a contact',
   [[.05, .515, .95, .70, 'One large action, Call 112; saved contacts as the second option.']],
   'One SOS button for everything. Getting urgent help and sharing a concern have different next steps, so they are separate.'],
  ['app/safety-mark-start', *P, 'Mark an unsafe area: touch and drag',
   [[.25, .21, .75, .27, 'Touch and drag a circle to cover the area.']],
   'Gesture-only marking. Refined: a visible "Mark unsafe area" button alongside the gesture. Discoverability is still untested.'],
  ['app/safety-mark-form', *P, 'Type, date and time make it specific',
   [[.04, .495, .96, .56, 'Date and time: a specific report, not an undated marker.'],
    [.04, .575, .96, .70, 'What happened, in four categories. Description is optional.']], None],
  ['safety-shortcut', 630, 680, 'Proposed: silent shortcut', [], None],
  ['screen-safety-saved', 440, 825, 'Proposed: location saved, report later', [], None],
 ],
}
for key, items in DATA.items():
    i = s.index("      screens: [", s.index(f"key: '{key}'"))
    j = s.index("\n", i)
    s = s[:i] + "      screens: " + json.dumps(items, ensure_ascii=False) + "," + s[j:] if s[j - 1] != ',' else s[:i] + "      screens: " + json.dumps(items, ensure_ascii=False) + "," + s[j:]

a = s.index("  function screens(t, x, y) {")
b = s.index("  /* ---------------- lay out the three rows")
s = s[:a] + r"""  function screens(t, x, y) {
    // Like the case study: the phone, and each design detail lifted out, enlarged, with the reason above it.
    const H = 600, ZW = 460, ZG = 70, gap = 110, TOP = 200, HI = { w: 1170, h: 2532 };
    const items = t.screens.map(([img, w, h, cap, zooms, alt]) => {
      const hh = w / h > 1.2 ? 420 : (h < 500 ? 460 : H);
      return { img, w: Math.round(w * hh / h), h: hh, cap, zooms: zooms || [], alt };
    });
    const span = it => it.w + (it.zooms.length ? ZG + ZW : 0);
    const W = items.reduce((a, it) => a + span(it), 0) + gap * (items.length - 1) + 120;
    const sc = section(`${t.key}-screens`, x, y, W, 1240, `Screens for problem ${t.n}`);
    title(sc, `Problem ${t.n} · the screens`, 'How it works, <em style="font-weight:400">step by step</em>', 60, 30, W - 120);
    const s = base(sc); s.style.zIndex = 5; s.style.pointerEvents = 'none';
    let cx = 60; sc._items = [];
    items.forEach(({ img, w, h, cap, zooms, alt }, k) => {
      const d = .3 + (k % 2) * .6, top = TOP + (H - h) / 2;
      sc._items.push([cx, cx + span({ w, zooms })]);
      const app = img.startsWith('app/'), src = app ? `images/${img}.jpg` : `images/site/${img}.jpg`;
      html(sc, cx, top, w, `<img class="shot${app ? ' appshot' : ''}" src="${src}" alt="${cap}" style="width:${w}px;height:${h}px;object-fit:contain">`, 't pop', d);
      html(sc, cx - 10, TOP + H + 22, w + 60, `<div class="cap"><span>${k + 1}</span><div>${cap}</div></div>`, 't pop', d + .1);
      // enlarged detail cards, stacked beside the phone
      const zx = cx + w + ZG;
      const cards = zooms.map(([x0, y0, x1, y1, note]) => {
        let cw = ZW, ch = cw * ((y1 - y0) * HI.h) / ((x1 - x0) * HI.w);
        if (ch > 300) { cw = cw * 300 / ch; ch = 300; }
        return { x0, y0, x1, y1, note, cw, ch };
      });
      const total = cards.reduce((a, c) => a + c.ch + 70, 0) - 18;
      let zy = Math.max(TOP - 10, TOP + H / 2 - total / 2);
      cards.forEach((c, m) => {
        const nd = d + .45 + m * .35, big = c.cw / (c.x1 - c.x0);
        html(sc, zx, zy, ZW, `<div style="font:700 19px/1.3 'Plus Jakarta Sans',sans-serif;color:${INK}">${c.note}</div>`, 't pop', nd);
        const cy0 = zy + 52;
        html(sc, zx, cy0, c.cw, `<div style="width:${c.cw}px;height:${c.ch}px;overflow:hidden;border-radius:14px;border:1.5px dashed ${t.col};box-shadow:0 12px 24px -6px rgba(16,24,40,.18);background:#fff">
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
          <div style="font:700 14px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:${RED};margin-bottom:6px">Alternative we considered</div>
          <div style="font:18px/1.4 Inter,sans-serif;color:#334155">${alt}</div></div>`, 't pop', d + 1.4);
      if (k < items.length - 1) html(sc, cx + span({ w, zooms }) + gap / 2 - 30, TOP + H / 2 - 40, 60, '→', 'arr pop', d + .3);
      cx += span({ w, zooms }) + gap;
    });
    return sc;
  }

""" + s[b:]
open(p, 'w', encoding='utf-8').write(s)
print('ok')
