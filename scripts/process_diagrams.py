"""Move the information-design map out of the story and into the design process: after the
Double Diamond overview, one original diagram per step, shown briefly, one by one."""
import re

p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
b = s.index("  /* ---- AI in the process")
new = r"""  /* ---- the process in diagrams: one original diagram per step, briefly ---- */
  const PD = [
    ['pd-explore', '1.1 Explore', 'What already exists', 'Apps and sites for reporting city problems, each covering one slice.', 'images/site/audit-apps.jpg'],
    ['pd-mapping', '1.2 Mapping', 'Vicious loops in the system', 'Waste, blind spots, distrust and unsafe streets feed each other; reporting breaks the loop.', 'images/site/sys-loops.jpg'],
    ['pd-sense', '1.3 Sense making', 'What feels unsafe, ranked', 'Interview findings grouped and ranked: recognised risks, unreported places.', 'images/site/ranking.svg'],
    ['pd-frame', '2.1 Frame', 'Empathy mapping', 'What people think, say, feel and do on these streets.', 'images/site/empathy.svg'],
    ['pd-ideate', '3.1 Ideate', 'Ideas by hand', 'Mark an unsafe area, pin a voice note, one ticket for the trip.', 'images/site/sketch-map.jpg'],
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

"""
s = s[:b] + new + s[b:]
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()
# drop the map from the story, and its scene
h = re.sub(r"  \{t:'How Sajag works', els:\['flows'\][^\n]*\n", '', h)
h = re.sub(r'  <!-- How Sajag works: the case-study information design map \(17\) -->\n  <section class="scene imgscene" id="flows"[^\n]*</section>\n', '', h)
assert "id=\"flows\"" not in h and "els:['flows']" not in h
# after the process overview, the diagrams one by one
a = "  {t:'How I used AI, and where I did not'"
assert h.count(a) == 1
steps = [
    ('pd-explore', '1.1 Explore', 'Secondary research: what already exists, and why each covers one slice.'),
    ('pd-mapping', '1.2 Mapping', 'The vicious loops: this is where I navigated the problem, and where reporting breaks the loop.'),
    ('pd-sense', '1.3 Sense making', 'The interviews, grouped and ranked.'),
    ('pd-frame', '2.1 Frame', 'Empathy mapping: think, say, feel, do.'),
    ('pd-ideate', '3.1 Ideate', 'The first hand sketches.'),
    ('pd-structure', '3.2 Structure', 'The information design: one home, connected paths.'),
    ('pd-design', '3.3 Design', 'Task flows before screens.'),
]
ins = ''.join(f"  {{t:'Design process {st}', els:['{i}'], n:'{n}'}},\n" for i, st, n in steps)
h = h.replace(a, ins + a)
open(p, 'w', encoding='utf-8').write(h)
print('ok')
