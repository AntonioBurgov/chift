# props/out/*.png (от shop3d.py) и предметите → assets/img/shop-*.webp
import glob, os; from PIL import Image
TONE = dict(back=1.55, left=1.25, right=1.25, floor=1.25)
TONE |= {'left-shoes': 2.4, 'right-shoes': 2.4}
for f in sorted(glob.glob('props/out/*.png')):
    n = os.path.basename(f)[:-4]; k, p = n.split('-', 1); im = Image.open(f); sh = 'shoes' in p; im = im if sh else im.convert('RGB')
    g = 2.1 if n == 'phone-back' else TONE.get(p)  # на телефон имената стоят върху стената, тя трябва да е по-тъмна
    if g: im = im.point([round(255 * (v / 255) ** g) for v in range(256)] * 3 + (list(range(256)) if im.mode == 'RGBA' else []))
    if p in ('left', 'right'): im = im.resize((im.width * 2 // 3, im.height * 2 // 3), Image.LANCZOS)
    if p == 'floor' and k == 'wide': im = im.resize((im.width * 3 // 4, im.height * 3 // 4), Image.LANCZOS)
    im.save(f'assets/img/shop-{n}.webp', quality=84 if sh else 82, method=5); print(n, im.size, os.path.getsize(f'assets/img/shop-{n}.webp') // 1024)
for n, w in dict(bench=1400, table=1400, boxes=800, olive=460, pouf=700).items():
    im = Image.open(f'props/shop/{n}.png'); im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(f'assets/img/prop-{n}.webp', quality=84, method=5); print(n, w, round(im.height * w / im.width))
