"""The three paths, each with a low-fidelity wireframe so the difference shows at a glance."""
p = 'index.html'
h = open(p, encoding='utf-8').read()


def rep(a, b):
    global h
    assert h.count(a) == 1, a[:70]
    h = h.replace(a, b)


G = '#94a3b8'
bar = lambda w, hgt=8, c='#cbd5e1', m='6px 0': f'<div style="width:{w};height:{hgt}px;border-radius:4px;background:{c};margin:{m}"></div>'
box = lambda hgt, txt='': f'<div style="height:{hgt}px;border:2px solid #cbd5e1;border-radius:8px;margin:7px 0;font:600 12px Inter,sans-serif;color:{G};display:flex;align-items:center;justify-content:center">{txt}</div>'


def phone(w, hgt, inner, head):
    return (f'<div style="width:{w}px;height:{hgt}px;border:3px solid {G};border-radius:20px;padding:12px 11px;box-sizing:border-box;background:#fff;flex:none">'
            f'<div style="font:700 13px Inter,sans-serif;color:#475569;text-align:center;padding-bottom:7px;border-bottom:2px solid #e2e8f0;margin-bottom:6px">{head}</div>{inner}</div>')


# A: one department's complaint form, nothing else
A = phone(170, 300, bar('60%') + box(26, 'Category') + box(26, 'Location') + box(56, 'Photo') +
          '<div style="height:28px;border-radius:8px;background:#94a3b8;margin-top:10px;font:700 12px Inter;color:#fff;display:flex;align-items:center;justify-content:center">Submit</div>',
          'Road complaint')
# B: three separate apps, three logins, no link between them
def mini(name):
    return phone(112, 220, bar('70%') + box(24, 'Log in') + bar('90%') + bar('60%') + box(40), name)
B = '<div style="display:flex;gap:12px;align-items:center">' + mini('Transit') + mini('SOS') + mini('Complaints') + '</div>'
# C: one app, one pass, every need on one home
tile = lambda t: f'<div style="height:52px;border:2px solid #cbd5e1;border-radius:10px;font:700 12px Inter,sans-serif;color:#475569;display:flex;align-items:center;justify-content:center">{t}</div>'
C = phone(170, 300, bar('55%') +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0">' + ''.join(tile(t) for t in ['Transit', 'Safety', 'Report', 'Parking']) + '</div>' +
          '<div style="height:34px;border-radius:8px;border:2px dashed #94a3b8;font:700 12px Inter,sans-serif;color:#475569;display:flex;align-items:center;justify-content:center">One pass</div>',
          'Sajag')


def wf(inner, cap):
    return (f'\n        <div class="wf">{inner}</div>\n        <div class="wfcap">{cap}</div>')


rep("""        <div class="eg">A better complaint form for one civic body.</div>
        <div class="pro">Quick, one clear owner.</div>
        <div class="con">Solves one slice; the problems sit at the overlaps.</div></div>""",
    """        <div class="eg">Improve just one department's complaint form, for example road repairs.</div>
        <div class="pro">Quick, one clear owner.</div>
        <div class="con">Solves one slice; the problems sit at the overlaps.</div>""" + wf(A, 'One form, for one department') + "</div>")
rep("""        <div class="eg">Transit app, SOS app, complaints app.</div>
        <div class="pro">Each one stays simple.</div>
        <div class="con">That is the city today: disconnected systems.</div></div>""",
    """        <div class="eg">Build several separate apps: one for transit, one for SOS, one for complaints.</div>
        <div class="pro">Each one stays simple.</div>
        <div class="con">That is the city today: disconnected systems.</div>""" + wf(B, 'Three apps, three logins, nothing shared') + "</div>")
rep("""        <div class="con">Bigger scope; agencies must take part.</div></div>""",
    """        <div class="con">Bigger scope; agencies must take part.</div>""" + wf(C, 'One app, one pass, every need') + "</div>")

rep("  #options{left:10600px;top:3150px;width:2000px;height:820px}",
    "  #options{left:10600px;top:3150px;width:2000px;height:1180px}\n"
    "  .opt{display:flex;flex-direction:column}\n"
    "  .opt .wf{margin-top:auto;padding-top:26px;height:330px;display:flex;align-items:center;justify-content:center;border-top:1px dashed var(--faint)}\n"
    "  .opt .wfcap{text-align:center;font:600 17px Inter,sans-serif;color:var(--ink2);margin-top:12px}")
open(p, 'w', encoding='utf-8').write(h)
print('ok')
