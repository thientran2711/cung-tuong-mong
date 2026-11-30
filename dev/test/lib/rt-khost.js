/* rt-khost.js — HOST-mode adapter for dev/test/robot-rt.js (F-KHOST 29/11, harness only, no game code).
   Why: with ?khost=1 (the real Fold-cover / phone path) the page is a thin HOST: the game lives in the same-origin iframe #krotf, laid out at the
   DESIGN size (1180x820 spread or 590x852 page) and scaled / rotated 90° by a CSS transform (window.__krot {host,rotated,s,dw,dh}). The top page has
   no start()/over(), so robot-rt.js' boot wait never ended, and design-space tap points would land on the wrong spot of the screen.
   What it does: wrap(page) returns a Proxy of the Playwright Page where
     - evaluate / evaluateHandle / waitForFunction / $ / $$ / locator / waitForSelector / $eval / $$eval  run in the GAME FRAME (re-resolved on every
       call, so a reload / frame swap is survived);
     - mouse.* / touchscreen.tap / CDP touch+mouse events take DESIGN-space points and are mapped to PAGE points with the #krotf computed transform
       (DOMMatrix: translate + scale + the 90° rotation), so a real tap hits what the player's finger would hit;
     - viewportSize() answers the frame's own size (what the game and realtap.js measure with), keyboard / screenshot / goto / reload / on / url stay
       on the real page (screenshots show what she sees, the rotated tip included);
     - the «Xoay ngang điện thoại để chơi» tip (#krottip, pointer-events:auto, one tap closes it, the first tap is swallowed by it) is tapped away by
       closeTip().
   Direct mode never loads this file's wrap(): robot-rt.js only calls it when khost=1. */
'use strict';
const FRAME_RE = /[?&]krot=1/;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function wrap(page, log = () => {}) {
  const S = { dw: 1180, dh: 820, rot: false, s: 1, m: [1, 0, 0, 1, 0, 0], at: 0, stat: { taps: 0, closeTip: 0, frameWait: 0, retry: 0 } };
  const gameFrame = () => page.frames().find(f => f !== page.mainFrame() && FRAME_RE.test(f.url())) || null;
  /* the frame, waiting (a reload / the CDN loader card can hold it for minutes: «Cung Tường Mộng … TRANH CẢNH · ĐỒ VẬT · TIẾNG NHẠC» is the GAME's own boot card inside the frame) */
  async function frame(maxMs = 600e3) {
    const t0 = Date.now(); let f = gameFrame();
    if (!f && /^about:blank$/.test(page.url())) return page.mainFrame(); /* before the first goto (init scripts / early evaluate): the blank page itself */
    while (!f && Date.now() - t0 < maxMs) { S.stat.frameWait++; await sleep(250); f = gameFrame() }
    if (!f) throw new Error('khost: no game frame (#krotf ?krot=1) after ' + Math.round((Date.now() - t0) / 1e3) + ' s');
    return f;
  }
  /* host geometry: the iframe's full computed transform (rotate 90° + translate + scale; transform-origin 0 0), read from the TOP page */
  async function geo(force) {
    if (!force && Date.now() - S.at < 400) return S;
    const g = await page.evaluate(() => { const f = document.getElementById('krotf'); if (!f) return null; const m = new DOMMatrix(getComputedStyle(f).transform), K = window.__krot || {};
      return { m: [m.a, m.b, m.c, m.d, m.e, m.f], dw: parseFloat(f.style.width) || K.dw || 1180, dh: parseFloat(f.style.height) || K.dh || 820, rot: !!K.rotated, s: K.s || 1, tip: !!document.getElementById('krottip') } }).catch(() => null);
    if (g) { S.m = g.m; S.dw = g.dw; S.dh = g.dh; S.rot = g.rot; S.s = g.s; S.tip = g.tip; S.at = Date.now() }
    return S;
  }
  const map = ([a, b, c, d, e, f], x, y) => ({ x: a * x + c * y + e, y: b * x + d * y + f });
  async function pt(x, y) { await geo(); return map(S.m, x, y) }
  /* the rotate tip: one tap on it closes it (the first tap on a rotated host is swallowed by it). Page coords (it lives on the TOP page, not in the frame). */
  async function closeTip() {
    for (let i = 0; i < 4; i++) {
      const r = await page.evaluate(() => { const t = document.getElementById('krottip'); if (!t || getComputedStyle(t).opacity === '0') return null; const b = t.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 } }).catch(() => null);
      if (!r) return i > 0;
      await page.touchscreen.tap(r.x, r.y).catch(() => page.mouse.click(r.x, r.y)); S.stat.closeTip++; log('KHOST rotate tip tapped at page ' + Math.round(r.x) + ',' + Math.round(r.y)); await sleep(700);
    }
    return true;
  }
  const retryable = e => /detached|Execution context|Target (page, context or browser )?has been closed|frame was|Frame was|navigat/i.test(String(e && e.message));
  /* run fn(frame) on the current game frame; on a frame swap re-resolve and retry (a few times) */
  async function onFrame(fn, tries = 4) {
    let last; for (let i = 0; i < tries; i++) { try { return await fn(await frame()) } catch (e) { last = e; if (!retryable(e) || i === tries - 1) throw e; S.stat.retry++; await sleep(400 * (i + 1)) } } throw last }
  /* waitForFunction with timeout 0 (= forever) must survive reloads: poll in slices on whatever frame exists */
  async function waitFn(fn, arg, o = {}) {
    const total = o.timeout == null ? 30e3 : o.timeout, t0 = Date.now();
    for (;;) {
      const left = total === 0 ? 20e3 : Math.max(1, Math.min(20e3, total - (Date.now() - t0)));
      try { const f = await frame(total === 0 ? 3600e3 : Math.max(1, total - (Date.now() - t0))); return await f.waitForFunction(fn, arg, { ...o, timeout: left }) }
      catch (e) { if (total !== 0 && Date.now() - t0 >= total) throw e; if (!(retryable(e) || /Timeout/i.test(String(e.message)) || /no game frame/.test(String(e.message)))) throw e; if (total !== 0 && Date.now() - t0 >= total) throw e; await sleep(250) } }
  }
  const mouse = {
    move: async (x, y, o) => { const q = await pt(x, y); return page.mouse.move(q.x, q.y, o) },
    click: async (x, y, o) => { const q = await pt(x, y); S.stat.taps++; return page.mouse.click(q.x, q.y, o) },
    down: o => page.mouse.down(o), up: o => page.mouse.up(o),
    /* F-KHOST (measured 29/11): Chromium hands a page wheel delta to the rotated #krotf frame UNROTATED (page dy → frame dy); the old rotated
       delta (-dy, dx) scrolled nothing in cover mode (0/615). Deltas go through as is. (A finger swipe is mapped by the CDP touch points.) */
    wheel: async (dx, dy) => { await geo(); return page.mouse.wheel(dx, dy) },
  };
  const touchscreen = { tap: async (x, y) => { const q = await pt(x, y); S.stat.taps++; return page.touchscreen.tap(q.x, q.y) } };
  /* CDP sessions: Input.dispatchTouchEvent / dispatchMouseEvent points are page space → map them from design space */
  const mapCdpParams = async (method, params) => { if (!params) return params; if (/^Input\.dispatch(Touch|Mouse)Event$/.test(method)) { await geo(); const o = { ...params }; if (Array.isArray(o.touchPoints)) o.touchPoints = o.touchPoints.map(tp => ({ ...tp, ...map(S.m, tp.x, tp.y) })); if (typeof o.x === 'number' && typeof o.y === 'number') Object.assign(o, map(S.m, o.x, o.y)); return o } return params };
  const ctxWrap = ctx => new Proxy(ctx, { get(t, k) { if (k === 'newCDPSession') return async pg => { const cdp = await t.newCDPSession(page); return new Proxy(cdp, { get(c, kk) { if (kk === 'send') return async (m, pr) => c.send(m, await mapCdpParams(m, pr)); const v = c[kk]; return typeof v === 'function' ? v.bind(c) : v } }) }; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v } });
  const addK = u => (/[?&]khost=/.test(u) ? u : u + (u.includes('?') ? '&' : '?') + 'khost=1'); /* a pinned / re-served url must stay in host mode */
  const own = {
    evaluate: (fn, arg) => onFrame(f => f.evaluate(fn, arg)),
    evaluateHandle: (fn, arg) => onFrame(f => f.evaluateHandle(fn, arg)),
    waitForFunction: (fn, arg, o) => waitFn(fn, arg, o),
    waitForSelector: (s, o) => onFrame(f => f.waitForSelector(s, o)),
    $: s => onFrame(f => f.$(s)), $$: s => onFrame(f => f.$$(s)),
    $eval: (s, fn, a) => onFrame(f => f.$eval(s, fn, a)), $$eval: (s, fn, a) => onFrame(f => f.$$eval(s, fn, a)),
    locator: (s, o) => { const f = gameFrame(); if (!f) throw new Error('khost: locator() with no game frame'); return f.locator(s, o) },
    viewportSize: () => ({ width: S.dw, height: S.dh }),
    goto: (u, o) => page.goto(addK(u), o),
    mouse, touchscreen, context: () => ctxWrap(page.context()),
    frame: gameFrame, khost: { state: S, geo, pt, closeTip, frame, gameFrame, map },
  };
  return new Proxy(page, { get(t, k) { if (Object.prototype.hasOwnProperty.call(own, k)) return own[k]; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v } });
}

module.exports = { wrap, FRAME_RE };
