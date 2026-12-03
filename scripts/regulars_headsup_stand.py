"""Board: Problem 01 gets 'People you know, autos you can trust' (regulars, verified auto stand);
Problem 03 gets 'Warned before, not after' (heads-up: spoken when walking, felt on a two-wheeler)."""
p = 'js/tracks.js'
s = open(p, encoding='utf-8').read()


def rep(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b)


rep("""  ];
  TRACKS[0].nextGroups = [3, 3];""",
    """    ['app/next-regulars-suggest', 585, 1266, 'Same bus, same stop: your regulars', [[0.05, 0.077, 0.95, 0.335, 'The app notices the same women getting off together.'], [0.05, 0.355, 0.95, 0.486, 'Everyone has to say yes; anyone can leave without a reason.']],
      'Matching strangers fresh every night. Rejected: trust grows with the same faces, week after week.'],
    ['app/next-regulars-group', 585, 1266, 'Tonight: who is on the bus', [[0.05, 0.323, 0.95, 0.566, 'Who from the group is on the bus tonight.'], [0.05, 0.584, 0.95, 0.646, 'Walk or share an auto, with people you know.']], null],
    ['app/next-auto-stand', 585, 1266, 'A verified auto stand at the stop', [[0.05, 0.243, 0.95, 0.441, 'Permit and licence checked; offered first to women at night.'], [0.05, 0.495, 0.95, 0.72, 'Rated by women riding at night.']], null],
  ];
  TRACKS[0].nextGroups = [3, 3, 3];""")
rep("""'The last mile, <em style="font-weight:400">not ridden alone</em>'];""",
    """'The last mile, <em style="font-weight:400">not ridden alone</em>', 'People you know, <em style="font-weight:400">autos you can trust</em>'];""")
rep("""and each rider confirms she is home.'];""",
    """and each rider confirms she is home.', 'People you know, and autos you can trust. Sajag notices the same women getting off the same night bus and suggests a standing group; everyone has to say yes. The stand at the stop is verified: permits checked, rated by women riding at night, and offered to women riders first.'];""")

k = s.index("  TRACKS[2].nextHead = ")
j = s.rindex("  ];", 0, k)
s = s[:j] + """    ['app/next-headsup-walk', 585, 1266, 'Walking: the hazard, spoken', [[0.05, 0.152, 0.95, 0.344, 'A short spoken warning, before you reach it.'], [0.05, 0.447, 0.95, 0.687, "What is ahead on your walk, from people's reports."]], null],
    ['app/next-headsup-ride', 585, 1266, 'On a two-wheeler: the hazard, felt', [[0.05, 0.152, 0.95, 0.326, 'Felt, not seen: the phone or watch buzzes.'], [0.05, 0.474, 0.95, 0.752, 'One rhythm per hazard, so you know which without looking.']],
      'A sound or a pop-up on the screen. Rejected: a rider cannot look at the phone, and a helmet muffles sound.'],
""" + s[j:]
k = s.index("  TRACKS[2].nextHead = ")
s = s[:k] + """  TRACKS[2].nextGroups = [3, 2];
  TRACKS[2].nextHeads = [null, 'Warned before, <em style="font-weight:400">not after</em>'];
  TRACKS[2].nextNotes = [null, 'Warned before, not after. Reported hazards on your route reach you before you reach them. Walking: a short spoken warning in your earphones. On a two-wheeler: the phone or watch buzzes in a rhythm, one per kind of hazard, so the rider keeps eyes on the road.'];
""" + s[k:]
open(p, 'w', encoding='utf-8').write(s)
print('ok')
