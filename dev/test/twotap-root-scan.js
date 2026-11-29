#!/usr/bin/env node
/* twotap-root-scan.js — F-TWOTAP-ROOT (flight play-stopper: «Chọn» on a lifted plaque does nothing, the lift stays).
   Law 11 scan over EVERY host that hangs kitPick plaques on a person / answer:
     focus  = jdfv kitFocus person view (.kfoc)      — dfTap
     pcard  = jkpcard person card plaques (#popw)     — hidden card button click
     stage  = jkstage answer plaques (kstgTalkAsk)    — checked by source (stale-sig rule) below
   For each open plaque of the maid (the family the robots hit: «Trò chuyện với cung nữ», «Xóa dấu vết», «Xử nhân chứng» …) three real-tap cases:
     A plain      : tap plaque → tap «Chọn»
     B stale      : tap plaque → the act closes out of band (khắc spent / card redrawn) → tap «Chọn»
     C held card  : a card queued while she is inside the person view → tap plaque → tap «Chọn»
   PASS per case = after «Chọn» the lift is gone, OR the state moved, OR a card / panel opened, OR the plaque now shows LOCKED (its reason, KIT §98.1d).
   FAIL = the lift stays, nothing moved, nothing opened (= a silent «Chọn»).
   Also: the info chips «Đã biết: N tin ›» / «Chứng cứ N ›» never hang as plaques (dfIsAct rule).
   usage: node dev/test/twotap-root-scan.js <site-root> <ckpt.json> [fold|ipad|both] [--json out.json]
   The ckpt is a robot seat checkpoint ({ls:{hclh-save-v2-N:…}}), e.g. git show origin/review/flight2-s2:dev/handover/robot/flight2-s2m.ckpt.json */
'use strict';
const { chromium } = require('playwright'); const D = require('./lib/device'); const http = require('http'), fs = require('fs'), path = require('path');
const A = process.argv.slice(2); const ROOT = path.resolve(A[0] || '.'), CK = A[1], DEVS = ((A[2] || 'both') === 'both' ? ['fold', 'ipad'] : [A[2]]).map(d => d === 'ipad' ? 'ipadAir' : d); const JO = A.includes('--json') ? A[A.indexOf('--json') + 1] : null;
if (!CK) { console.error('usage: twotap-root-scan.js <site-root> <ckpt.json> [fold|ipad|both]'); process.exit(2) }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png', '.css': 'text/css' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) });
const sl = t => new Promise(r => setTimeout(r, t));
async function boot(b, dev, url, ck) {
  const ctx = await D.newDeviceContext(b, dev, { deviceScaleFactor: 1, reducedMotion: 'reduce' }); await ctx.addInitScript(() => { window.COOP_URL = 'http://127.0.0.1:9/' });
  const p = await ctx.newPage(); p.__mouse = /^ipad/.test(dev); const errs = []; p.on('pageerror', e => errs.push(e.message));
  let g = await D.openHost(p, url, { timeout: 120000 }); await g.waitForFunction(() => typeof start === 'function' && document.getElementById('title'), null, { timeout: 120000 });
  await g.evaluate(ls => { for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, v); localStorage.setItem('ctm-ios-browser', '1') /* iPad UA: skip the «Chọn nơi chơi» first-load ask (test only) */ }, ck.ls);
  g = await D.openHost(p, url, { timeout: 120000 }); await g.waitForFunction(() => window.__ctmBuilt === 1, null, { timeout: 120000 });
  const ld = await g.evaluate(() => { try { if (window.KLIFE) { KLIFE.off = true; KLIFE.go = true } const n = +localStorage.getItem('hclh-slot') || 1; const d = loadSlot(n); if (!d) return { ok: false }; SLOT = n; document.getElementById('title').hidden = true; deser(d); try { deal() } catch (e) { } render(); return { ok: true, name: S.name } } catch (e) { return { ok: false, err: e.message } } });
  for (let i = 0; i < 6; i++) { await sl(500); await g.evaluate(() => { try { if (typeof KLOAD !== 'undefined' && KLOAD.phase !== 'done') KLOAD.phase = 'skipped' } catch (e) { } document.querySelectorAll('.kload,#klife,#curtain').forEach(e => e.remove()) }) }
  /* local test site has no CDN portraits: the person view needs a figure — the token's own figure test is forced on (test-only, display) */
  await g.evaluate(() => { window.__ttHf = dfHasFig; dfHasFig = () => true });
  return { ctx, p, g, errs, ld } }
const SH = g => g.evaluate(() => { const s = JSON.stringify(S); let h = 0; for (let i = 0; i < s.length; i++)h = (h * 31 + s.charCodeAt(i)) | 0; return h + ':' + used });
async function tapAt(p, el) { const bb = await el.boundingBox(); if (!bb) return false; const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2; if (p.__mouse) await p.mouse.click(x, y); else try { await p.touchscreen.tap(x, y) } catch (e) { await p.mouse.click(x, y) } return true } /* iPad = pointer clicks (as robot-rt.js), Fold = touch taps */
async function reset(g, snap) { await g.evaluate(sv => { try { if (DF.F) DF.F.destroy() } catch (e) { } try { DF.F = null; DF.p = null; DF.tk = null; DF.play = null } catch (e) { } try { const P = kitPick.current(); if (P) P.destroy() } catch (e) { } Q.length = 0; const M = document.getElementById('modal'); if (M) M.hidden = true; deser(JSON.parse(sv)); popIdx = null; popMsg = ''; render() }, snap); await sl(900) }
async function openHost(g, host) { return g.evaluate(h => { const P = curPeople(); const i = P.findIndex(x => x.kind === 'maid'); if (i < 0) return -1; if (h === 'focus') { popIdx = null; renderStage(); dfOpen(i) } else { popIdx = i; popMsg = ''; renderStage() } return i }, host) }
const VIEW = g => g.evaluate(() => { const vis = x => x.isConnected && !x.closest('[hidden]') && x.getClientRects().length > 0; const up = [...document.querySelectorAll('.kpk-n.kpk-up')].filter(vis)[0]; const M = document.getElementById('modal');
  return { up: !!up, upOff: !!(up && up.querySelector('.kfoc-off,.kitoff')), upId: up ? up.dataset.id : null, modal: !!(M && !M.hidden), play: !!document.querySelector('.kfoc .kfoc-play:not([hidden]),.kfoc-intro'), toast: !!document.querySelector('#rtoast.on'), Q: Q.length } });
async function one(env, host, kind, id) {
  const { g, p } = env; await openHost(g, host); await sl(2200);
  const n = await g.$(`.kpk-n[data-id="${id}"] .kpk-b`); if (!n) return { skip: 'no plaque' }; const nm = await n.evaluate(e => (e.getAttribute('aria-label') || e.innerText).replace(/\s+/g, ' ').slice(0, 48));
  if (await n.evaluate(e => !!e.closest('.kpk-n').querySelector('.kfoc-off,.kitoff'))) return { nm, skip: 'locked' };
  if (kind === 'held') { await g.evaluate(() => { pushDil(mkP('plantsv'), 'Cài người'); try { showModal() } catch (e) { } }); await sl(400); if (await g.evaluate(() => !document.getElementById('modal').hidden)) return { nm, skip: 'card not held here (shown at once)' } }
  let c = null; for (let k = 0; k < 3 && !c; k++) { const n2 = await g.$(`.kpk-n[data-id="${id}"] .kpk-b`); if (!n2) break; await tapAt(p, n2); await sl(700); c = await g.$('.kpk-conf:not([hidden])>button.kpk-gob') } /* a card redraw can re-hang the board under the first tap */ if (!c) return { nm, skip: 'no chip' };
  if (kind === 'stale') { await g.evaluate(h => { used = BAL.time.khac; /* her khắc ran out after the plaques hung */ if (h === 'focus') { try { renderStage() } catch (e) { } /* the hidden pop-up card is redrawn (picture arrival) — the person view's acts now read closed */ } /* pcard: no redraw — the card button is still open while talk() refuses */ }, host); await sl(150) }
  const h0 = await SH(g); await tapAt(p, c); await sl(2200); const v = await VIEW(g); const moved = h0 !== await SH(g);
  const pass = !v.up || moved || v.modal || v.play || v.upOff || (kind === 'stale' && await g.evaluate(i => { const x = document.querySelector(`.kpk-n[data-id="${i}"]`); return !!(x && x.querySelector('.kfoc-off,.kitoff')) }, id));
  return { nm, pass, moved, ...v } }
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const url = 'http://127.0.0.1:' + srv.address().port + '/'; const ck = JSON.parse(fs.readFileSync(CK, 'utf8'));
  const b = await chromium.launch(); const rows = []; let fails = 0, chipPlaques = 0;
  for (const dev of DEVS) { const env = await boot(b, dev, url, ck); if (!env.ld.ok) { console.log(dev, 'LOAD FAIL', env.ld); fails++; continue }
    const snap = await env.g.evaluate(() => JSON.stringify(ser()));
    for (const host of ['focus', 'pcard']) { await reset(env.g, snap); await openHost(env.g, host); await sl(2200);
      const ids = await env.g.evaluate(() => [...document.querySelectorAll('.kpk-n')].map(n => n.dataset.id)); chipPlaques += await env.g.evaluate(() => [...document.querySelectorAll('.kpk-n')].filter(n => /^(Đã biết: \d+ tin|Chứng cứ \d+)/.test(n.innerText.trim())).length);
      for (const id of ids) for (const kind of ['plain', 'stale', 'held']) { if (kind === 'held' && host !== 'focus') continue; await reset(env.g, snap); const r = await one(env, host, kind, id).catch(e => ({ err: e.message.slice(0, 120) })); const row = { dev, host, kind, id, ...r }; rows.push(row); if (r.pass === false) fails++;
        console.log([dev, host, kind, id, r.nm || '', r.skip ? 'SKIP ' + r.skip : r.err ? 'ERR ' + r.err : r.pass ? 'PASS' : 'FAIL (lift stays, nothing moved)'].join(' | ')) } }
    if (env.errs.length) console.log(dev, 'page errors', env.errs.slice(0, 3)); await env.ctx.close() }
  console.log('chip plaques (Đã biết / Chứng cứ):', chipPlaques); if (chipPlaques) fails++;
  /* stage host (kstgTalkAsk): the plaque signature must carry each answer's lock, and «Chọn» on a closed / gone answer must hang the live ones again */
  const ks = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'); /* the BUILT game under test (before / after) */ const sigOk = /const sig=acts\.map\(a=>a\.n\+\(a\.off/.test(ks), pickOk = /if\(!b\|\|!b\.isConnected\|\|b\.disabled\)\{[^}]*kstgTalkAsk\(dl,B,A0\)/.test(ks);
  console.log('stage answers: sig carries lock', sigOk ? 'PASS' : 'FAIL', '· stale «Chọn» re-hangs', pickOk ? 'PASS' : 'FAIL'); if (!sigOk || !pickOk) fails++;
  if (JO) fs.writeFileSync(JO, JSON.stringify({ rows, chipPlaques, sigOk, pickOk, fails }, null, 1));
  console.log(fails ? 'FAIL ' + fails : 'PASS'); await b.close(); srv.close(); process.exit(fails ? 1 : 0) })();
