"""New opening: newspaper pile -> 'reporting' flies out of each article and grows -> 'are we really safe?'
-> stats -> Venn -> Sajag -> problem statement -> everyday moments -> research -> loops and the rest."""
p = 'index.html'
h = open(p, encoding='utf-8').read()


def rep(a, b):
    global h
    assert h.count(a) == 1, (a[:80], h.count(a))
    h = h.replace(a, b)


# 1. each article's "what was missing" carries the word reporting
rep("missing:'A quick way to flag an unsafe spot or vehicle, and a clear owner who must respond.'",
    "missing:'A quick way of <mark class=\"rw\">reporting</mark> an unsafe spot or vehicle, and a clear owner who must respond.'")
rep("missing:'A one-tap report with photo and location, and a way to see it get fixed.'",
    "missing:'One-tap <mark class=\"rw\">reporting</mark> with photo and location, and a way to see it get fixed.'")
rep("missing:'A public, time-stamped report of a hazard, visible to the agency and to residents.'",
    "missing:'Public, time-stamped <mark class=\"rw\">reporting</mark> of a hazard, visible to the agency and to residents.'")
rep("missing:'A way to mark a dark stretch before something happens, and to report without fear of being turned away.'",
    "missing:'A way of <mark class=\"rw\">reporting</mark> a dark stretch before something happens, without fear of being turned away.'")
rep("missing:'Last-mile transport built into the same ticket as the main journey.'",
    "missing:'Last-mile transport on the same ticket, and a way of <mark class=\"rw\">reporting</mark> the walk when it feels unsafe.'")
rep("missing:'A way to flag a failing waste site early, and to see who is responsible.'",
    "missing:'A way of <mark class=\"rw\">reporting</mark> a failing waste site early, and of seeing who is responsible.'")

# 2. CSS
rep("  body.focus-clip .clip:not(.active){",
"""  mark.rw{background:linear-gradient(transparent 58%,rgba(197,67,67,.38) 0);color:#C54343;font-weight:700}
  .repzone{position:absolute;width:760px;height:430px;opacity:0;pointer-events:none;transition:opacity .4s}
  .repzone.on{opacity:1}
  .repword{position:absolute;left:0;top:70px;font-family:var(--display);font-weight:800;letter-spacing:-.045em;line-height:1;color:#C54343;white-space:nowrap;transform-origin:left center}
  .repnote{position:absolute;left:4px;font:600 22px Inter,sans-serif;color:var(--ink2)}
  .repnote b{color:#C54343}
  @keyframes clipIn{from{opacity:0;translate:0 -90px}to{opacity:1;translate:0 0}}
  body.pile-in .clip{animation:clipIn .75s cubic-bezier(.2,.8,.3,1) both;animation-delay:calc(var(--i,0) * .42s)}
  body.focus-clip .clip:not(.active){""")

# 3. zones, one per article, placed beside each card; clips get an index for the drop-in
rep("    c.style.transform=`rotate(${it.r}deg)`;\n    c.innerHTML=`<div class=\"paper\">",
    "    c.style.transform=`rotate(${it.r}deg)`; c.style.setProperty('--i', INCIDENTS.indexOf(it));\n    c.innerHTML=`<div class=\"paper\">")
rep("    c.addEventListener('click',e=>{ e.stopPropagation(); go(STEPS.findIndex(s=>s.clip===it.id)); });",
"""    // where the word 'reporting' lands: to the right of the card, or of the clip when the card sits on its left
    const n=INCIDENTS.indexOf(it)+1, size=[44,66,88,110,130,150][n-1];
    const z=document.createElement('div'); z.className='repzone'; z.id='repzone-'+it.id;
    z.style.left=(it.x>=740 ? cx+330+50 : cx+370+520+50)+'px'; z.style.top=(pile.offsetTop+it.y)+'px';
    z.innerHTML=`<div class="repword" style="font-size:${size}px">reporting</div>
      <div class="repnote" style="top:${size+90}px">the missing piece in <b>${n}</b> of ${INCIDENTS.length} stories</div>`;
    world.appendChild(z);
    c.addEventListener('click',e=>{ e.stopPropagation(); go(STEPS.findIndex(s=>s.clip===it.id)); });""")

# 4. steps: pile drop-in, incident steps carry the word, safe slide text
rep("  {t:'It is already in the news', els:['pile'], n:'Real incidents, reconstructed as clippings, each credited. Click any clipping to open it.'},",
    "  {t:'It is already in the news', els:['pile'], cls:'pile-in', n:'Open with the news. Real incidents, reconstructed as clippings, each credited, arriving one by one. Then open each one.'},")
rep("""  ...INCIDENTS.map(it=>({t:it.title+' · '+it.when, els:['clip-'+it.id,'detail-'+it.id], clip:it.id,
     n:`${it.title}. Facts only from the source (${it.src}). Then what I noticed, and what was missing. It belongs at ${it.tag}.`})),""",
"""  ...INCIDENTS.map((it,i)=>({t:it.title+' · '+it.when, els:['clip-'+it.id,'detail-'+it.id,'repzone-'+it.id], clip:it.id, rw:it.id,
     n:`${it.title}. Facts only from the source (${it.src}). Then: what was missing. Pick out the word "reporting": it moves to the right, and it is bigger each time. Story ${i+1} of ${INCIDENTS.length}.`})),""")
rep("  {t:'Are we really safe?', els:['safe'], n:'Pause. Ask the room. Then: what does the record say?'},",
    "  {t:'We live in cities. But are we really safe?', els:['safe'], n:'Six stories, and the same word missing from each. Pause. Ask the room. Then: what does the record say?'},")
rep("""      <h2>Are we really safe?</h2>
      <p>Are we aware of what is happening around us?</p>
      <p>Are we really living in urban areas?</p>
      <p class="go">How does it really begin? &rarr;</p>
    </div>
    <img class="safe-r rimg" src="images/news-pile-hero.jpg" alt="A pile of reconstructed newspaper clippings of real incidents" style="box-shadow:var(--shadow)">""",
"""      <h2>We live in cities.<br><span style="color:var(--blue)">But are we really safe?</span></h2>
      <p>Are we aware of what is happening around us?</p>
      <p class="go">What does the record say? &rarr;</p>
    </div>
    <div class="safe-r" style="display:flex;flex-direction:column;justify-content:center;height:640px">
      <div style="font:800 215px/1 var(--display);letter-spacing:-.045em;color:#C54343">reporting</div>
      <div style="font:600 28px Inter,sans-serif;color:var(--ink2);margin-top:20px">the one thing missing from every story</div>
    </div>""")
rep("  .safe-l h2{font-family:var(--display);font-size:110px;font-weight:800;letter-spacing:-4px;line-height:.95;margin:0 0 40px}",
    "  .safe-l h2{font-family:var(--display);font-size:92px;font-weight:800;letter-spacing:-3px;line-height:1;margin:0 0 40px}")
rep("  .safe-r{position:absolute;left:820px;top:150px;width:880px}", "  .safe-r{position:absolute;left:760px;top:130px;width:1000px}")
rep("  .safe-l{position:absolute;left:0;top:90px;width:760px}", "  .safe-l{position:absolute;left:0;top:130px;width:740px}")

# 5. in go(): show only the active step's zone, then fly the word out of the card
rep("    world.style.transition='none'; frame(r); lastRect=r;\n  }, !lastRect || same);",
"""    world.style.transition='none'; frame(r); lastRect=r;
    document.querySelectorAll('.repzone').forEach(z=>z.classList.toggle('on', s.els.includes(z.id)));
    if(s.rw) flyWord(s.rw);
  }, !lastRect || same);""")
rep("function go(i){",
"""// the word "reporting" is picked out of the card's "What was missing" and flies to the right, bigger each time
function flyWord(id){
  const mark=document.querySelector('#detail-'+id+' mark.rw'), w=document.querySelector('#repzone-'+id+' .repword');
  if(!mark||!w) return;
  const S=new DOMMatrix(getComputedStyle(world).transform).a||1, a=mark.getBoundingClientRect(), b=w.getBoundingClientRect();
  const dx=(a.left-b.left)/S, dy=((a.top+a.height/2)-(b.top+b.height/2))/S-16, k=Math.max(.08,a.height/b.height);
  w.getAnimations().forEach(x=>x.cancel());
  w.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`,opacity:0},{opacity:1,offset:.12},{transform:'translate(0,0) scale(1)',opacity:1}],
    {duration:1400,delay:1100,easing:'cubic-bezier(.5,0,.2,1)',fill:'backwards'});
  mark.animate([{background:'rgba(253,224,71,.0)'},{background:'rgba(253,224,71,.9)'},{background:'rgba(253,224,71,0)'}],{duration:900,delay:600});
}
function go(i){""")

# 6. new order
rep("let dissolveTimer=null;", "let dissolveTimer=null;")
i = h.index("const STEPS=[")
j = h.index("\n];", i) + 3
order = r"""
// Story order: the news, the word that keeps coming up, the question, the numbers, the Venn, then the project.
(function(){
  const pick=t=>{ const s=STEPS.find(x=>x.t===t); if(!s) throw new Error('missing step '+t); return s; };
  const moved=[pick('It is already in the news'), ...STEPS.filter(s=>s.clip),
    ...['We live in cities. But are we really safe?','Crimes against women, 2020–2024','The gap in the record',
        'Every incident pulls a thread','Safety does not stand alone','What we find at the overlaps',
        'Sajag','Defining the challenge',
        'A city is experienced through everyday moments','An ordinary day, familiar compromises','When did that become normal?',
        'One city, different experiences','How I researched it','What they think and say','What they feel and do',
        'Recognised risk. Unreported places.','What feels unsafe, ranked'].map(pick)];
  const rest=STEPS.filter(s=>!moved.includes(s));
  STEPS.splice(0,STEPS.length,...moved,...rest);
})();
"""
h = h[:j] + order + h[j:]
open(p, 'w', encoding='utf-8').write(h)
print('ok')
