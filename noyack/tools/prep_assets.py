"""Cut the site's images out of the Noyack Cottage PDF.

    pdfimages -all -p NOYACK.pdf <workdir>/img
    pdftoppm -r 200 -f 28 -l 28 -jpeg NOYACK.pdf <workdir>/page
    python3 noyack/tools/prep_assets.py <workdir>

Crops are fractions (left, top, right, bottom) of each embedded photo, so they
survive re-exports at other resolutions. Writes into noyack/img/.
"""
import os
import sys
from PIL import Image

WORK = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img')

# id: (embedded image, crop)
PRODUCTS = {
    # living room
    'bloom-vases': ('008-041', (0.35, 0.31, 0.555, 0.53)),
    'mustard-vessels': ('016-101', (0.10, 0.17, 0.65, 0.40)),
    'pebble': ('016-101', (0.28, 0.56, 0.95, 0.92)),
    'scallop-bowl': ('008-041', (0.29, 0.41, 0.50, 0.74)),
    'prism-set': ('008-041', (0.68, 0.64, 0.91, 0.78)),
    'blob-mirror': ('006-030', (0.04, 0.14, 0.96, 0.80)),
    'scallop-fan': ('006-029', (0.42, 0.0, 1.0, 1.0)),
    'pebble-mirror': ('006-029', (0.0, 0.18, 0.17, 0.72)),
    'bobble-lamp': ('001-000', (0.57, 0.48, 0.84, 1.0)),
    'leaf-pendant': ('018-111', (0.08, 0.04, 0.92, 0.84)),
    'celadon-bowl': ('013-083', (0.55, 0.36, 1.0, 1.0)),
    'art-books': ('013-083', (0.0, 0.0, 0.80, 0.72)),
    # dining
    'orb-vase': ('022-138', (0.20, 0.10, 0.86, 0.97)),
    'boucle-chair': ('013-084', (0.0, 0.56, 0.68, 1.0)),
    'oval-table': ('014-090', (0.0, 0.62, 1.0, 1.0)),
    'origami-chandelier': ('014-090', (0.0, 0.0, 0.56, 0.48)),
    'linen-drapery': ('013-084', (0.60, 0.0, 1.0, 0.95)),
    # kitchen
    'range': ('005-024', (0.60, 0.47, 0.88, 0.90)),
    'brass-knobs': ('026-160', (0.0, 0.0, 1.0, 1.0)),
    'disc-light': ('003-013', (0.04, 0.0, 1.0, 1.0)),
    'rattan-pitcher': ('004-018', (0.07, 0.17, 0.20, 0.30)),
    'viola-shelves': ('005-024', (0.04, 0.12, 0.40, 0.62)),
    # breakfast nook
    'jade-pendant': ('004-018', (0.49, 0.10, 0.66, 0.38)),
    'tomato-print': ('018-112', (0.21, 0.0, 0.76, 0.42)),
    'mint-banquette': ('004-018', (0.34, 0.46, 0.64, 0.72)),
    'nook-chair': ('004-018', (0.40, 0.51, 0.55, 0.78)),
    'pedestal-table': ('004-018', (0.47, 0.50, 0.65, 0.76)),
    'arc-wallpaper': ('018-112', (0.0, 0.42, 1.0, 0.80)),
    # bedroom
    'chain-chandelier': ('009-052', (0.27, 0.0, 0.70, 0.40)),
    'brushstroke-wallpaper': ('009-052', (0.0, 0.0, 1.0, 0.62)),
    'paper-sconce': ('019-117', (0.04, 0.06, 0.42, 0.50)),
    'nightstand': ('009-052', (0.14, 0.58, 0.84, 1.0)),
    'candle': ('009-052', (0.55, 0.56, 0.76, 0.72)),
    # pink suite
    'dream-mirror': ('012-075', (0.58, 0.08, 0.97, 0.54)),
    'curve-dresser': ('012-075', (0.27, 0.48, 1.0, 1.0)),
    'shell-chair': ('012-075', (0.0, 0.56, 0.32, 0.90)),
    'rose-wallpaper': ('012-075', (0.36, 0.0, 0.66, 0.50)),
    # checker room
    'script-mirror': ('019-118', (0.10, 0.10, 0.88, 0.88)),
    'ball-pillow': ('014-089', (0.16, 0.58, 0.50, 0.85)),
    'globe-lamp': ('011-067', (0.0, 0.64, 0.32, 0.94)),
    'sage-pillow': ('011-067', (0.30, 0.54, 1.0, 1.0)),
    'checker-wallpaper': ('034-201', (0.0, 0.0, 1.0, 0.72)),
    # bath
    'verde-vanity': ('007-035', (0.15, 0.47, 0.92, 0.98)),
    'hex-sconce': ('007-035', (0.03, 0.12, 0.19, 0.31)),
    'halo-mirror': ('007-035', (0.19, 0.01, 0.48, 0.48)),
    'copper-faucet': ('007-036', (0.46, 0.48, 0.86, 0.70)),
    # outside and pool house
    'pizza-oven': ('021-133', (0.55, 0.36, 1.0, 0.76)),
    'yoga-set': ('020-124', (0.28, 0.52, 0.78, 0.96)),
    'paper-moon': ('020-124', (0.44, 0.0, 0.62, 0.28)),
    'keyring': ('043-225', (0.25, 0.0, 0.75, 1.0)),
    'guest-book': ('029-180', (0.0, 0.0, 1.0, 1.0)),
}

# Wall, floor and art textures (tiled with mirrored repeat, so no seams).
TEXTURES = {
    'checker': ('034-201', (0.60, 0.0, 1.0, 0.45), 768),
    'brushstroke': ('009-052', (0.0, 0.04, 0.29, 0.40), 768),
    'arcs': ('018-112', (0.0, 0.48, 1.0, 0.72), 1024),
    'rose': ('012-075', (0.40, 0.0, 0.62, 0.46), 768),
    'viola': ('005-024', (0.62, 0.19, 0.75, 0.42), 768),
    'verde': ('007-035', (0.20, 0.51, 0.88, 0.585), 1024),
    'carrara': ('015-095', (0.0, 0.505, 1.0, 0.60), 1024),
    'terrazzo': ('004-018', (0.37, 0.80, 0.62, 0.95), 768),
    'garden': ('011-067', (0.50, 0.24, 0.98, 0.50), 1024),
    'autumn': ('014-089', (0.09, 0.16, 0.26, 0.46), 512),
    'tomato': ('018-112', (0.21, 0.0, 0.76, 0.42), 768),
    'fan': ('006-029', (0.44, 0.0, 1.0, 1.0), 1024),
    'book': ('029-180', (0.0, 0.0, 1.0, 1.0), 512),
    'hero': ('001-000', (0.0, 0.0, 1.0, 1.0), 1920),
    'pool-hero': ('010-059', (0.0, 0.0, 1.0, 1.0), 1600),
}

# Brand marks: white artwork, used as CSS masks so any colour works.
MARKS = {
    'wordmark': ('001-004', '001-005', 900),
    'mermaid': ('001-006', '001-007', 520),
}
MASK_ONLY = {'sleeping': ('009-058', 720), 'four': ('010-062', 640), 'yoga': ('020-127', 520)}


def crop(name, box):
    im = Image.open(os.path.join(WORK, f'img-{name}.jpg')).convert('RGB')
    w, h = im.size
    l, t, r, b = box
    return im.crop((round(l * w), round(t * h), round(r * w), round(b * h)))


def save(im, path, size, quality=82):
    im = im.copy()
    im.thumbnail((size, size), Image.LANCZOS)
    im.save(path, quality=quality, optimize=True, progressive=True)


def main():
    for sub in ('products', 'tex', 'brand'):
        os.makedirs(os.path.join(OUT, sub), exist_ok=True)
    for pid, (src, box) in PRODUCTS.items():
        save(crop(src, box), os.path.join(OUT, 'products', f'{pid}.jpg'), 900)
    # The napkin photo in the deck has another brand's monogram under a white
    # overlay, so it is cut from the rendered page instead of the raw photo.
    page = Image.open(os.path.join(WORK, 'page-28.jpg')).convert('RGB')
    w, h = page.size
    save(page.crop((round(0.18 * w), round(0.0 * h), round(0.86 * w), round(1.0 * h))),
         os.path.join(OUT, 'products', 'napkins.jpg'), 900)
    for tid, (src, box, size) in TEXTURES.items():
        save(crop(src, box), os.path.join(OUT, 'tex', f'{tid}.jpg'), size, 80)
    for mid, (img, mask, size) in MARKS.items():
        m = Image.open(os.path.join(WORK, f'img-{mask}.png')).convert('L')
        out = Image.new('LA', m.size, (255, 0))
        out.putalpha(m)
        out = out.crop(m.getbbox())
        out.thumbnail((size, size), Image.LANCZOS)
        out.save(os.path.join(OUT, 'brand', f'{mid}.png'), optimize=True)
    for mid, (mask, size) in MASK_ONLY.items():
        m = Image.open(os.path.join(WORK, f'img-{mask}.png')).convert('L')
        out = Image.new('LA', m.size, (255, 0))
        out.putalpha(m)
        out = out.crop(m.getbbox())
        out.thumbnail((size, size), Image.LANCZOS)
        out.save(os.path.join(OUT, 'brand', f'{mid}.png'), optimize=True)
    print('done')


if __name__ == '__main__':
    main()
