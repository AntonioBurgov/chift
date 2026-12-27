# big/facade-*, big/room-* → фасада с дупка на мястото на вратата, двете крила с прозрачно стъкло, стаята.
import numpy as np; from PIL import Image
D = {'wide': dict(o=(1095, 388, 1658, 1361), seam=1377, gl=((1120, 1355), (1398, 1635)), gy=(415, 1335), ws=(2752, 1600)),
     'phone': dict(o=(523, 982, 1021, 2035), seam=770, gl=((545, 748), (795, 997)), gy=(1005, 2010), ws=(1536, 1000))}
for k, d in D.items():
    im = Image.open(f'big/facade-{k}.png').convert('RGBA'); a = np.asarray(im).copy(); x0, y0, x1, y1 = d['o']
    door = a.copy(); lum = door[..., :3].max(2)
    for g0, g1 in d['gl']:
        s = (slice(*d['gy']), slice(g0, g1)); door[s][..., 3] = np.where(lum[s] > 95, 255, 118)
    a[y0:y1, x0:x1, 3] = 0; f = Image.fromarray(a); room = Image.open(f'big/room-{k}.png').convert('RGB')
    for i, w in enumerate(d['ws']):
        s = w / im.width; h = round(im.height * s)
        f.resize((w, h), Image.LANCZOS).save(f'assets/img/facade-{k}-{w}.webp', quality=84, method=5); room.resize((w, h), Image.LANCZOS).save(f'assets/img/room-{k}-{w}.webp', quality=86, method=5)
    for n, (p, q) in {'l': (x0, d['seam']), 'r': (d['seam'], x1)}.items(): Image.fromarray(door[y0:y1, p:q]).save(f'assets/img/door-{k}-{n}.webp', quality=88, method=5)
