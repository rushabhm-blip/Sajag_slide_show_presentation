p='js/diagrams.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("p: [300, 590, 200,","p: [250, 590, 190,")
rep("s: [860, 590, 150,","s: [920, 590, 150,")
rep("m: [1300, 270, 130,","m: [1330, 270, 130,")
rep("c: [1440, 560, 125,","c: [1480, 560, 125,")
rep("e: [1330, 840, 120,","e: [1360, 840, 120,")
rep("y: [1000, 900, 110,","y: [1090, 880, 100,")
rep("g: [1680, 230, 105,","g: [1700, 230, 105,")
rep("svgEl('path', { d: `M500,560 L710,560`, stroke: INK, 'stroke-width': 2.5, 'marker-end': '', fill: 'none' }, withS);\n    svgEl('path', { d: `M710,625 L500,625`, stroke: INK, 'stroke-width': 2.5, fill: 'none' }, withS);\n    svgEl('polygon', { points: '710,560 696,552 696,568', fill: INK }, withS);\n    svgEl('polygon', { points: '500,625 514,617 514,633', fill: INK }, withS);",
"svgEl('path', { d: `M450,560 L760,560`, stroke: INK, 'stroke-width': 2.5, fill: 'none' }, withS);\n    svgEl('path', { d: `M760,625 L450,625`, stroke: INK, 'stroke-width': 2.5, fill: 'none' }, withS);\n    svgEl('polygon', { points: '768,560 752,551 752,569', fill: INK }, withS);\n    svgEl('polygon', { points: '442,625 458,616 458,634', fill: INK }, withS);")
rep("const a1 = svgEl('text', { x: 605, y: 545,","const a1 = svgEl('text', { x: 605, y: 542,")
rep("const a2 = svgEl('text', { x: 605, y: 655,","const a2 = svgEl('text', { x: 605, y: 660,")
rep("const tl = svgEl('text', { x: 560, y: 1010, 'font-family': 'Inter,sans-serif', 'font-size': 24, fill: C.red }, today);",
    "const tl = svgEl('text', { x: 60, y: 1040, 'font-family': 'Inter,sans-serif', 'font-size': 26, fill: C.red }, today);")
rep("const tw = svgEl('text', { x: 560, y: 1010, 'font-family': 'Inter,sans-serif', 'font-size': 24, fill: '#287C55' }, withS);",
    "const tw = svgEl('text', { x: 60, y: 1040, 'font-family': 'Inter,sans-serif', 'font-size': 26, fill: '#287C55' }, withS);")
open(p,'w',encoding='utf-8').write(s); print('ok')
