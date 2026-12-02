"""Show the original case-study SVGs for challenge, leverage, intervene and brief."""
p = 'js/diagrams.js'
s = open(p, encoding='utf-8').read()


def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a))
    s = s.replace(a, b)


rep("  const builders = { problem: challenge, 'sys-iceberg': iceberg, 'sys-leverage': leverage, 'sys-intervene': intervene, brief,",
    """  // the exact diagrams from rushworks.in (vector, cropped from the case-study section SVGs), faded in
  const original = (src, alt) => scene => html(scene, 0, 0, scene.offsetWidth,
    `<img src="images/site/${src}.svg" alt="${alt}" style="width:${scene.offsetWidth}px;display:block">`, 't pop', .15);
  const builders = { problem: original('challenge', 'Defining the challenge: what, why, how'), 'sys-iceberg': iceberg,
    'sys-leverage': original('leverage', 'Leverage points'), 'sys-intervene': original('intervene', 'Where does SAJAG intervene?'),
    brief: original('brief', 'Design brief'),""")
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()


def hrep(a, b):
    global h
    assert h.count(a) == 1, (a[:80], h.count(a))
    h = h.replace(a, b)


hrep('id="problem" style="left:1900px;top:0;width:1800px;height:930px"', 'id="problem" style="left:1900px;top:0;width:1800px;height:932px"')
hrep('id="sys-leverage" style="left:1700px;top:10500px;width:1800px;height:820px"', 'id="sys-leverage" style="left:1700px;top:10500px;width:1800px;height:967px"')
hrep('id="sys-intervene" style="left:3800px;top:9200px;width:1800px;height:1060px"', 'id="sys-intervene" style="left:3800px;top:9200px;width:1800px;height:1308px"')
hrep('id="brief" style="left:5900px;top:9200px;width:1800px;height:1100px"', 'id="brief" style="left:5900px;top:9200px;width:1800px;height:1699px"')
# the original stakeholder map has only the "with Sajag" state
i = h.index("  {t:'Today: people and services, disconnected'")
h = h[:i] + h[h.index('\n', i) + 1:]
hrep("  {t:'Where Sajag intervenes', els:['sys-intervene'], reveal:2, n:", "  {t:'Where Sajag intervenes', els:['sys-intervene'], n:")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
