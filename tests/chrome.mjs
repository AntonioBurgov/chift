// A headless Chrome driven over its own debugging socket; nothing to install.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BIN = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((f) => fs.existsSync(f));
async function fresh(port) { // нов чист профил: собствена торба
  const v = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(), ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; }); let id = 0; const w = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); w.get(m.id)?.(m.result); }; const c = (method, params) => new Promise((r) => { w.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const { browserContextId } = await c('Target.createBrowserContext', {}), { targetId } = await c('Target.createTarget', { url: 'about:blank', browserContextId }); return { webSocketDebuggerUrl: `ws://127.0.0.1:${port}/devtools/page/${targetId}` };
}
export async function chrome() {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'shop-check-')), ch = spawn(BIN, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let port; for (let i = 0; i < 270 && !port; i++) { await sleep(150); try { port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* still starting */ } }
  if (!port) { ch.kill(); throw Error('Chrome did not start'); }
  return {
    async open(url, w, h, { mobile = w < 700, reduced = false, own = false } = {}) {
      const t = own ? await fresh(port) : await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
      let id = 0; const wait = new Map(), err = [];
      ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') err.push(m.params.exceptionDetails.exception?.description); wait.get(m.id)?.(m.result || {}); wait.delete(m.id); };
      const c = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
      await c('Runtime.enable'); await c('Page.enable'); await c('Emulation.setFocusEmulationEnabled', { enabled: true }); await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
      if (reduced) await c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); const go = async (to) => { // waits for the page and until its cover is gone, at most 6 s
        await c('Page.navigate', { url: to }); for (let i = 0; i < 60; i++) { await sleep(100); const r = await c('Runtime.evaluate', { expression: `document.readyState==='complete'&&!document.documentElement.classList.contains('covered')&&!document.querySelector('.tiles,.plate')&&location.href!=='about:blank'`, returnByValue: true }); if (r.result?.value) break; } await sleep(150); };
      await go(url);
      return { go, c, err, close: () => c('Page.close'), ev: async (x) => { const r = await c('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description); return r.result?.value; },
        shot: async (f) => { const s = await c('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); fs.writeFileSync(f, Buffer.from(s.data, 'base64')); } };
    },
    async close() { const gone = new Promise((r) => ch.once('exit', r)); ch.kill(); await Promise.race([gone, sleep(3000)]); try { fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* временна папка */ } },
  };
}
