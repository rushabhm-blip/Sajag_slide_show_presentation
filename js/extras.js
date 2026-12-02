/* Extra scenes from the case study: interviews, empathy map, ranking matrix, stakeholders,
   all nine journeys, hand-drawn idea sketches, and the "Then / Now" sketches. */
(function () {
  const { html } = window.DG;
  const INK = '#0f172a', MUTED = '#64748b';
  const world = document.getElementById('world');
  const Y = 17400;

  function section(id, x, w, h, label) {
    const s = document.createElement('section');
    s.className = 'scene diag'; s.id = id;
    s.style.cssText = `left:${x}px;top:${Y}px;width:${w}px;height:${h}px`;
    s.setAttribute('aria-label', label);
    world.appendChild(s);
    return s;
  }
  const head = (sc, kicker, h, x = 60, y = 20, w = 1700) => html(sc, x, y, w,
    `<div style="font:700 20px Inter,sans-serif;letter-spacing:2.5px;text-transform:uppercase;color:#53616C;margin-bottom:12px">${kicker}</div>
     <div style="font:700 58px/1.05 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.5px">${h}</div>`, 't');
  const img = (sc, x, y, w, src, alt, dl = .15, extra = '') =>
    html(sc, x, y, w, `<img src="${src}" alt="${alt}" style="width:${w}px;display:block;${extra}">`, 't pop', dl);

  /* ---- interviews ---- */
  let sc = section('interviews', 0, 1800, 1000, 'The interviews');
  head(sc, '03 / Research · interviews', 'We met people <em style="font-weight:400">where it happens</em>');
  [['interview-cut-1', 691, 60], ['interview-cut-3', 391, 840], ['interview-cut-5', 391, 1320]].forEach(([f, w, x], i) =>
    img(sc, x, 230, w, `images/site/${f}.png`, 'Interview in the field', .2 + i * .3, 'height:520px;object-fit:contain'));
  [['24', 'people interviewed on the street'], ['07', 'stationary stakeholders along the path: guards, vendors, drivers'], ['18 / 24', 'had felt unsafe, or wanted to leave a place']]
    .forEach(([b, t], i) => html(sc, 60 + i * 580, 800, 540,
      `<div style="border-top:3px solid ${INK};padding-top:14px"><div style="font:700 52px/1 'Plus Jakarta Sans',sans-serif">${b}</div>
       <div style="font:22px/1.4 Inter,sans-serif;color:${MUTED};margin-top:6px">${t}</div></div>`, 't pop', 1.2 + i * .2));

  /* ---- empathy map (original) ---- */
  sc = section('empathy', 2100, 1800, 1803, 'Empathy mapping');
  img(sc, 0, 0, 1800, 'images/site/empathy.svg', 'Empathy mapping: think, says, feel, do');

  /* ---- ranking matrix (original) ---- */
  sc = section('ranking', 4200, 1800, 1100, 'What feels unsafe, ranked');
  img(sc, 0, 20, 1800, 'images/site/ranking.svg', 'Ranking of what feels unsafe');

  /* ---- stakeholders: the case study's crowd illustration, large ---- */
  sc = section('stakeholders', 6300, 1900, 1180, 'The stakeholders');
  head(sc, 'The people behind these journeys', 'One city, <em style="font-weight:400">lived differently</em>');
  img(sc, 40, 170, 1820, 'images/site/people-crowd-hi.jpg', 'Line illustration of Bengaluru residents with their needs: street vendor, student, older adult, commuter, delivery worker, shopkeeper, office worker, parent, sanitation worker');

  /* ---- the other six journeys, animated like the first three (no invented steps: the case study ghosts them) ---- */
  const { svgEl, path, dot, base } = window.DG;
  const MORE = [
    ['older-adult', 'Older adult', 'a difficult crossing becomes an abandoned errand'],
    ['delivery-worker', 'Delivery worker', 'a rushed delivery produces unsafe stopping'],
    ['shopkeeper', 'Shopkeeper', 'repeated waterlogging keeps customers away'],
    ['office-worker', 'Office worker', 'an uncertain connection becomes an unreliable commute'],
    ['parent', 'Parent with a child', 'school-gate traffic makes a short walk unsafe'],
    ['sanitation-worker', 'Sanitation worker', 'unmarked sharp waste causes an avoidable injury'],
  ];
  // Six more pathways, faint, beside the three detailed journeys: shown together on "Every journey ends the same way".
  (function ghosts() {
    const sc = document.createElement('section');
    sc.className = 'scene diag'; sc.id = 'journeys-ghost'; sc.setAttribute('aria-label', 'Six more journeys');
    sc.style.cssText = 'left:2200px;top:3380px;width:2050px;height:1860px;opacity:.55';
    world.appendChild(sc);
    const s = base(sc);
    MORE.forEach(([f, name, end], r) => {
      const y0 = r * 310, d0 = .2 + r * .25;
      html(sc, 30, y0 + 40, 0, `<img src="images/site/fig-${f}.png" alt="${name}" style="height:200px;display:block">`, 't pop', d0);
      html(sc, 330, y0 + 20, 1600, `<div style="font:700 28px 'Plus Jakarta Sans',sans-serif;color:#334155">${name} <span style="font-weight:400;font-style:italic;color:${MUTED}">· ${end}</span></div>`, 't pop', d0);
      const X = k => 380 + k * 255, Yk = k => y0 + (k % 2 ? 230 : 150);
      let d = `M${X(0) - 80},${Yk(0) + 30} C${X(0) - 45},${Yk(0)} ${X(0) - 25},${Yk(0)} ${X(0)},${Yk(0)}`;
      for (let k = 1; k < 6; k++) d += ` C${X(k - 1) + 127},${Yk(k - 1)} ${X(k) - 127},${Yk(k)} ${X(k)},${Yk(k)}`;
      path(s, d, { color: '#64748b', w: 3, dash: '8 9', dur: 1.8, delay: d0 + .2 });
      for (let k = 0; k < 6; k++) dot(s, X(k), Yk(k), 10, '#64748b', d0 + .3 + k * .2);
      const cx = X(5), cy = Yk(5);
      path(s, `M${cx - 80},${cy - 4} C${cx - 82},${cy - 50} ${cx + 75},${cy - 56} ${cx + 82},${cy - 6} C${cx + 88},${cy + 42} ${cx - 70},${cy + 52} ${cx - 82},${cy + 12} C${cx - 86},${cy - 4} ${cx - 64},${cy - 28} ${cx - 34},${cy - 38}`,
        { color: '#e5484d', w: 3, dash: '', dur: .7, delay: d0 + 1.6 });
    });
  })();

  /* ---- hand-drawn idea sketches ---- */
  sc = section('sketches', 10600, 1800, 1160, 'Sketching the ideas');
  head(sc, '04 / Ideation · by hand', 'Sketching the ideas <em style="font-weight:400">before the screens</em>');
  const S = [['sketch-2', 70, 170, 560, -2], ['sketch-3', 650, 160, 560, 1.5], ['sketch-7', 1230, 175, 520, -1],
    ['sketch-0', 70, 600, 380, 2], ['sketch-4', 490, 610, 230, -3], ['sketch-5', 750, 600, 230, 2],
    ['sketch-6', 1010, 620, 220, -2], ['sketch-8', 1260, 610, 190, 3], ['sketch-1', 1480, 680, 270, -1]];
  S.forEach(([f, x, y, w, r], i) => img(sc, x, y, w, `images/site/${f}.png`, 'Hand-drawn idea sketch', .15 + i * .12,
    `background:#fff;padding:10px;border-radius:6px;box-shadow:0 12px 24px -6px rgba(16,24,40,.22);transform:rotate(${r}deg)`));

  /* ---- then / now ---- */
  sc = section('then-now', 12700, 1800, 1330, 'Then and now');
  head(sc, 'What changes', 'Then, <em style="font-weight:400">and now</em>');
  img(sc, 160, 160, 1480, 'images/site/then-now.jpg', 'Hand-drawn then and now sketches of citizens using Sajag');

  window.extraScenes = true;
})();
