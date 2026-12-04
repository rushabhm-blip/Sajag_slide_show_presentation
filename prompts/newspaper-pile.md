# Newspaper pile: ChatGPT image prompts

## v4 (2026-12-04): a fresh newspaper, headline first

What changed from v3: the pages looked like old, torn, yellowed paper, and the photo, body text and "What was missing" box competed with the headline. v4 is a clean, current newspaper cutting where **the headline is the first and biggest thing you read**. Everything else is quieter. The "What was missing" box is gone from the image, because the card next to each clipping on the board already says it.

**Save each image in `images/` with these names** (new names, so the browser does not show the old cached ones). The board uses them automatically and falls back to the old images until they exist:

| Clipping | File name |
|---|---|
| Swargate depot | `images/news-swargate.jpg` |
| Pothole, Bengaluru | `images/news-pothole.jpg` |
| Janakpuri pit | `images/news-pit.jpg` |
| Dark road, Lohgaon | `images/news-dark.jpg` |
| Last mile (feature) | `images/news-lastmile.jpg` |
| Moshi waste mound | `images/news-moshi.jpg` |

The ground rules from v3 still apply: made-up masthead only, our own headline wording, no victim names, no people shown in incident photos, and a source line on the slide.

**Tip:** make all six in the **same ChatGPT chat**, one after another, and start each with "Same style as the last one." That keeps the masthead, paper and type consistent. If a word is wrong, reply: *"Same image, fix the spelling. The headline must read exactly: '...'. Change nothing else."*

### STYLE ANCHOR v4 (paste at the start of every prompt)

> A single newspaper cutting from today's paper, photographed straight from above on a plain pure-white background with a soft, even shadow. Fresh, clean, bright off-white newsprint (not yellow, not aged, no stains, no torn or burnt edges): the cutting has straight, neatly scissor-cut edges and lies perfectly flat. Modern broadsheet design, crisp black ink, generous white space, a clear grid. Portrait 3:4.
>
> Hierarchy, from loudest to quietest:
> 1. HEADLINE: the dominant element, very large, heavy black serif (like a modern broadsheet front page), spanning the full width, taking about a quarter of the page, tightly leaded, perfectly sharp and spelled exactly as given.
> 2. A thin red rule above the headline and a small red kicker label (given below), the only colour on the page apart from the photo.
> 3. Subhead: one line or two in a lighter italic serif, clearly smaller than the headline.
> 4. Photo: one sharp, modern, full-colour but muted news photograph, below the subhead, no larger than a third of the page.
> 5. Caption and body text: small and grey, only a few short lines, deliberately quiet so they never compete with the headline.
>
> Masthead at the top, small and slim (not dominant): "THE CITY CHRONICLE" in a clean modern serif, with the dateline under a hairline rule. No other logos, no adverts, no extra headlines, no side boxes.

---

### 1. Swargate depot, Pune: `news-swargate.jpg`

> [STYLE ANCHOR v4]
> Red kicker: "PUNE"
> Dateline (small, under the masthead): "PUNE · 25 FEBRUARY 2025"
> Headline: "Woman Assaulted Inside Parked Bus at Swargate Depot"
> Subhead: "Accused arrested three days later; inquiry ordered into depot lapses"
> Photo: a lone state-transport bus parked at the far end of a dim depot yard at dusk, windows dark, no people visible.
> Caption (tiny, grey): "A parked bus inside the depot yard."
> Body (tiny, grey, three short lines): "A woman waiting for a bus home was misled about where it was and taken to a parked bus inside the depot. The accused was arrested on 28 February."

### 2. Pothole, Bengaluru: `news-pothole.jpg`

> [STYLE ANCHOR v4]
> Red kicker: "BENGALURU"
> Dateline: "BENGALURU · 29 SEPTEMBER 2025"
> Headline: "Student, 22, Run Over by Lorry While Avoiding Pothole"
> Subhead: "Scooter fell near Budigere Cross; public anger over road conditions"
> Photo: a scooter lying beside a deep, water-filled pothole on a city road in daylight, a heavy tipper lorry blurred in the background, no people shown.
> Caption: "She fell while trying to avoid the pothole."
> Body: "The student, a second-year B.Com student, was riding to college when she fell. A tipper lorry then ran over her. The driver was arrested."

### 3. Janakpuri pit, Delhi: `news-pit.jpg`

> [STYLE ANCHOR v4]
> Red kicker: "NEW DELHI"
> Dateline: "NEW DELHI · 6 FEBRUARY 2026"
> Headline: "Biker, 25, Dies After Falling Into Jal Board Pit in Janakpuri"
> Subhead: "Three engineers suspended; probe ordered"
> Photo: an open excavation beside a city road at night under a streetlight, a single loose strip of mesh and tape in front of it, no people shown.
> Caption: "The pit was dug for pipeline work."
> Body: "The rider fell into the pit overnight and died. The Delhi Jal Board says the site was barricaded. The family alleges negligence."

### 4. Dark road, Lohgaon, Pune: `news-dark.jpg`

> [STYLE ANCHOR v4]
> Red kicker: "PUNE"
> Dateline: "PUNE · JULY 2025"
> Headline: "Woman Molested on Dark Lohgaon Road; No Lights, No CCTV"
> Subhead: "She says police declined to register a complaint as she could not identify the rider"
> Photo: a long, empty, unlit road at night beside a perimeter fence, the only light far in the distance, no people or vehicles.
> Caption: "The stretch has no streetlights or cameras."
> Body: "The woman has asked the civic body to light the road. She says the darkness left her unable to identify the man."

### 5. Last mile, Bengaluru (feature): `news-lastmile.jpg`

> [STYLE ANCHOR v4]
> Red kicker: "FEATURE"
> Dateline: "FEATURE · BENGALURU"
> Headline: "After the Last Bus, the Walk Home Begins"
> Subhead: "Night-shift workers say no transport covers the final stretch, and the lights are few"
> Photo: a lit bus shelter on a main road late at night, one woman seen from behind walking away from it into a dim side street, face not visible.
> Caption: "The bus stops on the main road. Home is a walk away."
> Body: "Women who work late say buses end at the main road and the last stretch has no transport and little light."

### 6. Moshi waste mound, Pimpri-Chinchwad: `news-moshi.jpg`

> [STYLE ANCHOR v4]
> Red kicker: "PIMPRI-CHINCHWAD"
> Dateline: "PIMPRI-CHINCHWAD · 8 JULY 2026"
> Headline: "Garbage Mound Collapses on Waste Plant Building; Nine Dead"
> Subhead: "Rescue lasted about 84 hours; cause under inquiry"
> Photo: a large slumped mound of waste pressing against a damaged low industrial building after rain, overcast sky, no people shown.
> Caption: "Heavy rain destabilised the waste mound."
> Body: "A section of the old waste mound slid into the plant's administrative building after heavy rain. The last missing worker was found on 12 July."

---

# Earlier versions (kept for the verified facts and sources)


## Read this first

- Each clipping below is built on a real, reported incident, with the real city and date. Details were checked against news reports found on 2 Dec 2026.
- The page itself is a reconstruction. The masthead "THE CITY CHRONICLE" is made up, and the headline wording is ours, not copied from any outlet. Do not put a real paper's name or logo on it, because that would pass off a fake page as a real one.
- On each slide, add a small source line such as "Source: Business Standard, 6 Feb 2026" so anyone can check it. The links are at the bottom of this file.
- No victim names. Where a report names the person, leave it out.
- If you want the exact printed headline of a real paper, show a screenshot of the real article as a quoted, credited inset. Don't recreate it as a clipping.

## Tips for ChatGPT

- One clipping per image, portrait 3:4, plain background.
- If a word is misspelled, reply in the same chat: *"Same image, fix the spelling. The headline must read exactly: '...'. Change nothing else."*
- Only the headline, dateline, subhead and caption need to be legible.

---

## STYLE ANCHOR (paste at the start of every prompt)

> A single vintage newspaper page photographed flat from above on a plain white background. Aged cream newsprint, torn edges, a fold crease, one halftone black-and-white photograph, serif headline type, sober documentary tone. Masthead reads exactly: "THE CITY CHRONICLE". Portrait 3:4. All printed words must be sharp, correctly spelled and exactly as given below, with the headline in large bold serif type across the full width.

---

## 1. Swargate depot, Pune (25 Feb 2025)

Verified: on 25 Feb 2025 a woman waiting at Swargate bus depot was misled about where her bus was, taken to a parked MSRTC bus in the depot and assaulted. The accused was arrested on 28 Feb 2025 in Shirur taluka. The state transport minister ordered a departmental inquiry into two depot officials over lapses. Keep this non-graphic, with no person in the image.

> [STYLE ANCHOR]
> Dateline (small, above headline): "PUNE · 25 FEBRUARY 2025"
> Headline (large): "Woman Assaulted Inside Parked Bus at Swargate Depot"
> Subhead (smaller, italic): "Accused arrested three days later; inquiry ordered into depot lapses"
> Photo: a lone state-transport bus parked at the far end of a dim depot yard at dusk, windows dark, no people visible.
> Photo caption (tiny): "A parked bus inside the depot yard."
> Body (small, two columns, a few lines): "A woman waiting for a bus home was misled about where it was and taken to a parked bus inside the depot. The accused was arrested on 28 February."
> Side box titled "WHAT WAS MISSING": "A quick way to flag an unattended bus in the yard."

Not verified: that people nearby had noticed the bus beforehand, or how long it had stood there. Reports say it was parked in the depot. Only say more if you have a source.

---

## 2. Bengaluru pothole (29 Sep 2025)

Verified: on 29 Sep 2025 a 22-year-old B.Com student was riding a scooter near Budigere Cross and fell while avoiding a pothole. A tipper lorry ran over her and a case was registered for death by negligence. The driver was arrested.

> [STYLE ANCHOR]
> Dateline: "BENGALURU · 29 SEPTEMBER 2025"
> Headline (large): "Student, 22, Run Over by Lorry While Avoiding Pothole"
> Subhead: "Scooter fell near Budigere Cross; public anger over road conditions"
> Photo: a scooter lying beside a deep, water-filled pothole on a city road, a heavy tipper lorry blurred in the background, no people shown.
> Photo caption (tiny): "She fell while trying to avoid the pothole."
> Body (small, two columns, a few lines): "The student, a second-year B.Com student, was riding to college when she fell. A tipper lorry then ran over her. The driver was arrested."
> Side box titled "WHAT WAS MISSING": "A fast way to report a pothole and see it get fixed."

Not verified: how long the pothole had been there, or whether anyone had reported it. Don't claim that on the slide unless you find a source.

---

## 3. Janakpuri pit, Delhi (5-6 Feb 2026)

Verified: a 25-year-old bank employee on a motorcycle fell into a deep pit dug for Delhi Jal Board work in Janakpuri, West Delhi, overnight on 5-6 Feb 2026, and died. On 6 Feb three DJB engineers were suspended and a probe was ordered. An FIR was registered against the contractor and DJB officials. The family alleged negligence. A DJB inquiry later found safety lapses.

Disputed: the DJB said the pit was barricaded with green mesh. The family said it was not. Show both, or leave it out.

> [STYLE ANCHOR]
> Dateline: "NEW DELHI · 6 FEBRUARY 2026"
> Headline (large): "Biker, 25, Dies After Falling Into Jal Board Pit in Janakpuri"
> Subhead: "Three engineers suspended; probe ordered"
> Photo: an open excavation beside a city road at night, a single loose strip of mesh and tape in front of it, no people shown.
> Photo caption (tiny): "The pit was dug for pipeline work."
> Body (small, two columns, a few lines): "The rider fell into the pit overnight and died. The Delhi Jal Board says the site was barricaded. The family alleges negligence."
> Side box titled "WHAT WAS MISSING": "A way for anyone passing to flag an unsafe pit at once."

---

## 4. Dark road, Lohgaon, Pune (July 2025)

Verified: in July 2025 a woman said she was molested by a rider while on her moped on Lohgaon Road near Pune airport. The road had no streetlights or CCTV, so she could not identify the man. She said the police did not register the complaint because she could not give a face or number plate. She complained to the PMC and asked for lighting.

Only the month is known, so I left out the day on purpose.

> [STYLE ANCHOR]
> Dateline: "PUNE · JULY 2025"
> Headline (large): "Woman Molested on Dark Lohgaon Road; No Lights, No CCTV"
> Subhead: "She says police declined to register a complaint as she could not identify the rider"
> Photo: a long empty road at night near an airport, streetlights dead along the stretch, no people shown.
> Photo caption (tiny): "The stretch has no streetlights or cameras."
> Body (small, two columns, a few lines): "The woman has asked the civic body to light the road. She says the darkness left her unable to identify the man."
> Side box titled "WHAT WAS MISSING": "A way to mark a dark stretch before something happens."

---

## 5. Last-mile gap (feature clipping, not an incident)

Searched: I found no dated incident that shows "stranded for lack of last-mile transport, then harmed". What exists is reporting on the problem itself. So this clipping is a feature story, not breaking news, and it should say so. Do not give it an incident date.

Verified reporting to cite: Deccan Herald on a Bengaluru woman with no transport after leaving a BMTC bus on Old Airport Road, in an area with few streetlights; Feminism in India (18 Feb 2026) on night shifts and the last mile; The Wire on Bengaluru night-shift workers who are not given transport home.

> [STYLE ANCHOR]
> Dateline (small): "FEATURE · BENGALURU"
> Headline (large): "After the Last Bus, the Walk Home Begins"
> Subhead: "Night-shift workers say no transport covers the final stretch, and the lights are few"
> Photo: a woman seen from behind, small in the frame, standing alone at a dim bus stop on the city outskirts at night, an empty road ahead.
> Photo caption (tiny): "The bus stops on the main road. Home is a walk away."
> Body (small, two columns, a few lines): "Women who work late say buses end at the main road and the last stretch has no transport and little light. Many walk it alone."
> Side box titled "WHAT WAS MISSING": "Last-mile connection built into the same ticket."

Do not claim a specific woman or date. This matches your traveller from the sketch.

---

## 6. Garbage: Moshi depot collapse, Pimpri-Chinchwad (8 July 2026)

Verified: on 8 July 2026, around 1:30 pm, a legacy waste mound at the Moshi waste depot slid into the administrative building of the PCMC waste-to-energy plant after heavy rain. The final toll was nine dead after about 84 hours of rescue work (last body recovered on 12 July). Officials had not settled the cause at the time of reporting. One report says the CPCB had flagged non-compliance at the plant in 2025, and residents have since demanded accountability.

Fit: this is a much larger event than a "garbage black spot", and it shows what neglected waste can become. I'd use it as the dramatic end of the garbage thread, and not claim it came from an unreported complaint. Check each claim against the source before you use it.

> [STYLE ANCHOR]
> Dateline: "PIMPRI-CHINCHWAD · 8 JULY 2026"
> Headline (large): "Garbage Mound Collapses on Waste Plant Building; Nine Dead"
> Subhead: "Rescue lasted about 84 hours; cause under inquiry"
> Photo: a large hillside of garbage beside a low administrative building, partly buried, rescue floodlights at dusk, no people shown.
> Photo caption (tiny): "Heavy rain destabilised the waste mound."
> Body (small, two columns, a few lines): "A section of the old waste mound slid into the plant's administrative building. The last missing worker was found on 12 July."
> Side box titled "WHAT WAS MISSING": "A way to flag a failing waste site before it fails."

Keep it respectful, with no victims' names or images of bodies.

---

## 7. Optional pile shot

> A tabletop view from above of a pile of four overlapping vintage newspaper clippings, each tilted at a different angle, shadows between them, halftone photographs of a parked bus, a pothole, a pit and a dark road. The top clipping's headline reads exactly "Biker, 25, Dies After Falling Into Jal Board Pit in Janakpuri". Other headlines may be partly hidden. Plain white background. 16:9.

---

## Sources to credit on the slides

- Swargate: [Business Standard](https://www.business-standard.com/india-news/pune-msrtc-bus-rape-case-accused-arrested-brought-to-police-station-125022800128_1.html), [Scroll](https://scroll.in/latest/1079724/pune-man-who-allegedly-raped-woman-inside-bus-at-swargate-arrested)
- Bengaluru pothole: [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/college-girl-crushed-to-death-by-lorry-while-trying-to-avoid-pothole-in-bengaluru-3747569), [Free Press Journal](https://www.freepressjournal.in/amp/education/karnataka-22-year-old-bcom-student-run-over-by-tipper-lorry-while-trying-to-avoid-pothole-in-bengaluru)
- Janakpuri pit: [Business Standard](https://www.business-standard.com/india-news/biker-dies-falling-delhi-jal-board-open-pit-janakpuri-probe-ordered-126020600777_1.html), [Business Today](https://www.businesstoday.in/india/story/three-engineers-suspended-delhi-govt-orders-probe-after-biker-falls-and-dies-in-jal-board-pit-514994-2026-02-06), [Outlook (inquiry findings)](https://www.outlookindia.com/national/delhi-jal-board-probe-finds-safety-lapses-in-janakpuri-pit-death-rider-was-going-against-traffic)
- Last mile: [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/scary-last-mile-walk-back-2176414), [Feminism in India](https://feminisminindia.com/2026/02/18/the-last-mile-home-nights-shifts-and-the-crisis-of-urban-mobility/), [The Wire](https://thewire.in/gender/bangalore-night-shift-women-travel)
- Moshi collapse: [Outlook](https://www.outlookindia.com/national/pune-waste-plant-collapse-toll-rises-to-9-as-last-body-recovered), [Free Press Journal timeline](https://www.freepressjournal.in/pune/from-collapse-to-final-recovery-full-timeline-of-the-pcmcs-garbage-depot-disaster-that-killed-9-in-punes-moshi)
- Lohgaon Road: [The Bridge Chronicle](https://www.thebridgechronicle.com/pune/pune-woman-molested-near-airport-road-lohgaon-safety-concerns-raised)
