// Витрината: 0 тъмно, 1 светнато, 2 вратата е отворена, 3 вътре пред стената. Един скрол, една стъпка.
import { $, $$, picker, bar, paint } from './app.js'; import { steps } from './steps.js'; import { SHOES, WALL } from './data.js'; import { layout, camera, project, aimAt, smooth, IMG, SHELF, money } from './core.js';
const sec = $('.shop'), st = $('.stage'), world = $('.world'), wall = $('.wall'), front = $('.front'), fbg = $('.bg', front), leafs = $('.leafs'), [dl, dr] = $$('.pl', leafs), dim = $('.dim'), wet = $('.wet'), sign = $('.sign'), wins = $$('.win'), offs = $$('.off'), cells = $$('.cell'), say = $$('.say>div'), shade = $('.shade'), lid = $('.lid'), info = $('.info'), top = $('.top'), street = $('.street'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const PART = { wide: { win: [[288, 198, 517, 551], [860, 198, 1088, 551]], sign: [220, 72, 1158, 162], size: 66, wet: 684 }, phone: { win: [[77, 490, 212, 892], [560, 490, 694, 892]], sign: [57, 290, 714, 440], size: 74, wet: 1036 } };
// предметите: име, отместване от вратата в метри, навътре в метри, широчина в метри, височина спрямо широчината (същите са в shop3d.py)
const PROP = { wide: [['table', 0, 5.71, 1.9, 603 / 2152], ['pouf', -2.0, 6.5, .66, 924 / 1342], ['bench', .95, 3.46, 1.7, 603 / 2323], ['boxes', 2.15, 7.06, .8, 1187 / 1952]], phone: [['bench', 0, 6.25, 1.15, 603 / 2323]] };
const STREET = { wide: [[-2.42, -.35, .88], [2.42, -.35, .88]], phone: [] };
let L, W, H, near = -1, last = -1, cam = { x: 0, y: 0, z: 0 }, px = 0, py = 0, tx = 0, ty = 0;
const put = (e, [x0, y0, x1, y1], s, x, y) => { e.style.cssText += `;left:${x0 * s + x}px;top:${y0 * s + y}px;width:${(x1 - x0) * s}px;height:${(y1 - y0) * s}px`; };
const pose = (e, w, h, t) => { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.transform = t; };
// фасадата е в отделен слой: в общ браузърът я срязва по стените и остават тънки линии
const out = $('.out'), move = (c) => { world.style.transform = out.style.transform = `translate3d(${c.x}px,${c.y}px,${c.z}px)`; };
function fit() {
  W = st.clientWidth; H = st.clientHeight; const v = $('.probe').offsetHeight || H; L = layout(W, H, v); const g = IMG[L.k], P = PART[L.k], { f, room: R, m } = L, base = R.y + R.h; st.classList.toggle('phone', L.k === 'phone');
  st.style.perspective = L.P + 'px'; st.style.perspectiveOrigin = `${L.ox}px ${L.oy}px`;
  pose(front, g.w * f.s, g.h * f.s, `translate3d(${f.x}px,${f.y}px,0)`); fbg.style.cssText = `width:${g.w * f.s}px;height:${g.h * f.s}px`;
  const [x0, y0, x1, y1] = g.door, lw = (g.seam - x0) * f.s, rw = (x1 - g.seam) * f.s, lh = (y1 - y0) * f.s; leafs.style.transform = `translate3d(${L.door[0]}px,${L.door[1]}px,0)`; dl.style.cssText = `width:${lw}px;height:${lh}px`; dr.style.cssText = `left:${lw}px;width:${rw}px;height:${lh}px;transform-origin:100% 50%`;
  P.win.forEach((q, i) => { put(wins[i], q, f.s, 0, 0); put(offs[i], q, f.s, 0, 0); }); put(sign, P.sign, f.s, 0, 0); sign.style.fontSize = P.size * f.s + 'px'; front.style.setProperty('--low', (g.low || 0) * f.s + 'px'); wet.style.top = P.wet * f.s + 'px'; wet.style.height = (g.h + (g.low || 0) + 4 - P.wet) * f.s + 'px';
  // стаята: задна стена, две странични, под, таван
  pose(wall, R.w, R.h, `translate3d(${R.x}px,${R.y}px,${-R.d}px)`); pose($('.left'), R.d, R.h, `translate3d(${R.x}px,${R.y}px,0) rotateY(90deg)`); pose($('.right'), R.d, R.h, `translate3d(${R.x + R.w}px,${R.y}px,${-R.d}px) rotateY(-90deg)`);
  pose($('.floor'), R.w, R.d, `translate3d(${R.x}px,${base}px,${-R.d}px) rotateX(90deg)`); pose($('.ceil'), R.w, R.d, `translate3d(${R.x}px,${R.y}px,0) rotateX(-90deg)`); pose(dim, R.w, R.h, `translate3d(${R.x}px,${R.y}px,${-Math.max(lw, rw) - 6}px)`);
  for (const [n, x, z, w, q] of [['table'], ['pouf'], ['bench'], ['boxes']].map(([n]) => PROP[L.k].find((p) => p[0] === n) || [n])) { const e = $('.prop.' + n); e.style.display = w ? '' : 'none'; if (w) pose(e, w * m, w * q * m, `translate3d(${L.ox + (x - w / 2) * m}px,${base - w * q * m}px,${-z * m}px)`); }
  // меките сенки под мебелите
  $$('.floor b').forEach((e, i) => { const q = PROP[L.k][i]; e.style.display = q ? '' : 'none'; if (!q) return; const [, x, z, w] = q; e.style.cssText = `left:${L.ox - R.x + (x - w * .59) * m}px;top:${R.d - (z + .34) * m}px;width:${w * 1.18 * m}px;height:${.62 * m}px`; });
  $$('.prop', street).forEach((e, i) => { const q = STREET[L.k][i]; e.style.display = q ? '' : 'none'; if (!q) return; const [x, z, w] = q, r = 2360 / 801; pose(e, w * m, w * r * m, `translate3d(${L.ox + (x - w / 2) * m}px,${base - w * r * m + 4}px,${-z * m}px)`); });
  const { box } = L, cw = (box.r - box.l) / L.cols, ch = (box.b - box.t) / L.rows, lab = (L.k === 'phone' ? 21 : 34) / L.end, deep = .24 * m, th = .035 * m, sw = Math.min(cw * .86, (ch - lab - th - 6) * 1600 / 1040); wall.style.setProperty('--lab', (L.k === 'phone' ? 13.5 : 14.5) / L.end + 'px'); st.style.setProperty('--deep', deep + 'px');
  cells.forEach((c, i) => {
    const x = box.l + i % L.cols * cw, y = box.t + Math.floor(i / L.cols) * ch, sy = ch - lab - th; c.style.cssText = `--i:${i};left:${x}px;top:${y}px;width:${cw}px;height:${ch}px`; const im = $('img', c);
    /* голям слой, смален: иначе Safari го размазва отблизо */ im.style.cssText = `width:${sw * 4}px;height:${sw * 2.6}px;left:${(cw - sw) / 2}px;top:${sy - sw * .65}px;transform:translateZ(${deep * .55}px) scale(.25)`; im.sizes = Math.round(sw * L.end * 1.3) + 'px';
    $('i', c).style.cssText = `width:${sw * 1.08}px;height:${th}px;top:${sy}px;transform:translate3d(-50%,0,${deep}px)`; $('.sh', c).style.cssText = `width:${sw * 1.02}px;top:${sy - sw * .075}px;transform:translate3d(-50%,0,${deep * .4}px)`; const t = $('span', c); t.style.top = sy + th + 3 / L.end + 'px'; t.style.transform = `translateZ(${deep}px)`;
    c._c = [R.x + x + cw / 2, R.y + y + sy - sw * .25, -R.d + deep * .55, sw];
  });
  last = -1; draw(); if (near >= 0) aim(near);
}
const at = () => { const q = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / (sec.offsetHeight - H))); return calm ? (q < .5 ? 1 : 3) : q * 3; };
function draw() {
  const p = at(); top.classList.toggle('dark', sec.getBoundingClientRect().bottom > 40); if (p === last) return; last = p;
  cam = camera(L, p); const d0 = project(L, cam, L.door[0], L.door[1], 0), d1 = project(L, cam, L.door[2], L.door[3], 0), past = !d0 || (d0.x < -W * .04 && d1.x > W * 1.04 && d0.y < -H * .04 && d1.y > H * 1.04);
  front.style.visibility = street.style.visibility = past ? 'hidden' : ''; { /* крилата се скриват чак когато и краят им е извън екрана */ const lw = (L.door[2] - L.door[0]) / 2, t = 84 * Math.PI / 180, e = project(L, cam, L.door[0] + lw * Math.cos(t), L.oy, -lw * Math.sin(t)); leafs.style.visibility = p > 1.8 && (!e || e.x < -4) ? 'hidden' : ''; } dim.style.visibility = p >= .9 ? 'hidden' : ''; if (near < 0) step(true);
  dim.style.opacity = .86 * (1 - smooth(.3, .9, p)); 
   sign.style.filter = `brightness(${.62 + .5 * smooth(.3, .9, p)})`; const a = 84 * smooth(1.05, 1.8, p); dl.style.transform = `rotateY(${a}deg)`; dr.style.transform = `rotateY(${-a}deg)`;
  lid.style.opacity = smooth(2.5, 2.9, p); shade.style.opacity = 1 - .45 * smooth(2.5, 3, p);
  say.forEach((e, i) => { const d = p - i, o = calm ? +(i === 3 ? p > 2 : i === 0 && p < 2) : 1 - smooth(.18, .42, Math.abs(d)); e.style.opacity = o; e.style.transform = calm ? '' : `translateY(${-d * 34}px)`; e.classList.toggle('hide', o < .02); });
  st.classList.toggle('lit', p > .55); const inn = p > 2.97; st.classList.toggle('in', inn); wall.inert = !inn; if (!inn && near >= 0) shut(false);
}
// сцената се показва наведнъж, когато фасадата е заредена
const ready = () => st.classList.add('ready'); fbg.decode().then(ready, ready); setTimeout(ready, 6000);
// лек паралакс след мишката: гледаш зад рафтовете и мебелите
let run = 0; const lively = matchMedia('(hover:hover) and (pointer:fine)').matches && !calm;
function step(now) { if (now !== true) { run = 0; px += (tx - px) * .09; py += (ty - py) * .09; if (Math.abs(tx - px) + Math.abs(ty - py) > .002) run = requestAnimationFrame(step); if (near >= 0 || world.classList.contains('fly')) return; } const k = .012 * W + .05 * L.room.w * smooth(1.6, 3, last); move({ x: cam.x - px * k, y: cam.y - py * k * .35, z: cam.z }); }
if (lively) st.addEventListener('pointermove', (e) => { tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1; run ||= requestAnimationFrame(step); });
let raf = 0; const tick = () => { raf ||= requestAnimationFrame(() => { raf = 0; draw(); }); };
bar.force = () => { const r = sec.getBoundingClientRect(); return at() > 2.9 && r.bottom >= H - 4; };

// отблизо: камерата отива до рафта
const pick = picker(info, SHOES[0].id);
let landing = 0; const fly = () => { clearTimeout(landing); world.classList.toggle('fly', !calm); landing = setTimeout(() => { if (near < 0) { world.classList.remove('fly'); step(true); } }, 920); };
function aim(i) { const [x, y, z, w] = cells[i]._c, ph = info.offsetWidth > W * .9, vw = ph ? W : W - info.offsetWidth, v = $('.probe').offsetHeight, vh = ph ? v - info.offsetHeight + 26 : H, s = Math.min(vw * (ph ? .84 : .66) / w, (vh - 90) * .92 / (w * .62)); fly(); move(aimAt(L, x, y, z, vw / 2, vh / 2 + (ph ? 22 : 10), s)); }
function open(i) {
  const s = SHOES[i], first = near < 0; near = i; cells.forEach((c, k) => c.classList.toggle('me', k === i)); st.classList.add('near');
  $('.no', info).textContent = `${i + 1} от ${WALL}`; $('h3', info).textContent = s.name; $('.col', info).textContent = s.color; $('.price', info).textContent = money(s.price); $('.txt', info).textContent = s.text; $('.more', info).href = s.id + '.html'; pick.show(s.id); $('img', cells[i]).sizes = '1200px';
  if (first) { info.setAttribute('open', ''); document.documentElement.style.overflow = 'hidden'; $('h3', info).focus({ preventScroll: true }); say[3].style.opacity = 0; } aim(i);
}
function shut(back = true) { if (near < 0) return; const c = cells[near]; near = -1; st.classList.remove('near'); info.removeAttribute('open'); document.documentElement.style.overflow = ''; fly(); move(cam); say[3].style.opacity = 1; if (back) c.focus({ preventScroll: true }); }
const turn = (d) => open((near + d + WALL) % WALL);
cells.forEach((c, i) => c.addEventListener('click', () => { if (i !== near) open(i); })); st.addEventListener('click', (e) => { if (near >= 0 && !e.target.closest('.cell,.info')) shut(); });
$('.x', info).addEventListener('click', () => shut()); $('.prev', info).addEventListener('click', () => turn(-1)); $('.next', info).addEventListener('click', () => turn(1));
addEventListener('keydown', (e) => { if (near < 0 || $('.bag').open) return; if (e.key === 'Escape') { e.preventDefault(); shut(); } else if (e.key === 'ArrowRight') turn(1); else if (e.key === 'ArrowLeft') turn(-1); });
let sx = 0, sy = 0; st.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true }); st.addEventListener('touchend', (e) => { if (near < 0 || e.target.closest('.sizes')) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) turn(dx < 0 ? 1 : -1); else if (dy > 70 && Math.abs(dy) > Math.abs(dx) * 1.4) shut(); }, { passive: true });

addEventListener('scroll', tick, { passive: true }); let rw = 0; addEventListener('resize', () => { if (innerWidth === rw && matchMedia('(pointer:coarse)').matches) return; rw = innerWidth; fit(); });
fit(); rw = innerWidth; addEventListener('scrollend', paint); if (!calm) steps(sec, { stops: [0, 1 / 3, 2 / 3, 1], ms: 1500 });
