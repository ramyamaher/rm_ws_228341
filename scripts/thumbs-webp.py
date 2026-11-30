# Makes a WebP copy of every project thumbnail (assets/img/projects/thumbs/*.jpg), which the site loads instead of the
# JPEG: the same picture at a fraction of the size. Run it after adding or changing a thumbnail:
#     python scripts/thumbs-webp.py
# It only writes a WebP that is missing or older than its JPEG.
import os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
folder = os.path.join(here, '..', 'assets', 'img', 'projects', 'thumbs')
before = after = made = 0
for name in sorted(os.listdir(folder)):
    if not name.lower().endswith('.jpg'):
        continue
    src = os.path.join(folder, name); dst = src[:-4] + '.webp'
    before += os.path.getsize(src)
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
        with Image.open(src) as im:
            im.convert('RGB').save(dst, 'WEBP', quality=80, method=6)
        made += 1
    after += os.path.getsize(dst)
print(f'{made} made; thumbnails {before // 1024} kB as JPEG, {after // 1024} kB as WebP')
