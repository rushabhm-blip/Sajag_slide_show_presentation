"""Redesign pass: use the case-study diagrams directly, restyle Venn/threads/core, new step order."""
import re
p = 'index.html'
s = open(p, encoding='utf-8').read()


def rep(a, b, count=1):
    global s
    n = s.count(a)
    assert n == count, ('expected %d, found %d' % (count, n), a[:90])
    s = s.replace(a, b)


def cut(start, end, new):
    global s
    a = s.index(start)
    b = s.index(end, a)
    s = s[:a] + new + s[b:]


# ---------- CSS ----------
rep("  #problem{left:1900px;top:0;width:1600px;height:900px;display:flex;flex-direction:column;justify-content:center}\n",
    "  #problem{left:1900px;top:0;width:1797px;height:930px}\n")
rep("""  #threads path{fill:none;stroke:var(--blue);stroke-width:3;opacity:0;transition:opacity .4s}
  #threads circle{fill:var(--blue);opacity:0;transition:opacity .4s}
  body.show-threads #threads path, body.show-threads #threads circle{opacity:.85}
  body.show-threads #threads path{animation:draw 2.2s var(--ease) forwards}
  @keyframes draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}""",
"""  #threads path{fill:none;stroke-width:3.5;stroke-linecap:round;stroke-dasharray:1 11;opacity:0;transition:opacity .7s}
  #threads circle{opacity:0;transition:opacity .7s}
  body.show-threads #threads path, body.show-threads #threads circle{opacity:1}""")
rep("""  #core{left:4600px;top:1500px;width:1700px;height:1050px;display:flex;flex-direction:column;justify-content:center}
  #core ol{font-family:var(--serif);font-size:48px;line-height:1.3;padding-left:60px;margin:0 0 50px}
  #core .big{font-family:var(--hand);font-size:84px;line-height:1.05;color:var(--red)}""",
"""  #core{left:4600px;top:1550px;width:1800px;height:900px;display:flex;flex-direction:column;justify-content:center}
  #core h2{font-family:var(--display);font-size:92px;font-weight:700;letter-spacing:-3px;line-height:1.02;margin:0 0 60px;max-width:1500px}
  .hmw{display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
  .hmw div{border:1px solid var(--faint);border-radius:22px;padding:30px 32px;box-shadow:var(--shadow);font-size:28px;line-height:1.35;font-family:var(--display);font-weight:600}
  .hmw i{display:flex;width:52px;height:52px;border-radius:50%;background:var(--pink);align-items:center;justify-content:center;font-style:normal;font-size:20px;font-weight:700;margin-bottom:18px}

  /* headings in the case-study pattern: bold word + light italic word */
  .h-l em,#core h2 em,.band h2 em{font-style:italic;font-weight:400}

  /* scenes that are a single diagram from the case study */
  .imgscene img{display:block;width:100%;height:100%;object-fit:contain}""")

# ---------- Problem statement -> case-study "Defining the challenge" diagram ----------
cut("  <!-- 2. Problem statement (from the board sketch) -->", "  <!-- 3. Are we really safe? -->", """  <!-- 2. Problem statement: the case study's "Defining the challenge" diagram -->
  <section class="scene imgscene" id="problem"><img src="images/site/challenge.jpg" alt="Defining the challenge: what, why, how"></section>

  <!-- Opening: everyday compromises (case study 04) -->
  <section class="scene imgscene" id="ev-city" style="left:0;top:-2900px;width:1797px;height:800px"><img src="images/site/everyday-city.jpg" alt="A city is experienced through everyday moments"></section>
  <section class="scene imgscene" id="ev-comp" style="left:2100px;top:-3150px;width:1797px;height:1180px"><img src="images/site/everyday-compromises.jpg" alt="An ordinary day, familiar compromises"></section>
  <section class="scene imgscene" id="ev-normal" style="left:4200px;top:-3050px;width:1797px;height:1040px"><img src="images/site/everyday-normal.jpg" alt="When did that become normal?"></section>

  <!-- System thinking (case study 10) -->
  <section class="scene imgscene" id="sys-loops" style="left:0;top:9200px;width:1382px;height:1875px"><img src="images/site/sys-loops.jpg" alt="The vicious loops"></section>
  <section class="scene imgscene" id="sys-iceberg" style="left:1700px;top:9200px;width:1382px;height:910px"><img src="images/site/sys-iceberg.jpg" alt="Iceberg model"></section>
  <section class="scene imgscene" id="sys-leverage" style="left:1700px;top:10300px;width:1382px;height:735px"><img src="images/site/sys-leverage.jpg" alt="Leverage points"></section>
  <section class="scene imgscene" id="sys-intervene" style="left:3400px;top:9200px;width:1382px;height:1004px"><img src="images/site/sys-intervene.jpg" alt="Where does Sajag intervene"></section>
  <section class="scene imgscene" id="brief" style="left:5100px;top:9200px;width:1797px;height:1697px"><img src="images/site/design-brief.jpg" alt="Design brief"></section>

  <!-- With Sajag: the case-study storyboard (16) -->
  <section class="scene imgscene" id="storyboard" style="left:5400px;top:6700px;width:1797px;height:2060px"><img src="images/site/ux-storyboard.jpg" alt="User experience storyboard: reporting a broken streetlight"></section>

""")

# ---------- Core questions ----------
cut("  <!-- 9. Core questions -->", "  </section>", """  <!-- 9. Core questions -->
  <section class="scene" id="core">
    <p class="kicker">What are we solving?</p>
    <h2>How might we build <em>confidence</em> in the citizens?</h2>
    <div class="hmw">
      <div><i>01</i>How can we improve last-mile connectivity?</div>
      <div><i>02</i>How might we report real-world problems, without hesitation or fear?</div>
      <div><i>03</i>How might we support accident victims, fast?</div>
    </div>
""")

# ---------- User flows -> information design map ----------
cut("  <!-- User flows (from the case study journeys 20, 21, 23) -->", "  <!-- App screens -->", """  <!-- How Sajag works: the case-study information design map (17) -->
  <section class="scene imgscene" id="flows" style="left:0;top:6700px;width:1797px;height:1980px"><img src="images/site/info-design.jpg" alt="Information design: user flow of Sajag"></section>

""")

# ---------- story strips: drop story A (replaced by the storyboard) ----------
rep("""  <section class="scene strip" id="sa-before" style="left:0;top:4700px"></section>
  <section class="scene strip after" id="sa-after" style="left:0;top:5500px"></section>
""", "")
a = s.index("  'sa-before': {")
b = s.index("  'sb-before': {")
s = s[:a] + s[b:]
rep("body.dim-before #sa-before, body.dim-before #sb-before{", "body.dim-before #sb-before{")

# ---------- headings with the bold + italic pattern ----------
rep('<h2 class="h-l">The paths I could have taken</h2>', '<h2 class="h-l">The paths I could <em>have taken</em></h2>')
rep('<h2 class="h-l">One companion, built around confidence</h2>', '<h2 class="h-l">One companion, built around <em>confidence</em></h2>')
rep('<h2 class="h-l">Every journey ends the same way: unreported</h2>', '<h2 class="h-l">Every journey ends the same way: <em>unreported</em></h2>')
rep('<h2 class="h-l">What the citizen actually sees</h2>', '<h2 class="h-l">What the citizen <em>actually sees</em></h2>')
rep('<h2 class="h-l">From questions to design decisions</h2>', '<h2 class="h-l">From questions to <em>design decisions</em></h2>')

# ---------- Venn + threads in the case study's line style ----------
a = s.index("function buildVenn(){")
b = s.index("/* ================= before / after stories")
s = s[:a] + r"""const DOT = { swargate:'#d6409f', pothole:'#f5a524', pit:'#22a06b', dark:'#3e63dd', lastmile:'#12a594', moshi:'#e5484d' };
function buildVenn(){
  const svg=$('#vennSvg');
  for(const k of ['T','C','S']){
    const c=VC[k];
    el('circle',{cx:c.x,cy:c.y,r:c.r,fill:'rgba(15,23,42,.015)',stroke:'#0f172a','stroke-width':2},svg);
  }
  const F='Plus Jakarta Sans,Inter,sans-serif';
  txt(svg,VC.T.x,VC.T.y-VC.r_label,'',{});
  txt(svg,VC.T.x+60,VC.T.y-170,'Transportation',{'font-size':46,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  txt(svg,VC.C.x-110,VC.C.y+30,'Civic amenities',{'font-size':46,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  txt(svg,VC.S.x+120,VC.S.y+150,'Safety',{'font-size':46,'font-family':F,'font-weight':700,'text-anchor':'middle'});
}
function buildThreads(){
  const svg=$('#threads'), vx=$('#venn').offsetLeft, vy=$('#venn').offsetTop;
  const used={};
  INCIDENTS.forEach((it,i)=>{
    const r=REGION[it.region], n=(used[it.region]=(used[it.region]||0)+1), col=DOT[it.id]||'#0f172a';
    const ex=vx+r.x+(n-1)*30, ey=vy+r.y+(n-1)*26;
    const sx=pile.offsetLeft+it.x+330, sy=pile.offsetTop+it.y+120;
    const p=el('path',{d:`M${sx},${sy} C${sx+380},${sy-120} ${ex-420},${ey+80} ${ex},${ey}`,stroke:col},svg);
    p.style.transitionDelay=(i*0.18)+'s';
    const c1=el('circle',{cx:ex,cy:ey,r:13,fill:col},svg), c2=el('circle',{cx:sx,cy:sy,r:8,fill:col},svg);
    c1.style.transitionDelay=c2.style.transitionDelay=(i*0.18)+'s';
  });
}

""" + s[b:]

# ---------- new step order ----------
a = s.index("const STEPS=[")
b = s.index("];", a) + 2
s = s[:a] + r"""const STEPS=[
  {t:'Sajag', els:['title'], n:'Open with the question, not the app. This is the story of how I found the problem, the paths I could have taken, and why I chose this one.'},
  {t:'A city is experienced through everyday moments', els:['ev-city'], n:'The streets we walk on, the transport we depend on, the public spaces we share.'},
  {t:'An ordinary day, familiar compromises', els:['ev-comp'], n:'You see a pothole, get frustrated, move on. You wait for a bus, you are late again. You see garbage piling up, you walk past.'},
  {t:'When did that become normal?', els:['ev-normal'], n:'"What can I do?" turned into "That is just how it is." That is where Sajag comes in.'},
  {t:'Defining the challenge', els:['problem'], n:'What: people navigate disconnected systems. Why: information and access are spread across providers. How: connect mobility, public services, safety and civic participation.'},
  {t:'One city, different experiences', els:['people'], n:'The people from my research. Start with one: the traveller. Late shifts, outskirts, no last mile. Then the official on the other side who has to respond fast.'},
  {t:'How I researched it', els:['research'], n:'Five phases, kept short. 24 people interviewed, 7 stationary stakeholders like guards and vendors, 18 had felt unsafe.'},
  {t:'Recognised risk. Unreported places.', els:['insight'], n:'The key finding: 0 of 23 had reported the spot. People notice, but nobody reports. That is the gap Sajag works on.'},
  {t:'Are we really safe?', els:['safe'], n:'Pause. Ask the room. Then: what does the record say?'},
  {t:'Crimes against women, 2020–2024', els:['data1'], n:'Registered cases from NCRB. Bengaluru +74%, Chennai +90%, Mumbai +39%, Delhi +37%. Registered, not all incidents.'},
  {t:'The gap in the record', els:['data2'], n:'Deaths due to negligence of civic bodies: almost nothing in the record, against hundreds of road deaths. My reading: they are rarely registered under that head.'},
  {t:'It is already in the news', els:['pile'], n:'Real incidents, reconstructed as clippings, each credited. Click any clipping to open it.'},
  ...INCIDENTS.map(it=>({t:it.title+' · '+it.when, els:['clip-'+it.id,'detail-'+it.id], clip:it.id,
     n:`${it.title}. Facts only from the source (${it.src}). Then what I noticed, and what was missing. It belongs at ${it.tag}.`})),
  {t:'Every incident pulls a thread', els:['pile','venn'], cls:'show-threads', n:'Each incident pulls a thread. None of them lands on safety alone.'},
  {t:'Safety does not stand alone', els:['venn'], cls:'show-threads', n:'Safety goes hand in hand with transportation and civic amenities. The incidents cluster at the overlaps.'},
  {t:'What we find at the overlaps', els:['venn','plists'], cls:'show-threads show-lists', n:'Last mile, infrastructure, accidents; broken streetlights, accident-prone areas, garbage, spots that become an adda.'},
  {t:'The vicious loops', els:['sys-loops'], n:'Data blind spots, reporting distrust, unsafe streets, traffic congestion, waste accumulation: each one feeds the next.'},
  {t:'Beneath the events', els:['sys-iceberg'], n:'Events we see, patterns that repeat, structures that sustain them, and mental models: "nothing will change", "someone else\'s responsibility".'},
  {t:'Where a small change helps', els:['sys-leverage'], n:'Leverage points, from parameters to intent: reliable transport, safer spaces, proactive assessment, verified solutions, shared ownership.'},
  {t:'Where Sajag intervenes', els:['sys-intervene'], n:'Sajag sits between people and the city: connect, coordinate, inform. Mobility, civic departments, safety, payments and governance stay with their owners.'},
  {t:'How might we build confidence?', els:['core'], n:'Three how-might-we questions, one core idea: confidence.'},
  {t:'Design brief', els:['brief'], n:'For residents, commuters and visitors: an inclusive companion, enabling informed travel and safer public spaces.'},
  {t:'The journey now', els:['journey'], n:'Three journeys from my research. Each ends with the problem unreported.'},
  {t:'Reporting, today', els:['sb-before'], n:'A resident notices an open pit. He does not know whom to tell, so nobody does.'},
  {t:'The paths I could have taken', els:['options'], n:'Three paths. DRAFT: confirm these are the options you actually weighed.'},
  {t:'The choice', els:['options'], cls:'show-choice', n:'Why C: the problems live at the overlaps. A and B both leave the citizen to stitch the city together.'},
  {t:'Why I chose this one', els:['decision'], n:'Three reasons, then every incident maps to a feature. The board closes the loop.'},
  {t:'How Sajag works', els:['flows'], n:'One home, connected paths: transit, safety, amenities, city pass, City Makers, voice, parking, profile, and the silent shortcut.'},
  {t:'What the citizen sees', els:['screens'], n:'The screens behind those flows.'},
  {t:'Her walk, with Sajag', els:['storyboard'], n:'A broken streetlight makes the walk unsafe. She checks the map, shares a poor-lighting warning, submits and tracks the report, takes a better route while others see the alert, and later gets the update that the light works.'},
  {t:'Reporting, with Sajag', els:['sb-before','sb-after'], cls:'dim-before', n:'Same pit, new ending: photo and pin, duplicates, the ward crew assigned, a barricade, and an update for everyone who reported it.'},
  {t:'The destination', els:['demo'], n:'The live prototype. Show one flow. Needs internet.'},
  {t:'Testing it', els:['testing'], n:'User testing turned questions into decisions.'},
  {t:'Edge cases', els:['edges'], n:'Seven answered in the case study; two open questions.'},
  {t:'Less uncertainty. More confidence to report.', els:['closing'], n:'Close on confidence. Thank you.'},
];""" + s[b:]

open(p, 'w', encoding='utf-8').write(s)
print('redesign ok')
