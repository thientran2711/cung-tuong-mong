/* d-ps-heir.js — PLAY-STOPPER HUNT, area «heir» (Foreman D brief dev/handover/briefs/d-playstop-hunt.md, flight plan 28/11).
   usage: node dev/test/d-ps-heir.js <game url> <outdir> [dev=fold|ipad|both] [only=<scenario regex>]
   Each scenario: boot the build, put the state in the area through the game's own functions (setup only), then a person's REAL TAPS
   (dev/test/realtap.js: hit-tested touchscreen.tap / mouse.click, never .click()) drive every screen that opens until the page is free again.
   A play-stopper is logged when: a JS page error; a layer is up with NO tappable button for 8 s (softlock / covered button); the same screen
   stays after 3 taps of its button (dead button); «Sang buổi» (#next) is disabled while no layer is up (hidden queue); a tap is refused by
   realtap (covered / off-screen = DEAD BUTTON). Output: <outdir>/d-ps-heir.json + PNGs of every stopper (never in git). */
'use strict';
const { chromium } = require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */; const fs = require('fs'), path = require('path');
const RT = require('./realtap.js');
const [, , URL, OUT0, ...KV] = process.argv; const A = Object.fromEntries(KV.map(s => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)] }));
const OUT = path.resolve(OUT0 || '/tmp/d-ps-heir'); fs.mkdirSync(OUT, { recursive: true });
const DEVS = (A.dev || 'both') === 'both' ? ['fold', 'ipad'] : [A.dev]; const ONLY = A.only ? new RegExp(A.only) : null;
const VP = { fold: { width: 755, height: 1000 }, ipad: { width: 1180, height: 820 } };
const CLOSE = /^(✕|×|đóng|lui|thôi|quay lại|trở về|để sau|bỏ qua)$/i;

/* --- screen scan: the top layer (a fixed layer under one of the probe points, not the page chrome) and EVERY button a person can hit
   (elementFromPoint at its centre lands in it) outside the page chrome — a layer's own buttons may sit in a sibling bar (edict «Đã hiểu») --- */
const SCAN = (mark) => {
  const vis = e => { if (!e || !e.getClientRects().length) return false; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 };
  const lab = b => (b.getAttribute('aria-label') || b.textContent || b.title || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const PAGE = '#panel,#tabs,#stage,#hdr,#top,header,#next,#app>main';
  const pts = [[.5, .5], [.5, .3], [.5, .7], [.3, .5], [.7, .5], [.5, .9], [.5, .12]]; for (let y = .2; y < .95; y += .05) for (const x of [.5, .35, .65]) pts.push([x, y]); let layer = null;
  for (const [fx, fy] of pts) { let e = document.elementFromPoint(innerWidth * fx, innerHeight * fy); let L = null;
    for (let x = e; x && x !== document.body; x = x.parentElement) { const cs = getComputedStyle(x); if ((cs.position === 'fixed' || x.id === 'modal') && vis(x) && !x.matches(PAGE) && !x.closest(PAGE) && !x.matches('#kxcatch,#kpop,.kpop,#kfx,.kfx')) L = x }
    if (L) { layer = L; break } }
  const modal = document.getElementById('modal'); if (!layer && modal && !modal.hidden && vis(modal)) layer = modal;
  const next = document.getElementById('next');
  const S0 = (() => { try { return { turn: S.turn, tuan: S.tuan, buoi: S.buoi, rank: S.rank, srv: S.srv ? { rk: S.srv.rk, lau: S.srv.lau, mama: S.srv.mama } : null, dead: !!S.dead, Q: Q.length, place: S.place, preg: S.preg, kids: (S.kids || []).length, tonight: S.tonight === S ? 'her' : (S.tonight && S.tonight.name) || null } } catch (e) { return null } })();
  if (mark) document.querySelectorAll('[data-psr]').forEach(e => e.removeAttribute('data-psr'));
  if (!layer) return { free: true, next: next ? { dis: !!next.disabled, t: lab(next), vis: vis(next) } : null, S: S0 };
  const hit = b => { const r = b.getBoundingClientRect(); for (const [fx, fy] of [[.5, .5], [.2, .5], [.8, .5]]) { const x = r.left + r.width * fx, y = r.top + r.height * fy; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue; const e = document.elementFromPoint(x, y); if (e && (e === b || b.contains(e))) return true } return false };
  const all = [...document.querySelectorAll('button,[role=button],.kopt,.opt')].filter(vis).filter(b => !b.closest(PAGE) || layer.contains(b)).filter((b, i, a) => !a.some(o => o !== b && o.contains(b)));
  const inL = all.filter(b => layer.contains(b)), out = all.filter(b => !layer.contains(b) && hit(b));
  const btns = inL.concat(out); if (mark) btns.forEach((b, i) => b.setAttribute('data-psr', i));
  const title = ((layer.querySelector('h2,h3,h4,.kpt,.kt,.dlg-t,.kittl') || {}).textContent || layer.innerText.split('\n')[0] || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const sig = title + '|' + btns.map(lab).join('/') + '|' + (layer.innerText || '').length;
  return { free: false, id: layer.id ? '#' + layer.id : null, cls: String(layer.className).slice(0, 50), title, sig, btns: btns.map((b, i) => ({ i, l: lab(b), hit: hit(b), dis: !!b.disabled || b.getAttribute('aria-disabled') === 'true' || getComputedStyle(b).pointerEvents === 'none' })), S: S0 };
};
const MARK = () => SCAN(true);

async function run() {
  const b = await chromium.launch(); const ALL = []; const scen = require('./d-ps-heir-scen.js');
  for (const dev of DEVS) for (const sc of scen) { if (ONLY && !ONLY.test(sc.k)) continue;
    const ctx = await b.newContext({ viewport: VP[dev], deviceScaleFactor: 1, hasTouch: dev === 'fold', isMobile: dev === 'fold', serviceWorkers: 'block' });
    /* the CDN host is 403 in this container (brief: missing pictures are NOT a stopper): answer it with a 1x1 picture at once, so the scene veils do not wait */
    const PX = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
    await ctx.route(/ctm-img\.victoria-tntt\.workers\.dev/, r => /\.(mp3|m4a|ogg|opus|wav)(\?|$)/.test(r.request().url()) ? r.fulfill({ status: 404, body: '' }) : r.fulfill({ status: 200, contentType: 'image/png', body: PX }));
    const p = await ctx.newPage(); p.setDefaultTimeout(60000); const errs = []; p.on('pageerror', e => errs.push(String(e.message).split('\n')[0].slice(0, 200)));
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_|net::/.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)) });
    const res = { k: sc.k, dev, steps: [], stoppers: [], notes: [] }; const stop = async (kind, msg, extra) => { const f = path.join(OUT, `${sc.k}-${dev}-${res.stoppers.length}.png`); await p.screenshot({ path: f }).catch(() => {}); res.stoppers.push(Object.assign({ kind, msg, shot: f }, extra || {})); console.log(`  STOPPER ${sc.k} ${dev} ${kind}: ${msg}`) };
    res.rtlog = []; const rt = RT.make(p, { dev, shots: OUT, ignoreCover: /kpop|kxcatch|ktut|rtoast/, log: x => { if (x && x.k !== 'tap') res.rtlog.push(x) } });
    try {
      await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 0 }); await p.waitForFunction(() => typeof start === 'function' && typeof deser === 'function', null, { timeout: 180000 }); await p.waitForTimeout(1200);
      await p.evaluate(o => { for (const id of ['kload', 'kroul']) { const x = document.getElementById(id); if (x) x.remove() } try { localStorage.clear() } catch (e) {} SLOT = 3; window.__nlInner = 1; document.getElementById('title').hidden = true;
        if (o) window.__forceOrigin = o; for (let i = 0; i < 80; i++) { start(); if (o ? true : (!isSrv() && S.rank <= 2)) break } window.__forceOrigin = undefined; Q.length = 0; const m = document.getElementById('modal'); if (m) m.hidden = true; S.bac = 300; S.suc = 90; tab = 'act'; render() }, sc.origin || null);
      const VP_DEV = dev; const drive = async (o) => { o = o || {}; const pick = o.pick || null; let same = 0, lastSig = '', noBtn = 0, veil = 0; const seenSig = {}; let soft = 0; const log = [];
        for (let n = 0; n < ((o.max || 60) * 2); n++) { await p.waitForTimeout(o.wait || 450); const s = await p.evaluate(SCAN, false);
          if (s.free && !s._re) { await p.waitForTimeout(1800); const r = await p.evaluate(SCAN, false); if (!r.free) { n--; continue } }
          if (s.free) { if (s.next && s.next.vis && s.next.dis) { await p.waitForTimeout(2500); const s2 = await p.evaluate(SCAN, false); if (s2.free && s2.next && s2.next.dis) {
              /* a way on that is not a fixed layer (stage talk bubble «Tiếp ▸», an in-panel sheet ✕): a person taps it — only none at all = hidden queue */
              const w = await p.evaluate(() => { document.querySelectorAll('[data-psw]').forEach(e => e.removeAttribute('data-psw')); const R = /^(Tiếp ?▸?|Tiếp theo|Đã hiểu|Nhận|Tạ ơn|✕|×|Đóng|Lui)$/; const hit = b => { const r = b.getBoundingClientRect(); if (r.width < 3) return false; const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e && (e === b || b.contains(e)) };
                const b = [...document.querySelectorAll('button,[role=button]')].filter(b => b.id !== 'next' && R.test((b.getAttribute('aria-label') || b.textContent || '').replace(/\s+/g, ' ').trim()) && hit(b))[0]; if (!b) return null; b.setAttribute('data-psw', '1'); return (b.getAttribute('aria-label') || b.textContent).trim() });
              if (w && ++soft < 30) { await rt.tap('[data-psw="1"]', { screen: 'page', label: w }); log.push('page → ' + w); n--; continue }
              await stop('hidden-queue', '«' + s2.next.t + '» disabled with no layer up and no way-on button', { S: s2.S }) } } res.steps.push(...log); return { free: true, log, S: s.S } }
          if (process.env.PSDBG) console.log("SCAN", s.id, s.cls, s.title, JSON.stringify(s.btns.map(x => x.l.slice(0, 30) + (x.dis ? "(dis)" : ""))));
          if (s.id === '#kveil') { veil++; if (veil > 60) { await stop('softlock', `loading veil «${s.title}» up 30 s`); return { free: false, log } } n--; continue } veil = 0;
          const en = s.btns.filter(x => !x.dis && x.hit !== false && (x.l || s.btns.every(y => !y.l) && noBtn > 6)); /* an empty-label figure button is not a scene's way on: wait for its named button (edict «Đã hiểu» comes after the hold) */
          if (!en.length) { noBtn++; if (noBtn % 3 === 2) { /* a tap-anywhere layer («Chạm để mở», cut-scene): a person taps its middle */ const r = await p.evaluate(() => { const e = document.elementFromPoint(innerWidth / 2, innerHeight * .6); return e ? 1 : 0 }); if (r) { if (VP_DEV === 'fold') await p.touchscreen.tap(Math.round(VP[VP_DEV].width / 2), Math.round(VP[VP_DEV].height * .6)); else await p.mouse.click(Math.round(VP[VP_DEV].width / 2), Math.round(VP[VP_DEV].height * .6)); log.push(`${s.title} → (tap middle)`) } }
            if (noBtn >= 18) { await stop('softlock', `layer «${s.title}» (${s.id || s.cls}) up 8 s with no tappable button`, { btns: s.btns }); return { free: false, log } } continue } noBtn = 0;
          if (s.sig === lastSig) same++; else same = 0; lastSig = s.sig; if (same >= 4) { await stop('dead-button', `«${s.title}»: screen unchanged after 3 taps on «${log[log.length - 1]}»`, { btns: s.btns }); return { free: false, log } }
          seenSig[s.sig] = (seenSig[s.sig] || 0) + 1; const CYC = seenSig[s.sig] >= 3 && (en.find(x => CLOSE.test(x.l)) || (() => { const nm = en.filter(x => x.l); return nm.length ? nm[(seenSig[s.sig] - 3) % nm.length] : null })()); if (seenSig[s.sig] === 3) res.notes.push('cycle on «' + s.title + '» → ' + (CYC ? CYC.l : 'no close'));
          const GO = /^(Nhận|Đã hiểu|Tạ ơn|Tiếp ?▸?|Tiếp tục|Về nơi ở mới|Vào cung ngay|Xong|Được|Đồng ý|Tuân chỉ|Ta biết rồi|Lĩnh chỉ|Vâng|Bỏ qua|Không cược)$/i; let c = CYC || (pick && en.find(x => pick.test(x.l))) || en.find(x => GO.test(x.l)) || (/^ĐIỀU/.test(s.title) && en.find(x => /^Lui$/.test(x.l))) || en.find(x => x.l && !CLOSE.test(x.l) && !/^\?|^!$|Xem thêm|Hướng dẫn|^Luật chơi|^Khảo hạch tấn phong [A-ZĐ]/.test(x.l)) || en[0];
          { const named = en.filter(x => x.l); if (same >= 2 && named.length > 1) c = named[(Math.max(0, named.indexOf(c)) + same - 1) % named.length] } /* a person tries the next button when one did nothing */
          await p.evaluate(SCAN, true); const okTap = await rt.choose(`[data-psr="${c.i}"]`, { screen: s.title, label: c.l });
          log.push(`${s.title} → ${c.l}${okTap ? '' : ' (DEAD)'}`); if (!okTap) { const lr = res.rtlog[res.rtlog.length - 1] || {}; if ((/^(disabled|gone|zero|popup|moved)$/.test(lr.k || '') || lr.cover === 'not in page') && ++soft < 12) continue; /* fading / moving layer: a person waits */ await stop('covered', `«${s.title}»: button «${c.l}» covered / off-screen (${lr.k || ''} ${lr.cover || ''})`); return { free: false, log } } }
        await stop('loop', 'more than ' + ((o.max || 60) * 2) + ' screens without the page coming back', { tail: log.slice(-8) }); return { free: false, log } };
      const tapAct = async re => { /* tap a Hành sự act card whose label matches, as a person: tab Hành sự first */
        await p.evaluate(() => { tab = 'act'; render() }); await p.waitForTimeout(400);
        const h = await p.evaluateHandle(re => { const R = new RegExp(re, 'i'); const L = [...document.querySelectorAll('#panel button, #panel .card, #panel [data-i]')].filter(e => e.getClientRects().length && R.test(e.textContent)); return L.sort((a, b) => a.textContent.length - b.textContent.length)[0] || null }, re.source);
        if (!(await h.evaluate(e => !!e))) { res.notes.push('no act card ' + re); return false } const okTap = await rt.tap(h.asElement(), { screen: 'Hành sự', label: re.source }); if (!okTap) await stop('covered', 'act card ' + re + ' covered'); return okTap };
      { const d0 = await drive({ max: 120 }); res.intro = d0.log.length; if (!d0.free) res.notes.push('INTRO not finished: ' + d0.log.slice(-6).join(' > ')); res.stoppers.forEach(x => x.intro = 1); res.steps.length = 0 }
      await p.evaluate(() => { S.bac = 300; S.suc = 90; tab = 'act'; render() });
      const ctxo = { p, rt, drive, tapAct, stop, res, note: t => res.notes.push(t) };
      await sc.run(ctxo);
      const fin = await p.evaluate(SCAN, false); res.end = fin.S;
    } catch (e) { res.stoppers.push({ kind: 'harness', msg: String(e.message).split('\n')[0] }); console.log('  HARNESS ' + sc.k + ' ' + dev + ': ' + e.message.split('\n')[0]) }
    for (const e of errs) res.stoppers.push({ kind: 'js', msg: e }); res.jsErrors = errs.length; res.taps = rt.stats ? rt.stats() : null;
    console.log(`${res.stoppers.filter(x => x.kind !== 'harness').length ? 'STOP' : 'ok  '} ${sc.k} ${dev} steps ${res.steps.length} ${res.notes.join('; ').slice(0, 200)}`);
    ALL.push(res); await ctx.close() }
  fs.writeFileSync(path.join(OUT, 'd-ps-heir.json'), JSON.stringify(ALL, null, 1)); await b.close();
  const n = ALL.reduce((a, r) => a + r.stoppers.filter(x => x.kind !== 'harness').length, 0); console.log('stoppers: ' + n); process.exit(n ? 1 : 0)
}
run();
