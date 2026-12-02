p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:70],s.count(a)); s=s.replace(a,b)
rep("  moveTo(union(s.els.map(rectOf)));",
"""  let r=union(s.els.map(rectOf));
  if(s.sub){ const [a,b,c,d]=s.sub; r={x:r.x+r.w*a,y:r.y+r.h*b,w:r.w*(c-a),h:r.h*(d-b)}; }
  moveTo(r);""")
rep("  {t:'Her walk, with Sajag', els:['storyboard'], n:",
"""  {t:'Her walk, with Sajag', els:['storyboard'], sub:[0,0,1,.56], n:'Panels 1 to 3. A broken streetlight makes the walk unsafe. She opens Safety to check the map, confirms the location and shares a poor-lighting warning.'},
  {t:'Her walk, continued', els:['storyboard'], sub:[0,.48,1,1], n:'Panels 4 to 6. She submits the report and tracks it, takes a better route while others see the alert, and later gets the update that the light works.'},
  {t:'Her walk, the whole story', els:['storyboard'], n:""")
rep("  {t:'How Sajag works', els:['flows'], n:","  {t:'How Sajag works', els:['flows'], sub:[0,.2,1,1], n:")
open(p,'w',encoding='utf-8').write(s); print('ok')
