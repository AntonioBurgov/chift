// Рафтът: плъзгачът сменя колко чифта има на ред, а чифтовете отиват на новите си места.
import { $, $$ } from './app.js';
const g = $('.grid'), n = $('#n'), out = $('.dial output'), phone = matchMedia('(max-width:700px)'), calm = matchMedia('(prefers-reduced-motion:reduce)'), li = $$('li', g); let now = 0;
const sizes = (k) => li.forEach((l) => { $('img', l).sizes = Math.round(g.clientWidth / k) + 'px'; });
function go(k, move) {
  if (k === now) return; const a = move && !calm.matches && li.map((l) => { const p = $('.pic', l).getBoundingClientRect(); return [p.left, p.top, p.width]; });
  // чифтът най-близо до средата остава на височината си
  const mid = innerHeight / 2, near = a ? a.reduce((b, r, i) => Math.abs(r[1] + r[2] / 4 - mid) < Math.abs(a[b][1] + a[b][2] / 4 - mid) ? i : b, 0) : 0;
  now = k; out.textContent = k; n.value = k; $$('.pic,.lab', g).forEach((x) => x.getAnimations().filter((m) => m.id === 'flip').forEach((m) => m.cancel())); g.style.setProperty('--n', k); sizes(k); if (!a) return;
  const nt = $('.pic', li[near]).getBoundingClientRect().top, lim = g.getBoundingClientRect().top + scrollY - 160; if (scrollY > lim) scrollTo({ top: Math.max(lim, scrollY + nt - a[near][1]), behavior: 'instant' });
  li.forEach((l, i) => { const p = $('.pic', l), r = p.getBoundingClientRect(), [x, y, w] = a[i]; if ((r.top > innerHeight * 1.4 || r.bottom < -innerHeight * .4) && (y > innerHeight * 1.4 || y < -innerHeight * .6)) return;
    p.animate([{ transform: `translate(${x - r.left}px,${y - r.top}px) scale(${w / r.width})` }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.77,0,.175,1)', id: 'flip' }); $('.lab', l).animate([{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], { duration: 760, easing: 'ease', id: 'flip' }); });
}
const fit = () => { const p = phone.matches; n.min = p ? 1 : 2; n.max = p ? 3 : 5; go(p ? 2 : innerWidth < 1100 ? 4 : 5, false); };
fit(); phone.addEventListener('change', fit); n.addEventListener('input', () => go(+n.value, true)); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => sizes(now), 200); });
// снимката отива от рафта на страницата на модела и обратно
const mark = (a) => { $$('[style*=view-transition-name]').forEach((x) => { x.style.viewTransitionName = ''; }); const i = a && $('img', a); if (i) i.style.viewTransitionName = 'shoe'; };
g.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { mark(a); try { sessionStorage.setItem('chift-last', a.dataset.id); } catch { /* */ } } });
addEventListener('pagereveal', (e) => { if (!e.viewTransition) return; let id; try { id = sessionStorage.getItem('chift-last'); } catch { /* */ } const a = id && $(`a[data-id="${id}"]`, g); if (a) { const r = a.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) mark(a); } });
