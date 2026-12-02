"""Put the three problem tracks into the board's step order and drop the scenes they replace."""
p = 'index.html'
s = open(p, encoding='utf-8').read()


def drop_line(prefix):
    global s
    i = s.index(prefix)
    j = s.index('\n', i) + 1
    s = s[:i] + s[j:]


for t in ["  {t:'Reporting, today'", "  {t:'What the citizen sees'", "  {t:'Her walk, with Sajag'",
          "  {t:'Her walk, continued'", "  {t:'Her walk, the whole story'", "  {t:'Reporting, with Sajag'"]:
    drop_line(t)

# tracks go right after the overall decision, before "How Sajag works"
a = "  {t:'How Sajag works', els:['flows']"
assert s.count(a) == 1
s = s.replace(a, "  ...(window.trackSteps ? trackSteps() : []),\n  {t:'Every incident now has an answer', els:['decision'], n:'Back to the clippings: each one maps to a feature we just walked through.'},\n" + a)

# the old open-pit strips (ChatGPT placeholders) and the generic screens scene are replaced by the tracks
a = s.index("  <!-- Before / after story strips")
b = s.index("  <!-- Edge cases -->")
s = s[:a] + s[b:]
a = s.index("  <!-- App screens -->")
b = s.index("</section>", a) + len("</section>")
s = s[:a] + s[b:]
s = s.replace("  {t:'Reporting, today', els:['sb-before']", "  //")

# load the tracks module after the diagram helpers
a = '<script src="js/diagrams.js"></script>'
assert s.count(a) == 1
s = s.replace(a, a + '\n<script src="js/tracks.js"></script>')
open(p, 'w', encoding='utf-8').write(s)
print('ok')
