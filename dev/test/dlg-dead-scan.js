/* DLG-DEAD-SCAN (MAIN 178/179 order «DLG-DEAD-BTN», law 11: fix the whole family of dialogs / pickers whose way out is dead on LIVE).
   Foreman F faults on LIVE (FOREMAN_F_STATUS 27/11 09:55Z / 10:28Z / 13:36Z): «Đông sở» .dlg scrolled to its end has no close / next;
   «Tin báo» «Để sau» dead after 3 real taps; «Danh hiệu mới» «Để sau» dead; «Biếu quà làm lành» item cards outside the viewport dead;
   item-pick grid «kipgo» off-screen. MAIN 178 ruling NO-EFFECT-HOLD: a choice with no effect never holds the player (jverdict isNav).
   For every dialog family below, on Fold 755x1000 and iPad 1180x820 (touch, like her devices):
     1. open it the way the game does (its own producer function, harness setup only),
     2. scroll every scroller of the dialog to its END with real wheel / touch drags (no el.scrollTop / scrollIntoView on the game),
     3. list the ways out (frame ✕, close / later / next options, every option card) and hit-test each (dev/test/realtap.js PROBE: on screen, not covered),
     4. REAL-TAP the way out (realtap.js tap; option cards via rt.choose = lift → ✓) and check the dialog closed or moved on within 2.5 s.
   A case FAILs when after scrolling to the end NO way out is reachable, or the tapped way out leaves the same dialog up (dead button).
   Item pickers: every tile of the grid must be reachable by real scrolling (+ pager) and its tap must choose it; the confirm (kipgo) must be reachable.
   KK78 K-DH-LATER: + danhhieu_up / danhhieu_pick / danhhieu_back / danhhieu_worn (every title dialog way out). PLAIN=1: a way out that is an option
   card gets ONE plain real tap (a person who does not look for ✓) instead of rt.choose. MUTATE=1: the picker's «Để sau» re-opens the same picker
   (the robots' «close does nothing») → danhhieu_pick FAILs.
   usage: node dev/test/dlg-dead-scan.js [--root <worktree>] [--dev fold,ipad] [--only a,b] [--out dir] [--slowimg ms] [--forceday ms]   (exit 1 on any FAIL)
   Never uses .click() / dispatchEvent to PRESS a button: page.evaluate only opens the dialog (setup) and READS the screen. */
'use strict';
const { chromium } = (require('./lib/bigpage'),require('playwright')); const fs = require('fs'); const path = require('path');
const RT = require('./realtap.js');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d };
const ROOT = path.resolve(arg('root', path.resolve(__dirname, '..', '..')));
const DEVS = String(arg('dev', 'fold,ipad')).split(',');
const ONLY = arg('only', '') ? String(arg('only')).split(',') : null;
const OUT = path.resolve(arg('out', '/tmp/dlg-dead-scan')); fs.mkdirSync(OUT, { recursive: true });
const VP = { fold: { width: 755, height: 1000 }, ipad: { width: 1180, height: 820 } };

/* ---------- harness: a mid-life save at home (the F/handover fixture y05-ncBtuc-035; loaded like j6's data-load handler — setup only) ----------
   --save <file> (default: dev/handover/fixtures/save-growth/y05-ncBtuc-035.json from the handover branch:
   git show origin/claude/cung-tuong-mong-handover-hj0h8w:dev/handover/fixtures/save-growth/y05-ncBtuc-035.json > y05.json) */
const SAVE = path.resolve(arg('save', path.join(ROOT, 'dev/handover/fixtures/save-growth/y05-ncBtuc-035.json')));
if (!fs.existsSync(SAVE)) { console.log('no save fixture: ' + SAVE + ' (see header)'); process.exit(2) }
const SAVETXT = fs.readFileSync(SAVE, 'utf8');
async function home(p) {
  await p.evaluate(t => {
    try { localStorage.clear() } catch (e) { } try { REC.tour = 'done'; REC.asked = 1; saveRec() } catch (e) { }
    localStorage.setItem(SK(3), t); SLOT = 3; const d = loadSlot(3); try { kmReset && kmReset() } catch (e) { } quiet = true; d.tab = 'act'; deser(d); quiet = false;
    document.getElementById('title').hidden = true; try { deal() } catch (e) { } if (S.mg) S.mg = null; try { S.tutTour = 1; coachOff && coachOff() } catch (e) { }
    Q.length = 0; document.getElementById('modal').hidden = true; render()
  }, SAVETXT);
  await p.waitForTimeout(2500);
  await clean(p);
}
const VEILS = '.kfgain,#kload,#kroul,#kroulw,#klife,.kroul,#dawn,#kdaytc,.kmov,#rtoast,#kprevov';
async function clean(p) {
  for (let k = 0; k < 2; k++) {
    await p.evaluate(v => { try { if (window.kitRingItem && kitRingItem.cur) kitRingItem.cur.close() } catch (e) { } document.querySelectorAll('.kri').forEach(e => e.remove()); document.querySelectorAll(v).forEach(e => e.remove()); Q.length = 0; try { closeModal() } catch (e) { } Q.length = 0; document.getElementById('modal').hidden = true; try { if (window.DQ) { DQ.want = null; DQ.park = null } } catch (e) { } render() }, VEILS);
    await p.waitForTimeout(700);
  }
}

/* ---------- read the open dialog (read-only) ---------- */
const READ = () => {
  const M = document.getElementById('modal'); const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(M).visibility !== 'hidden' };
  const lay = [...document.querySelectorAll('.kipwrap,.kfoc,.kbk,#kg82')].filter(vis);
  const up = M && !M.hidden && vis(M.querySelector('.dlg'));
  const d = up ? M.querySelector('.dlg') : null;
  const t = d ? ((d.querySelector('.kpt,.kph h3,.kph .kpt,h3,.kt') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50) : '';
  const sig = d ? (t + '|' + (document.getElementById('mb') || d).textContent.replace(/\s+/g, ' ').trim().slice(0, 160) + '|' + Q.length + '|' + (Q[0] && Q[0].t || '')) : '';
  return { up, t, sig, q: Q.length, q0: Q[0] && Q[0].t || '', lay: lay.length };
};
/* the ways out of the dialog: frame ✕ / close-type buttons and option cards (read-only) */
const WAYS = () => {
  const M = document.getElementById('modal'); if (!M || M.hidden) return [];
  const out = []; let i = 0;
  for (const b of M.querySelectorAll('button,[role=button]')) {
    const r = b.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue; if (getComputedStyle(b).visibility === 'hidden') continue;
    const lab = (b.getAttribute('aria-label') || b.textContent || b.title || '').replace(/\s+/g, ' ').trim();
    const opt = b.matches('.opt,[data-m]'); const x = b.matches('.kit-x,.kx,.kpx,[data-kx],.mclose,[aria-label="Đóng"],[aria-label="Lui"]') || /^(✕|×)$/.test(lab);
    const close = x || /^(Đóng|Lui|Thôi|Để sau|Đã hiểu|Đã rõ|Biết rồi|Quay lại|Xong|Tiếp ▸|Tiếp|Bỏ qua|Không đi)\b/.test(lab);
    const tag = 'dds' + (i++); b.setAttribute('data-ddsw', tag);
    out.push({ tag, lab: lab.slice(0, 50), opt, close, x, dis: !!b.disabled });
  }
  return out;
};

/* ---------- scroll every scroller of the dialog to its end with the real wheel / touch drag ---------- */
async function scrollEnd(p, touch) {
  for (let pass = 0; pass < 12; pass++) {
    const s = await p.evaluate(() => {
      const M = document.getElementById('modal'); if (!M || M.hidden) return null;
      const L = [M, ...M.querySelectorAll('*')].filter(e => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 2 && e.getBoundingClientRect().height > 20 });
      const e = L.find(e => e.scrollTop + e.clientHeight < e.scrollHeight - 2); if (!e) return { done: true };
      const r = e.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(Math.max(r.top + 10, Math.min(r.bottom - 10, (Math.max(0, r.top) + Math.min(innerHeight, r.bottom)) / 2))), h: Math.min(r.height, innerHeight) };
    });
    if (!s || s.done) return true;
    if (touch) {
      const cdp = await p.context().newCDPSession(p); const y0 = s.y + s.h * .3, y1 = s.y - s.h * .3;
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: s.x, y: y0 }] });
      for (let k = 1; k <= 6; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: s.x, y: y0 + (y1 - y0) * k / 6 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await cdp.detach();
    } else { await p.mouse.move(s.x, s.y); await p.mouse.wheel(0, 600) }
    await p.waitForTimeout(250);
  }
  return false;
}

/* ---------- the families (producer = the game's own function; setup only) ---------- */
const CASES = {
  /* «Tin báo» panel with 4 news, one with a «Để ta xem» road (F s18b: «Để sau» dead after 3 real taps) */
  tinbao: { way: /^(✕|Đóng|Để sau)$/, open: () => { for (let i = 0; i < 4; i++)kitNotice({ id: 'dds' + i, kind: 'tin', line: 'Có tin: Ngự hoa viên có chuyện ' + i, text: 'Cung nữ báo: Ngự hoa viên có chuyện ' + i + '.', go: i === 0 ? () => { } : null, goLabel: 'Để ta xem' }); kitNoticeOpen() } },
  /* «Tin báo» long list (24 news; KIT BUG #3 family): the way out after scrolling to the end */
  tinbaolong: { way: /^(✕|Đóng|Để sau)$/, open: () => { for (let i = 0; i < 24; i++)kitNotice({ id: 'ddl' + i, kind: 'tin', line: 'Có tin ' + i, text: 'Tai mắt báo: nơi số ' + i + ' có chuyện, người qua lại bàn tán không thôi suốt cả buổi sáng hôm nay.', go: i === 0 ? () => { } : null, goLabel: 'Để ta xem' }); kitNoticeOpen() } },
  /* the closing «Tin báo» toast card (jclose, no options) */
  toast: { way: /./, open: () => { Q.push({ __once: 'toast', t: 'Tin báo', h: '<p>Nơi này sắp đóng cửa, mời tiểu chủ rời đi.</p>' }); showModal() } },
  /* «Danh hiệu mới» (jdh dhNotice): «Để sau» (F 12:20Z: dead) */
  danhhieu: { way: /^(✕|Để sau|Đóng|Lui)$/, open: () => { const k = Object.keys(DH_CAT).find(x => !(S.dh && S.dh[x] && S.dh[x].i >= 0)); S.dh = S.dh || {}; S.dh[k] = { n: 1, i: 0, at: [''] }; dhNotice(k); showModal() } },
  /* KK78 K-DH-LATER (law 11, the whole title-dialog family): «Danh hiệu lên bậc» (i>0), the bonus picker «Đeo «X»» «Để sau» (from the notice) and
     «Quay lại» (from Nhiệm vụ › Danh hiệu), and the worn title's «Đã hiểu». dhKey2 = a title with ≥ 2 bonuses (the picker is a real dialog). */
  danhhieu_up: { leave: true, way: /^(✕|Để sau|Đóng|Lui|Thôi)$/, open: () => { const k = Object.keys(DH_CAT).find(x => !(S.dh && S.dh[x])); S.dh = S.dh || {}; S.dh[k] = { n: 3, i: 1, at: [''] }; dhNotice(k); showModal() } },
  danhhieu_pick: { leave: true, way: /^(Để sau)$/, choose: true, open: () => { const k = window.__dhK2 || (window.__dhK2 = Object.keys(DH_CAT).find(x => { S.dh = S.dh || {}; const had = S.dh[x]; S.dh[x] = had || { n: 3, i: 0, at: [''] }; const w = S.titleWorn; Q.length = 0; dhPick(x); const ok = !!(Q[0] && Q[0].opts && Q[0].opts.length >= 3); Q.length = 0; try { closeModal() } catch (e) { } S.titleWorn = w; if (!ok && !had) delete S.dh[x]; return ok })); dhPick(k); if (window.__MUT) { const m = Q[0], o = m.opts[m.opts.length - 1]; o.go = () => { dhPick(k) } } } },
  danhhieu_back: { leave: true, way: /^(Quay lại)$/, choose: true, open: () => { const k = window.__dhK2 || (window.__dhK2 = Object.keys(DH_CAT).find(x => { S.dh = S.dh || {}; const had = S.dh[x]; S.dh[x] = had || { n: 3, i: 0, at: [''] }; const w = S.titleWorn; Q.length = 0; dhPick(x); const ok = !!(Q[0] && Q[0].opts && Q[0].opts.length >= 3); Q.length = 0; try { closeModal() } catch (e) { } S.titleWorn = w; if (!ok && !had) delete S.dh[x]; return ok })); dhPick(k, true) } },
  danhhieu_worn: { leave: true, way: /^(✕|Đã hiểu|Lui)$/, open: () => { const k = window.__dhK2 || (window.__dhK2 = Object.keys(DH_CAT).find(x => { S.dh = S.dh || {}; const had = S.dh[x]; S.dh[x] = had || { n: 3, i: 0, at: [''] }; const w = S.titleWorn; Q.length = 0; dhPick(x); const ok = !!(Q[0] && Q[0].opts && Q[0].opts.length >= 3); Q.length = 0; try { closeModal() } catch (e) { } S.titleWorn = w; if (!ok && !had) delete S.dh[x]; return ok })); dhWear(S, k); dhNotice(k); showModal() } },
  /* a long event card with 6 options (S/M/L frames; options at the end of the scroller) */
  eventlong: { way: /^(Thôi|✕)$/, open: () => { const L = []; for (let i = 0; i < 18; i++)L.push('<p>Trong cung lời đồn lan nhanh như gió, người này nói với người kia, chẳng ai biết thật giả ra sao, chỉ thấy lòng người xao động không yên.</p>'); Q.push({ t: 'Lời đồn trong cung', h: L.join(''), opts: [1, 2, 3, 4, 5].map(i => ({ n: 'Cách thứ ' + i, fx: { danh: 1 }, x: 'thành: Danh +1', go: () => { } })).concat([{ n: 'Thôi', fx: {}, go: () => { } }]) }); showModal() } },
  /* VIEW panels (kit.view: one copy in Q, never saved): «Lịch tháng», «Tin chờ người sai đi» (robots: «Lui» no effect on a duplicated queued copy) */
  lichthang: { way: /^(✕|Lui|Đóng)$/, open: () => { kitMonthCalOpen() } },
  lichthang2: { way: /^(✕|Lui|Đóng)$/, open: () => { kitMonthCalOpen(); kitMonthCalOpen() } },
  tinbao2: { way: /^(✕|Đóng|Để sau)$/, open: () => { for (let i = 0; i < 3; i++)kitNotice({ id: 'dd2' + i, kind: 'tin', line: 'Có tin ' + i, text: 'Tin số ' + i + '.' }); kitNoticeOpen(); kitNoticeOpen() } },
  /* the selection lodge free card «Đông sở» (jselxday selxFree; kit scene panel .kpsc) */
  dongso: { way: /^(Ngồi yên chờ tới tối)/, choose: true, open: null },
};

async function openDongso(p) {
  await p.evaluate(() => {
    if (typeof kitRoulette === 'function' && !window.__tRoul0) { window.__tRoul0 = kitRoulette; kitRoulette = function (o) { try { o && o.done && o.done() } catch (e) { } } }
    for (let i = 0; i < 600; i++) { try { store.set(NL_KEY, null) } catch (e) { } start(); if (S.origin.k === 'tt') break } S.kcPick = 'cung'; nlAccept(); window.__selxNoSc = 1;
    const close = () => document.querySelectorAll('.kmov,#kprevov,#kg82,[id^="kroul"],.kroul,.kroul-ov,.kbd,#klife').forEach(x => x.remove());
    for (let n = 0; n < 60 && Q.length; n++) { const m = Q[0]; const nm = (m.opts || []).map(x => x.n); if (nm.includes('Ra Dư đồ')) break; const c = nm.findIndex(s => /Cất đồ|Theo|Tập thật kỹ|Quỳ|Nghe/.test(s)); if (m.opts) chooseM(c < 0 ? 0 : c); else closeModal(); close() }
  });
  await p.waitForTimeout(1500);
  await p.evaluate(v => { document.querySelectorAll(v).forEach(e => e.remove()); try { render(); showModal() } catch (e) { } }, VEILS);
  await p.waitForTimeout(800); await p.evaluate(v => { document.querySelectorAll(v).forEach(e => e.remove()); try { showModal() } catch (e) { } }, VEILS);
}

/* ITEM PICK GRID family (KIT 28.13i jgpick): «Biếu quà làm lành» (tsgiftpick it), «Tặng quà» (giftpick), «Dâng quà» (giftto), «Cài đồ» (plantpick).
   Every tile must be reachable by real scrolling and chosen by a real tap (.kipc.on); then the confirm «kipgo» must be reachable and move the dialog on. */
const PICKERS = {
  grid_bieuqua: () => { window.__kriOff = 1; const V = rivals.filter(x => x.alive !== false && !x.out).sort((a, b) => oan(b, S) - oan(a, S))[0]; tsDil(mkP('tsgiftpick', { v: V.id, k: 'it' }), 'Biếu quà làm lành') },
  pick_bieuqua: () => { const V = rivals.filter(x => x.alive !== false && !x.out).sort((a, b) => oan(b, S) - oan(a, S))[0]; tsDil(mkP('tsgiftpick', { v: V.id, k: 'it' }), 'Biếu quà làm lành') },
  pick_tangqua: () => { const V = rivals.filter(x => x.alive !== false && !x.out)[0]; const d = mkP('giftpick', { v: V.id }); pushModal({ t: d.t0 || 'Tặng quà', h: d.t, opts: d.o, pid: d.pid, pp: d.pp, who: d.who }) },
  pick_dangqua: () => { const d = mkP('giftto', { t: 'emp' }); pushModal({ t: 'Dâng quà', h: d.t, opts: d.o, pid: d.pid, pp: d.pp, who: d.who }) },
};
async function runPicker(p, dev, name, rows) {
  const rt = RT.make(p, { dev, touch: true, shots: OUT });
  await clean(p); await p.evaluate(() => { window.__kriOff = 0 });
  await p.evaluate(`(()=>{const f=${PICKERS[name].toString()};try{if(window.DQ)DQ.user=(DQ.user||0)+1;f();showModal()}finally{if(window.DQ)DQ.user--}})()`);
  let st = null; for (let k = 0; k < 12; k++) { await p.waitForTimeout(500); await p.evaluate(() => document.querySelectorAll('.kfgain').forEach(e => e.remove())); st = await p.evaluate(READ); if (st.up && await p.$('#modal .kipc')) break }
  const n = await p.$$eval('#modal .kipc', L => L.length);
  if (!st.up || !n) { rows.push({ dev, name, verdict: 'SKIP', why: 'picker did not open / no tile', st }); return }
  await p.screenshot({ path: path.join(OUT, `${dev}-${name}-open.jpg`), type: 'jpeg', quality: 50 });
  const lim = +arg('tiles', 400); const dead = [];
  const ids = await p.$$eval('#modal .kipc', L => L.map(t => t.dataset.kip));
  /* how far the confirm sits below what she sees once she picks the FIRST tile (a person must scroll that far to give it) */
  await rt.tap(`#modal .kipc[data-kip="${ids[0]}"] .kshpic`, { screen: name, label: 'tile ' + ids[0] });
  const goBelow = await p.evaluate(() => { const g = document.querySelector('#modal .kipgo'); if (!g) return null; const r = g.getBoundingClientRect(); let b = innerHeight; for (let e = g.parentElement; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (/(auto|scroll|hidden|clip)/.test(cs.overflowY)) b = Math.min(b, e.getBoundingClientRect().bottom) } return Math.max(0, Math.round(r.bottom - b)) });
  /* KK65 (RV-178 nit b): the tile grid is a scroller INSIDE the scrolling body #mb; rt.tap only scrolls the grid, so on Fold the rows under #mb's
     clipped foot read «unreachable». A person first drags the panel up until the whole grid shows above the sticky confirm: real wheel on #mb,
     off the grid (the scene / prompt column), at most 10 steps. */
  for (let k = 0; k < 10; k++) {
    const g = await p.evaluate(() => { const m = document.querySelector('#modal #mb'), q = document.querySelector('#modal .kshg.kipg,#modal .kipg'), o = document.querySelector('#modal .kipgo'); if (!m || !q) return null;
      const M = m.getBoundingClientRect(), Q = q.getBoundingClientRect(), win = Math.min(M.bottom, o ? o.getBoundingClientRect().top : M.bottom);
      return { need: Q.bottom - win, room: m.scrollHeight - m.clientHeight - m.scrollTop, x: M.left + M.width * 0.75, y: Math.min(M.top + 24, Q.top - 8) } });
    if (!g || g.need <= 1 || g.room <= 0 || g.y <= 0) break;
    await p.mouse.move(g.x, g.y); await p.mouse.wheel(0, Math.min(150, g.need + 4)); await p.waitForTimeout(250);
  }
  for (const id of ids.slice(0, lim)) {
    const sel = `#modal .kipc[data-kip="${id}"] .kshpic`;
    const ok = await rt.tap(sel, { screen: name, label: 'tile ' + id });
    const on = ok && await p.$eval(`#modal .kipc[data-kip="${id}"]`, t => t.classList.contains('on')).catch(() => false);
    if (!on) dead.push(id + (ok ? ':no-select' : ':unreachable'));
  }
  /* the confirm of the last chosen tile: reachable + it moves the dialog on */
  const sig0 = (await p.evaluate(READ)).sig;
  const go = await p.$('#modal .kipgo:not([disabled])');
  let goOk = null, goWhy = '';
  if (go) { const r = await rt.tap('#modal .kipgo', { screen: name, label: 'kipgo' }); await p.waitForTimeout(2500); const s2 = await p.evaluate(READ); goOk = r && (!s2.up || s2.sig !== sig0); if (!goOk) goWhy = r ? 'confirm tapped, dialog stays' : 'confirm not reachable (' + ((rt.stats().deadList.slice(-1)[0] || {}).cover || '') + ')' }
  else goWhy = 'no enabled confirm';
  if (dead.length || goOk === false) await p.screenshot({ path: path.join(OUT, `${dev}-${name}-dead.jpg`), type: 'jpeg', quality: 55 });
  rows.push({ dev, name, tiles: n, tested: Math.min(n, lim), goBelow, dead: dead.length, deadList: dead.slice(0, 8), confirm: goOk === null ? 'none' : goOk ? 'ok' : 'DEAD', verdict: dead.length || goOk === false ? 'FAIL' : 'ok', why: [dead.length ? dead.length + ' tile(s) dead' : '', goWhy].filter(Boolean).join('; ') });
}

/* RING face of the item pickers (kitRingItem, jkring-item kriGiftOpen: what a player sees on LIVE; the grid above is the robots' / ring-off face).
   Every ring tile is brought to the FRONT by real taps on › and must be tappable there; then the front item is focused (real tap) and its main act
   button must be reachable and run (result in place or the dialog moves on). Pieces offered beyond the ring's cut (KIT_RINGI.maxN) are COUNTED
   (K-RING-ALL, kit keeper KK59) — reported, not judged here. */
const RINGS = { ring_bieuqua: PICKERS.pick_bieuqua, ring_tangqua: PICKERS.pick_tangqua, ring_dangqua: PICKERS.pick_dangqua };
/* KK82 (RV-199 «ring_tangqua» FAIL: «div.kne.kne-beat in #dawn» over the front tile): the case before (ring_bieuqua) runs a real act that spends khắc; when
   the day turns, the new-day scene (jne kitNewDay in #dawn: pictures preloaded FIRST, then shown) can arrive seconds later — after clean() — and lie over the
   next ring. A person meets that scene first: she taps it (skip to the last beat) and taps its ONE kit button «Tiếp theo» (.kmend), then plays on.
   dayScene(): wait up to 6 s for a pending day scene, and end it with real taps the way she does (never removes it). → number of scenes ended */
async function dayScene(p, rt, name, wait = 6000, before = false) {
  /* KK83 (RV-201 FAIL-1): the #dawn host plays TWO layers in turn — the new-day scene (.kne-day + .kne-beat; a tap skips to the last beat, then ONE kit
     button .kmend «Tiếp theo») and then the week panel (j18: .on + #dawn-go «Vào ngày mới»; closing drops .on and hides #dawn). State is read each step;
     a tap counts only when it succeeded; the loop stops when #dawn is gone, or after 12 steps with no change (→ 'stuck', logged as a FAIL cause).
     wait = ms to wait for a scene that is still on its way (6 s before the ring; 0 before each tile probe = one quick look). → {n, stuck} */
  const R = { n: 0, stuck: '' }; if (process.env.KK82_MUT) return R;/* the old harness (mutant) */
  const ST = () => p.evaluate(() => { const d = document.getElementById('dawn'); if (!d || d.hidden) return 'none'; const cs = getComputedStyle(d); if (cs.display === 'none' || +cs.opacity <= 0.05) return 'none';
    /* on top = what her finger meets: a #dawn layer painted UNDER the ring (the j18 week panel sits below the dialog layers) is not in her way */
    const top = el => { if (!el) return false; const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false; const h = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2))); return !!(h && d.contains(h)) };
    if (d.classList.contains('kne-day') || d.querySelector(':scope > .kne-beat')) { const e = d.querySelector(':scope > .kmend'); return e && top(e) ? 'scene-end' : top(d) ? 'scene' : 'none' }
    /* the week layer = j87 «Tuần lục» book (kitBook in #dawn.kbkdawn; she closes it with its ✕, or «Vào ngày mới» #dawn-go on the last page) or the old j18 panel (#dawn-go) */
    if (!d.classList.contains('on')) return 'none';
    document.querySelectorAll('[data-ddsx]').forEach(e => e.removeAttribute('data-ddsx'));
    /* the button itself must be what her finger meets at its centre (a hidden «Đóng» elsewhere inside the book is not the way out) */
    const self = el => { const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false; const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(h && (h === el || el.contains(h))) };
    const g = document.getElementById('dawn-go'); if (g && self(g)) { g.setAttribute('data-ddsx', '1'); return 'week' }
    const xs = [...d.querySelectorAll('.kbk-x'), ...d.querySelectorAll('button,[role=button]')].filter(e => e.classList.contains('kbk-x') || /^[✕×]$/.test((e.textContent || '').trim()) || /đóng|close/i.test(e.getAttribute('aria-label') || ''));
    const x = xs.find(self); if (x) { x.setAttribute('data-ddsx', '1'); return 'week' }
    if ((xs.length || g) && top(d)) return 'week-wait';/* only when the book itself is on top; a book UNDER the ring is not in her way *//* the book is up but its way out is not reachable yet (opening) — wait, do not tap blind */
    return top(d) ? 'other' : 'none' }).catch(() => 'none');
  const t0 = Date.now(); let st = await ST(); while (st === 'none' && Date.now() - t0 < wait) { await p.waitForTimeout(500); st = await ST() }
  let same = 0, last = '';
  for (let k = 0; st !== 'none' && k < 24; k++) {
    let ok = false;
    if (st === 'scene') ok = await rt.tap('#dawn', { screen: name, label: 'day scene (skip)', settled: true }).catch(() => false);
    else if (st === 'scene-end') ok = await rt.tap('#dawn > .kmend', { screen: name, label: 'Tiếp theo (day scene)', wait: 3000 }).catch(() => false);
    else if (st === 'week') ok = await rt.tap('[data-ddsx]', { screen: name, label: 'week book ✕ / Vào ngày mới', wait: 3000 }).catch(() => false);
    else if (st === 'week-wait') ok = false;
    else ok = await rt.tap('#dawn', { screen: name, label: 'dawn (close)', settled: true }).catch(() => false);
    if (ok) R.n++; if (process.env.DDS_DBG) { const pr = ok ? null : await p.$eval(st === 'week' ? '[data-ddsx]' : st === 'scene-end' ? '#dawn > .kmend' : '#dawn', RT.PROBE).catch(e => ({ err: String(e).slice(0, 80) })); const x = await p.evaluate(() => { const e = document.querySelector('[data-ddsx]'); return e ? e.className + '|' + e.id + '|' + JSON.stringify(e.getBoundingClientRect()) : '' }).catch(() => ''); console.log('dayScene', name, k, st, ok, JSON.stringify(pr), x) }
    await p.waitForTimeout(900); const nx = await ST();
    same = nx === st && !ok ? same + 1 : nx === st ? same + 0.5 : 0; last = st; st = nx; if (same >= 6) { R.stuck = last; break }
  }
  if (st !== 'none' && !R.stuck) R.stuck = st;
  if (R.n && before) await clean(p);/* only before the ring opens: mid-ring the ring under the scene must stay (clean() would remove it) */
  return R;
}
/* KK82: the kit screen-change veil #kveil (jscrv §97) is up while the new view's pictures decode (≤ BAL.kscrv.cap): a person waits for it; probes made under it
   are not dead tiles. veilGone(p) waits until it is hidden / fading (cap + fade + margin). */
async function veilGone(p) {
  if (process.env.KK82_MUT) return true;
  const cap = await p.evaluate(() => { try { return (BAL.kscrv.cap || 10000) + (BAL.kscrv.fade || 160) + 600 } catch (e) { return 11000 } }).catch(() => 11000);
  const t0 = Date.now(); while (Date.now() - t0 < cap) { const up = await p.evaluate(() => { const v = document.getElementById('kveil'); return !!(v && !v.hidden && !v.classList.contains('out')) }).catch(() => false); if (!up) return true; await p.waitForTimeout(300) } return false;
}
async function runRing(p, dev, name, rows) {
  const rt = RT.make(p, { dev, touch: true, shots: OUT });
  await clean(p); const D0 = await dayScene(p, rt, name, 6000, true); await p.evaluate(() => { window.__kriOff = 0 });
  await p.evaluate(`(()=>{const f=${RINGS[name].toString()};try{if(window.DQ)DQ.user=(DQ.user||0)+1;f();showModal()}finally{if(window.DQ)DQ.user--}})()`);
  /* KK83 (RV-202: iPad ring_tangqua SKIP «ring did not open»): the ring opens behind the kit veil / a day scene / the day-title curtain — a person waits them out
     (veil ≤ BAL.kscrv.cap, a day scene she ends with real taps) — so the open wait runs 8 s PLUS while one of those is up (bounded 60 s) */
  let n = 0; const tO = Date.now(); for (let k = 0; k < 120; k++) { await p.waitForTimeout(500); await p.evaluate(() => document.querySelectorAll('.kfgain').forEach(e => e.remove())); n = await p.$$eval('.kri .kri-t', L => L.length).catch(() => 0); if (n) break;
    if (process.env.KK82_MUT) { if (k >= 15) break; continue }
    const busy = await p.evaluate(() => { const v = document.getElementById('kveil'), c = document.getElementById('kdaytc'), d = document.getElementById('dawn'); return !!((v && !v.hidden && !v.classList.contains('out')) || (c && !c.hidden) || (d && !d.hidden && d.classList.contains('on'))) }).catch(() => false);
    if (busy) { const Dq = await dayScene(p, rt, name, 0); if (Dq.n) D0.n += Dq.n } else if (k >= 15) break; if (Date.now() - tO > 60000) break }
  const offered = await p.evaluate(() => { const m = Q[0]; return m && m.opts ? m.opts.filter(o => o && o.ik != null && S.inv[o.ik]).length : 0 });
  if (!n) { rows.push({ dev, name, verdict: 'SKIP', why: 'ring did not open', offered, day: D0.n }); return }
  /* KK83 --forceday <ms>: a new-day scene (jne kitNewDay over j18 dawn, the real path of a day turn) lands <ms> after the ring opened — the RV-199/RV-201 case on demand (setup only) */
  const FD = +arg('forceday', 0); if (FD) await p.evaluate(ms => setTimeout(() => { try { let w = document.getElementById('dawn'); if (!w) { w = document.createElement('div'); w.id = 'dawn'; w.className = 'dawn'; document.body.appendChild(w) }
    /* the jne dawn wrapper's own call (it skips while a dialog is up: screenOff), then the j18 week panel as its then() does */
    kitNewDay({ host: w, night: null, day: { k: 'xuan', src: IMG_BASE + 'img/kit/ne-dawn-xuan.webp', t: 'Bình minh mùa xuân', sub: 'Tháng 1' }, wx: S.wx, then: () => { w.classList.remove('on'); PREV = null; dawn() } }); window.__ddsForced = 1 } catch (e) { console.error('forceday', e); window.__ddsForced = String(e) } }, ms), FD);
  await p.waitForTimeout(900); const D1 = await dayScene(p, rt, name); await veilGone(p); let dayN = D0.n + D1.n; const stuck = [D0.stuck, D1.stuck].filter(Boolean);/* a day scene that came over the open ring: she ends it first (the ring stays under it) */
  await p.screenshot({ path: path.join(OUT, `${dev}-${name}-open.jpg`), type: 'jpeg', quality: 50 });
  const dead = []; const seen = new Set();
  for (let k = 0; k < n; k++) {
    const fi = await p.evaluate(() => { const f = document.querySelector('.kri .kri-t.kri-front'); return f ? f.__i : null });
    await veilGone(p); { const Dk = await dayScene(p, rt, name, 0); dayN += Dk.n; if (Dk.stuck) stuck.push(Dk.stuck); if (Dk.n) await veilGone(p) }/* KK83 (RV-201 FAIL-1): a day scene that lands over the ring between probes is met first */
    if (fi != null) { seen.add(fi); let pr = await p.$eval('.kri .kri-t.kri-front', RT.PROBE).catch(() => ({ gone: true }));
      if (pr && !pr.ok && /#kveil|\.kscrv\b/.test(pr.cover || '') && !process.env.KK82_MUT) { await veilGone(p); pr = await p.$eval('.kri .kri-t.kri-front', RT.PROBE).catch(() => ({ gone: true })) }/* a veil raised by the view change right after a day scene ended (the kit veil, ≤ cap): she waits for it */
      if (pr && !pr.ok && /#dawn|\.kne/.test(pr.cover || '') && !process.env.KK82_MUT) { const Dc = await dayScene(p, rt, name, 0); dayN += Dc.n; if (Dc.stuck) stuck.push(Dc.stuck); await veilGone(p); pr = await p.$eval('.kri .kri-t.kri-front', RT.PROBE).catch(() => ({ gone: true })) } if (!pr || !pr.ok) dead.push(fi + ':' + (pr && (pr.cover || (pr.zero ? 'zero' : pr.gone ? 'gone' : 'covered')) || '?')) }
    { const Da = await dayScene(p, rt, name, 0); dayN += Da.n; if (Da.stuck) stuck.push(Da.stuck); if (Da.n) await veilGone(p) }
    let ok = await rt.tap('.kri .kri-ar[aria-label]:last-of-type', { screen: name, label: '›' }).catch(() => false);
    if (!ok && !process.env.KK82_MUT) { const Db = await dayScene(p, rt, name, 1500); dayN += Db.n; if (Db.stuck) stuck.push(Db.stuck); if (Db.n) { await veilGone(p); ok = await rt.tap('.kri .kri-ar[aria-label]:last-of-type', { screen: name, label: '›' }).catch(() => false) } }
    if (!ok) { dead.push('arrow ›'); break }
    await p.waitForTimeout(450);
  }
  /* focus the front item and run its main act */
  let act = 'none', actWhy = '';
  const f = await rt.tap('.kri .kri-t.kri-front', { screen: name, label: 'front item' });
  await p.waitForTimeout(1300);
  const main = await p.$('.kri .kri-acts .kbtn.kri-main:not([disabled])');
  if (!f) { act = 'DEAD'; actWhy = 'front item not tappable' }
  else if (main) { const before = await p.evaluate(() => (document.querySelector('.kri .kri-pane') || {}).textContent || ''); const r = await rt.tap('.kri .kri-acts .kbtn.kri-main', { screen: name, label: 'act' }); await p.waitForTimeout(2200); const after = await p.evaluate(() => ({ t: (document.querySelector('.kri .kri-pane') || {}).textContent || '', ring: !!document.querySelector('.kri') })); act = r && (!after.ring || after.t !== before) ? 'ok' : 'DEAD'; if (act === 'DEAD') actWhy = r ? 'act tapped, nothing changed' : 'act button not reachable' }
  else act = 'locked';
  if (dead.length || act === 'DEAD') await p.screenshot({ path: path.join(OUT, `${dev}-${name}-dead.jpg`), type: 'jpeg', quality: 55 });
  rows.push({ dev, name, offered, ring: n, day: dayN, dayStuck: stuck.join(','), cut: Math.max(0, offered - n), fronts: seen.size, dead: dead.length, deadList: dead.slice(0, 8), act, verdict: dead.length || act === 'DEAD' || stuck.length ? 'FAIL' : 'ok', why: [dead.length ? dead.length + ' ring tile(s) / arrows dead' : '', stuck.length ? 'day scene would not end (' + stuck.join(',') + ')' : '', actWhy].filter(Boolean).join('; ') });
}

/* STALE HAND LIFT (law 11, F «Tin báo» «Để sau» → «Đặt lại» / «Chọn lá này» dead): she lifts a card of queue card A, then A is REPLACED by the next card
   (news / a timer / a one-copy panel unshifted into Q). The new card must show no ✓/✕ pair and no lift plate without a lifted card, and its own card is
   chosen by real taps (lift → ✓). Variant «x»: she closes A with the frame ✕ while a card is lifted, then the next card opens. */
const HANDS = { stale_hand: { how: 'replace' }, stale_hand_x: { how: 'x' } };
async function runHand(p, dev, name, rows) {
  const rt = RT.make(p, { dev, touch: true, shots: OUT }); const H = HANDS[name];
  await clean(p);
  await p.evaluate(() => { window.__ddsCard = (t, n) => ({ t, h: '<p>' + t + ': việc trong cung cần ngươi định liệu.</p>', opts: n.map(x => ({ n: x, fx: { danh: 1 }, x: 'thành: Danh +1', go: () => { } })).concat([{ n: 'Thôi', fx: {}, go: () => { } }]) }); try { if (window.DQ) DQ.user = (DQ.user || 0) + 1; Q.push(__ddsCard('Việc thứ nhất', ['Cách A', 'Cách B', 'Cách C'])); showModal() } finally { if (window.DQ) DQ.user-- } });
  await p.waitForTimeout(1500); await p.evaluate(() => document.querySelectorAll('.kfgain').forEach(e => e.remove()));
  const mark = async (txt, tag) => p.evaluate(([txt, tag]) => { const b = [...document.querySelectorAll('#modal .opts button[data-m]')].find(b => b.textContent.includes(txt)); if (!b) return false; b.setAttribute('data-ddsw', tag); return true }, [txt, tag]);
  if (!await mark('Cách A', 'hA')) { rows.push({ dev, name, verdict: 'SKIP', why: 'card A not drawn' }); return }
  await rt.tap('[data-ddsw="hA"]', { screen: name, label: 'Cách A (lift)' }); await p.waitForTimeout(700);
  const lifted = await p.evaluate(() => !!document.querySelector('#modal .opts.khand>button.klift'));
  if (H.how === 'x') { await rt.tap('#modal .kit-x, #modal [data-kx]', { screen: name, label: '✕' }); await p.waitForTimeout(1000); await p.evaluate(() => { try { if (window.DQ) DQ.user = (DQ.user || 0) + 1; Q.push(__ddsCard('Việc thứ hai', ['Cách D', 'Cách E'])); showModal() } finally { if (window.DQ) DQ.user-- } }) }
  else await p.evaluate(() => { Q.unshift(__ddsCard('Việc thứ hai', ['Cách D', 'Cách E'])); showModal() });
  await p.waitForTimeout(1500);
  const st = await p.evaluate(() => { const M = document.getElementById('modal'); const v = e => !!e && !e.hidden && e.getBoundingClientRect().width > 0; return { q0: Q[0] && Q[0].t, pair: v(M.querySelector('.dlg>.khconf')), plate: v(M.querySelector('.dlg>.khplate')), lift: !!M.querySelector('.opts.khand>button.klift') } });
  const stale = (st.pair || st.plate) && !st.lift;
  await p.screenshot({ path: path.join(OUT, `${dev}-${name}-new.jpg`), type: 'jpeg', quality: 60 });
  let chose = false;
  if (await mark('Cách D', 'hD')) { await rt.choose('[data-ddsw="hD"]', { screen: name, label: 'Cách D' }); await p.waitForTimeout(1500); chose = await p.evaluate(() => !(Q[0] && Q[0].t === 'Việc thứ hai')) }
  if (stale || !chose) await p.screenshot({ path: path.join(OUT, `${dev}-${name}-fail.jpg`), type: 'jpeg', quality: 55 });
  rows.push({ dev, name, lifted, st, chose, verdict: !stale && chose ? 'ok' : 'FAIL', why: [stale ? 'stale ✓/✕ pair / lift plate on the new card (✓ dead)' : '', chose ? '' : 'new card not chosen by real taps'].filter(Boolean).join('; ') });
}

/* NO-EFFECT-HOLD (MAIN 178 ruling): card A's option «Ngắm hoa một lát» changes nothing (result card «ta không được gì, cũng không mất gì»);
   the next card B must show at once — never held behind the result card's «Tiếp ▸». Control: A's option with a gain still holds (RESULT-FIRST). */
const NOFX = {
  nofx_hold: { pick: 'Ngắm hoa một lát', wantHold: false },
  fx_hold_control: { pick: 'Dạo quanh vườn', wantHold: true },
  tgt_hold: { pick: 'Tặng hộp nhạc Tây dương', wantHold: true, row: 'tgt' }, /* MAIN 179 19:21Z: a «Người ấy» row (the other person changed) is a shown change → the result holds */
};
async function runNoFx(p, dev, name, rows) {
  const rt = RT.make(p, { dev, touch: true, shots: OUT }); const N = NOFX[name];
  await clean(p);
  await p.evaluate(() => { try { if (window.DQ) DQ.user = (DQ.user || 0) + 1;
    Q.push({ t: 'Chiều trong vườn', h: '<p>Gió chiều lay rèm, hoa trong vườn vừa nở.</p>', opts: [{ n: 'Ngắm hoa một lát', fx: {}, x: '', go: () => { } }, { n: 'Dạo quanh vườn', fx: { danh: 1 }, x: 'thành: Danh +1' }, { n: 'Tặng hộp nhạc Tây dương', fx: {}, x: '', go: () => { const v = liveRivals(true)[0]; kaAim(v, {}); v.danh = (v.danh || 0) + 6 } }] });
    Q.push({ t: 'Cung nữ bẩm báo', h: '<p>Có người ngoài cửa xin vào.</p>', opts: [{ n: 'Cho vào', fx: { danh: 1 }, x: 'thành: Danh +1' }, { n: 'Bảo đợi', fx: { duc: 1 }, x: 'thành: Đức +1' }] });
    showModal() } finally { if (window.DQ) DQ.user-- } });
  let st = null; for (let k = 0; k < 10; k++) { await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('.kfgain').forEach(e => e.remove())); st = await p.evaluate(READ); if (st.up) break }
  if (!st.up) { rows.push({ dev, name, verdict: 'SKIP', why: 'card A did not open', st }); return }
  const sel = await p.evaluate(n => { const b = [...document.querySelectorAll('#modal .opts button[data-m]')].find(b => b.textContent.includes(n)); if (!b) return null; b.setAttribute('data-ddsw', 'nofx'); return '[data-ddsw="nofx"]' }, N.pick);
  if (!sel) { rows.push({ dev, name, verdict: 'SKIP', why: 'option not drawn' }); return }
  for (let k = 0; k < 2; k++) { await rt.choose(sel, { screen: name, label: N.pick }); await p.waitForTimeout(1500); if (await p.evaluate(() => !(Q[0] && Q[0].t === 'Chiều trong vườn' && window.kaLastResult && !window.kaLastResult.rows.length))) break; if (!(await p.$(sel))) break }
  const r = await p.evaluate(() => { const M = document.getElementById('modal'); const t = document.getElementById('rtoast'); return { q0: Q[0] && Q[0].t || '', modalUp: !M.hidden && getComputedStyle(M).visibility !== 'hidden', held: !!(window.RF && RF.held), next: !!(t && t.querySelector('.kres-next')), res: window.kaLastResult ? window.kaLastResult.rows.map(x => x.k + ':' + x.items.join('/')).join(' | ').slice(0, 120) : '' } });
  await p.screenshot({ path: path.join(OUT, `${dev}-${name}-after.jpg`), type: 'jpeg', quality: 60 });
  const showsB = r.q0 !== 'Chiều trong vườn' && r.modalUp && !r.held && /không được gì/.test(r.res);/* the next card (B, or a game event that came first) is up, nothing held */
  const ok = N.wantHold ? (r.held && new RegExp((N.row || 'duoc') + ':').test(r.res)) : showsB;
  if (!ok) await p.screenshot({ path: path.join(OUT, `${dev}-${name}-fail.jpg`), type: 'jpeg', quality: 55 });
  rows.push({ dev, name, verdict: ok ? 'ok' : 'FAIL', why: ok ? '' : (N.wantHold ? 'control: a result with a gain did not hold' : 'a no-effect result held the next card behind «Tiếp ▸»'), r });
}

async function runCase(p, dev, name, C, rows) {
  const rt = RT.make(p, { dev, touch: true, shots: OUT });
  await clean(p);
  if (name === 'dongso') await openDongso(p); else { await p.evaluate(v => { document.querySelectorAll(v).forEach(e => e.remove()); Q.length = 0 }, VEILS); await p.evaluate(`(()=>{const f=${C.open.toString()};try{if(window.DQ)DQ.user=(DQ.user||0)+1;f();showModal()}finally{if(window.DQ)DQ.user--}})()`) }
  /* KK82: a new life opens with the day-title curtain #kdaytc / the loading veil #kveil, which hold the first card (jdayq) until they lift — a person waits; with slow pictures that is longer than 5 s (RV-199 «dialog did not open» SKIP on the other device) */
  let st = null; for (let k = 0; k < 40; k++) { if (k >= 10) { const calm = await p.evaluate(() => { const c = document.getElementById('kdaytc'), v = document.getElementById('kveil'); return !(c && !c.hidden) && !(v && !v.hidden && !v.classList.contains('out')) }).catch(() => true); if (calm && k >= 14) break } await p.waitForTimeout(500); await p.evaluate(() => document.querySelectorAll('.kfgain').forEach(e => e.remove())); st = await p.evaluate(READ); if (st.up) break }
  await p.waitForTimeout(600); st = await p.evaluate(READ);
  if (!st.up) { st.dbg = await p.evaluate(() => { const M = document.getElementById('modal'); let dawn = null; try { dawn = dqDawn() } catch (e) { dawn = 'x' } return { hid: M.hidden, dawn, dtc: !!document.getElementById('kdaytc'), dawnEl: !!document.getElementById('dawn'), rf: window.RF ? { held: RF.held, depth: RF.depth } : null, dq: window.DQ ? DQ.stat.modalHeld : null, dlg: (() => { const d = M.querySelector('.dlg'); if (!d) return null; const r = d.getBoundingClientRect(), cs = getComputedStyle(d), mc = getComputedStyle(M); return [Math.round(r.width), Math.round(r.height), cs.visibility, cs.opacity, cs.display, mc.display, mc.visibility, M.className, d.className] })(), user: window.DQ && DQ.user, mst: M.getAttribute('style'), bcl: document.body.className, kf: document.querySelectorAll('.kfgain,.kmov').length, ancV: (() => { let a = []; for (let e = M; e; e = e.parentElement) a.push(e.tagName + ':' + getComputedStyle(e).visibility); return a.join('>') })(), kids: [...document.body.children].filter(x => !x.hidden && getComputedStyle(x).display !== 'none').map(x => x.id).join(',') } }); rows.push({ dev, name, verdict: 'SKIP', why: 'dialog did not open', st }); return }
  const t0 = st.t, sig0 = st.sig, tq0 = st.t || st.q0;
  await p.screenshot({ path: path.join(OUT, `${dev}-${name}-open.jpg`), type: 'jpeg', quality: 50 });
  const ended = await scrollEnd(p, true);
  await p.screenshot({ path: path.join(OUT, `${dev}-${name}-end.jpg`), type: 'jpeg', quality: 50 });
  await veilGone(p);
  const ways = await p.evaluate(WAYS);
  const reach = [];
  for (const w of ways) { const pr = await p.$eval(`[data-ddsw="${w.tag}"]`, RT.PROBE).catch(() => null); reach.push(Object.assign({}, w, { pr })) }
  /* pick the way out this family names; else any close-type; else the last option card */
  const cand = ways.filter(w => C.way.test(w.lab));
  const pick = cand.find(w => w.close) || cand[0] || ways.find(w => w.close) || ways.filter(w => w.opt).pop();
  if (!pick) { rows.push({ dev, name, t: t0, verdict: 'FAIL', why: 'no way out at all (no ✕ / close / option)', ways: ways.map(w => w.lab), ended }); await p.screenshot({ path: path.join(OUT, `${dev}-${name}-noway.jpg`), type: 'jpeg', quality: 55 }); return }
  let ok = false, taps = 0;
  for (let k = 0; k < 3 && !ok; k++) {
    const sel = `[data-ddsw="${pick.tag}"]`;
    /* KK78: a way that must LEAVE the dialog (C.leave) is ok only when the dialog is gone or another one is up — the same dialog made again
       (new nodes, same title) is the robots' «close does nothing» */
    const alive = await p.$(sel); if (!alive) { if (C.leave) { const s1 = await p.evaluate(READ); ok = !s1.up || (s1.t || s1.q0) !== tq0 } else ok = true; break }
    /* KK65 (RV-178 nit b): an OPTION card is chosen the way a person does (rt.choose: hand = lift → ✓), even when its label reads like a close
       («Để sau!» of «Danh hiệu mới» is a hand card: tapping its body only lifts it — KIT §101 / realtap rt.choose) */
    const r = (C.choose || pick.opt) && !process.env.PLAIN ? await rt.choose(sel, { screen: name, label: pick.lab }) : await rt.tap(sel, { screen: name, label: pick.lab });
    taps++;
    await p.waitForTimeout(2500);
    const s2 = await p.evaluate(READ);
    ok = C.leave ? (!s2.up || (s2.t || s2.q0) !== tq0) : (!s2.up || s2.sig !== sig0);
    if (!r && !ok) break;
  }
  if (!ok) await p.screenshot({ path: path.join(OUT, `${dev}-${name}-dead.jpg`), type: 'jpeg', quality: 55 });
  rows.push({ dev, name, t: t0, way: pick.lab, taps, verdict: ok ? 'ok' : 'FAIL', why: ok ? '' : `«${pick.lab}» tapped ${taps}× for real, dialog stays`, ended, ways: ways.map(w => w.lab + (w.dis ? '(off)' : '')).slice(0, 12), dead: rt.stats().deadList.map(d => d.label + ':' + (d.cover || d.k)).slice(0, 4) });
}

(async () => {
  const b = await chromium.launch(); const rows = []; let fails = 0;
  for (const dev of DEVS) {
    const ctx = await b.newContext({ viewport: VP[dev], serviceWorkers: 'block', hasTouch: true, isMobile: false }); if (process.env.MUTATE) await ctx.addInitScript(() => { window.__MUT = 1 });
    await ctx.route('http://localhost:8817/**', r => { const u = new URL(r.request().url()); const f = path.join(ROOT, decodeURIComponent(u.pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ status: 200, contentType: f.endsWith('.html') ? 'text/html; charset=utf-8' : f.endsWith('.js') ? 'application/javascript' : 'application/octet-stream', body: fs.readFileSync(f) }) });
    /* KK82 --slowimg <ms>: every CDN picture answers <ms> late (a cold CDN / slow phone), so the kit screen-change veil #kveil stays up over the next view —
       the condition RV-199 met under load («dongso» tap landed on #kveil.kscrv). Pictures still arrive (the real request, only held back). */
    const SLOW = +arg('slowimg', 0); if (SLOW) await ctx.route(u => /ctm-img\.|\.(webp|png|jpe?g)(\?|$)/.test(String(u)) && !/localhost:8817/.test(String(u)), async r => { await new Promise(z => setTimeout(z, SLOW)); return r.continue().catch(() => { }) });
    const p = await ctx.newPage();await require('./lib/kopts').install(p); p.setDefaultTimeout(240000); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
    await p.goto('http://localhost:8817/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof start === 'function' && typeof deser === 'function' && typeof kitNoticeOpen === 'function', null, { timeout: 240000 });
    await p.waitForTimeout(1500);
    for (const [name, C] of Object.entries(Object.assign({}, CASES, { grid_bieuqua: PICKERS.grid_bieuqua }, NOFX, HANDS, RINGS))) {
      if (ONLY && !ONLY.includes(name)) continue;
      try { if (!p.__home || name === 'dongso' || p.__dirty) { await home(p); p.__home = 1; p.__dirty = 0 } if (name === 'dongso') p.__dirty = 1; if (name === 'grid_bieuqua') await runPicker(p, dev, name, rows); else if (NOFX[name]) await runNoFx(p, dev, name, rows); else if (RINGS[name]) await runRing(p, dev, name, rows); else if (HANDS[name]) await runHand(p, dev, name, rows); else await runCase(p, dev, name, C, rows) } catch (e) { rows.push({ dev, name, verdict: 'ERR', why: String(e.message).slice(0, 200) }) }
      const r = rows[rows.length - 1]; if (r.verdict !== 'ok' && r.verdict !== 'SKIP') fails++;
      console.log(JSON.stringify(r));
    }
    if (errs.length) console.log(dev, 'pageerrors', JSON.stringify(errs.slice(0, 5)));
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'dlg-dead-scan.json'), JSON.stringify(rows, null, 1));
  console.log(`dlg-dead-scan: ${rows.length} cases, ${fails} FAIL`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
