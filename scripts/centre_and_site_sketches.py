"""1) logo on the opening slide  2) the website's own sketch layout instead of the notebook
3) scripts never served stale  4) only the current step is visible  5) frame by real content: equal margins"""
import re
from PIL import Image

# ---- the sketch section exactly as on the website (heading is drawn by the board, so crop below it) ----
src = open('site/12_idea_exploration.svg', encoding='utf-8').read()
root = re.search(r'<svg[^>]*>', src).group(0)
new = re.sub(r'height="[^"]*"', 'height="1791"', re.sub(r'width="[^"]*"', 'width="1198"', root, 1), 1)
new = re.sub(r'viewBox="[^"]*"', 'viewBox="0 502 1198 1791"', new, 1)
open('images/site/ideas-solutions.svg', 'w', encoding='utf-8').write(src.replace(root, new, 1))

# ---- extras.js: replace the notebook ----
p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
a = s.index("  /* ---- hand-drawn idea sketches")
b = s.index("  /* ---- then / now ---- */")
s = s[:a] + r"""  /* ---- Ideas & Solutions: the website's own layout (hand sketches, workflow, phone screens), shown as it is ---- */
  sc = section('sketches', 10600, 1800, 2831, 'Ideas and solutions');
  html(sc, 0, 10, 1800, `<div style="text-align:center"><div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:10px">04 / Ideation · by hand</div>
    <div style="font:800 66px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-2px">Ideas &amp; <em style="font-weight:400">Solutions</em></div></div>`, 't');
  img(sc, 0, 140, 1800, 'images/site/ideas-solutions.svg', 'Ideas and solutions: hand sketches, the safety workflow and the app screens');

""" + s[b:]
open(p, 'w', encoding='utf-8').write(s)

# ---- index.html ----
p = 'index.html'
h = open(p, encoding='utf-8').read()


def rep(a, b):
    global h
    assert h.count(a) == 1, (a[:80], h.count(a))
    h = h.replace(a, b)


# logo on the opening slide
rep('<section class="scene" id="title">\n    <p class="kicker">Swacch · Surakshit · Sanchar</p>',
    '<section class="scene" id="title">\n    <img src="images/sajag-logo.png" alt="Sajag" style="width:300px;display:block;margin:0 0 44px -6px">\n    <p class="kicker">Swacch · Surakshit · Sanchar</p>')

# scripts: always fetch fresh copies
rep('<script src="js/diagrams.js"></script>\n<script src="js/tracks.js"></script>\n<script src="js/extras.js"></script>',
    "<script>['diagrams','tracks','extras'].forEach(function(n){document.write('<script src=\"js/'+n+'.js?v='+Date.now()+'\"><\\/script>');});</script>")

# the seven notebook steps become four, following the website's layout
i = h.index("  {t:'Sketching the ideas', els:['sketches']")
j = h.index("  {t:'The paths I could have taken'")
h = h[:i] + """  {t:'Ideas & Solutions: the first sketches', els:['sketches'], sub:[0,0,1,.4066], n:'Smart solutions for a smart city: safety and transportation. Press and hold for intensity (the colour changes as you hold; slide to set the range). Police track the notes and voice comments users pin to places.'},
  {t:'Ideas & Solutions: the workflow', els:['sketches'], sub:[0,.3624,1,.6199], n:'The workflow of the app (safety part): emergency services always at hand (101, 100, 108), then Safety, City Makers and Transportation.'},
  {t:'Ideas & Solutions: marker and incidents', els:['sketches'], sub:[0,.5906,.65,.9516], n:'Unsecure area marker: 1 press and hold, 2 pin comments or voice about the space, 3 submit anonymously. Report an incident: 2 and 3 alert responders, 4 officers are notified only when several people report, prioritised by urgency.'},
  {t:'Ideas & Solutions: transportation', els:['sketches'], sub:[.45,.4952,1,.9516], n:'Transportation: suggest combined transport when there is no direct route, one ticket for the whole trip, pay through a shared wallet, one QR code for bus and metro.'},
""" + h[j:]

# journeys keep the rows above visible
rep("{t:'The journey now: a woman commuter', els:['jr-commuter'],", "{t:'The journey now: a woman commuter', els:['jr-commuter'], keep:['jr-student'],")
rep("{t:'The journey now: a street vendor', els:['jr-vendor'],", "{t:'The journey now: a street vendor', els:['jr-vendor'], keep:['jr-student','jr-commuter'],")

# CSS
rep("  mark.rw{", "  .scene.offstage,.clip.offstage,.detail.offstage,.repzone.offstage{visibility:hidden !important}\n  mark.rw{")

# measured framing
rep("function frame(r, pad=0.88){",
r"""// The frame follows what is actually drawn, not the scene's box, so every page has the same margin on all sides.
function contentRect(id){
  const e=document.getElementById(id), base=rectOf(id);
  if(!e.classList.contains('scene')) return base;
  const sr=e.getBoundingClientRect(); if(!sr.width||!e.offsetWidth) return base;
  const S=sr.width/e.offsetWidth; let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,n=0;
  const SKIP=new Set(['mask','defs','clippath','pattern','lineargradient','stop','style','title','tspan','marker']);
  e.querySelectorAll('*').forEach(el=>{
    const tag=el.tagName.toLowerCase();
    if(SKIP.has(tag)||el.closest('mask,defs,clipPath,pattern,marker')) return;
    if(el.children.length){
      const hasText=[...el.childNodes].some(c=>c.nodeType===3&&c.textContent.trim());
      const cs=getComputedStyle(el);
      const filled=(cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='transparent')||cs.backgroundImage!=='none';
      if(!hasText&&!filled) return;
    }
    const r=el.getBoundingClientRect(); if(r.width<2||r.height<2) return;
    if(r.width>=sr.width*.98&&r.height>=sr.height*.98) return;   // a backdrop, not content
    x0=Math.min(x0,r.left); y0=Math.min(y0,r.top); x1=Math.max(x1,r.right); y1=Math.max(y1,r.bottom); n++;
  });
  if(!n) return base;
  return {x:base.x+(x0-sr.left)/S, y:base.y+(y0-sr.top)/S, w:(x1-x0)/S, h:(y1-y0)/S};
}
function frame(r, pad=0.88){""")
rep("  let r=union(s.els.map(rectOf));\n  if(s.sub){",
    "  let r=(s.sub||s.rw)?union(s.els.map(rectOf)):union(s.els.map(contentRect));\n  if(s.sub){")

# only the current step is visible (the overview shows everything)
rep("    world.style.transition='none'; frame(r); lastRect=r;\n    document.querySelectorAll('.repzone')",
    """    const show=new Set([...s.els,...(s.keep||[])]), clips=s.els.includes('pile')||!!s.clip;
    document.querySelectorAll('.scene').forEach(e=>e.classList.toggle('offstage',!show.has(e.id)));
    document.querySelectorAll('.clip,.detail,.repzone').forEach(e=>e.classList.toggle('offstage',!(clips||show.has(e.id))));
    world.style.transition='none'; frame(r); lastRect=r;
    document.querySelectorAll('.repzone')""")
rep("    setBody('show-threads show-lists show-choice'); if(window.onStepChange) onStepChange(null);\n    world.style.transition='none'; lastRect=boardRect();",
    "    setBody('show-threads show-lists show-choice'); if(window.onStepChange) onStepChange(null);\n    document.querySelectorAll('.offstage').forEach(e=>e.classList.remove('offstage'));\n    world.style.transition='none'; lastRect=boardRect();")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
