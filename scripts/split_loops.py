p='js/diagrams.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
# loops: one group per loop, animated only when that loop is switched on
rep("""      const cx = 210 + i * 395, cy = 430, r = 150, dl = .3 + i * .7;
      const g = svgEl('g', { class: 'spin' }, s);""",
"""      const cx = 210 + i * 395, cy = 430, r = 150, dl = .1;
      const lg = svgEl('g', { class: 'lp', 'data-r': i + 1 }, s);
      const box = document.createElement('div'); box.className = 'lp'; box.dataset.r = i + 1;
      box.style.cssText = 'position:absolute;left:0;top:0'; scene.appendChild(box);
      const g = svgEl('g', { class: 'spin' }, lg);""")
rep("svgEl('circle', { cx, cy, r: r - 26, fill: col, 'fill-opacity': .1, class: 'pop' }, s).style.setProperty('--dl', dl + 's');",
    "svgEl('circle', { cx, cy, r: r - 26, fill: col, 'fill-opacity': .1, class: 'pop' }, lg).style.setProperty('--dl', dl + 's');")
rep("html(scene, cx - 75, cy - 75, 150, `<img", "html(box, cx - 75, cy - 75, 150, `<img")
rep("html(scene, cx - 175, cy + r + 40, 350,", "html(box, cx - 175, cy + r + 40, 350,")
# CSS: inside a loop group, animations follow the loop's own switch
rep("  .live .spin{animation:loopspin 14s linear var(--dl,0s) infinite}",
"""  .lp.on .spin{animation:loopspin 14s linear var(--dl,0s) infinite}
  .live .lp:not(.on) .pop{opacity:0;transform:translateY(14px);transition:none}
  .live .lp:not(.on) .drawmask{stroke-dashoffset:var(--len) !important;transition:none}""")
rep("    mp.style.strokeDasharray = len; mp.style.strokeDashoffset = len;",
    "    mp.style.strokeDasharray = len; mp.style.strokeDashoffset = len; mp.style.setProperty('--len', len);")
# step handler: loops use the same reveal levels
rep("      document.querySelectorAll('.rv').forEach(e => { e.classList.add('on'); e.classList.remove('gone'); });",
    "      document.querySelectorAll('.rv, .lp').forEach(e => { e.classList.add('on'); e.classList.remove('gone'); });")
rep("      sc.querySelectorAll('.rv').forEach(e => {", "      sc.querySelectorAll('.rv, .lp').forEach(e => {")
open(p,'w',encoding='utf-8').write(s)

p='index.html'; s=open(p,encoding='utf-8').read()
a="  {t:'The vicious loops', els:['sys-loops-live'], n:"
i=s.index(a); j=s.index("\n",i)
s=s[:i]+"""  {t:'The vicious loops: waste accumulation', els:['sys-loops-live'], reveal:1, n:'Uncollected waste normalizes neglect and encourages littering. The more it piles up, the more normal it looks.'},
  {t:'The vicious loops: data blind spots', els:['sys-loops-live'], reveal:2, n:'Missing reports overlook neighbourhoods, widening gaps in services. No report, no record, no fix.'},
  {t:'The vicious loops: reporting distrust', els:['sys-loops-live'], reveal:3, n:'Unresolved complaints discourage reporting, letting problems grow. This is the loop Sajag targets most directly.'},
  {t:'The vicious loops: unsafe streets', els:['sys-loops-live'], reveal:4, n:'Feeling unsafe drives people away, isolating others. Empty streets feel even less safe.'},
  {t:'The vicious loops: traffic congestion', els:['sys-loops-live'], reveal:5, n:'Unreliable buses push commuters to private vehicles, worsening congestion, which makes buses less reliable.'},"""+s[j:]
open(p,'w',encoding='utf-8').write(s); print('ok')
