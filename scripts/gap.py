# „Юрган“: фонът зад ластика, очертан на ръка. Пуска се след shoes.py.
import numpy as np; from PIL import Image, ImageDraw, ImageFilter
P = [(112,178),(180,200),(260,270),(330,350),(400,435),(460,510),(530,592),(610,685),(692,776),(640,768),(600,768),(560,725),(500,680),(440,645),(394,636),(386,570),(352,543),(306,552),(280,498),(240,448),(200,425),(182,396),(166,310),(130,262),(80,226),(46,222),(42,206),(100,204)]
s = Image.open('assets/img/yurgan-1600.webp').convert('RGBA'); m = Image.new('L', (s.width * 4, s.height * 4)); ImageDraw.Draw(m).polygon([((780 + x / 2.5) * 4, (250 + y / 2.5) * 4) for x, y in P], fill=255)
a = np.asarray(s).copy(); a[..., 3] = np.minimum(a[..., 3], 255 - np.asarray(m.resize(s.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(.7)))); s = Image.fromarray(a)
for w in (1600, 800, 400): s.resize((w, round(w * .65)), Image.LANCZOS).save(f'assets/img/yurgan-{w}.webp', quality=88, method=6)
