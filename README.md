# Sajag: the journey

A zoomable presentation board for the Sajag case study ([rushworks.in/projects/sajag](https://rushworks.in/projects/sajag/)): from finding the problem, through research and design decisions, to the working screens.

## Open it

Open `index.html` in Chrome or Edge, or serve the folder:

```
python -m http.server 8765
```

then visit http://localhost:8765.

- `→` / Space: next step · `←`: back
- `Esc`: overview of the whole board
- `N`: speaker notes
- `index.html?static` turns animations off (for screenshots or PDF export)

Fonts load from Google Fonts, so the presenting computer needs internet. The live prototype embed also needs internet.

## Sources

- Crime figures: NCRB *Crime in India* 2022–2024, Volume I (see `data/cities.json`).
- Pothole deaths: MoRTH figures from the minister's reply to Parliament, as reported Feb 2026.
- Newspaper clippings are illustrative reconstructions of real, credited incidents; the masthead is fictional.
