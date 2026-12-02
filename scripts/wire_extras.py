p = 'index.html'
h = open(p, encoding='utf-8').read()


def after(title, block):
    global h
    i = h.index("  {t:'" + title + "'")
    j = h.index('\n', i) + 1
    h = h[:j] + block + h[j:]


def before(title, block):
    global h
    i = h.index("  {t:'" + title + "'")
    h = h[:i] + block + h[i:]


a = '<script src="js/tracks.js"></script>'
assert h.count(a) == 1
h = h.replace(a, a + '\n<script src="js/extras.js"></script>')

after('How I researched it', """  {t:'The interviews', els:['interviews'], n:'We went to the street: metro platforms, bus stops, shopfronts. 24 people, 7 of them stationary stakeholders such as guards, vendors and drivers who see the same street every day.'},
  {t:'What they think and say', els:['empathy'], sub:[0,0,1,.5], n:'Think: reporting may not be worth the effort; I know when this street becomes risky. Says: authorities take too long to respond; the street used to be dark.'},
  {t:'What they feel and do', els:['empathy'], sub:[0,.48,1,1], n:'Feel: frustrated by slow responses, concerned for others. Do: place stones near a hole, give first aid, notice hazards but avoid reporting.'},
""")
after('Recognised risk. Unreported places.', """  {t:'What feels unsafe, ranked', els:['ranking'], n:'People ranked what makes a street feel unsafe. Narrow streets and stray dogs ranked first most often. People recognise unsafe conditions, but the concerns stay unreported.'},
""")
before('The journey now: a student', """  {t:'Nine stakeholders', els:['stakeholders'], n:'Nine people from the research, each with different needs, and each with a story that ended unreported. We follow three of them closely.'},
""")
after('Every journey ends the same way', """  {t:'And many more like these', els:['journeys-all'], n:'All nine journeys from the case study. Different people, different streets, the same ending: nobody reports it.'},
""")
before('The paths I could have taken', """  {t:'Sketching the ideas', els:['sketches'], n:'Before any screen, the ideas were sketched by hand: severity colours, the marking gesture, map markers, early app flows.'},
""")
before('Less uncertainty. More confidence to report.', """  {t:'Then, and now', els:['then-now'], n:'The same everyday moments, before and after: a broken road, a garbage heap, a confusing route, a dark street. Then: frustration. Now: one place to report, plan and get help.'},
""")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
