# big/<чифт>.png → assets/img/<чифт>-<w>.webp: всички с една дължина, подметката е на долния ръб.
import glob, os
from PIL import Image
W, H = 1600, 1040
os.makedirs('assets/img', exist_ok=True)
for f in sorted(glob.glob('big/*.png')):
    n = os.path.basename(f)[:-4]
    if n.startswith(('facade', 'room')): continue
    im = Image.open(f).convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 110)).getbbox())
    k = min(1560 / im.width, 1030 / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    c = Image.new('RGBA', (W, H), (im.getpixel((im.width // 2, im.height // 2))[:3]) + (0,)); c.paste(im, ((W - im.width) // 2, H - im.height), im)
    for w in (1600, 800, 400): (c if w == W else c.resize((w, round(H * w / W)), Image.LANCZOS)).save(f'assets/img/{n}-{w}.webp', quality=86, method=5)
    print(n, im.size)
