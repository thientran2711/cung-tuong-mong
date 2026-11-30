/* DLG-CLIP-REACH (FLIGHT play-stopper 28/11, E-FS4 + F c3: .dlg «Cung nữ bị ức hiếp» opened on iPad 1180x820 with its option cards hidden 30–60 s).
   ROOT: the hand of option cards waits hidden (.opts.khand.khpre, opacity 0) for rAF×2 steps (jkhand kitHandDeal / mount / showModal); on a slow or busy page rAF is
   starved, the cards stay hidden, the right pane is empty and the way out is under k3body (not tappable). Kit fix (jkhand kitRaf2 + kitHandRelease): every such step
   also fires on a timer, and a frame on screen readyMs+holdMs never keeps its hand hidden.
   (dev/test/dlg-clip.js is the older TEXT-clip scan; this is the BUTTON-reach scan — law 11: the whole group of dialogs.)
   For every dialog kind below, on Fold 755x1000, iPad 1180x820 and cover 412x1058, with requestAnimationFrame SLOWED after boot (each frame callback is delayed RAFMS = 5000 ms: a busy / slow page; the robot run that found the bug had rAF starved for a minute):
     the dialog opens (waited for up to OPENMAX ms) → within BUDGET ms of being open EVERY way out (every enabled .opt card, #mclose, the kit ✕) must be on screen, opacity > .9 and hit-testable
     (document.elementFromPoint at its centre is the button or inside it). A dialog with no way out at all also FAILs.
   usage: node dev/test/dlg-clip-reach.js <page URL> [outfile.json] [--dev fold,ipad,cover] [--pend N] [--budget ms] [--raf ms]   (exit 1 on any FAIL)
   env MUTATE=1: switches the kit fix off inside the page (KIT_HAND.rafMs / holdMs = 1e9, release no-op) → the scan MUST fail (proves it detects the bug). */
'use strict';
const { chromium } = require('./lib/dlgs-off').pw('off')/* side-line + road dialogue scenes off: this test checks the card (lib/dlgs-off; review road-dialogue r1, law 11) */; const fs = require('fs');
const A = process.argv.slice(2); const flag = (k, d) => { const i = A.indexOf('--' + k); return i >= 0 ? A[i + 1] : d };
const URL = A.find(a => /^(https?|file):/.test(a)); const OUT = A.find(a => /\.json$/.test(a)) || '/tmp/dlg-clip-reach.json';
const DEVS = { fold: [755, 1000], ipad: [1180, 820], cover: [412, 1058] };
const DEV = String(flag('dev', 'fold,ipad,cover')).split(',');
const MAXP = +flag('pend', 24), BUDGET = +flag('budget', 2600), RAFMS = +flag('raf', 5000), OPENMAX = +flag('openmax', 60000), MUT = !!process.env.MUTATE;
const sleep = t => new Promise(r => setTimeout(r, t));
const LONG = ' Một câu rất dài để nội dung vượt quá chiều cao của khung, người xem cần cuộn mới đọc hết được lời kể này.'.repeat(14);
if (!URL) { console.log('usage: node dev/test/dlg-clip-reach.js <page URL> [out.json] [--dev fold,ipad,cover] [--pend N] [--budget ms] [--raf ms]'); process.exit(2) }
/* reads the screen: every way out of the dialog on top and whether it can really be tapped */
const PROBE = () => {
  const M = document.getElementById('modal'); if (!M || M.hidden) return { open: false };
  const D = M.querySelector('.dlg'); if (!D) return { open: false };
  const vw = innerWidth, vh = innerHeight, outs = [];
  const add = (e, kind) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); if (!r.width || !r.height || cs.display === 'none') return;
    const cx = Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(vh - 1, Math.max(0, r.top + r.height / 2)); const t = document.elementFromPoint(cx, cy);
    const on = r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw && r.left >= -2 && r.right <= vw + 2 && r.top >= -2 && r.bottom <= vh + 2;
    outs.push({ kind, t: (e.textContent || '').trim().slice(0, 24), op: +cs.opacity, on, hit: !!t && (e === t || e.contains(t)), top: t ? (t.tagName + '.' + String(t.className).slice(0, 24)) : '' }) };
  D.querySelectorAll('.opt:not(:disabled)').forEach(e => add(e, 'opt'));
  const mc = M.querySelector('#mclose'); if (mc && !mc.disabled) add(mc, 'close');
  M.querySelectorAll('.kit-x,.kx,button[aria-label="Đóng"]').forEach(e => { if (e.closest('.dlg')) add(e, 'x') });
  const bad = outs.filter(o => !(o.on && o.op > .9 && o.hit));
  return { open: true, cls: D.className.replace(/dlg |kpsc |kpanel /g, '').slice(0, 60), n: outs.length, bad: bad.length, first: bad[0] || null };
};
(async () => {
  const b = await chromium.launch(); const R = {}; let fails = 0;
  const one = async dn => {
    const [W, H] = DEVS[dn]; const errs = [];
    /* a FRESH page per case: a dialog opened after another one in the same page is gated by unrelated kit state (not this bug) */
    const boot = async () => {
      const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true, isMobile: W < 1100, serviceWorkers: 'block' });
      /* rAF starve switch: off while the game boots, on (callbacks never run) for the dialogs */
      await ctx.addInitScript(() => { const o = window.requestAnimationFrame.bind(window); window.__rafStarve = 0; window.requestAnimationFrame = cb => window.__rafStarve ? setTimeout(() => cb(performance.now()), window.__rafStarve) : o(cb) });
      const p = await ctx.newPage(); p.setDefaultTimeout(120000); p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
      await p.goto(URL, { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => typeof start === 'function' && typeof showModal === 'function'); await sleep(2500);
      await p.addStyleTag({ content: '#kroul{display:none!important}' });
      await p.evaluate(() => { const kl = document.getElementById('kload'); if (kl) kl.remove(); SLOT = 3; document.getElementById('title').hidden = true; for (let i = 0; i < 400; i++) { try { store.set(NL_KEY, null) } catch (e) { } start(); if (!(typeof isSrv === 'function' && isSrv())) break } });
      await p.waitForFunction(() => typeof S !== 'undefined' && S && typeof rivals !== 'undefined' && rivals && rivals.length > 0, null, { timeout: 60000 });
      await p.evaluate(() => { const kl = document.getElementById('kload'); if (kl) kl.remove(); Q.length = 0; document.getElementById('modal').hidden = true; try { S.inv.push({ k: 'tramngoc', from: 'me' }) } catch (e) { } render() }); await sleep(1500);
      if (MUT) await p.evaluate(() => { try { KIT_HAND.rafMs = 1e9; KIT_HAND.holdMs = 1e9 } catch (e) { } });
      return { ctx, p }
    };
    const cases = {};
    const run = async (name, fn, arg) => {
      const { ctx, p } = await boot();
      let ok = false; try { ok = await p.evaluate(([fn, arg, RAFMS]) => { window.__rafStarve = RAFMS; return (new Function('arg', 'return (' + fn + ')(arg)'))(arg) }, [fn.toString(), arg, RAFMS]) } catch (e) { errs.push(name + ': ' + String(e.message).slice(0, 100)); }
      if (ok === false) { cases[name] = { missing: 1 }; await ctx.close(); return }
      /* phase 1: wait (up to OPENMAX) for the dialog to be on screen — other kit modules open it on their own rAF steps (not this bug) */
      let opened = null, t = 0, last = null;
      while (t <= OPENMAX) { last = await p.evaluate(PROBE); if (last.open) { opened = t; break } await sleep(250); t += 250 }
      if (opened === null) { /* never opened under the slow rAF: does it open at all (rAF normal)? no → not a #modal dialog here (harness could not open it) → skipped */
        await p.evaluate(() => { window.__rafStarve = 0 }); let u = 0; for (t = 0; t <= 4000 && !u; t += 250) { u = (await p.evaluate(PROBE)).open ? 1 : 0; if (!u) await sleep(250) }
        if (!u) { cases[name] = { missing: 1 }; await ctx.close(); return } }
      /* phase 2: from the moment it is open, every way out must be reachable within BUDGET ms (kit: readyMs + holdMs) */
      let best = null; t = 0;
      if (opened !== null) while (t <= BUDGET) { last = await p.evaluate(PROBE); if (last.open && last.n > 0 && last.bad === 0) { best = t; break } await sleep(200); t += 200 }
      cases[name] = { ok: best !== null, ms: best, opened, last: best === null ? last : undefined };
      await ctx.close();
    };
    /* the reported dialog first: «Cung nữ bị ức hiếp» (jemoact eaHitMine) with the scolder of every rank */
    for (const ri of [0, 1, 2]) await run('eaHitMine#' + ri, ri_ => { const R = liveRivals(true).filter(v => v && v.alive && !v.out); const v = R[ri_] || R[0]; const c = QRC.eaHitMine(v, S.maid); Q.length = 0; Q.push(c); showModal(); return true }, ri);
    await run('eaHitMine-long', L => { const R = liveRivals(true).filter(v => v && v.alive && !v.out); const c = QRC.eaHitMine(R[0], S.maid); c.h += '<p>' + L + '</p>'; Q.length = 0; Q.push(c); showModal(); return true }, LONG);
    await run('choice-2', () => { Q.length = 0; Q.push({ t: 'Việc khó', h: '<p>Chọn.</p>', opts: [{ n: 'Một', fx: {} }, { n: 'Hai', fx: {} }] }); showModal(); return true });
    await run('choice-2-long', L => { Q.length = 0; Q.push({ t: 'Việc khó', h: '<p>Chọn.' + L + '</p>', opts: [{ n: 'Một', fx: {} }, { n: 'Hai', fx: {} }] }); showModal(); return true }, LONG);
    await run('choice-6-long', L => { Q.length = 0; Q.push({ t: 'Việc khó', h: '<p>Chọn.' + L + '</p>', opts: Array.from({ length: 6 }, (_, i) => ({ n: 'Lựa chọn ' + (i + 1), fx: {} })) }); showModal(); return true }, LONG);
    await run('notice-long', L => { Q.length = 0; Q.push({ t: 'Một báo dài', h: '<p>' + L + '</p>' }); showModal(); return true }, LONG);
    await run('result-long', L => { Q.length = 0; Q.push({ t: 'Kết quả: thử', h: '<p>Thành công.' + L + '</p>' }); showModal(); return true }, LONG);
    await run('info-long', () => { kitModal({ kind: 'info', title: 'Điều dài', sub: 'Nhiều dòng', facts: Array.from({ length: 26 }, (_, i) => 'Câu số ' + (i + 1) + ' dài vừa phải để thành hàng.') }); return true });
    /* every event dialog of the game (PEND), a sample of MAXP per device, short text and long text */
    const bp = await boot(); const ids = await bp.p.evaluate(() => Object.keys(PEND)); await bp.ctx.close(); const step = Math.max(1, Math.floor(ids.length / Math.max(1, MAXP))); let n = 0;
    for (let k = 0; k < ids.length && n < MAXP; k += step) {
      const id = ids[k];
      await run('PEND:' + id, ([id]) => { const R = liveRivals(true); const v = R[0]; const iix = S.inv.findIndex(e => e && e.k === 'tramngoc'); for (const pp of [{ v: v && v.id, ix: iix }, { ix: iix }, { v: v && v.id }, {}]) { let d = null; try { d = PEND[id](Object.assign({}, pp)) } catch (e) { d = null } if (!d || !(d.o || d.t)) continue; try { Q.length = 0; pushDil(mkP(id, pp), id); showModal(); if (Q.length) return true } catch (e) { } } return false }, [id]);
      if (!cases['PEND:' + id].missing) n++;
    }
    R[dn] = { cases, errs };
    const ks = Object.keys(cases).filter(k => !cases[k].missing); const bad = ks.filter(k => !cases[k].ok);
    for (const k of bad) { const l = cases[k].last; console.log('  FAIL', dn, k.padEnd(28), l ? (l.open ? ('n=' + l.n + ' bad=' + l.bad + ' ' + JSON.stringify(l.first)) : 'dialog never opened within OPENMAX') : ''); }
    const slow = ks.filter(k => cases[k].ok).map(k => cases[k].ms); console.log(dn, 'cases', ks.length, '| reachable ≤' + BUDGET + 'ms', ks.length - bad.length, '| FAIL', bad.length, '| slowest ok', slow.length ? Math.max(...slow) + 'ms' : '-', '| page errors', errs.length, errs.slice(0, 2).join(' ; '));
    fails += bad.length;
  };
  await Promise.all(DEV.map(one));
  fs.writeFileSync(OUT, JSON.stringify(R, null, 1)); await b.close(); console.log(MUT ? 'MUTATE' : 'LIVE/BRANCH', fails ? 'FAIL ' + fails : 'PASS'); process.exit(fails ? 1 : 0);
})();
