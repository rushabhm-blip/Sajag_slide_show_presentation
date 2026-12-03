"""Two closing scenes: the design process, step by step, and how AI was (and was not) used."""
p = 'js/extras.js'
s = open(p, encoding='utf-8').read()
b = s.index("  window.extraScenes = true;")
new = r"""  /* ---- the design process, step by step: what I did, and what each step led to ---- */
  const PY = 25000;
  const psec = (id, x, w, h, label) => { const e = section(id, x, w, h, label); e.style.top = PY + 'px'; return e; };
  sc = psec('process', 0, 2200, 1240, 'The design process');
  head(sc, 'How I got here', 'The design <em style="font-weight:400">process</em>', 0, 0, 2000);
  { const STAGES = [
      ['Noticed', 'Read the news: six real incidents, and one word missing from each.', 'a question: are we really safe?'],
      ['Checked the record', 'NCRB crime data and MoRTH pothole deaths, 2020 to 2024.', 'a gap between harm and reporting'],
      ['Found the overlaps', 'Safety, civic amenities and transport kept pulling on each other.', 'one problem, not three'],
      ['Defined it', 'Separate systems, so problems go unreported and help is hard to find.', 'what to research'],
      ['Met people', '24 street interviews, 7 stationary stakeholders, empathy maps, journeys.', '0 of 23 had reported'],
      ['Mapped the system', 'Iceberg, reinforcing loops, stakeholder ecosystem, leverage points.', 'where to intervene'],
      ['Wrote the brief', 'For whom, what, to enable, and through what.', 'a companion, not a complaint box'],
      ['Sketched by hand', 'Ideas, the paths I could have taken, and why I set some aside.', 'three problems to solve'],
      ['Designed the tracks', 'Last mile, reporting without fear, help fast: decisions, flows, screens.', 'a working prototype'],
      ['Tested and extended', 'User testing turned questions into decisions; then new features.', 'Sajag'],
    ];
    const D = window.DG, sv = D.base(sc), X = i => 40 + (i % 5) * 440, Yr = i => (i < 5 ? 250 : 720);
    // one dotted line through all ten, turning down from the first row into the second
    D.path(sv, `M${X(0)},${Yr(0)} L${X(4)},${Yr(4)} C${X(4) + 160},${Yr(4)} ${X(4) + 160},${(Yr(4) + Yr(5)) / 2} ${X(2)},${(Yr(4) + Yr(5)) / 2} C${X(0) - 140},${(Yr(4) + Yr(5)) / 2} ${X(0) - 140},${Yr(5)} ${X(0)},${Yr(5)} L${X(9)},${Yr(9)}`,
      { color: '#94a3b8', w: 2.5, dash: '2 9', dur: 4.6, delay: .2 });
    STAGES.forEach(([name, did, led], i) => {
      const x = X(i), y = Yr(i), dl = .3 + i * .42;
      D.dot(sv, x, y, 11, INK, dl);
      html(sc, x - 4, y + 26, 390, `<div style="display:flex;gap:12px;align-items:flex-start">
          <div style="background:#F5BFDF;color:${INK};border-radius:999px;min-width:36px;height:36px;display:flex;align-items:center;justify-content:center;font:800 17px 'Plus Jakarta Sans',sans-serif">${i + 1}</div>
          <div><div style="font:800 25px/1.15 'Plus Jakarta Sans',sans-serif;color:${INK}">${name}</div>
            <div style="font:500 19px/1.42 Inter,sans-serif;color:#53616C;margin-top:7px">${did}</div>
            <div style="font:600 18px/1.35 Inter,sans-serif;color:#0066ff;margin-top:9px">→ ${led}</div></div></div>`, 't pop', dl + .1);
    });
  }

  /* ---- AI in the process: where it helped, what I weighed, where I kept it out ---- */
  sc = psec('ai-use', 2600, 1900, 1040, 'How I used AI, and where I did not');
  head(sc, 'Authenticity', 'Where AI helped, <em style="font-weight:400">and where it did not belong</em>', 0, 0, 1900);
  { const COLS = [
      ['Where I used AI', '#0066ff', [
        ['Illustrating real incidents', 'The newspaper clippings are AI-made reconstructions of real, credited reports, and labelled as reconstructions.'],
        ['Building the prototype', 'AI coding tools turned my screens and flows into a working app, faster.'],
        ['Reading long sources, assembling the board', 'Pulling figures out of NCRB PDFs and laying out this presentation; every number checked against the source.'],
      ]],
      ['What I weighed', '#b45309', [
        ['Honesty', 'Anything generated is labelled. Nothing generated is shown as evidence.'],
        ['Privacy', 'No victims\' names, no real faces in the reconstructions.'],
        ['Accuracy', 'Every figure traces to NCRB, MoRTH or my interviews.'],
        ['People\'s voices', 'Quotes come from interviews, never written for them.'],
      ]],
      ['Where I kept AI out', '#287C55', [
        ['Talking to people', '24 interviews and field observation, in person.'],
        ['Making sense of it', 'Insights, journeys and the problem statement came from that research.'],
        ['Sketching and deciding', 'Ideas drawn by hand; design decisions made by me.'],
        ['Testing', 'Real people used the prototype; their reactions changed it.'],
      ]],
    ];
    COLS.forEach(([title, col, rows], c) => {
      const x = c * 640, d0 = .3 + c * .8;
      html(sc, x, 200, 580, `<div style="border-top:4px solid ${col};padding-top:16px;font:800 30px 'Plus Jakarta Sans',sans-serif;color:${col}">${title}</div>`, 't pop', d0);
      rows.forEach(([h, t], r) => html(sc, x, 290 + r * 180, 580,
        `<div style="font:700 23px/1.25 'Plus Jakarta Sans',sans-serif;color:${INK}">${h}</div><div style="font:500 19px/1.45 Inter,sans-serif;color:#53616C;margin-top:6px">${t}</div>`, 't pop', d0 + .2 + r * .15));
    });
  }

"""
s = s[:b] + new + s[b:]
open(p, 'w', encoding='utf-8').write(s)

p = 'index.html'
h = open(p, encoding='utf-8').read()
a = "  {t:'Less uncertainty. More confidence to report.'"
assert h.count(a) == 1
h = h.replace(a, """  {t:'How I got here: the design process', els:['process'], n:'Ten steps, in the order they happened. For each: what I did, and what it led to. The news led to a question, the data to a gap, the interviews to 0 of 23, the system map to where to intervene, and the tracks to the prototype.'},
  {t:'How I used AI, and where I did not', els:['ai-use'], n:'Where AI helped, what I weighed, and where I kept it out to keep the work authentic. DRAFT: confirm each item matches how you actually worked.'},
""" + a)
open(p, 'w', encoding='utf-8').write(h)
print('ok')
