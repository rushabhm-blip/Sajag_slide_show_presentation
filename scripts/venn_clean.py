p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
# bigger circles, wider overlaps; region anchors pushed away from the third circle
rep("const VC = { T:{x:800,y:440,r:290,label:'Transportation'}, C:{x:480,y:740,r:290,label:'Civic amenities'}, S:{x:1010,y:770,r:290,label:'Safety'} };",
    "const VC = { T:{x:760,y:430,r:300,label:'Transportation'}, C:{x:510,y:770,r:300,label:'Civic amenities'}, S:{x:1010,y:770,r:300,label:'Safety'} };")
rep("const REGION = { TS:mid(VC.T,VC.S), TC:mid(VC.T,VC.C), CS:mid(VC.C,VC.S), C:{x:VC.C.x-120,y:VC.C.y+60} };",
    "const REGION = { TC:{x:580,y:575}, TS:{x:940,y:575}, CS:{x:760,y:850}, C:{x:390,y:820} };")
a=s.index("  const F='Plus Jakarta Sans,Inter,sans-serif';\n  txt(svg,VC.T.x")
b=s.index("function buildThreads(){")
s=s[:a]+r"""  const F='Plus Jakarta Sans,Inter,sans-serif';
  txt(svg,VC.T.x,VC.T.y-VC.T.r-26,'Transportation',{'font-size':44,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  txt(svg,VC.C.x-120,VC.C.y+VC.C.r+58,'Civic amenities',{'font-size':44,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  txt(svg,VC.S.x+120,VC.S.y+VC.S.r+58,'Safety',{'font-size':44,'font-family':F,'font-weight':700,'text-anchor':'middle'});
  // one short keyword pair per region, set below that region's incident dots
  const KW=[
    [VC.T.x, VC.T.y-150, 'Bus timings', 'Fares · routes'],
    [VC.C.x-150, VC.C.y+130, 'Garbage', 'Drains'],
    [VC.S.x+150, VC.S.y+60, 'Harassment', 'Emergencies'],
    [REGION.TC.x, REGION.TC.y+52, 'Potholes', 'Road works'],
    [REGION.TS.x, REGION.TS.y+52, 'Last mile', 'Late nights'],
    [REGION.CS.x, REGION.CS.y+52, 'Dark streets', 'Open pits'],
  ];
  KW.forEach(([x,y,a,b],i)=>{
    const t=el('text',{x,y,'text-anchor':'middle','font-family':'Inter,sans-serif','font-size':24,fill:'#64748b',class:'kw'},svg);
    t.style.transitionDelay=(0.3+i*0.1)+'s';
    [a,b].forEach((w,k)=>{ const sp=el('tspan',{x,dy:k?30:0},t); sp.textContent=w; });
  });
}
"""+s[b:]
# dots sit in a neat row above each region's keywords
rep("""  const used={};
  INCIDENTS.forEach((it,i)=>{
    const r=REGION[it.region], n=(used[it.region]=(used[it.region]||0)+1), col=DOT[it.id]||'#0f172a';
    const ex=vx+r.x+(n-1)*30, ey=vy+r.y+(n-1)*26;""",
"""  const used={}, count={};
  INCIDENTS.forEach(it=>count[it.region]=(count[it.region]||0)+1);
  INCIDENTS.forEach((it,i)=>{
    const r=REGION[it.region], n=(used[it.region]=(used[it.region]||0)+1), col=DOT[it.id]||'#0f172a';
    const ex=vx+r.x+(n-1-(count[it.region]-1)/2)*34, ey=vy+r.y;""")
# quieter threads once we are looking at the Venn itself
rep("  body.show-threads #threads path, body.show-threads #threads circle{opacity:1}",
    "  body.show-threads #threads path, body.show-threads #threads circle{opacity:1}\n  body.quiet-threads #threads path{opacity:.14}")
rep("{t:'Safety does not stand alone', els:['venn'], cls:'show-threads',", "{t:'Safety does not stand alone', els:['venn'], cls:'show-threads quiet-threads',")
rep("{t:'What we find at the overlaps', els:['venn','plists'], cls:'show-threads show-lists',", "{t:'What we find at the overlaps', els:['venn','plists'], cls:'show-threads quiet-threads show-lists',")
open(p,'w',encoding='utf-8').write(s); print('ok')
