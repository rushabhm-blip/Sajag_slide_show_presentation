p = 'index.html'
s = open(p, encoding='utf-8').read()


def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:90], s.count(a))
    s = s.replace(a, b)


# journey: header + three animated persona rows
a = s.index("  <!-- The journey today: persona journeys from the case study -->")
b = s.index("  <!-- Options considered -->", a)
s = s[:a] + """  <!-- The journey today: persona journeys from the case study, rebuilt live in js/diagrams.js -->
  <section class="scene" id="journey">
    <p class="kicker">What is the journey now?</p>
    <h2 class="h-l">Every journey ends the same way: <em>unreported</em></h2>
  </section>
  <section class="scene diag" id="jr-student" style="left:0;top:3380px;width:2050px;height:600px" aria-label="Student journey"></section>
  <section class="scene diag" id="jr-commuter" style="left:0;top:4010px;width:2050px;height:600px" aria-label="Woman commuter journey"></section>
  <section class="scene diag" id="jr-vendor" style="left:0;top:4640px;width:2050px;height:600px" aria-label="Street vendor journey"></section>

""" + s[a:b].split('\n')[0][:0] + s[b:]
rep("  #journey{left:0;top:3150px;width:2000px;height:1060px}", "  #journey{left:0;top:3150px;width:2050px;height:190px}")

# live vicious loops, left of the loops map image
rep('<section class="scene imgscene" id="sys-loops"',
    '<section class="scene diag" id="sys-loops-live" style="left:-2400px;top:9200px;width:2000px;height:900px" aria-label="The vicious loops"></section>\n  <section class="scene imgscene" id="sys-loops"')

# steps
rep("  {t:'The vicious loops', els:['sys-loops'], sub:[0,0,1,.5], n:",
    "  {t:'The vicious loops', els:['sys-loops-live'], n:")
rep("  {t:'The journey now', els:['journey'], n:'Three journeys from my research. Each ends with the problem unreported.'},",
    """  {t:'The journey now: a student', els:['journey','jr-student'], n:'Six moments from my research. Watch where the path ends: she stops using the lane, and the stretch stays unreported.'},
  {t:'The journey now: a woman commuter', els:['jr-commuter'], n:'Crowded bus, staring, nobody helps. She gets off early into an unfamiliar last mile, and decides not to report.'},
  {t:'The journey now: a street vendor', els:['jr-vendor'], n:'Not every journey is about safety. The vendor needs space to earn, the wheelchair user needs space to move, and nobody can say where to go.'},
  {t:'Every journey ends the same way', els:['journey','jr-student','jr-commuter','jr-vendor'], n:'Three different people, three different problems, one ending: unreported.'},""")

open(p, 'w', encoding='utf-8').write(s)
print('ok')
