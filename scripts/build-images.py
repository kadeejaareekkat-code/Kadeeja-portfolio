#!/usr/bin/env python3
"""
Rebuilds web-optimised project images from the portfolio PDF.

Usage:
  python3 scripts/build-images.py --pdf path/to/portfolio.pdf [--extra skywave/04-section-aa=path.png ...]

Requires: poppler-utils (pdftoppm), Pillow.
Each output image is written as three widths (640 / 1280 / full) into public/projects/<slug>/.
A manifest with intrinsic sizes is written to content/images.generated.json.
Day-to-day, you do NOT need this script: to add a new image use
use `python3 scripts/add-images.py` (see README).
"""
import argparse, json, os, subprocess, tempfile, glob
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "projects")

# slug -> list of (stem, pdf page)  (page numbers refer to the 70-page single-page portfolio PDF)
PAGES = {
  "skywave": [("01-aerial-render", 7), ("02-podium-plan", 8), ("03-typical-floors", 9)],
  "leon-wave": [("01-aerial-render", 13), ("02-master-plan", 14), ("03-concept-diagrams", 15), ("04-typical-floor", 16), ("05-unit-types", 17)],
  "indian-pavilion": [("01-render", 19), ("02-landscape-master-plan", 20), ("03-concept-diagrams", 21), ("04-exploded-axonometric", 22), ("05-time-layers", 23), ("06-temporary-structure", 24), ("07-sectional-view", 25)],
  "hill-view-heaven": [("01-aerial-render", 27), ("02-master-plan", 28), ("03-concept-diagrams", 29), ("04-villa-floor-plan", 30), ("05-villa-sections", 31), ("06-street-render", 32), ("07-interior-render", 33)],
  "edin-wood": [("01-campus-render", 35), ("02-concept-diagrams", 36), ("03-master-plan", 37)],
  "aestra-skin-care-centre": [("01-render", 41), ("02-axo-ground-first", 42), ("03-axo-second-third", 43), ("04-section-aa", 44), ("05-section-bb", 45)],
  "residence-at-dubai": [("01-render", 47), ("02-ground-floor-plan", 48), ("03-first-floor-plan", 49), ("04-second-floor-plan", 50), ("05-section-aa", 51), ("06-section-bb", 52), ("07-section-cc", 53)],
  "interior-detail-drawings": [("01-bedroom-detail-photo", 55), ("02-false-ceiling-ground", 56), ("03-false-ceiling-first", 57), ("04-kitchen-living", 58), ("05-bedrooms-kitchen", 59), ("06-bedroom-details", 60), ("07-bedroom-sections", 61), ("08-bedroom-render", 62), ("09-wardrobe-render", 63), ("10-wardrobe-details", 64), ("11-console-table", 65), ("12-toilet-detail", 66), ("13-toilet-legend", 67), ("14-toilet-sections", 68), ("15-toilet-sections-2", 69)],
}
STITCH = {"edin-wood/04-aerial-and-model": (38, 39)}   # two facing pages -> one spread
SIZES = [640, 1280]

def save_set(img, slug, stem, manifest):
    d = os.path.join(OUT, slug); os.makedirs(d, exist_ok=True)
    img = img.convert("RGB")
    W, H = img.size
    for w in SIZES:
        if W > w:
            im2 = img.resize((w, round(H * w / W)), Image.LANCZOS)
            im2.save(os.path.join(d, f"{stem}-{w}.webp"), "WEBP", quality=80, method=6)
    img.save(os.path.join(d, f"{stem}.webp"), "WEBP", quality=84, method=6)
    manifest[f"{slug}/{stem}"] = {"w": W, "h": H}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf", required=True)
    ap.add_argument("--extra", nargs="*", default=[])
    a = ap.parse_args()
    manifest = {}
    tmp = tempfile.mkdtemp()
    subprocess.run(["pdftoppm", "-r", "220", "-png", a.pdf, os.path.join(tmp, "p")], check=True)
    def page(n): return Image.open(sorted(glob.glob(os.path.join(tmp, "p-*.png")))[n - 1])
    for slug, items in PAGES.items():
        for stem, n in items: save_set(page(n), slug, stem, manifest)
    for key, (l, r) in STITCH.items():
        slug, stem = key.split("/"); L, R = page(l), page(r)
        S = Image.new("RGB", (L.width + R.width, L.height), "white"); S.paste(L, (0, 0)); S.paste(R, (L.width, 0))
        save_set(S, slug, stem, manifest)
    for e in a.extra:
        key, path = e.split("="); slug, stem = key.split("/"); save_set(Image.open(path), slug, stem, manifest)
    # About portrait (page 2 of the portfolio)
    p2 = page(2); w, h = p2.size
    portrait = p2.crop((int(w*0.07), int(h*0.105), int(w*0.415), int(h*0.56)))
    os.makedirs(os.path.join(ROOT, "public", "about"), exist_ok=True)
    portrait.convert("RGB").save(os.path.join(ROOT, "public", "about", "portrait.webp"), "WEBP", quality=86)
    mp = os.path.join(ROOT, "content", "images.generated.json")
    old = json.load(open(mp)) if os.path.exists(mp) else {}
    old.update(manifest); json.dump(old, open(mp, "w"), indent=1, sort_keys=True)
    print("wrote", len(manifest), "images")

if __name__ == "__main__": main()
