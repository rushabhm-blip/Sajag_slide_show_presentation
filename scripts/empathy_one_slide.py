"""The whole empathy map on one slide, with what I inferred from it written beside it."""
p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
old = """  sc = section('empathy', 2100, 1800, 1803, 'Empathy mapping');
  img(sc, 0, 0, 1800, 'images/site/empathy.svg', 'Empathy mapping: think, says, feel, do');
"""
assert s.count(old) == 1
new = """  sc = section('empathy', 2100, 1800, 1110, 'Empathy mapping, and what I inferred');
  img(sc, 0, 0, 1100, 'images/site/empathy.svg', 'Empathy mapping: think, says, feel, do');
  { const INF = [
      ['Care is there; the channel is not.', 'They put stones by a hole and give first aid, but stay out of reporting.', 'Reporting as quick as the fix they already make.'],
      ['Slow replies end reporting.', '"Authorities take too long"; reporting "may not be worth the effort".', 'Show who receives a report and what happens next.'],
      ['Locals already know the risky spots.', '"I know when this street becomes risky."', 'Let people mark places and confirm them.'],
      ['Risk rises at night.', 'Late-night driving, 2 AM, a street that used to be dark.', 'Night-aware alerts and a safer last mile.'],
      ['The first help is someone nearby.', 'The guard gives first aid before formal help arrives.', 'Reach people close by, alongside 112.'],
    ];
    html(sc, 1180, 110, 620, `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C">What I inferred</div>`, 't pop', .3);
    INF.forEach(([h, why, so], i) => html(sc, 1180, 170 + i * 182, 620,
      `<div style="display:flex;gap:14px;align-items:flex-start">
        <div style="background:#F5BFDF;color:${INK};border-radius:999px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;font:800 16px 'Plus Jakarta Sans',sans-serif">${i + 1}</div>
        <div><div style="font:800 24px/1.2 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</div>
          <div style="font:500 18px/1.4 Inter,sans-serif;color:#53616C;margin-top:5px">${why}</div>
          <div style="font:600 18px/1.35 Inter,sans-serif;color:#0066ff;margin-top:6px">→ ${so}</div></div></div>`, 't pop', .5 + i * .25));
  }
"""
s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()
a = "  {t:'What they think and say', els:['empathy'], sub:[0,0,1,.5],"
i = h.index(a); j = h.index('\n', h.index("  {t:'What they feel and do'", i)) + 1
h = h[:i] + "  {t:'Empathy mapping, and what I inferred', els:['empathy'], n:'The whole map: think, say, feel, do. Beside it, five inferences: care exists but the channel does not; slow replies end reporting; locals know the risky spots; risk rises at night; the first help is someone nearby. Each points to a part of Sajag.'},\n" + h[j:]
open(p, 'w', encoding='utf-8').write(h)
print('ok')
# (the step order list in index.html now names 'Empathy mapping, and what I inferred' in place of the two old steps)
# then: map framed to its content (stray corner marks cropped), inferences column at x 1000, 800 wide
