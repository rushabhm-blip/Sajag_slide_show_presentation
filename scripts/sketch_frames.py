import re
src = open('site/12_idea_exploration.svg', encoding='utf-8').read()
root = re.search(r'<svg[^>]*>', src).group(0)


def crop(name, x, y, w, h):
    new = re.sub(r'height="[^"]*"', f'height="{h}"', re.sub(r'width="[^"]*"', f'width="{w}"', root, 1), 1)
    new = re.sub(r'viewBox="[^"]*"', f'viewBox="{x} {y} {w} {h}"', new, 1)
    open(f'images/site/{name}.svg', 'w', encoding='utf-8').write(src.replace(root, new, 1))


crop('ideas-a', 0, 560, 1198, 530)
crop('ideas-b', 0, 1128, 1198, 400)
crop('ideas-c', 0, 1528, 1198, 672)
crop('ideas-d', 0, 1262, 1198, 938)

p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
a = s.index("  /* ---- Ideas & Solutions")
b = s.index("  /* ---- then / now ---- */")
s = s[:a] + r"""  /* ---- Ideas & Solutions: the website's own sketches, workflow and screens, one frame each ---- */
  const FY = 21000;
  const frame4 = (id, x, w, h, label) => { const e = section(id, x, w, h, label); e.style.top = FY + 'px'; return e; };
  sc = frame4('sk-a', 0, 1500, 760, 'Ideas and solutions: sketches');
  html(sc, 0, 0, 1500, `<div style="text-align:center"><div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">04 / Ideation · by hand</div>
    <div style="font:800 66px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-2px">Ideas &amp; <em style="font-weight:400">Solutions</em></div></div>`, 't');
  img(sc, 100, 170, 1300, 'images/site/ideas-a.svg', 'Hand sketches: a city map and the phone ideas');
  sc = frame4('sk-b', 2000, 1500, 501, 'The workflow of the app');
  img(sc, 0, 0, 1500, 'images/site/ideas-b.svg', 'Workflow for the application (safety part)');
  sc = frame4('sk-c', 4000, 1500, 841, 'Unsecure area marker and report an incident');
  img(sc, 0, 0, 1500, 'images/site/ideas-c.svg', 'Unsecure area marker, report an incident, and the transport screens');
  sc = frame4('sk-d', 6000, 700, 1413, 'Transportation screens');
  img(sc, 0, 0, 700, 'images/site/ideas-d.svg', 'Transportation: combined transport, wallet and the QR ticket');

""" + s[b:]
open(p, 'w', encoding='utf-8').write(s)

