import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { SHOES, SIZES, WALL } from '../assets/js/data.js'; import * as C from '../assets/js/core.js';
test('двайсет различни чифта, десет на стената, снимки за всеки', () => { assert.equal(new Set(SHOES.map((s) => s.id)).size, 20); assert.equal(WALL, 10); for (const s of SHOES) for (const w of [400, 800, 1600]) assert.ok(fs.existsSync(`assets/img/${s.id}-${w}.webp`), s.id); });
test('липсващите номера съществуват и винаги има какво да се купи', () => { for (const s of SHOES) { assert.ok(s.out.every((n) => SIZES.includes(n)), s.id); assert.ok(s.out.length < 4); } });
test('всеки номер има сантиметри, растящи', () => { const v = SIZES.map((n) => parseFloat(C.cm(n).replace(',', '.'))); assert.ok(v.every((x, i) => x > 20 && (!i || x > v[i - 1]))); });
test('цената стои на един ред със знака', () => { assert.equal(C.money(129), '129\u00a0€'); assert.equal(C.money(4.5), '4,50\u00a0€'); });
test('същият чифт и номер се събират, друг номер е отделен ред', () => { let b = C.add([], 'kort', 42); b = C.add(b, 'kort', 42); b = C.add(b, 'kort', 43); assert.deepEqual(b, [{ id: 'kort', size: 42, n: 2 }, { id: 'kort', size: 43, n: 1 }]); assert.equal(C.count(b), 3); });
test('най-много пет от ред, нула маха реда', () => { let b = []; for (let i = 0; i < 9; i++) b = C.add(b, 'kort', 42); assert.equal(b[0].n, 5); assert.deepEqual(C.setN(b, 'kort', 42, 0), []); });
test('счупена или стара торба се чисти', () => { assert.deepEqual(C.clean(null, SHOES), []); assert.deepEqual(C.clean([{ id: 'няма', size: 42, n: 1 }, { id: 'kort', size: 44, n: 1 }, { id: 'kort', size: 42, n: 99 }, { id: 'kort', size: 42, n: -1 }, 5, null], SHOES), [{ id: 'kort', size: 42, n: 5 }]); });
test('доставка: от магазина безплатно, над 150 € също', () => { const one = [{ id: 'platno', size: 42, n: 1 }]; assert.deepEqual(C.totals(one, SHOES, 'shop'), { goods: 65, ship: 0, all: 65 }); assert.equal(C.totals(one, SHOES, 'door').all, 71); assert.equal(C.totals([{ id: 'platno', size: 42, n: 3 }], SHOES, 'door').ship, 0); });
test('поръчката иска име и телефон, адрес само при доставка', () => { assert.deepEqual(Object.keys(C.check({ way: 'shop' })), ['name', 'phone']); assert.deepEqual(C.check({ way: 'shop', name: 'Ива', phone: '0888 123 456' }), {}); assert.deepEqual(Object.keys(C.check({ way: 'door', name: 'Ива', phone: '+359 88 812 3456' })), ['city', 'place']); assert.ok(C.check({ way: 'shop', name: 'Ива', phone: '12' }).phone); });
for (const [w, h, v = h] of [[390, 844, 700], [375, 667, 553], [360, 740], [430, 932], [768, 1024], [1024, 768], [844, 390], [1366, 768], [1440, 900], [1920, 1080], [2560, 1300]]) test(`магазинът ${w}×${h}`, () => {
  const L = C.layout(w, h, v), g = C.IMG[L.k], R = L.room, [x0, y0, x1, y1] = L.door;
  if (L.k === 'phone' && w / h < .6) { const c = C.camera(L, 1), a = C.project(L, c, L.f.x + 77 * L.f.s, L.oy, 0), b = C.project(L, c, L.f.x + 694 * L.f.s, L.oy, 0); assert.ok(a.x >= -w * .05 && b.x <= w * 1.05, 'витрините се виждат цели ' + a.x + ' ' + b.x); }
  for (let p = 0; p <= 3; p += .02) {
    const c = C.camera(L, p), hole = [C.project(L, c, x0, y0, 0), C.project(L, c, x1, y1, 0)];
    // краят на снимката на фасадата никога не се вижда
    if (hole[0]) { const a = C.project(L, c, L.f.x, L.f.y, 0), b = C.project(L, c, L.f.x + g.w * L.f.s, L.f.y + (g.h + (g.low || 0)) * L.f.s, 0); assert.ok(a.x <= .5 && a.y <= .5 && b.x >= w - .5 && b.y >= h - .5, `фасада ${p.toFixed(2)}`); }
    // минаваме през вратата, а не през стената
    const ex = L.ox - c.x, ey = L.oy - c.y; if (c.z > L.P * .7) assert.ok(ex > x0 && ex < x1 && ey > y0 && ey < y1, `врата ${p.toFixed(2)}`);
  }
  const c = C.camera(L, 3), a = C.project(L, c, R.x, R.y, -R.d), b = C.project(L, c, R.x + R.w, R.y + R.h, -R.d);
  assert.ok(a.x > w * .05 && b.x < w * .95, 'виждат се страничните стени'); assert.ok(a.y > 0 && b.y < v * .92, 'виждат се таванът и подът ' + b.y / v); assert.ok(b.x - a.x > w * .45, 'стената не е дребна');
  // отворът на вратата вече не се вижда
  const q = C.project(L, c, x0, y0, 0), r = C.project(L, c, x1, y1, 0); assert.ok(!q || (q.x <= 0 && q.y <= 0 && r.x >= w && r.y >= h), 'вратата остава зад нас');
});
test('камерата довежда точката там, където я искаме', () => { const L = C.layout(1440, 900), c = C.aimAt(L, 700, 300, -900, 400, 350, 3), q = C.project(L, c, 700, 300, -900); assert.ok(Math.abs(q.x - 400) < 1e-6 && Math.abs(q.y - 350) < 1e-6 && Math.abs(q.s - 3) < 1e-9); });
test('плавният ход започва от 0 и стига до 1', () => { assert.equal(C.smooth(1, 2, 0), 0); assert.equal(C.smooth(1, 2, 1.5), .5); assert.equal(C.smooth(1, 2, 9), 1); });
