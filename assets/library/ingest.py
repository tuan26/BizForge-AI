"""BizForge Visual Asset Library: ingest manual files (Founder/ChatGPT/client/licensed) into library.json.

Usage:
  python3 assets/library/ingest.py <file> --industry restaurant --type hero --style "warm editorial" \
      --source chatgpt --license "OpenAI output, owned by BizForge" --commercial yes --alt "Bát phở…" [--project moc]
  python3 assets/library/ingest.py --list [--industry restaurant]
  python3 assets/library/ingest.py --use <id> --project <name>     # record usage history
Files are copied to assets/library/files/<industry>/<id>.<ext>; metadata (resolution, aspect, size) is measured.
"""
import argparse, datetime, json, math, os, shutil, sys
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); DB = os.path.join(D, "library.json")
SOURCES = ["client", "licensed", "chatgpt", "ai-other", "bizforge-render", "bizforge-photo"]
def load(): return json.load(open(DB)) if os.path.exists(DB) else {"version": 1, "assets": []}
def save(db): json.dump(db, open(DB, "w"), ensure_ascii=False, indent=2)
def ratio(w, h): g = math.gcd(w, h); r = f"{w//g}:{h//g}"; return r if len(r) <= 7 else f"{w/h:.2f}:1"

ap = argparse.ArgumentParser(); ap.add_argument("file", nargs="?")
for k in ("industry", "type", "style", "source", "license", "alt", "project", "use", "commercial"): ap.add_argument(f"--{k}")
ap.add_argument("--list", action="store_true"); a = ap.parse_args(); db = load()
if a.list:
    for x in db["assets"]:
        if not a.industry or x["industry"] == a.industry:
            print(f'{x["id"]:28} {x["industry"]:12} {x["type"]:8} {x["resolution"]:10} {x["aspect"]:6} {x["source"]:16} commercial={x["commercial"]}  used={len(x["usage"])}')
    sys.exit()
if a.use:
    x = next(x for x in db["assets"] if x["id"] == a.use); x["usage"].append({"project": a.project, "date": datetime.date.today().isoformat()}); save(db); sys.exit()
if not (a.file and a.industry and a.type and a.source and a.license and a.alt and a.commercial): ap.error("file, --industry, --type, --source, --license, --commercial, --alt are required")
if a.source not in SOURCES: ap.error(f"--source must be one of {SOURCES}")
im = Image.open(a.file); w, h = im.size; ext = os.path.splitext(a.file)[1].lower()
aid = f'{a.industry}-{a.type}-{len([x for x in db["assets"] if x["industry"] == a.industry]) + 1:03d}'
dst = os.path.join(D, "files", a.industry, aid + ext); os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(a.file, dst)
db["assets"].append({"id": aid, "file": os.path.relpath(dst, D), "industry": a.industry, "type": a.type, "style": a.style or "",
    "source": a.source, "license": a.license, "commercial": a.commercial == "yes", "aspect": ratio(w, h), "resolution": f"{w}x{h}",
    "bytes": os.path.getsize(dst), "alt": a.alt, "added": datetime.date.today().isoformat(),
    "usage": [{"project": a.project, "date": datetime.date.today().isoformat()}] if a.project else []})
save(db); print("added", aid)
