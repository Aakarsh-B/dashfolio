"""Make the smaller image files the pages actually load. Run after adding or changing any image:
    python3 scripts/thumbs.py        (needs Pillow: pip install pillow)

- Project covers: cover-sm.jpg (600x450) and cover-md.jpg (900x675) from each project's cover.jpg (1200x900).
- A .webp copy next to every JPG/PNG in images/ (except images/og, the share cards, which stay JPG for X/LinkedIn).
  The pages load the .webp; the JPG stays as the original and as a fallback. Images wider than 1600px are
  scaled down in the WebP copy only.
Your original files are never changed. images/derived.json remembers which version of each original was used,
so re-running only redoes images that changed (file dates aren't reliable after a git checkout)."""
import glob, hashlib, json, os
from PIL import Image

root = os.path.join(os.path.dirname(__file__), '..')
rel = lambda p: os.path.relpath(p, root).replace(os.sep, '/')
mf = os.path.join(root, 'images/derived.json')
try:
    seen = json.load(open(mf))
except (OSError, ValueError):
    seen = {}
digest = lambda p: hashlib.sha1(open(p, 'rb').read()).hexdigest()[:12]
VERSION = '2'  # bump to redo every derived file (e.g. after changing the quality settings below)

def todo(out, src):
    key = rel(out)
    h = VERSION + ':' + digest(src)
    if os.path.exists(out) and seen.get(key) == h:
        return None
    return key, h

# 1. Smaller covers for cards (600 and 900 wide), from the 1200x900 cover.
for p in sorted(glob.glob(os.path.join(root, 'images/projects/*/cover.jpg'))):
    for name, size in (('cover-sm.jpg', (600, 450)), ('cover-md.jpg', (900, 675))):
        out = p.replace('cover.jpg', name)
        t = todo(out, p)
        if not t:
            continue
        Image.open(p).convert('RGB').resize(size, Image.LANCZOS).save(out, quality=80, optimize=True, progressive=True)
        seen[t[0]] = t[1]
        print('made', t[0])

# 2. WebP copies of every JPG/PNG (the covers above included).
MAX_W = 1600
for p in sorted(glob.glob(os.path.join(root, 'images/**/*.*'), recursive=True)):
    if not p.lower().endswith(('.jpg', '.jpeg', '.png')) or '/og/' in rel(p):
        continue
    out = os.path.splitext(p)[0] + '.webp'
    t = todo(out, p)
    if not t:
        continue
    im = Image.open(p)
    png = p.lower().endswith('.png')
    im = im.convert('RGBA') if png and im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    # Lossless for small PNG artwork (logos, icons); visually lossless quality for photos and screenshots.
    if png and im.width * im.height <= 160_000:
        im.save(out, 'WEBP', lossless=True, method=6)
    else:
        im.save(out, 'WEBP', quality=82, method=6)
    seen[t[0]] = t[1]
    print('made', t[0])

# Forget files that no longer exist, then save.
seen = {k: v for k, v in sorted(seen.items()) if os.path.exists(os.path.join(root, k))}
json.dump(seen, open(mf, 'w'), indent=1)
open(mf, 'a').write('\n')
