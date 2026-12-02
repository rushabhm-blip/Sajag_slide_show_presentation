p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, (a[:70], s.count(a)); s=s.replace(a,b)
rep("  .etab td:nth-child(2){color:var(--ink2);width:430px}","  .etab td:nth-child(2){color:var(--ink)}")
rep("  #edges{left:5500px;top:4700px;width:1800px;height:1000px}","  #edges{left:5500px;top:4700px;width:1600px;height:900px}")
rep("  .etab td{border-top:1.5px solid var(--ink);padding:10px 12px;font-size:22px;","  .etab td{border-top:1px solid var(--faint);padding:12px 12px;font-size:27px;")
rep("  .etab td:first-child{font-weight:600;width:420px}","  .etab td:first-child{font-weight:600;width:620px}")
rep("{t:'Who lives this', els:['people'], n:'Start with one person: the traveller. Daily commute, late-night shifts, outskirts, no last mile. Then widen to the eight people from my research, and the official on the other side who has to respond.'},",
"""{t:'One city, different experiences', els:['people'], n:'The people from my research, drawn as they live the city. Start with one: the traveller. Late shifts, outskirts, no last mile. Then the official on the other side who has to respond fast.'},
  {t:'How I researched it', els:['research'], n:'Five phases, kept short: secondary research, ground truth, mapping and theory, iteration, validation. 24 people interviewed, 7 stationary stakeholders like guards and vendors, 18 had felt unsafe.'},
  {t:'Recognised risk. Unreported places.', els:['insight'], n:'The key finding. 0 out of 23 had reported the spot. 18 of 24 felt unsafe; most experiences after 9 PM; light was working but dim; lonely roads the main reason. People notice, but nobody reports. That is the gap Sajag works on.'},""")
rep("{t:'The journey now', els:['journey'], n:'Walk both lanes. Reporting breaks at \"who do I tell\" and \"no update\". Travel breaks at the last mile. Both end with someone giving up, or walking alone.'},",
"{t:'The journey now', els:['journey'], n:'Three real journeys from my research. Each one ends with the problem unreported: the student stops using the lane, the commuter decides not to report, the vendor returns to the same spot.'},")
rep("{t:'Why I chose this one', els:['decision'], n:'Three reasons, then map every incident back to a feature. This is where the board closes the loop: each clipping now has an answer.'},",
"""{t:'Why I chose this one', els:['decision'], n:'Three reasons, then map every incident back to a feature. This is where the board closes the loop: each clipping now has an answer.'},
  {t:'How Sajag works', els:['flows'], n:'Three user flows: transit (plan, choose, pay, travel), safety (get help, mark hazards) and civic reporting (report, track, verify). Point at one path in each, do not read the boxes.'},
  {t:'What the citizen sees', els:['screens'], n:'The screens behind those flows: home with the city pass, the safety map with SOS, and a report with its visible status timeline.'},""")
rep("{t:'Edge cases', els:['edges'], n:'Most edge cases are answered in the case study. The last two are open questions: say so honestly, and say what you would test next.'},",
"{t:'Edge cases', els:['edges'], n:'Seven are answered in the case study. The last two are open questions: say so honestly, and say what you would test next.'},")
# rings builder
rep("/* ================= camera + steps ================= */","""/* ================= interview rings ================= */
function buildRings(){
  document.querySelectorAll('.ring').forEach(r=>{
    const n=+r.dataset.n, d=+r.dataset.d, hot=r.dataset.hot, R=70, C=2*Math.PI*R, col=hot?'#C54343':'#0f172a';
    r.insertAdjacentHTML('afterbegin',`<svg width="180" height="180" viewBox="0 0 180 180">
      <circle cx="90" cy="90" r="${R}" fill="none" stroke="#e2e8f0" stroke-width="12"/>
      <circle cx="90" cy="90" r="${R}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"
        stroke-dasharray="${C*n/d} ${C}" transform="rotate(-90 90 90)"/>
      <text x="90" y="92" text-anchor="middle" font-family="Plus Jakarta Sans,Inter,sans-serif" font-size="40" font-weight="700" fill="${col}">${n}/${d}</text>
      <text x="90" y="122" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" fill="#64748b">${Math.round(n/d*100)}%</text></svg>`);
  });
}

/* ================= camera + steps ================= */""")
rep("buildStories(); buildClips();","buildRings(); buildStories(); buildClips();")
open(p,'w',encoding='utf-8').write(s); print('ok')
