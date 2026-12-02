p='index.html'; s=open(p,encoding='utf-8').read()
a=s.index("function go(i){")
b=s.index("/* ================= wire up ================= */")
new=r"""// Step changes dissolve: fade out, jump the camera while hidden, fade in. In-scene animations start on fade-in.
let dissolveTimer=null;
function dissolve(apply, instant){
  clearTimeout(dissolveTimer);
  if(instant || reduced){ apply(); world.style.transition='opacity .4s ease'; world.style.opacity=1; return; }
  world.style.transition='opacity .3s ease'; world.style.opacity=0;
  dissolveTimer=setTimeout(()=>{ apply(); void world.offsetWidth; world.style.transition='opacity .45s ease'; world.style.opacity=1; },300);
}
function go(i){
  overview=false;
  cur=Math.max(0,Math.min(STEPS.length-1,i));
  const s=STEPS[cur];
  let r=union(s.els.map(rectOf));
  if(s.sub){ const [a,b,c,d]=s.sub; r={x:r.x+r.w*a,y:r.y+r.h*b,w:r.w*(c-a),h:r.h*(d-b)}; }
  const same = lastRect && ['x','y','w','h'].every(k=>Math.abs(r[k]-lastRect[k])<1);
  dissolve(()=>{
    setBody(s.cls);
    if(window.onStepChange) onStepChange(s);
    if(s.els.includes('demo')){ const f=$('#demo iframe'); if(!f.src) f.src=f.dataset.src; }
    document.querySelectorAll('.clip.active,.detail.on').forEach(e=>e.classList.remove('active','on'));
    document.querySelectorAll('.clip').forEach(c=>{ const it=INCIDENTS.find(x=>'clip-'+x.id===c.id); c.style.transform=`rotate(${it.r}deg)`; });
    if(s.clip){
      document.body.classList.add('focus-clip');
      const c=$('#clip-'+s.clip); c.classList.add('active'); c.style.transform='rotate(0deg) scale(1.08)';
      $('#detail-'+s.clip).classList.add('on');
    }
    world.style.transition='none'; frame(r); lastRect=r;
  }, !lastRect || same);
  $('#notesText').textContent=s.n||'';
  $('#stepTitle').textContent=s.t;
  $('#stepNum').textContent=(cur+1)+' / '+STEPS.length;
  $('#progress').style.width=((cur+1)/STEPS.length*100)+'%';
  history.replaceState(null,'','#'+(cur+1));
}
function toggleOverview(){
  if(overview){ go(cur); return; }
  overview=true;
  dissolve(()=>{
    setBody('show-threads show-lists show-choice'); if(window.onStepChange) onStepChange(null);
    world.style.transition='none'; lastRect=boardRect(); frame(lastRect,0.94);
  });
  $('#stepTitle').textContent='Overview: click any part of the board';
}

"""
s=s[:a]+new+s[b:]
open(p,'w',encoding='utf-8').write(s); print('ok')
