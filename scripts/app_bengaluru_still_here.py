"""Safety screen: Bengaluru (Peenya) instead of the Pune placeholders, and the 'Still here?' check."""
import os
os.chdir(r'E:\slide show sajag\sajag\app\src')


def patch(p, pairs):
    s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) >= 1, (p, a[:70])
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)


patch('components/screens/SafetyScreen.jsx', [
    ("    lat: 18.5208,\n    lng: 73.8512,", "    lat: 13.0341,\n    lng: 77.5291,"),
    ("area: 'Congress House Rd'", "area: 'Peenya 2nd Stage, 6th Main'"),
    ("    lat: 18.5238,\n    lng: 73.8592,", "    lat: 13.0371,\n    lng: 77.5371,"),
    ("area: 'Canal River Walkway'", "area: 'Underpass near Peenya Industry metro'"),
    ("    lat: 18.5165,\n    lng: 73.8530,", "    lat: 13.0330,\n    lng: 77.5333,"),
    ("distance: '420 m away',\n    area: 'Near Gangotri Chowk'", "distance: '25 m away',\n    area: 'Peenya Main Road, near the bus stop'"),
    ("    lat: 18.5158,\n    lng: 73.8625,", "    lat: 13.0291,\n    lng: 77.5404,"),
    ("area: 'Raviwar Peth Market Lane'", "area: 'Tumakuru Road service lane'"),
    ("    // Centered around Shaniwar Wada, Pune (matching the reference mockup)", "    // Centred on Peenya, Bengaluru (the app's default location)"),
    ("[18.5195, 73.8553]", "USER_POS"),
    ("Near Shaniwar Wada", "Near Peenya Metro"),
    ("// 4 DUMMY SAFETY COMPLAINTS (Plotted matching the reference mockup)",
     "// The user's position (Peenya, Bengaluru) and four sample alerts around it\nconst USER_POS = [13.0328, 77.5332];\nconst STILL_HERE_RADIUS_M = 30;\n\n// 4 DUMMY SAFETY COMPLAINTS (Plotted matching the reference mockup)"),
])
patch('services/safetySnapshotService.js', [
    ("[18.5204 + (Math.random() - 0.5) * 0.01, 73.8567 +", "[13.0328 + (Math.random() - 0.5) * 0.01, 77.5332 +"),
    ("'Near Shivaji Road (Auto-tagged via GPS)'", "'Near Peenya Main Road (Auto-tagged via GPS)'"),
])
patch('components/common/PendingSnapshotPromptModal.jsx', [("'Near Shivaji Road'", "'Near Peenya Main Road'")])
print('ok')
