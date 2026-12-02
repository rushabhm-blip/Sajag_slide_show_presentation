p='js/diagrams.js'; s=open(p,encoding='utf-8').read()
a=s.index("  /* ---------------- 2. Iceberg")
b=s.index("  /* ---------------- 3. Leverage points")
new=r"""  /* ---------------- 2. Iceberg: the exact vector diagram from rushworks.in, uncovered layer by layer ---------------- */
  function iceberg(scene) {
    const W = scene.offsetWidth, k = W / 921;   // images/site/iceberg.svg is the original, 921 x 607 units
    html(scene, 0, 0, W, `<img src="images/site/iceberg.svg" alt="Iceberg model: events, patterns, system structures, mental models" style="width:${W}px;display:block">`, 't');
    // layer bands in the original (svg units); a white cover hides each layer until its step
    const BANDS = [[8, 168], [168, 309], [309, 446], [446, 607]];
    BANDS.forEach(([y0, y1], i) => {
      if (i === 0) return;
      const m = document.createElement('div');
      m.className = 'rv'; m.dataset.r = 1; m.dataset.hide = i + 1;
      m.style.cssText = `position:absolute;left:${310 * k}px;top:${y0 * k}px;width:${W - 310 * k}px;height:${(y1 - y0) * k + 2}px;background:#fff`;
      scene.appendChild(m);
    });
  }

"""
s=s[:a]+new+s[b:]
open(p,'w',encoding='utf-8').write(s)
p='index.html'; h=open(p,encoding='utf-8').read()
a='id="sys-iceberg" style="left:1700px;top:9200px;width:1800px;height:1060px"'
assert h.count(a)==1
h=h.replace(a,'id="sys-iceberg" style="left:1700px;top:9200px;width:1800px;height:1186px"')
open(p,'w',encoding='utf-8').write(h); print('ok')
