import re, sys, json
txt = open(sys.argv[1], encoding="utf-8").read()
tag = sys.argv[2]            # e.g. "1B.4"
pages = re.split(r"(?=^TABLE %s\n)" % re.escape(tag), txt, flags=re.M)
CITIES = ["Bengaluru", "Chennai", "Delhi", "Mumbai"]
out = []
for pg in pages:
    if not pg.startswith("TABLE " + tag): continue
    lines = pg.split("\n")
    try: k = next(i for i, l in enumerate(lines) if l.startswith("[1] [2]"))
    except StopIteration: continue
    head = " | ".join(l.strip() for l in lines[2:k])
    rows = {}
    for i, l in enumerate(lines):
        for c in CITIES:
            if c == "Delhi" and "Delhi City" in l:
                nums = l.split("Delhi City")[1].split()
            elif l.strip() == c:
                nums = lines[i+1].split()[1:]
            else: continue
            rows[c] = nums
    out.append({"head": head, "rows": rows})
json.dump(out, open(sys.argv[3], "w", encoding="utf-8"), indent=1)
for n, o in enumerate(out): print(n, o["head"][:150])
