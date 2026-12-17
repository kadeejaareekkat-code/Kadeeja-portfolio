#!/usr/bin/env python3
"""
Add new images to a project and register them.

  python3 scripts/add-images.py <slug> <stem> <path-to-image>

Example:
  python3 scripts/add-images.py skywave 06-night-view ~/Desktop/skywave-night.jpg

Writes public/projects/<slug>/<stem>.webp (+ -640 / -1280 versions) and updates
content/images.generated.json. Then reference the <stem> in content/projects.ts.
"""
import json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) != 4:
    sys.exit(__doc__)
slug, stem, path = sys.argv[1:]
img = Image.open(path).convert("RGB")
if img.width > 2600:  # keep files web-sized
    img = img.resize((2600, round(img.height * 2600 / img.width)), Image.LANCZOS)
d = os.path.join(ROOT, "public", "projects", slug); os.makedirs(d, exist_ok=True)
for w in (640, 1280):
    if img.width > w:
        img.resize((w, round(img.height * w / img.width)), Image.LANCZOS).save(os.path.join(d, f"{stem}-{w}.webp"), "WEBP", quality=80, method=6)
img.save(os.path.join(d, f"{stem}.webp"), "WEBP", quality=84, method=6)
mp = os.path.join(ROOT, "content", "images.generated.json")
m = json.load(open(mp)) if os.path.exists(mp) else {}
m[f"{slug}/{stem}"] = {"w": img.width, "h": img.height}
json.dump(m, open(mp, "w"), indent=1, sort_keys=True)
print(f"added {slug}/{stem} ({img.width}x{img.height})")
