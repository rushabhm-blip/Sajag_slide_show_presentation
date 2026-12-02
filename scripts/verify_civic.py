"""Find the NCRB page with 'Negligence of Civic Bodies' and print header words + city rows with x positions."""
import sys, pdfplumber

pdf, needle = sys.argv[1], 'Civic'
with pdfplumber.open(pdf) as p:
    for i, pg in enumerate(p.pages):
        t = pg.extract_text() or ''
        if 'Civic Bod' not in t or 'Negligence' not in t:
            continue
        if not any(c in t for c in ('Delhi', 'Mumbai')):
            continue
        print(f'\n===== page {i+1} =====')
        words = pg.extract_words(keep_blank_chars=False, use_text_flow=False)
        # header: words above the first city row
        rows = {}
        for w in words:
            y = round(w['top'] / 3) * 3
            rows.setdefault(y, []).append(w)
        for y in sorted(rows):
            ws = sorted(rows[y], key=lambda w: w['x0'])
            line = '  '.join(f"{w['text']}@{int(w['x0'])}" for w in ws)
            if y < 200 or any(k in line for k in ('Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'TOTAL', 'Civic', '[1]')):
                print(y, line[:400])
