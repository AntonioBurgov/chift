# Червеният чифт: бялата подметка е светла колкото фона, затова е очертана на ръка. Пуска се веднъж след cutout.
import numpy as np; from PIL import Image, ImageDraw, ImageFilter
P = [(44,84),(40,105),(47,140),(70,176),(96,191),(200,196),(400,195),(520,197),(640,199),(760,189),(860,171),(918,154),(958,125),(982,95),(991,65),(986,44),(976,36),(900,90),(560,110),(250,70),(60,60)]
c = Image.open('cut/chervena-strela.png').convert('RGBA'); r = Image.open('raw/chervena-strela.jpg').convert('RGB')
m = Image.new('L', (c.width * 4, c.height * 4)); ImageDraw.Draw(m).polygon([((x + 100) * 4, (y + 480) * 4) for x, y in P], fill=255)
m = m.resize(c.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(.6)); al = np.maximum(np.asarray(c)[..., 3], np.asarray(m))
r.putalpha(Image.fromarray(al)); r.save('cut/chervena-strela.png')
