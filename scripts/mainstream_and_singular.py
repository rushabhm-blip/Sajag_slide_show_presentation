"""New features become ordinary screens of each problem (no 'going further' label), and the
writing is first person singular: Sajag was a solo project."""
import re


def patch(p, pairs):
    s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        n = s.count(a)
        assert n >= 1, (p, a[:70])
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)


patch('js/tracks.js', [
    # the new screens continue the problem's own screens: same kicker, numbering continues
    ("""        const sc = screens(t, x, y, k, m, 'next-' + g, t.next,
          [`Problem ${t.n} · going further`, 'New in the app, <em style="font-weight:400">built since the case study</em>']);
        x += sc.offsetWidth + 300;
        steps.push({ t: `Problem ${t.n}: going further (${k + 1}–${m} of ${nt})`, els: [sc.id], n: t.nextNote });""",
     """        const S = t.screens.length;
        const sc = screens(t, x, y, S + k, S + m, 'next-' + g, [...t.screens, ...t.next],
          [`Problem ${t.n} · the screens`, t.nextHead]);
        x += sc.offsetWidth + 300;
        steps.push({ t: `Problem ${t.n}: the screens (${S + k + 1}–${S + m} of ${S + nt})`, els: [sc.id], n: t.nextNote });"""),
    ("    if (t.next) {   // going further: new features built into the app for this problem",
     "    if (t.next) {   // the rest of the problem's screens"),
    ("steps.push({ t: `Problem ${t.n}: the screens (${k + 1}–${Math.min(total, k + 2)} of ${total})`",
     "steps.push({ t: `Problem ${t.n}: the screens (${k + 1}–${Math.min(total, k + 2)} of ${total + (t.next ? t.next.length : 0)})`"),
    ("  TRACKS[0].nextNote = 'New in the app: the last mile does not have to be walked alone. After the bus,",
     "  TRACKS[0].nextHead = 'The last mile, <em style=\"font-weight:400\">not walked alone</em>';\n  TRACKS[0].nextNote = 'The last mile does not have to be walked alone. After the bus,"),
    ("  TRACKS[1].nextNote = 'New in the app: reporting without reporting.",
     "  TRACKS[1].nextHead = 'Reporting, <em style=\"font-weight:400\">without filing a report</em>';\n  TRACKS[1].nextNote = 'Reporting without reporting."),
    ("  TRACKS[2].nextNote = 'New in the app: help from the people already there.",
     "  TRACKS[2].nextHead = 'Help from the people <em style=\"font-weight:400\">already there</em>';\n  TRACKS[2].nextNote = 'Help from the people already there."),
    ("  /* ---------------- going further: new in the app, captured from the running prototype ---------------- */",
     "  /* ---------------- more screens per problem, captured from the running prototype ---------------- */"),
    # solo project: I, not we
    ("Nobody we interviewed had reported", "Nobody I interviewed had reported"),
    ("people we interviewed had felt unsafe", "people I interviewed had felt unsafe"),
    ("What we saw in interviews", "What I saw in interviews"),
    ("What we saw in the interviews", "What I saw in the interviews"),
    ("'We decided'", "'I decided'"),
    ("'We avoided'", "'I avoided'"),
    ("Alternative we considered", "Alternative I considered"),
    ("Our interviews found 0 of 23", "My interviews found 0 of 23"),
    ("What we decided, what we deliberately avoided", "What I decided, what I deliberately avoided"),
    ("(what we saw)", "(what I saw)"),
])

patch('js/extras.js', [
    ("Problem 03 · going further", "Problem 03 · how help is found"),
    ("We met people <em", "I met people <em"),
])

patch('index.html', [
    ("The gap is our reading, not an NCRB finding.", "The gap is my reading, not an NCRB finding."),
    ("What we find at the overlaps", "What I found at the overlaps"),
    ("we could not confirm.", "I could not confirm."),
    ("We follow three of them closely.", "I follow three of them closely."),
    ("these are only the ones we followed.", "these are only the ones I followed."),
])
print('ok')
