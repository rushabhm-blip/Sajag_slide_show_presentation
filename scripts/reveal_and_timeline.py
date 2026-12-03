"""1) 'Why I chose this one': the three reasons appear one by one, each with its two clippings.
2) The progress bar becomes a timeline: hover to see a slide, click or drag to go there,
   and chapter dots that name the key points and jump to them."""
p = 'index.html'
h = open(p, encoding='utf-8').read()


def rep(a, b, n=1):
    global h
    assert h.count(a) == n, (h.count(a), a[:80])
    h = h.replace(a, b)


# ---- 1) decision: one reason at a time ----
for k, li in enumerate(['<li><b>Problems live at the overlaps.</b>', '<li><b>No reply, no next report.</b>', '<li><b>The last mile is part of the trip.</b>']):
    rep('      ' + li, '      ' + li.replace('<li>', f'<li class="rv" data-r="{k + 1}">'))
for k, img in enumerate(['clip-swargate', 'clip-pothole', 'clip-pit', 'clip-dark-road', 'clip-last-mile', 'clip-moshi']):
    rep(f'<div class="fix"><img src="images/{img}.jpg"', f'<div class="fix rv" data-r="{k // 2 + 1}"><img src="images/{img}.jpg"')
rep("  .fix{text-align:left}",
    "  .fix{text-align:left}\n"
    "  /* one reason at a time: each rises in, then its two clippings follow */\n"
    "  #decision .rv{transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}\n"
    "  #decision .rv.on{transform:none}\n"
    "  #decision .fix.rv.on{transition-delay:.25s}\n"
    "  #decision .fixes .fix.rv.on:nth-child(even){transition-delay:.45s}")
rep("  {t:'Why I chose this one', els:['decision'], n:'Three reasons, then every incident maps to a feature. The board closes the loop.'},",
    "  {t:'Why I chose this one', els:['decision'], reveal:1, n:'First reason: problems live at the overlaps, so the answer sits across them. The parked bus and the pothole: mark an unsafe spot; photo and pin, then follow the fix.'},\n"
    "  {t:'Why I chose this one: no reply, no next report', els:['decision'], reveal:2, n:'Second: when nobody replies, nobody reports again, so every report shows what happens next. The open pit and the dark stretch: many reports raise priority; report dim lights and stay anonymous.'},\n"
    "  {t:'Why I chose this one: the last mile', els:['decision'], reveal:3, n:'Third: the last mile is part of the trip, so one ticket covers it. The walk home and the waste mound: one ticket to the doorstep; City Makers to report and clean up. Every incident now maps to a feature.'},")

# ---- 2) the timeline ----
rep('<div id="progress"></div>\n',
    '<div id="timeline" aria-label="Slides"><div class="rail"><div id="progress"></div></div><div id="tip"></div></div>\n')
rep("  #progress{position:fixed;left:0;bottom:0;height:3px;background:var(--red);transition:width var(--dur) var(--ease);z-index:100}",
    """  /* timeline: hover to see a slide, click or drag to go there; dots mark the chapters */
  #timeline{position:fixed;left:0;right:0;bottom:0;height:20px;z-index:101;cursor:pointer;touch-action:none}
  #timeline .rail{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(15,23,42,.08);transition:height .2s}
  #timeline:hover .rail,#timeline.drag .rail{height:8px}
  #progress{position:absolute;left:0;top:0;bottom:0;background:var(--red);transition:width var(--dur) var(--ease)}
  #timeline.drag #progress{transition:none}
  #timeline .mk{position:absolute;bottom:-3px;width:10px;height:10px;margin-left:-5px;padding:0;border-radius:50%;
    background:#fff;border:2px solid var(--ink);cursor:pointer;transition:transform .15s,bottom .2s,background .15s}
  #timeline:hover .mk,#timeline.drag .mk{bottom:-1px}
  #timeline .mk:hover,#timeline .mk.here{background:#0066ff;border-color:#0066ff;transform:scale(1.35)}
  #tip{position:fixed;bottom:30px;left:0;transform:translateX(-50%);background:#fff;color:var(--ink);font:500 13px/1.35 Inter,sans-serif;
    padding:7px 11px;border-radius:8px;box-shadow:0 8px 24px -6px rgba(16,24,40,.25);border:1px solid var(--faint);
    white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .12s;max-width:420px;overflow:hidden;text-overflow:ellipsis}
  #tip b{display:block;font:700 11px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#0066ff;margin-bottom:2px}
  #timeline:hover #tip,#timeline.drag #tip{opacity:1}""")
# the button bar sits above the timeline
rep("  #bar{position:fixed;left:0;right:0;bottom:0;height:56px;", "  #bar{position:fixed;left:0;right:0;bottom:20px;height:56px;")

rep("/* ================= wire up ================= */",
    r"""/* ================= timeline ================= */
const CHAPTERS=[['The news','Read the news. Look closer.'],['The data','We live in cities. But are we really safe?'],
  ['The problem','Defining the challenge'],['Research','One city, different experiences'],
  ['Systems thinking','The vicious loops: waste accumulation'],['The brief','How might we build confidence?'],
  ['Ideas and options','Ideas & Solutions: the first sketches'],['Problem 01 · Last mile','Problem 01: Last-mile connectivity'],
  ['Problem 02 · Reporting','Problem 02: Reporting without fear'],['Problem 03 · Help, fast','Problem 03: Help, fast'],
  ['Testing','Testing it'],['Design process','How I got here: the design process'],['AI in the process','How I used AI, and where I did not']];
function buildTimeline(){
  const tl=$('#timeline'), tip=$('#tip'), N=STEPS.length;
  const marks=CHAPTERS.map(([lab,t])=>[lab,STEPS.findIndex(s=>s.t===t)]).filter(m=>m[1]>=0);
  marks.forEach(([lab,i])=>{ const m=document.createElement('button'); m.className='mk'; m.style.left=(i/N*100)+'%';
    m.dataset.i=i; m.dataset.label=lab; m.setAttribute('aria-label',lab); tl.appendChild(m); });
  const chapterOf=i=>{ let c=null; marks.forEach(m=>{ if(m[1]<=i) c=m[0]; }); return c; };
  const at=e=>{ const mk=e.target.closest&&e.target.closest('.mk'); if(mk) return +mk.dataset.i;
    return Math.max(0,Math.min(N-1,Math.floor(e.clientX/innerWidth*N))); };
  const show=(i,x)=>{ const c=chapterOf(i); tip.innerHTML=(c?`<b>${c}</b>`:'')+(i+1)+' · '+STEPS[i].t;
    tip.style.left=Math.max(140,Math.min(innerWidth-140,x))+'px'; };
  let drag=false, pick=0;
  tl.addEventListener('pointermove',e=>{ const i=at(e); show(i,e.clientX);
    if(drag){ pick=i; $('#progress').style.width=((i+1)/N*100)+'%'; } });
  tl.addEventListener('pointerdown',e=>{ drag=true; pick=at(e); tl.classList.add('drag'); tl.setPointerCapture(e.pointerId);
    show(pick,e.clientX); $('#progress').style.width=((pick+1)/N*100)+'%'; e.preventDefault(); });
  const end=e=>{ if(!drag) return; drag=false; tl.classList.remove('drag'); go(pick); };
  tl.addEventListener('pointerup',end); tl.addEventListener('pointercancel',end);
}
function markHere(){ document.querySelectorAll('#timeline .mk').forEach(m=>m.classList.toggle('here',
  +m.dataset.i===[...document.querySelectorAll('#timeline .mk')].map(x=>+x.dataset.i).filter(i=>i<=cur).pop())); }

/* ================= wire up ================= */""")
rep("  $('#progress').style.width=((cur+1)/STEPS.length*100)+'%';",
    "  $('#progress').style.width=((cur+1)/STEPS.length*100)+'%'; if(window.markHere) markHere();")
rep("buildDiagrams(); buildRings(); buildStories(); buildClips(); buildVenn(); buildThreads();",
    "buildDiagrams(); buildRings(); buildStories(); buildClips(); buildVenn(); buildThreads(); buildTimeline();")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
