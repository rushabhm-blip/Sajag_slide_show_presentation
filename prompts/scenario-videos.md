# Scenario videos: how a person uses each Sajag feature

Pipeline (current): Google Flow, image mode (Nano Banana) makes ONE start image (16:9) in the board's line
style → Flow, video mode (Omni 1.2 Flash, Ingredients, 720p, 8 s) animates it as one single continuous
shot, with the start image added as an ingredient → audio stripped with ffmpeg → `videos/` → plays on the
board beside the real prototype screens (the `SCN` entries in `js/tracks.js`).

Earlier clips (1–3 below) used a first and a last frame made in ChatGPT and Flow "Frames to video".
Single shots from one start image cut less and keep the style better, so the newer clips use that.

## Video prompt pattern (single shot)
"One single continuous shot, locked static camera, no cut, no camera movement, no zoom, silent with no
sound or voice. Keep the exact hand-drawn line style of the start image: thin black outlines on pure
white, only the <X> coloured, nothing else coloured. <the action, slow and small>. Gentle, calm motion,
nothing abnormal, no other people, no text on screen."

## Style rule (repeat in every frame prompt)
Thin even black outlines on pure white. No shading, no grey, no hatching, no filled black areas; hair as
outline. Night is shown only by a streetlight or a small moon drawn in line. The ONLY colour is the flat
fill on the main character's clothing. Background almost empty: one or two objects. No text, no logos.
Phone screens are simple sketched shapes (a map line, a rounded button, small round avatars, a check).

## Characters (same as the board)
- Woman commuter: Indian, about 30, long low ponytail, sage green kurta (#9DB38A), large tote bag.
- Student: Indian, about 20, pink top, backpack (as in the Problem 02 storyboard).

## Flow prompt rule (repeat in every video prompt)
Keep the exact line-drawing style of the frames: black outlines on white, only the clothing coloured, no
shading appears at any point. Calm, slow, small natural movements. Camera mostly still. No text.

---

## 1 · Walk with me (Problem 01, last mile)
- First frame: she has just stepped off a bus at night, looking at her phone (map line, one big button);
  two women from the same bus stand behind her.
- Last frame: the three women walk together along the footpath under a streetlight; her phone in hand
  shows three small avatars.
- Action: she taps the button; the screen shows avatars joining; the two women look up from their phones,
  nod, and the three start walking together.

## 2 · Report and follow (Problem 02, reporting without fear)
- First frame: the student on a dark footpath at night, a broken streetlight above, raises her phone.
- Last frame: daytime, same spot, the light is working; her phone shows a large check mark.
- Action: she photographs the light, drops a pin, taps submit; the screen steps through
  received → assigned → fixed; the light flickers on.

## 3 · Nearby Help (Problem 03, help, fast)
- First frame: a woman on a quiet street at night presses and holds a large round button on her phone.
- Last frame: a guard in a reflective vest arrives and stands beside her; her phone shows his small avatar
  and a check.
- Action: rings pulse out from the phone; a dot on the map moves towards her; the guard walks in from the
  side of the frame.

## 4 · Heads-up (Problem 03 / shared map)
- First frame: the commuter walks along a footpath, phone in her pocket; an open pit ahead, drawn in line.
- Last frame: she has stepped around the pit and keeps walking.
- Action: her pocket vibrates (small motion lines); she glances at the phone, sees a warning shape on the
  map, slows, and steps around the pit.

Honesty note for the board: these clips show the design intent, not tested use.

## 4 · Seeing garbage (Problem 02) · `videos/report-garbage.mp4`
Start image: a woman photographs a garbage heap on a footpath. Action: she frames it and takes the photo.

## 5 · Mark the spot (Problem 03) · `videos/mark-spot.mp4`
Start image: a woman in a teal jacket on an empty street at night, looking at her phone. Action: she taps
and drags on the screen to mark the area, then saves it.

## 6 · An accident (Problem 03) · `videos/accident-help.mp4`
Start image: a man in an orange t-shirt sees an accident and presses a help button on his phone.

## 7 · A fall (Problem 03, fall check) · `videos/fall-check.mp4`
Start image: a young woman in a red jacket sits on a footpath at night after slipping on a broken kerb,
holding her ankle; her phone lies an arm's length away. Calm, not graphic. Action: the phone lights up on
its own; she turns, picks it up and looks at the screen with relief.


## 8 · A pothole, many vehicles (Problem 02, jolt check) · `videos/pothole-many.mp4`
Start image: a quiet road in the day with a pothole; an auto-rickshaw drives over it, a car waits behind,
and a young woman on a mustard-yellow scooter (the only colour) comes from the left, phone on the handlebar.
Action: the auto and then the car bounce over the pothole and drive on; she rides over it, jolts, stops
just past it and taps her phone once to confirm.

**Take 2 (2026-12-04), because take 1 looked artificial** (the auto and car faced the scooter, the car
bounced too much, and the scooter turned suddenly). New start image: a pure side view with the road
running horizontally and every vehicle facing right, in the same lane line, scooter (mustard) at the left
edge. The video prompt adds real-world motion rules: everything moves only to the right in a straight
line at a slow constant speed; nobody swerves, turns, tilts or changes lane; the auto and car stay level,
with no bouncing; the scooter dips just slightly at the pothole, then slows smoothly, stops at the edge,
she puts a foot down and taps the phone once.
