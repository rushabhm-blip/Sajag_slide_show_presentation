p = 'index.html'
h = open(p, encoding='utf-8').read()


def rep(a, b):
    global h
    assert h.count(a) == 1, (a[:80], h.count(a))
    h = h.replace(a, b)


# 1. 'reporting' keeps one size and grows in opacity; no counter; zone sits under the news
rep("  .repzone{position:absolute;width:760px;height:430px;opacity:0;pointer-events:none;transition:opacity .4s}",
    "  .repzone{position:absolute;width:900px;height:240px;opacity:0;pointer-events:none;transition:opacity .4s}")
rep("  .repword{position:absolute;left:0;top:70px;", "  .repword{position:absolute;left:0;top:10px;")
rep("""  .repnote{position:absolute;left:4px;font:600 22px Inter,sans-serif;color:var(--ink2)}
  .repnote b{color:#C54343}
""", "")
rep("""    const n=INCIDENTS.indexOf(it)+1, size=[44,66,88,110,130,150][n-1];
    const z=document.createElement('div'); z.className='repzone'; z.id='repzone-'+it.id;
    z.style.left=(it.x>=740 ? cx+330+50 : cx+370+520+50)+'px'; z.style.top=(pile.offsetTop+it.y)+'px';
    z.innerHTML=`<div class="repword" style="font-size:${size}px">reporting</div>
      <div class="repnote" style="top:${size+90}px">the missing piece in <b>${n}</b> of ${INCIDENTS.length} stories</div>`;""",
"""    const n=INCIDENTS.indexOf(it)+1, op=[.1,.26,.43,.62,.8,1][n-1];
    const z=document.createElement('div'); z.className='repzone'; z.id='repzone-'+it.id;
    z.style.left=(it.x>=740 ? cx-560 : cx)+'px'; z.style.top=(pile.offsetTop+it.y+475)+'px';
    z.innerHTML=`<div class="repword" style="font-size:150px;opacity:${op}">reporting</div>`;""")
rep("""  w.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`,opacity:0},{opacity:1,offset:.12},{transform:'translate(0,0) scale(1)',opacity:1}],""",
    """  const op=parseFloat(w.style.opacity)||1;
  w.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`,opacity:0},{opacity:op,offset:.12},{transform:'translate(0,0) scale(1)',opacity:op}],""")

# 2. the opened clipping is bigger, the scene heading steps aside
rep("c.style.transform='rotate(0deg) scale(1.08)';", "c.style.transform='rotate(0deg) scale(1.18)';")
rep("  body.focus-clip #venn,body.focus-clip #plists,body.focus-clip #threads{opacity:0}",
    "  body.focus-clip #venn,body.focus-clip #plists,body.focus-clip #threads,body.focus-clip #pile .label{opacity:0}")
rep("  #pile .label{position:absolute;left:0;top:0;font-family:var(--serif);font-weight:700;font-size:56px}",
    "  #pile .label{position:absolute;left:0;top:0;width:1400px;text-align:center;font-family:var(--serif);font-weight:700;font-size:56px;transition:opacity .3s}")

# 3. new pile title
rep('<div class="label">It is already in <em style="font-weight:400">the news.</em></div>',
    '<div class="label">Read the news. <em style="font-weight:400">Look closer.</em></div>')
h = h.replace("'It is already in the news'", "'Read the news. Look closer.'")
rep("n:'Open with the news. Real incidents, reconstructed as clippings, each credited, arriving one by one. Then open each one.'",
    "n:'After the introduction, the news. Real incidents, reconstructed as clippings, each credited, arriving one by one. Then open each one and look at what was missing.'")
rep("Pick out the word \"reporting\": it moves to the right, and it is bigger each time. Story ${i+1} of ${INCIDENTS.length}.",
    "Pick out the word \"reporting\": it drops below the clipping, a little more visible each time. Story ${i+1} of ${INCIDENTS.length}.")

# 4. Sajag is the first slide again
rep("""        'Sajag','Defining the challenge',""", """        'Defining the challenge',""")
rep("  STEPS.splice(0,STEPS.length,...moved,...rest);", "  STEPS.splice(0,STEPS.length,pick('Sajag'),...moved,...rest);")
rep("  const rest=STEPS.filter(s=>!moved.includes(s));", "  const rest=STEPS.filter(s=>!moved.includes(s)&&s.t!=='Sajag');")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
