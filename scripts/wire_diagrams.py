p = 'index.html'
s = open(p, encoding='utf-8').read()


def rep(a, b, count=1):
    global s
    n = s.count(a)
    assert n == count, ('expected %d found %d' % (count, n), a[:100])
    s = s.replace(a, b)


# 1. empty diagram scenes instead of images
rep('<section class="scene imgscene" id="problem"><img src="images/site/challenge.jpg" alt="Defining the challenge: what, why, how"></section>',
    '<section class="scene diag" id="problem" style="left:1900px;top:0;width:1800px;height:930px" aria-label="Defining the challenge: what, why, how"></section>')
rep('<section class="scene imgscene" id="sys-iceberg" style="left:1700px;top:9200px;width:1382px;height:910px"><img src="images/site/sys-iceberg.jpg" alt="Iceberg model"></section>',
    '<section class="scene diag" id="sys-iceberg" style="left:1700px;top:9200px;width:1800px;height:1060px" aria-label="Iceberg model"></section>')
rep('<section class="scene imgscene" id="sys-leverage" style="left:1700px;top:10300px;width:1382px;height:735px"><img src="images/site/sys-leverage.jpg" alt="Leverage points"></section>',
    '<section class="scene diag" id="sys-leverage" style="left:1700px;top:10500px;width:1800px;height:820px" aria-label="Leverage points"></section>')
rep('<section class="scene imgscene" id="sys-intervene" style="left:3400px;top:9200px;width:1382px;height:1004px"><img src="images/site/sys-intervene.jpg" alt="Where does Sajag intervene"></section>',
    '<section class="scene diag" id="sys-intervene" style="left:3800px;top:9200px;width:1800px;height:1060px" aria-label="Where does Sajag intervene"></section>')
rep('<section class="scene imgscene" id="brief" style="left:5100px;top:9200px;width:1797px;height:1697px"><img src="images/site/design-brief.jpg" alt="Design brief"></section>',
    '<section class="scene diag" id="brief" style="left:5900px;top:9200px;width:1800px;height:1100px" aria-label="Design brief"></section>')
rep('  #problem{left:1900px;top:0;width:1797px;height:930px}\n', '')

# 2. load the diagram module before the board script
rep('<script>\n/* ================= DATA', '<script src="js/diagrams.js"></script>\n<script>\n/* ================= DATA')

# 3. hooks
rep("  setBody(s.cls);\n", "  setBody(s.cls);\n  if(window.onStepChange) onStepChange(s);\n")
rep("  overview=true; setBody('show-threads show-lists show-choice');",
    "  overview=true; setBody('show-threads show-lists show-choice'); if(window.onStepChange) onStepChange(null);")
rep("buildRings(); buildStories();", "buildDiagrams(); buildRings(); buildStories();")

# 4. rings draw themselves
rep("""      <circle cx="90" cy="90" r="${R}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"
        stroke-dasharray="${C*n/d} ${C}" transform="rotate(-90 90 90)"/>""",
    """      <circle class="arc" cx="90" cy="90" r="${R}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"
        stroke-dasharray="${C*n/d} ${C}" style="stroke-dashoffset:${C*n/d};--dl:${i*0.2}s" transform="rotate(-90 90 90)"/>""")
rep("  document.querySelectorAll('.ring').forEach(r=>{", "  document.querySelectorAll('.ring').forEach((r,i)=>{")

# 5. Venn: labels outside the circles + keywords in each region
a = s.index("  const F='Plus Jakarta Sans,Inter,sans-serif';")
b = s.index("}", s.index("txt(svg,VC.S.x+120", a)) + 1
s = s[:a] + r"""  const F='Plus Jakarta Sans,Inter,sans-serif';
  txt(svg,VC.T.x,VC.T.y-VC.T.r-22,'Transportation',{'font-size':46,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  txt(svg,VC.C.x-60,VC.C.y+VC.C.r+62,'Civic amenities',{'font-size':46,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  txt(svg,VC.S.x+80,VC.S.y+VC.S.r+62,'Safety',{'font-size':46,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  // keywords from the board sketch, one set per region
  const KW=[
    [VC.T.x+20, VC.T.y-150, ['Bus timings','Fares, routes']],
    [VC.C.x-95, VC.C.y+60, ['Garbage','Drains','Waterlogging']],
    [VC.S.x+110, VC.S.y+80, ['Harassment','Emergencies','SOS']],
    [REGION.TC.x-10, REGION.TC.y+52, ['Potholes','Road works']],
    [REGION.TS.x+40, REGION.TS.y+58, ['Last mile','Late nights']],
    [REGION.CS.x+5, REGION.CS.y+62, ['Dark streets','Open pits']],
  ];
  KW.forEach(([x,y,words],i)=>{
    const t=el('text',{x,y,'text-anchor':'middle','font-family':'Inter,sans-serif','font-size':25,fill:'#475569',class:'kw','paint-order':'stroke',stroke:'#fff','stroke-width':6},svg);
    t.style.transitionDelay=(0.3+i*0.12)+'s';
    words.forEach((w,k)=>{ const sp=el('tspan',{x,dy:k?30:0},t); sp.textContent=w; });
  });
}""" + s[b:]
rep("  #threads circle{opacity:0;transition:opacity .7s}",
    "  #threads circle{opacity:0;transition:opacity .7s}\n  #vennSvg .kw{opacity:0;transition:opacity .7s}\n  body.show-threads #vennSvg .kw{opacity:1}")

# 6. steps
rep("  {t:'The vicious loops', els:['sys-loops'], n:",
    "  {t:'The vicious loops', els:['sys-loops'], sub:[0,0,1,.5], n:")
rep("""  {t:'Beneath the events', els:['sys-iceberg'], n:'Events we see, patterns that repeat, structures that sustain them, and mental models: "nothing will change", "someone else\\'s responsibility".'},""",
    """  {t:'The vicious loops, mapped', els:['sys-loops'], sub:[0,.45,1,1], n:'Each loop sits on the city map: the same spots keep feeding each other.'},
  {t:'Beneath the events: what we see', els:['sys-iceberg'], reveal:1, n:'Above the waterline: uncollected garbage, delayed buses, unresolved complaints, unsafe streets.'},
  {t:'Beneath the events: patterns', els:['sys-iceberg'], reveal:2, n:'What keeps repeating: waste builds up, reporting declines, car dependence grows, people avoid public spaces.'},
  {t:'Beneath the events: structures', els:['sys-iceberg'], reveal:3, n:'What sustains the patterns: fragmented departments, outdated information, missing status updates, unclear responsibility.'},
  {t:'Beneath the events: mental models', els:['sys-iceberg'], reveal:4, n:'The beliefs underneath: "nothing will change", "no complaints, no problem", "someone else\\'s responsibility". Sajag has to change these, not just the events.'},""")
rep("  {t:'Where Sajag intervenes', els:['sys-intervene'], n:",
    """  {t:'Today: people and services, disconnected', els:['sys-intervene'], reveal:1, n:'Today every need has its own number, office or app, and nothing comes back.'},
  {t:'Where Sajag intervenes', els:['sys-intervene'], reveal:2, n:""")

open(p, 'w', encoding='utf-8').write(s)
print('wired')
