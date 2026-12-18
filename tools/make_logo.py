# Derives web copies of the supplied logo. Only trims empty transparent margin and downsizes (Lanczos).
# The supplied file already has a real alpha channel (no white background), so no keying is needed.
from PIL import Image
import numpy as np
src = Image.open('originals/logo_original.png').convert('RGBA')
a = np.array(src)[..., 3]
ys, xs = np.where(a > 10)  # ignore near-invisible alpha noise when trimming margins
pad = 6
box = (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + 1 + pad, src.width), min(ys.max() + 1 + pad, src.height))
crop = src.crop(box)
print('crop box', box, crop.size)
for w in (480, 960):
    h = round(crop.height * w / crop.width)
    im = crop.resize((w, h), Image.LANCZOS)
    im.save(f'public/img/logo-{w}.png', optimize=True)
    print(w, h)
