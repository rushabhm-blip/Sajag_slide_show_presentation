"""Replace the sketch pinboard with a notebook whose pages turn: sketch on the left, its context on the right."""
p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
a = s.index("  /* ---- hand-drawn idea sketches ---- */")
b = s.index("  /* ---- then / now ---- */")
new = r"""  /* ---- hand-drawn idea sketches: a notebook, one page turn per step (wording from the case study's Ideas & Solutions) ---- */
  sc = section('sketches', 10600, 1800, 1180, 'Sketching the ideas');
  head(sc, '04 / Ideation · by hand', 'Sketching the ideas <em style="font-weight:400">before the screens</em>');
  const PW = 700, PH = 880, BX = 200, BY = 190, INKC = '#111';
  const num = n => `<div style="position:absolute;left:34px;top:34px;width:46px;height:46px;border:2px solid ${INKC};border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font:600 24px Inter,sans-serif">${n}</div>`;
  const cap = t => `<div style="position:absolute;left:36px;right:36px;bottom:34px;font:italic 400 20px/1.35 'Plus Jakarta Sans',sans-serif;color:${MUTED};text-align:center">${t}</div>`;
  const centre = inner => `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:34px;padding:0 40px 40px">${inner}</div>`;
  const pic = (src, w) => `<img src="images/site/${src}" alt="" style="display:block;width:${w}px;box-shadow:0 8px 18px -6px rgba(16,24,40,.25)">`;
  const phone = (src, h) => `<div style="border:7px solid ${INKC};border-radius:30px;overflow:hidden;background:#fff;box-shadow:0 10px 20px -6px rgba(16,24,40,.3)"><img src="images/site/${src}" alt="" style="display:block;height:${h}px"></div>`;
  const text = (kick, title, bullets, app, extra = '') => `<div style="position:absolute;inset:0;padding:70px 64px 60px">
      <div style="font:700 17px Inter,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#C54343">${kick}</div>
      <div style="font:800 46px/1.08 'Plus Jakarta Sans',sans-serif;letter-spacing:-1.2px;margin:12px 0 22px">${title}</div>${extra}
      ${bullets.map(b => `<div style="display:flex;gap:14px;margin-bottom:16px;font:24px/1.4 Inter,sans-serif;color:#1e293b"><span style="color:#C54343;flex:none">•</span><span>${b}</span></div>`).join('')}
      ${app ? `<div style="position:absolute;left:64px;right:64px;bottom:56px;border:1.5px dashed #94a3b8;border-radius:14px;padding:14px 18px;background:#f8fafc"><div style="font:700 13px Inter,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#0066ff;margin-bottom:4px">In the app</div><div style="font:20px/1.4 Inter,sans-serif;color:#334155">${app}</div></div>` : ''}</div>`;
  const SPREADS = [
    { l: centre(pic('page-workflow.jpg', 640)) + cap('Workflow for the application (safety part)'),
      r: text('Ideas & Solutions', 'Smart Solutions for Smart City', [
        'The app opens with <b>Emergency Services</b> always at hand: 101 · 100 · 108.',
        '<b>Safety:</b> an Unsecure Area Marker, and Report an Incident.',
        '<b>City Makers:</b> upcoming clean drives, community engagement, report unpleasant corners of the city.',
        '<b>Transportation:</b> public transport, starting from your GPS location.'], null,
        `<div style="font:500 26px 'Plus Jakarta Sans',sans-serif;color:#C54343;margin:-8px 0 22px">1) Safety &nbsp;&nbsp; 2) Transportation</div>`) },
    { l: centre(pic('sketch-map.jpg', 600)) + cap('The first sketch: a city map and the phone'),
      r: text('Unsecure Area Marker · 1', 'Press & hold for intensity', [
        'The colour changes as the user holds it for time.',
        'Slide lets the user decide the range.'], 'Touch and drag a circle to mark the area. Severity and radius come from the circle.',
        `<div style="margin:-6px 0 22px">${pic('sketch-1.png', 380)}</div>`) },
    { l: centre(pic('page-steps.jpg', 640)) + cap('Pin comments about the space, and the police view'),
      r: text('Unsecure Area Marker · 2', 'Pin comments about the space', [
        'Pin the comments about the space, or pin voice comments about the space.',
        'Police track the notes and voice comments given by users, to identify and track places in the city.'], null) },
    { l: num(3) + centre(phone('sketch-4.png', 600)),
      r: text('Unsecure Area Marker · 3', 'Submit anonymously', [
        'Submit complaints or suggestions anonymously.',
        'Choose text, recorded voice or robotic voice.',
        'Control your level of anonymity.'], 'See who receives your report, and review its visibility, before you submit.') },
    { l: centre(`<div style="position:relative">${num(2).replace('left:34px;top:34px', 'left:-20px;top:-26px')}${phone('sketch-5.png', 470)}</div><div style="position:relative">${num(3).replace('left:34px;top:34px', 'left:-20px;top:-26px')}${phone('sketch-6.png', 470)}</div>`),
      r: text('Safety · Report an incident · 3', 'Alert responders', [
        'Alert responders for faster help.',
        'Help bystanders seek assistance.',
        'Share details with police for diversions.'], null) },
    { l: num(4) + centre(phone('sketch-8.png', 420)),
      r: text('Safety · Report an incident · 4', 'Only when it matters', [
        'Officers receive notifications only when an issue is reported by multiple people, prioritised by urgency.'],
        'When several people report the same spot, officers are alerted, prioritised by urgency.') },
    { l: centre(pic('page-transport.jpg', 640)) + cap('Transportation: payment and ticket'),
      r: text('Transportation', 'One ticket, one wallet, one QR', [
        'Suggest combined transport when there is no direct route. Show timings and transfers.',
        'Use one ticket for the entire trip across participating transport services.',
        'Pay for travel and public services through a shared wallet.',
        'One QR code for bus and metro tickets; bus number, occupancy and time to reach the stop.'], 'One ticket for metro and feeder, paid from the Smart Wallet.') },
  ];
  document.head.insertAdjacentHTML('beforeend', `<style>
    .nb{position:absolute;left:${BX}px;top:${BY}px;width:${2 * PW}px;height:${PH}px;perspective:3200px}
    .nb-back{position:absolute;left:-22px;top:-16px;right:-22px;bottom:-22px;background:#e6dfce;border-radius:10px;box-shadow:0 30px 60px -20px rgba(16,24,40,.35)}
    .nb-pg{position:absolute;top:0;width:${PW}px;height:${PH}px;background:#fffdf7;overflow:hidden}
    .nb-l{left:0;border-radius:6px 0 0 6px}
    .nb-leaf{position:absolute;left:${PW}px;top:0;width:${PW}px;height:${PH}px;transform-style:preserve-3d;transform-origin:0 50%;
      transition:transform 1.1s cubic-bezier(.55,.05,.25,1),z-index 0s .55s}
    .nb-leaf.flipped{transform:rotateY(-180deg)}
    .nb-face{position:absolute;inset:0;background:#fffdf7;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
    .nb-face.front{border-radius:0 6px 6px 0}.nb-face.back{transform:rotateY(180deg);border-radius:6px 0 0 6px}
    .nb-face.front::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.14),rgba(0,0,0,0) 9%);pointer-events:none}
    .nb-face.back::after,.nb-l::after{content:'';position:absolute;inset:0;background:linear-gradient(270deg,rgba(0,0,0,.14),rgba(0,0,0,0) 9%);pointer-events:none}
    .nb-pn{position:absolute;bottom:20px;font:500 16px Inter,sans-serif;color:#94a3b8}
  </style>`);
  const book = document.createElement('div'); book.className = 'nb'; sc.appendChild(book);
  book.insertAdjacentHTML('beforeend', '<div class="nb-back"></div>');
  const left0 = document.createElement('div'); left0.className = 'nb-pg nb-l'; left0.innerHTML = SPREADS[0].l + '<span class="nb-pn" style="left:30px">1</span>'; book.appendChild(left0);
  const leaves = SPREADS.map((sp, i) => {
    const lf = document.createElement('div'); lf.className = 'nb-leaf';
    lf.innerHTML = `<div class="nb-face front">${sp.r}<span class="nb-pn" style="right:30px">${2 * i + 2}</span></div>` +
      (SPREADS[i + 1] ? `<div class="nb-face back">${SPREADS[i + 1].l}<span class="nb-pn" style="left:30px">${2 * i + 3}</span></div>` : '');
    book.appendChild(lf); return lf;
  });
  sc._setLevel = lvl => {
    const shown = Math.max(1, Math.min(SPREADS.length, lvl >= 99 ? SPREADS.length : lvl));
    leaves.forEach((lf, i) => { const fl = i < shown - 1; lf.classList.toggle('flipped', fl); lf.style.zIndex = fl ? i : 100 - i; });
  };
  sc._setLevel(1);

"""
s = s[:a] + new + s[b:]
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()
i = h.index("  {t:'Sketching the ideas'")
j = h.index('\n', i) + 1
steps = [
 ("Sketching the ideas", "The notebook opens on the workflow of the app: emergency services, safety, City Makers and transportation. Every page is a sketch on the left and what it meant on the right."),
 ("Sketch: press and hold for intensity", "Unsecure Area Marker, step 1. Press and hold to set how unsafe a place feels; the colour changes as you hold. Slide to decide the range."),
 ("Sketch: pin comments about the space", "Step 2. Pin a note or a voice comment about a space; the police can see those notes to track places in the city."),
 ("Sketch: submit anonymously", "Step 3. Submit complaints or suggestions anonymously, as text, recorded voice or robotic voice, with control over your level of anonymity."),
 ("Sketch: alert responders", "Report an incident. Alert responders for faster help, help bystanders seek assistance, share details with police for diversions."),
 ("Sketch: only when it matters", "Officers are notified only when an issue is reported by several people, prioritised by urgency."),
 ("Sketch: one ticket, one wallet, one QR", "Transportation. One ticket for the whole trip across participating services, paid from a shared wallet, with one QR code for bus and metro."),
]
block = ''.join("  {t:%r, els:['sketches'], reveal:%d, sub:[.05,.12,.95,.97], n:%r},\n" % (t, k + 1, n) for k, (t, n) in enumerate(steps))
h = h[:i] + block + h[j:]
open(p, 'w', encoding='utf-8').write(h)
print('ok')
