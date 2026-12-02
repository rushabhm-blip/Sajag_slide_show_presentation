import sys, pdfplumber, pathlib
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2])
with pdfplumber.open(src) as p, open(out, "w", encoding="utf-8") as f:
    for i, pg in enumerate(p.pages, 1):
        f.write(f"\n=====PAGE {i}=====\n{pg.extract_text() or ''}\n")
print(src.name, len(p.pages) if False else "done")
