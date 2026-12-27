// Чистата логика: цени, номера, торба, проверка на поръчката. Тества се с npm test.
export const NB = '\u00a0';
export const money = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',')) + NB + '€';
const CM = { 38: 24, 39: 24.5, 40: 25, 41: 26, 42: 26.5, 43: 27.5, 44: 28, 45: 29 };
export const cm = (size) => String(CM[size]).replace('.', ',') + NB + 'см';
export const SHIP = { shop: { name: 'Взимам ги от магазина', note: 'Пазим ги 24 часа', price: 0 }, office: { name: 'До офис на куриер', note: '1–2 работни дни', price: 4 }, door: { name: 'До адрес', note: '1–2 работни дни', price: 6 } };
export const FREE = 150;
const LIMIT = 5;
export const clean = (bag, shoes) => (Array.isArray(bag) ? bag : []).filter((r) => { const s = shoes.find((x) => x.id === r?.id); return s && CM[r.size] && !s.out.includes(r.size) && Number.isInteger(r.n) && r.n > 0; }).map(({ id, size, n }) => ({ id, size, n: Math.min(n, LIMIT) }));
export const add = (bag, id, size) => { const i = bag.findIndex((r) => r.id === id && r.size === size); return i < 0 ? [...bag, { id, size, n: 1 }] : bag.map((r, k) => k === i ? { ...r, n: Math.min(r.n + 1, LIMIT) } : r); };
export const setN = (bag, id, size, n) => n < 1 ? bag.filter((r) => !(r.id === id && r.size === size)) : bag.map((r) => r.id === id && r.size === size ? { ...r, n: Math.min(n, LIMIT) } : r);
export const count = (bag) => bag.reduce((a, r) => a + r.n, 0);
export const pairs = (n) => n === 1 ? '1 чифт' : `${n} чифта`;
export function totals(bag, shoes, way = 'shop') {
  const goods = bag.reduce((a, r) => a + shoes.find((s) => s.id === r.id).price * r.n, 0), ship = goods >= FREE ? 0 : SHIP[way].price;
  return { goods, ship, all: goods + ship };
}
export function check({ way, name = '', phone = '', city = '', place = '' }) {
  const e = {};
  if (name.trim().length < 2) e.name = 'Напиши името си.';
  if (!/^(\+359|0)\d{8,9}$/.test(phone.replace(/[\s()-]/g, ''))) e.phone = 'Телефонът изглежда непълен. Пример: 0888 123 456.';
  if (way !== 'shop') { if (city.trim().length < 2) e.city = 'Напиши града.'; if (place.trim().length < 3) e.place = way === 'office' ? 'Напиши кой офис.' : 'Напиши улица и номер.'; }
  return e;
}
export const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Магазинът е истинско пространство: фасадата е на z=0, стаята е зад нея, камерата е на разстояние P и влиза през вратата.
// low: колко тъмен паваж се дорисува под снимката, за да се съберат витрините на телефон.
// Мерките са в пиксели от снимката на фасадата; същите са в scripts/shop3d.py. m: пиксели в метър.
export const IMG = {
  wide: { w: 1376, h: 768, door: [547.5, 194, 829, 680.5], seam: 688.5, room: [1000, 590, 1400], dist: 1150, m: 486.5 / 2.8, cols: 5, cells: [.045, .075, .93, .81], shelves: [.62, 1.2, 1.78] },
  phone: { w: 768, h: 1376, low: 120, door: [261.5, 491, 510.5, 1017.5], seam: 385, room: [480, 720, 1430], dist: 1400, m: 526.5 / 2.8, cols: 2, cells: [.05, .085, .9, .965], shelves: [.55, 1.12, 1.69, 2.26] },
};
export const SHELF = { from: 1.3, to: .55, deep: .3, thick: .035 };
export function layout(w, h, v = h) {
  const k = w / h > .95 ? 'wide' : 'phone', g = IMG[k], [dx0, dy0, dx1, dy1] = g.door, mx = (dx0 + dx1) / 2, my = (dy0 + dy1) / 2;
  const s = Math.max(w / g.w, h / (g.h + (g.low || 0))), clamp = (o, size, view) => Math.min(0, Math.max(view - size, o));
  // фасадата: вратата е в средата, без да се вижда край на снимката
  const f = { s, x: clamp(w / 2 - mx * s, g.w * s, w), y: clamp(v * (k === 'wide' ? .52 : .5) - my * s, (g.h + (g.low || 0)) * s, h) }, P = g.dist * s, ox = mx * s + f.x, oy = my * s + f.y;
  const [rw, rh, rd] = g.room.map((n) => n * s), room = { x: ox - rw / 2, y: dy1 * s + f.y - rh, w: rw, h: rh, d: rd }, short = v < 520;
  // колко голяма е задната стена, когато си вътре; останалото от екрана са страничните стени, подът и таванът
  const end = k === 'wide' ? Math.min(w * .7 / rw, v * (short ? .86 : .72) / rh) : Math.min(w * .82 / rw, v * .7 / rh), mid = v * (k === 'wide' ? short ? .47 : .455 : .425);
  const [a, b, c, d] = g.cells, box = { l: rw * a, t: rh * b, r: rw * c, b: rh * d };
  return { k, f, P, ox, oy, room, end, mid, box, m: g.m * s, door: [dx0 * s + f.x, dy0 * s + f.y, dx1 * s + f.x, dy1 * s + f.y], cols: g.cols, rows: 10 / g.cols, w, h, v };
}
// Камерата така, че точката (x, y, z) да се вижда на (sx, sy), увеличена s пъти
export const aimAt = (L, x, y, z, sx, sy, s) => ({ x: L.ox + (sx - L.ox) / s - x, y: L.oy + (sy - L.oy) / s - y, z: L.P - z - L.P / s });
export const project = (L, c, x, y, z) => { const e = L.P - z - c.z, s = L.P / e; return e > 0 ? { x: L.ox + (x + c.x - L.ox) * s, y: L.oy + (y + c.y - L.oy) * s, s } : null; };
// p: 0 тъмно, 1 светнато, 2 отворена врата, 3 вътре
export function camera(L, p) {
  const e = aimAt(L, L.room.x + L.room.w / 2, L.room.y + L.room.h / 2, -L.room.d, L.w / 2, L.mid, L.end), m = smooth(2, 3, p), z = L.P * (L.k === 'wide' ? .03 + .04 * smooth(0, 1, p) + .3 * smooth(1, 2, p) : .02 * smooth(0, 1, p) + .35 * smooth(1, 2, p));
  return { x: e.x * m, y: e.y * m, z: z + (e.z - z) * m };
}
