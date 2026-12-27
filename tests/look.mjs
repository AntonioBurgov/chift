// node tests/look.mjs <папка> 1440x900[,390x844] стъпка... : число 0..3 = място във витрината, "js:..." = действие. Иска npm start.
import { chrome, sleep } from './chrome.mjs'; import fs from 'node:fs';
const [out, sizes, ...ps] = process.argv.slice(2), url = process.env.SITE || 'http://127.0.0.1:8811/index.html'; fs.mkdirSync(out, { recursive: true }); const c = await chrome();
try { await Promise.all(sizes.split(',').map(async (z) => { const [w, h] = z.split('x').map(Number), p = await c.open(url, w, h); await sleep(500);
  for (const [i, x] of ps.entries()) { if (x.startsWith('js:')) { await p.ev(x.slice(3)); await sleep(1100); } else { await p.ev(`scrollTo(0,(document.querySelector('.shop').offsetHeight-document.querySelector('.stage').offsetHeight)*${x}/3)`); await sleep(700); } await p.shot(`${out}/${w}-${i}.jpg`); }
  console.log(z, 'грешки', p.err); })); } finally { await c.close(); process.exit(0); }
