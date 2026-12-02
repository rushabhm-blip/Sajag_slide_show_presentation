// Drive the headless Edge (remote debugging on :9333) one action at a time.
// node scripts/cdp.mjs nav <url>            -> load the app
// node scripts/cdp.mjs js "<expression>"    -> run JS in the page, print result
// node scripts/cdp.mjs shot <file.png> [ms] -> wait ms, then save a phone-sized screenshot
import fs from 'node:fs';

const [, , cmd, arg, extra] = process.argv;
const targets = await (await fetch('http://127.0.0.1:9333/json/list')).json();
let page = targets.find(t => t.type === 'page');
if (!page) page = await (await fetch('http://127.0.0.1:9333/json/new?about:blank', { method: 'PUT' })).json();

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const DESK = process.env.DESK === '1';
await send('Emulation.setDeviceMetricsOverride', DESK ? { width: +(process.env.W||1600), height: +(process.env.H||900), deviceScaleFactor: 1, mobile: false } : { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
await send('Emulation.setTouchEmulationEnabled', { enabled: true });

if (cmd === 'nav') {
  await send('Page.enable'); await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
  await send('Page.navigate', { url: arg });
  await sleep(+extra || 4000);
  console.log('navigated', arg);
} else if (cmd === 'click') {
  // click the smallest visible element whose text matches (exact first, then contains)
  const expr = `(() => { const t = ${JSON.stringify(arg)};
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const all = [...document.querySelectorAll('button,a,[role=button],input,label,li,div,span,p,h1,h2,h3,h4')].filter(vis);
    const txt = e => (e.innerText || e.value || e.getAttribute('aria-label') || '').trim();
    let c = all.filter(e => txt(e) === t);
    if (!c.length) c = all.filter(e => txt(e).toLowerCase().includes(t.toLowerCase()));
    c.sort((a, b) => a.innerText.length - b.innerText.length);
    const el = c[0]; if (!el) return 'NOT FOUND';
    const target = el.closest('button,a,[role=button]') || el; target.click(); return 'clicked: ' + txt(target).slice(0, 60); })()`;
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
  console.log(r.result?.result?.value);
  await sleep(+extra || 1200);
} else if (cmd === 'drag') {
  // drag "x,y,holdMs,dx,dy[,touch]" : press, hold, move, release (mouse or touch)
  const [x, y, hold, dx, dy, mode] = arg.split(',');
  const X = +x, Y = +y;
  if (mode === 'touch') {
    const tp = (px, py) => [{ x: px, y: py, id: 1 }];
    await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(X, Y) });
    await sleep(+hold);
    for (let k = 1; k <= 12; k++) { await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(X + dx * k / 12, Y + dy * k / 12) }); await sleep(40); }
    await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } else {
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: X, y: Y, button: 'left', clickCount: 1 });
    await sleep(+hold);
    for (let k = 1; k <= 12; k++) { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: X + dx * k / 12, y: Y + dy * k / 12, button: 'left', buttons: 1 }); await sleep(40); }
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: X + +dx, y: Y + +dy, button: 'left', clickCount: 1 });
  }
  console.log('dragged');
  await sleep(+extra || 1200);
} else if (cmd === 'js') {
  const r = await send('Runtime.evaluate', { expression: arg, awaitPromise: true, returnByValue: true });
  console.log(JSON.stringify(r.result?.result?.value ?? r.result?.exceptionDetails?.text ?? r.result, null, 1));
} else if (cmd === 'shot') {
  await sleep(+extra || 800);
  const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(arg, Buffer.from(r.result.data, 'base64'));
  console.log('saved', arg);
}
ws.close();
process.exit(0);
