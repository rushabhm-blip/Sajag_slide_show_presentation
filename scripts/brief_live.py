"""Design brief rebuilt with lines and text (shape of the original), on its own clear area of the board."""
p = 'js/diagrams.js'
s = open(p, encoding='utf-8').read()
a = s.index("  function brief(scene) {")
b = s.index("  /* ---------------- 6. Persona journeys")
new = r"""  function brief(scene) {
    const s = base(scene), k = 1.1, ox = 70, oy = 20;
    const T = d => d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, (m, x, y) => `${ox + x * k},${oy + y * k}`);
    const P = (x, y) => [ox + x * k, oy + y * k];
    html(scene, ox + 175 * k, oy + 20 * k, 700, `<div style="font:800 96px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-3px">Design<br>Brief</div>`, 't');
    // upper strand: For whom → a small loop → To enable → What → off to the right
    path(s, T('M209,290 C240,250 330,240 420,320 C500,390 580,398 650,400 C720,405 725,450 690,478 C670,490 655,488 646,483 C600,450 560,300 600,180 C625,100 660,70 703,66 C800,30 1000,20 1130,90 C1250,150 1300,260 1260,380'), { color: '#555', w: 2.6, dash: '4 5', dur: 3.4, delay: .3 });
    // lower strand: For whom → round the left → Through → off to the right, joining the first
    path(s, T('M209,290 C150,320 120,420 170,480 C230,540 330,538 400,545 C520,560 600,610 630,690 C640,725 650,735 656,733 C720,760 800,730 870,714 C960,700 1020,770 1100,760 C1200,745 1270,640 1275,520 C1280,440 1270,420 1260,380'), { color: '#555', w: 2.6, dash: '4 5', dur: 3.4, delay: .3 });
    const L = (x, y, w, lab, txt, dl) => html(scene, ox + x * k, oy + y * k, w * k,
      `<div style="font:500 19px Inter,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:#111">${lab}</div><div style="font:500 27px/1.3 Inter,sans-serif;color:#111;margin-top:${lab ? 14 : 0}px">${txt}</div>`, 't pop', dl);
    [[209, 290, .3], [703, 66, 1.6], [646, 483, 2.3], [656, 733, 3]].forEach(([x, y, d]) => { const [px, py] = P(x, y); dot(s, px, py, 13, '#000', d); });
    L(205, 306, 190, 'For whom', '<b>Residents, commuters and visitors</b>', .6);
    L(718, 62, 220, 'What', '<b>An inclusive companion</b>', 1.8);
    L(662, 484, 300, 'To enable', '<b>Informed travel choices,</b> accessible city services and safer public spaces', 2.5);
    L(548, 722, 360, 'Through', '<b>Identifying</b> emerging needs. <b>Resolve</b> concerns with verified outcomes. <b>Build</b> participation and shared responsibility', 3.2);
  }

"""
s = s[:a] + new + s[b:]
s = s.replace("    brief: original('brief', 'Design brief'),", "    brief,")
open(p, 'w', encoding='utf-8').write(s)
p = 'index.html'
h = open(p, encoding='utf-8').read()
a = 'id="brief" style="left:5900px;top:9200px;width:1800px;height:1699px"'
assert h.count(a) == 1
h = h.replace(a, 'id="brief" style="left:0;top:19400px;width:1600px;height:1080px"')
open(p, 'w', encoding='utf-8').write(h)
print('ok')
