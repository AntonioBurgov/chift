# Истинската стая в Blender: стени, под, таван и пълни витрини, снимани поотделно. Сайтът ги сглобява в 3D.
# Blender -b -P scripts/shop3d.py -- wide|phone <папка с png на обувките и мебелите> <изход> [проби] [кои снимки, със запетая]
import bpy, sys, math, os, random
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]; K, SRC, OUT = a[:3]; SPP = int(a[3]) if len(a) > 3 else 96; ONLY = a[4].split(',') if len(a) > 4 else None
# u: метри на пиксел от снимката на фасадата; размерите са в същите пиксели, както в core.js
G = {'wide': dict(w=1376, h=768, door=(547.5, 194, 829, 680.5), room=(1000, 590, 1400), win=[(288, 198, 517, 551), (860, 198, 1088, 551)], u=2.8 / 486.5, dist=1150, across=3, rows=4),
     'phone': dict(w=768, h=1376, door=(261.5, 491, 510.5, 1017.5), room=(480, 720, 1430), win=[(77, 490, 212, 892), (560, 490, 694, 892)], u=2.8 / 526.5, dist=1400, across=2, rows=5)}[K]
u = G['u']; W, H, D = [x * u for x in G['room']]; cx = (G['door'][0] + G['door'][2]) / 2; fy = G['door'][3]
X = lambda px: (px - cx) * u; Z = lambda py: (fy - py) * u
S = ['magla', 'diagonal', 'kort', 'keremida', 'rila', 'taksi', 'tribuna', 'tebeshir', 'hizha', 'salon', 'skrezh', 'vtora-kozha', 'pateka', 'konyak', 'chervena-strela', 'kadife', 'platno', 'rampa', 'fizkultura', 'yurgan']
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; C = bpy.context.collection
def mat(name, col=(.5, .5, .5), rough=.7, img=None, emit=0, alpha=False, metal=0, scale=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if img:
        t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(img, check_existing=True); t.extension = 'CLIP' if alpha else 'REPEAT'; l.new(t.outputs['Color'], b.inputs['Base Color'])
        if alpha: l.new(t.outputs['Alpha'], b.inputs['Alpha'])
        if scale: c = n.new('ShaderNodeTexCoord'); p = n.new('ShaderNodeMapping'); p.inputs['Scale'].default_value = (*scale, 1); l.new(c.outputs['UV'], p.inputs['Vector']); l.new(p.outputs['Vector'], t.inputs['Vector'])
    if emit: b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    return m
def quad(name, pts, m):
    me = bpy.data.meshes.new(name); me.from_pydata(pts, [], [(0, 1, 2, 3)]); uv = me.uv_layers.new()
    for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): uv.data[i].uv = c
    o = bpy.data.objects.new(name, me); me.materials.append(m); C.objects.link(o); return o
def box(name, lo, hi, m):
    x0, y0, z0 = lo; x1, y1, z1 = hi; v = [(x, y, z) for z in (z0, z1) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]); o = bpy.data.objects.new(name, me); me.materials.append(m); C.objects.link(o); return o
def area(loc, size, power, col=(1, .78, .52), rot=(0, 0, 0), spread=math.pi):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.energy = power; l.color = col; l.spread = spread; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = rot; C.objects.link(o); o.visible_camera = False; return o
def spot(loc, to, power, deg=52, col=(1, .8, .56)):
    l = bpy.data.lights.new('s', 'SPOT'); l.energy = power; l.spot_size = math.radians(deg); l.spot_blend = .8; l.shadow_soft_size = .05; l.color = col; o = bpy.data.objects.new('s', l); o.location = loc; o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); C.objects.link(o); return o
pl = f'{SRC}/plaster.png'; fl = f'{SRC}/floor.png'; wallm = mat('стена', rough=.9, img=pl); wallm2 = mat('стена2', rough=.9, img=pl); floorm = mat('под', rough=.45, img=fl, scale=(W / 4.4, D / 2.45)); ceilm = mat('таван', (.045, .05, .045), .9)
oak = mat('дъб', (.16, .085, .04), .5); led = mat('лед', (1, .72, .42), emit=7); lamp = mat('лампа', (1, .85, .65), emit=30); black = mat('черно', (.01, .01, .01), .4)
back = quad('гръб', [(-W / 2, D, 0), (W / 2, D, 0), (W / 2, D, H), (-W / 2, D, H)], wallm); left = quad('ляво', [(-W / 2, 0, 0), (-W / 2, D, 0), (-W / 2, D, H), (-W / 2, 0, H)], wallm2); right = quad('дясно', [(W / 2, D, 0), (W / 2, 0, 0), (W / 2, 0, H), (W / 2, D, H)], wallm2)
floor = quad('под', [(-W / 2, 0, 0), (W / 2, 0, 0), (W / 2, D, 0), (-W / 2, D, 0)], floorm); ceil = quad('таван', [(-W / 2, D, H), (W / 2, D, H), (W / 2, 0, H), (-W / 2, 0, H)], ceilm); front = quad('фасада', [(W / 2, 0, 0), (-W / 2, 0, 0), (-W / 2, 0, H), (W / 2, 0, H)], ceilm)
# светещата линия: горе, завой надолу вдясно, и по пода
def tube(pts, r=.007):
    cu = bpy.data.curves.new('линия', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; s = cu.splines.new('POLY'); s.points.add(len(pts) - 1)
    for q, p in zip(s.points, pts): q.co = (*p, 1)
    o = bpy.data.objects.new('линия', cu); cu.materials.append(led); C.objects.link(o); return o
y = D - .03; R = min(W, H) * .24; x1 = W / 2 - W * .045; zt = H - H * .055; arc = [(x1 - R + R * math.sin(t), y, zt - R + R * math.cos(t)) for t in [i * math.pi / 48 for i in range(25)]]
lines = [tube([(-W / 2, y, zt)] + arc + [(x1, y, .03)]), tube([(-W / 2, y, .03), (W / 2, y, .03)])]
# рафтовете по стените
SH = [.62, 1.2, 1.78] if K == 'wide' else [.55, 1.12, 1.69, 2.26]; SD = .3; y0, y1 = 1.3, D - .55; sl = .40; pitch = .5
planks = []; strips = []; shoes = []; random.seed(4); order = S[10:] + S[:10]
bgreen = mat('кутия по рафта', (.03, .13, .12), .7); blid = mat('капак по рафта', (.75, .66, .5), .7)
def shoe(pts, name): o = quad('чифт', pts, mat(name, rough=.6, img=f'{SRC}/{name}.png', alpha=True)); shoes.append(o); return o
for side in (-1, 1):  # страничните стени са празни, остава само светлината отгоре
    strips.append(area((side * (W / 2 - .5), D / 2, H - .04), (.12, D * .98), 95 if K == 'wide' else 85, rot=(0, side * math.radians(-14), 0)))
for i in range(5):
    yy = D * (.16 + .17 * i)
    for sx in ((-1, 1) if K == 'wide' else (0,)):
        bpy.ops.mesh.primitive_cylinder_add(radius=.055, depth=.02, location=(sx * W * .2, yy, H - .012)); bpy.context.object.data.materials.append(lamp); spot((sx * W * .2, yy, H - .06), (sx * W * .2, yy + .1, 0), 170 if K == 'wide' else 120, 70)
fills = [area((sx * W * .12, D * .5, H * .62), (.8, D * .75), 95 if K == 'wide' else 60, (1, .84, .64), (0, sx * math.radians(-78), 0), math.radians(95)) for sx in (-1, 1)]
wash = area((0, D - 1.5, H - .15), (W * .9, .1), 150 if K == 'wide' else 80, rot=(math.radians(40), 0, 0), spread=math.radians(130))
# витрините: ниша зад фасадата
cream = mat('ниша', (.6, .47, .33), .9); shelfw = mat('рафт2', (.8, .68, .5), .5); green = mat('кутия', (.03, .13, .12), .7); lid = mat('капак', (.75, .66, .5), .7); price = mat('цена', (.95, .92, .85), .6); wino = []
def keep(o): wino.append(o); return o
for wi, (p0, q0, p1, q1) in enumerate(G['win']):
    xa, xb, zb, za = X(p0) - .02, X(p1) + .02, Z(q0) + .02, Z(q1) - .02; dp = -.62  # нишата е в y<0, стаята не ѝ пречи
    Y = lambda d: -20 + d
    for pts in ([(xa, .62, za), (xb, .62, za), (xb, .62, zb), (xa, .62, zb)], [(xa, 0, za), (xa, .62, za), (xa, .62, zb), (xa, 0, zb)], [(xb, .62, za), (xb, 0, za), (xb, 0, zb), (xb, .62, zb)], [(xa, 0, za), (xb, 0, za), (xb, .62, za), (xa, .62, za)], [(xa, .62, zb), (xb, .62, zb), (xb, 0, zb), (xa, 0, zb)]): keep(quad('ниша', [(x, Y(d), z) for x, d, z in pts], cream))
    n, R_ = G['across'], G['rows']; hh = zb - za; ww = xb - xa; step = (hh - .42) / R_; bw = ww / n
    # витрината е празна: само нишата и светлината
    keep(area(((xa + xb) / 2, Y(.22), zb - .02), (ww * .92, .2), 13 * ww))
    keep(area(((xa + xb) / 2, Y(-.5), (za + zb) / 2), (ww, hh), 4, rot=(math.pi / 2, 0, 0)))
# рендер
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_denoising = True; cy.transparent_max_bounces = 24; cy.max_bounces = 8
try:
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices(); [setattr(d, 'use', True) for d in pr.devices]; cy.device = 'GPU'
except Exception as e: print('без GPU', e)
sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); C.objects.link(cam); sc.camera = cam; cam.data.clip_start = .001
ALL = [o for o in C.objects if o.type in ('MESH', 'CURVE')]
def look(loc, f, up): f, up = Vector(f), Vector(up); r = f.cross(up); m = Matrix((r, up, -f)).transposed().to_4x4(); m.translation = loc; cam.matrix_world = m
def shot(name, seen, loc, f, up, w, h, px, clear=False):
    if ONLY and name not in ONLY: return
    for o in ALL: o.visible_camera = o in seen
    look(loc, f, up); cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(w, h); k = px / max(w, h); sc.render.resolution_x, sc.render.resolution_y = round(w * k), round(h * k); sc.render.use_border = False; sc.render.film_transparent = clear; sc.render.filepath = f'{OUT}/{K}-{name}.png'; bpy.ops.render.render(write_still=True)
L_ = [o for o in planks if o.data.vertices[0].co.x < 0]; R2 = [o for o in planks if o not in L_]; sL = [o for o in shoes if o.data.vertices[0].co.x < 0]; sR = [o for o in shoes if o not in sL]; big = 2400 if K == 'wide' else 2200
lamps = [o for o in ALL if o.name.startswith('Cylinder')]
shot('back', [back] + lines, (0, D - .2, H / 2), (0, 1, 0), (0, 0, 1), W, H, 2000)
for o in fills: o.hide_render = K == 'phone'
wash.hide_render = True  # иначе по страничните стени остава петно
shot('left', [left] + L_, (0, D / 2, H / 2), (-1, 0, 0), (0, 0, 1), D, H, big); shot('right', [right] + R2, (0, D / 2, H / 2), (1, 0, 0), (0, 0, 1), D, H, big)
wash.hide_render = False
for o in fills: o.hide_render = False
shot('floor', [floor], (0, D / 2, H * .5), (0, 0, -1), (0, 1, 0), W, D, 2400); shot('ceil', [ceil] + lamps, (0, D / 2, H * .5), (0, 0, 1), (0, -1, 0), W, D, 1600)
# витрините се снимат от мястото, от което гледа посетителят
for o in ALL: o.visible_camera = o in wino
cam.data.type = 'PERSP'; dist = G['dist'] * u; cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36; cam.data.lens = 36 * dist / (G['w'] * u); ez = Z((G['door'][1] + G['door'][3]) / 2); look((0, -20 - dist, ez), (0, 1, 0), (0, 0, 1))
cam.data.shift_x = (G['w'] / 2 - cx) / G['w']; cam.data.shift_y = -((G['h'] / 2) - (G['door'][1] + G['door'][3]) / 2) / G['w']
k = 2; sc.render.resolution_x, sc.render.resolution_y = G['w'] * k, G['h'] * k; sc.render.film_transparent = True
for i, (p0, q0, p1, q1) in enumerate(G['win']):
    if ONLY and f'win{i}' not in ONLY: continue
    sc.render.use_border = sc.render.use_crop_to_border = True; sc.render.border_min_x, sc.render.border_max_x = p0 / G['w'], p1 / G['w']; sc.render.border_min_y, sc.render.border_max_y = 1 - q1 / G['h'], 1 - q0 / G['h']; sc.render.filepath = f'{OUT}/{K}-win{i}.png'; bpy.ops.render.render(write_still=True)
