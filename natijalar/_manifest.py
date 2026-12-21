#!/usr/bin/env python3
"""natijalar/manifest.json ni qayta yozadi. Fayl o'zgargach ishga tushiring: python3 natijalar/_manifest.py"""
import hashlib, json, os
here = os.path.dirname(os.path.abspath(__file__))
files = {}
for root, dirs, names in os.walk(here):
    dirs[:] = sorted(d for d in dirs if not d.startswith(("_", ".")))
    rel = os.path.relpath(root, here)
    if rel == ".":
        continue
    for n in sorted(names):
        if n.startswith("."):
            continue
        p = os.path.join(root, n)
        files[os.path.join(rel, n).replace(os.sep, "/")] = hashlib.sha256(open(p, "rb").read()).hexdigest()
mf = os.path.join(here, "manifest.json")
old = json.load(open(mf)) if os.path.exists(mf) else {}
if old.get("files") != files:
    json.dump({"version": int(old.get("version", 0)) + 1, "files": files}, open(mf, "w"), indent=1, ensure_ascii=False)
    print("manifest yangilandi, versiya", int(old.get("version", 0)) + 1, "-", len(files), "ta fayl")
else:
    print("o'zgarish yo'q")
