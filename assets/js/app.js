// Общото за всички страници: менюто, торбата, изборът на номер.
import { SHOES } from './data.js'; import { money, cm, clean, add, setN, count, pairs, totals, FREE } from './core.js';
export const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const KEY = 'chift-bag'; const load = () => { try { return clean(JSON.parse(localStorage.getItem(KEY)), SHOES); } catch { return []; } };
export let bag = load(); const seen = new Set(); export const onBag = (f) => { seen.add(f); f(bag); };
const set = (b) => { bag = b; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch { /* частен прозорец */ } seen.forEach((f) => f(b)); };
addEventListener('storage', (e) => { if (e.key === KEY) set(load()); }); addEventListener('pageshow', (e) => { if (e.persisted) { bag = load(); seen.forEach((f) => f(bag)); } });
export const empty = () => set([]);
export const rows = (b, edit) => b.map((r) => { const s = SHOES.find((x) => x.id === r.id); return `<li class="row" data-id="${r.id}" data-size="${r.size}"><img src="assets/img/${r.id}-400.webp" alt="" width="400" height="260"><div><b>${s.name}</b><small>Номер ${r.size}, ${cm(r.size)}${edit ? '' : ', ' + pairs(r.n)}</small></div><span class="sum">${money(s.price * r.n)}</span>${edit ? `<div class="qty"><button type="button" data-d="-1" aria-label="Един чифт по-малко">−</button><output>${r.n}</output><button type="button" data-d="1" aria-label="Още един чифт"${r.n > 4 ? ' disabled' : ''}>+</button></div>` : ''}</li>`; }).join('');

const box = $('.bag'), btn = $('.bagb');
onBag((b) => { const n = count(b), t = totals(b, SHOES), c = $('b', btn); if (c.textContent !== String(n)) { c.textContent = n; btn.classList.remove('bump'); void btn.offsetWidth; if (n) btn.classList.add('bump'); } btn.setAttribute('aria-label', `Торба, ${pairs(n)}`);
  $('.rows', box).innerHTML = rows(b, true); $('.none', box).hidden = n > 0; $('.rows', box).hidden = $('.pay', box).hidden = !n; $('.all-sum', box).textContent = money(t.goods); $('.free', box).textContent = t.goods >= FREE ? 'Доставката е безплатна.' : `Още ${money(FREE - t.goods)} до безплатна доставка.`; });
export const openBag = () => { if (!box.open) box.showModal(); };
btn.addEventListener('click', openBag); box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.x')) return box.close(); const q = e.target.closest('.qty button'); if (!q) return; const r = q.closest('.row').dataset, row = bag.find((x) => x.id === r.id && x.size === +r.size), d = q.dataset.d; set(setN(bag, r.id, +r.size, row.n + +d)); ($(`.row[data-id="${r.id}"][data-size="${r.size}"] [data-d="${d}"]:not(:disabled)`, box) || $('.x', box)).focus(); });

// избор на номер: root съдържа .sizes и .add
export function picker(root, id) {
  const f = $('.sizes', root), b = $('.add', root), out = $('legend output', f); let size = 0, who = id;
  const draw = () => { $$('button', f).forEach((x) => x.setAttribute('aria-pressed', +x.dataset.size === size)); out.textContent = size ? 'Стъпало до ' + cm(size) : ''; b.setAttribute('aria-disabled', !size); b.textContent = size ? 'В торбата, ' + money(SHOES.find((s) => s.id === who).price) : 'Избери номер'; };
  f.addEventListener('click', (e) => { const x = e.target.closest('button'); if (!x || x.disabled) return; size = +x.dataset.size; f.classList.remove('miss'); draw(); });
  b.addEventListener('click', () => { if (!size) { f.classList.add('miss'); $('button:not(:disabled)', f).focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' }); return; } set(add(bag, who, size)); openBag(); });
  draw(); return { show(n) { who = n; size = 0; const s = SHOES.find((x) => x.id === n); f.classList.remove('miss'); $$('button', f).forEach((x) => { const no = s.out.includes(+x.dataset.size); x.disabled = no; no ? x.setAttribute('aria-label', x.dataset.size + ', няма го') : x.removeAttribute('aria-label'); }); draw(); } };
}

// менюто: надолу се скрива, нагоре се показва
const top = $('.top'); let y0 = scrollY; export const bar = { force: () => false };
export const paint = () => { const y = Math.max(0, scrollY), d = y - y0; if (Math.abs(d) > 5 || y < 8) { top.classList.toggle('up', d > 0 && y > 60 && !bar.force()); y0 = y; } else if (bar.force()) top.classList.remove('up'); };
addEventListener('scroll', paint, { passive: true }); top.addEventListener('focusin', () => top.classList.remove('up'));

// фонът зад страницата (при дръпване и под лентата на Safari) е като това, което е на екрана
const foot = $('.foot'), hero = $('.shop'), under = () => document.documentElement.classList.toggle('lite', foot.getBoundingClientRect().top > innerHeight + 40 && !(hero && hero.getBoundingClientRect().bottom > -96 && $('.all').getBoundingClientRect().top > 0));
addEventListener('scroll', under, { passive: true }); under();
