p='js/tracks.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,c=1):
    global s
    assert s.count(a)==c,(a[:80],s.count(a)); s=s.replace(a,b)
rep(".trk .hmw{", ".trk .phmw{")
rep(".trk .hmw em{", ".trk .phmw em{")
rep('<div class="hmw">${t.hmw}</div>', '<div class="phmw">${t.hmw}</div>')
# screens: remember where each item sits, and stagger the pop-in within groups of three
rep("""    let cx = 60;
    items.forEach(([img, w, h, cap], k) => {
      const d = .3 + k * .45, top = 200 + (H - h) / 2;""",
"""    let cx = 60; sc._items = [];
    items.forEach(([img, w, h, cap], k) => {
      const d = .3 + (k % 3) * .45, top = 200 + (H - h) / 2;
      sc._items.push([cx, cx + Math.max(w, 260)]);""")
rep("""    put(screens);
    steps.push({ t: `Problem ${t.n}: the screens`, els: [`${t.key}-screens`], n: 'Walk through the screens in order; each step appears as you talk.' });""",
"""    const ss = put(screens), W = ss.offsetWidth, it = ss._items;
    for (let k = 0; k < it.length; k += 3) {
      const grp = it.slice(k, k + 3), x0 = Math.max(0, grp[0][0] - 60), x1 = Math.min(W, grp[grp.length - 1][1] + 60);
      steps.push({ t: `Problem ${t.n}: the screens (${k + 1}–${k + grp.length} of ${it.length})`, els: [`${t.key}-screens`], sub: [x0 / W, 0, x1 / W, 1],
        n: 'Walk through these screens in order; each one appears as you talk.' });
    }""")
open(p,'w',encoding='utf-8').write(s); print('ok')
