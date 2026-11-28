/* gift-flow-ps (D-PS-gift, FLIGHT PLAN 28/11 play-stopper hunt, area «gift»: the gift RULE flows, not the picker UI).
   For every gift / letter dialog family below, on Fold 755x1000 and iPad 1180x820 (touch), on a mid-life save at home:
     1. open it the way the game does (its own producer: mkP/pushDil/tsDil, event EVI, tdAct …) — setup only,
     2. for EACH option of the first card (fresh open each time): choose it with REAL taps (realtap.js rt.choose = lift → ✓),
     3. then follow-up cards (result card «Tiếp ▸», a picker / ring, the next card): real-tap a way out, up to 8 steps,
     4. the flow must END: no modal up, Q empty, no veil left over the board, no page error, and the main act button
        «Sang buổi»/«Kết thúc» area is reachable (the board is playable again).
     5. SAVE: the open first card is saved + reloaded (deser) → the card comes back (pid rebuild) or is gone cleanly, never a crash.
   A case FAILs on: page error, a dead / covered way out, a flow that never ends (softlock), a veil left on the board, save crash.
   usage: node dev/test/gift-flow-ps.js [--root <worktree>] [--dev fold,ipad] [--only a,b] [--out dir] [--save y05.json] [--buoi N = N real buổi after each case]   exit 1 on FAIL
   Never uses .click() / dispatchEvent to PRESS a button: page.evaluate only opens the dialog (setup) and READS the screen. */
'use strict';
const { chromium } = (require('./lib/bigpage'), require('playwright')); const fs = require('fs'); const path = require('path');
const RT = require('./realtap.js');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d };
const ROOT = path.resolve(arg('root', path.resolve(__dirname, '..', '..')));
const DEVS = String(arg('dev', 'fold,ipad')).split(',');
const ONLY = arg('only', '') ? String(arg('only')).split(',') : null;
const OUT = path.resolve(arg('out', '/tmp/gift-flow-ps')); fs.mkdirSync(OUT, { recursive: true });
const VP = { fold: { width: 755, height: 1000 }, ipad: { width: 1180, height: 820 } };
const SAVE = path.resolve(arg('save', path.join(ROOT, 'dev/handover/fixtures/save-growth/y05-ncBtuc-035.json')));
if (!fs.existsSync(SAVE)) { console.log('no save fixture: ' + SAVE + ' (git show origin/claude/cung-tuong-mong-handover-hj0h8w:dev/handover/fixtures/save-growth/y05-ncBtuc-035.json)'); process.exit(2) }
const SAVETXT = fs.readFileSync(SAVE, 'utf8');
const VEILS = '.kfgain,#kload,#kroul,#kroulw,#klife,.kroul,#dawn,#kdaytc,.kmov,#rtoast,#kprevov';

async function home(p) {
  await p.evaluate(t => {
    try { localStorage.clear() } catch (e) { } try { REC.tour = 'done'; REC.asked = 1; saveRec() } catch (e) { }
    localStorage.setItem(SK(3), t); SLOT = 3; const d = loadSlot(3); try { kmReset && kmReset() } catch (e) { } quiet = true; d.tab = 'act'; deser(d); quiet = false;
    document.getElementById('title').hidden = true; try { deal() } catch (e) { } if (S.mg) S.mg = null; try { S.tutTour = 1; coachOff && coachOff() } catch (e) { }
    Q.length = 0; document.getElementById('modal').hidden = true; S.bac = Math.max(S.bac || 0, 400); render()
  }, SAVETXT);
  await p.waitForTimeout(2000); await clean(p);
}
async function clean(p) {
  for (let k = 0; k < 2; k++) {
    await p.evaluate(v => { try { if (window.kitRingItem && kitRingItem.cur) kitRingItem.cur.close() } catch (e) { } document.querySelectorAll('.kri').forEach(e => e.remove()); document.querySelectorAll(v).forEach(e => e.remove()); Q.length = 0; try { closeModal() } catch (e) { } Q.length = 0; document.getElementById('modal').hidden = true; try { if (window.RF) RF.held = null } catch (e) { } try { render() } catch (e) { } }, VEILS);
    await p.waitForTimeout(500);
  }
}
/* a full-screen stage of any kind (dawn «Bình minh…» jne, motion stages, cut-scenes): READ/WAYS also take any visible button that is the top hit inside a fixed layer with z-index >= 5000 */
/* read the screen (read-only) */
const READ = () => {
  const M = document.getElementById('modal'); const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none' };
  const up = !!(M && !M.hidden && vis(M) && vis(M.querySelector('.dlg')));
  const d = up ? M.querySelector('.dlg') : null;
  const t = d ? ((d.querySelector('.kpt,.kph h3,h3,.kt') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50) : '';
  const body = d ? ((document.getElementById('mb') || d).textContent || '').replace(/\s+/g, ' ').trim() : '';
  const sig = d ? (t + '|' + body.slice(0, 200) + '|' + Q.length + '|' + (Q[0] && Q[0].t || '')) : '';
  const toast = document.getElementById('rtoast'); const tUp = vis(toast) && !!toast.querySelector('button');/* a result toast without a button never holds her (it fades) */
  const ring = [...document.querySelectorAll('.kri')].some(vis); const scene = [...document.querySelectorAll('.kmov button')].some(vis) || (() => [...document.querySelectorAll('button')].filter(b => { if (b.closest('#modal,.kri,#rtoast')) return false; const r = b.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!e || !(e === b || b.contains(e))) return false; for (let a = b.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.position === 'fixed' && (+cs.zIndex || 0) >= 5000) return true } return false }))().length > 0; const skip = [...document.querySelectorAll('.kmhint')].some(vis); const book = [...document.querySelectorAll('.kbk')].some(vis);/* the Tuần lục book (j87 .kbk) opened over the board: she closes it with its ✕ *//* a motion stage that ends on a tap («Chạm để bỏ qua», j93/jflip/jne/jtoil) */
  const veil = [...document.querySelectorAll('.kipwrap,.kfoc,.kbk,#kg82,.kmov,#kprevov,#klife,#kroul')].filter(vis).map(e => e.id || e.className).slice(0, 4);
  return { up: up || scene || skip || book, scene: scene || book, skip, t: scene ? 'scene' : t, sig: scene ? 'scene|' + (document.querySelector('.kmov') || {}).textContent : sig, body: body.slice(0, 160), q: Q.length, q0: Q[0] && Q[0].t || '', toast: tUp, toastTxt: tUp ? toast.textContent.replace(/\s+/g, ' ').trim().slice(0, 120) : '', ring, veil, held: !!(window.RF && RF.held) };
};
/* the ways forward on the screen (read-only): modal buttons, result toast buttons, ring tiles / act, picker tiles / confirm */
const WAYS = () => {
  document.querySelectorAll('[data-gfw]').forEach(e => e.removeAttribute('data-gfw'));/* tags restart each read: a stale tag on a hidden old element would shadow the new one */
  const out = []; let i = 0; const vis = b => { const r = b.getBoundingClientRect(); return r.width >= 1 && r.height >= 1 && getComputedStyle(b).visibility !== 'hidden' };
  const add = (b, kind) => { if (!vis(b)) return; const lab = (b.getAttribute('aria-label') || b.textContent || b.title || '').replace(/\s+/g, ' ').trim(); const tag = 'gfw' + (i++); b.setAttribute('data-gfw', tag); out.push({ tag, kind, lab: lab.slice(0, 60), dis: !!b.disabled || b.getAttribute('aria-disabled') === 'true' }) };
  /* a motion stage (j93 kitScene .kmov: «Đã hiểu» / «Tiếp theo») sits ABOVE everything: she taps its end button first */
  document.querySelectorAll('.kbk button').forEach(b => { const l = (b.getAttribute('aria-label') || b.textContent || '').trim(); if (/^(✕|×|Đóng|Lui)$/.test(l) || b.matches('.kit-x')) add(b, 'scene') });
  document.querySelectorAll('.kmov button').forEach(b => add(b, 'scene')); (() => [...document.querySelectorAll('button')].filter(b => { if (b.closest('#modal,.kri,#rtoast')) return false; const r = b.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!e || !(e === b || b.contains(e))) return false; for (let a = b.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.position === 'fixed' && (+cs.zIndex || 0) >= 5000) return true } return false }))().forEach(b => { if (!b.hasAttribute('data-gfw')) add(b, 'scene') });
  const t = document.getElementById('rtoast'); if (t) t.querySelectorAll('button').forEach(b => add(b, 'toast'));
  document.querySelectorAll('.kri .kri-acts .kbtn.kri-main').forEach(b => add(b, 'ringact'));
  document.querySelectorAll('.kri .kri-t.kri-front').forEach(b => add(b, 'ringfront'));
  document.querySelectorAll('.kri .kri-x,.kri [aria-label="Đóng"],.kri .kit-x').forEach(b => add(b, 'ringx'));
  const M = document.getElementById('modal');
  if (M && !M.hidden) {
    M.querySelectorAll('.kipgo').forEach(b => add(b, 'kipgo')); M.querySelectorAll('.kipc .kshpic').forEach((b, j) => { if (j < 1) add(b, 'tile') });
    for (const b of M.querySelectorAll('button,[role=button]')) { if (b.hasAttribute('data-gfw')) continue; const lab = (b.getAttribute('aria-label') || b.textContent || '').replace(/\s+/g, ' ').trim(); const x = b.matches('.kit-x,.kx,.kpx,[data-kx],.mclose,[aria-label="Đóng"],[aria-label="Lui"]') || /^(✕|×)$/.test(lab); add(b, b.matches('.opt,[data-m]') ? 'opt' : x ? 'x' : 'btn') }
  }
  return out;
};
async function scrollEnd(p) {
  for (let pass = 0; pass < 10; pass++) {
    const s = await p.evaluate(() => {
      const M = document.getElementById('modal'); if (!M || M.hidden) return null;
      const L = [M, ...M.querySelectorAll('*')].filter(e => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 2 && e.getBoundingClientRect().height > 20 });
      const e = L.find(e => e.scrollTop + e.clientHeight < e.scrollHeight - 2); if (!e) return { done: true };
      const r = e.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(Math.max(r.top + 10, Math.min(r.bottom - 10, (Math.max(0, r.top) + Math.min(innerHeight, r.bottom)) / 2))), h: Math.min(r.height, innerHeight) };
    });
    if (!s || s.done) return true;
    const cdp = await p.context().newCDPSession(p); const y0 = s.y + s.h * .3, y1 = s.y - s.h * .3;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: s.x, y: y0 }] });
    for (let k = 1; k <= 6; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: s.x, y: y0 + (y1 - y0) * k / 6 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await cdp.detach(); await p.waitForTimeout(250);
  }
  return false;
}

/* ---------- the families (producer = the game's own function; setup only). Each returns the number of options of its first card (or -1). ---------- */
const PRE = `const __V=()=>rivals.filter(x=>x.alive!==false&&!x.out&&!x.queen&&!x.coop).sort((a,b)=>oan(b,S)-oan(a,S));
 const __it=()=>Object.keys(IT).find(k=>Array.isArray(IT[k].tg)&&IT[k].tg.includes('rv')&&IT[k].pr>=20&&IT[k].pr<=80&&!IT[k].il&&!IT[k].keep&&!IT[k].nt)||'yensao';
 const __wk=n=>({k:'tp',wk:{kind:'theu',a:'hoa',ti:2,q:6,n:n||'Khăn thêu thử',m:1,bn:'ngươi',d:'x',lv:2}});
 const __pt=f=>{const was=window.PT&&PT.landing;try{if(window.PT)PT.landing=1;return f()}finally{if(window.PT)PT.landing=was}};`;
const CASES = {
  /* NPC → her: an item (j8 giveTo → PEND.giftin «Quà tặng»: Nhận / Trả lại quà / Đem đến Thái y viện xét nghiệm) */
  giftin_item: `()=>{const v=__V()[0];return __pt(()=>pushDil(mkP('giftin',{f:key(v),e:{k:__it(),from:key(v)}}),'Quà tặng'))}`,
  /* NPC → her from a HIGHER rank (Hoàng hậu / higher consort: «Trả lại» hh -8 road) */
  giftin_high: `()=>{const v=rivals.filter(x=>x.alive!==false&&!x.out&&!x.coop).sort((a,b)=>rkOf(b)-rkOf(a))[0];return __pt(()=>pushDil(mkP('giftin',{f:key(v),e:{k:__it(),from:key(v)}}),'Quà tặng'))}`,
  /* NPC → her: a TAINTED item (Xét nghiệm can find it) */
  giftin_taint: `()=>{const v=__V()[0];const t=Object.keys(TAINT)[0];const k=(TAINT[t].on||[])[0]||__it();return __pt(()=>pushDil(mkP('giftin',{f:key(v),e:{k,t,by:key(v),from:key(v)}}),'Quà tặng'))}`,
  /* NPC → her: a handmade work (j83 wkGive → giftin with e.wk) */
  giftin_work: `()=>{const v=__V()[0];const e=__wk('Khăn thêu của '+v.name);e.from=key(v);return __pt(()=>pushDil(mkP('giftin',{f:key(v),e}),'Quà tặng'))}`,
  /* NPC → her: food (jpoison → PEND.pgin) */
  giftin_food: `()=>{const v=__V()[0];const k=Object.keys(IT).find(x=>{try{return pgFood({k:x})}catch(e){return false}});if(!k)return -1;return __pt(()=>pushDil(mkP('giftin',{f:key(v),e:{k,from:key(v)}}),'Quà tặng'))}`,
  /* the SAME gift card, but the giver died / left the palace before she answers (law 6 real people; the card was queued) */
  giftin_gone: `()=>{const v=__V()[1]||__V()[0];__pt(()=>pushDil(mkP('giftin',{f:key(v),e:{k:__it(),from:key(v)}}),'Quà tặng'));v.alive=false;v.out=1;return 1}`,
  /* the gift sent through her servant (jptime delay): she gets it later, via the parallel-time landing */
  giftin_delay: `()=>{const v=__V()[0];pushDil(mkP('giftin',{f:key(v),e:{k:__it(),from:key(v)}}),'Quà tặng');return Q.length?1:-2}`,
  /* «Biếu quà làm lành» (jts PEND.tsgift): ONE act, three roads (lễ bạc / tác phẩm / đồ) */
  tsgift: `()=>{const L=__V().slice(0,3);L.forEach(v=>{v.ghen=40});S.inv=S.inv.filter(e=>e.h);S.inv.push({k:__it()},{k:__it()},__wk('Khăn thêu uyên ương'));S.bac=Math.max(S.bac,400);return tsDil(mkP('tsgift',{L:L.map(v=>v.id)}),'Biếu quà làm lành')}`,
  /* the same, with NO piece in her chest (the item / work roads must say why, never a dead end) */
  tsgift_empty: `()=>{const L=__V().slice(0,2);S.inv=S.inv.filter(e=>e.h);S.bac=Math.max(S.bac,400);return tsDil(mkP('tsgift',{L:L.map(v=>v.id)}),'Biếu quà làm lành')}`,
  /* the same, NO bạc and no piece */
  tsgift_poor: `()=>{const L=__V().slice(0,2);S.inv=S.inv.filter(e=>e.h);S.bac=0;return tsDil(mkP('tsgift',{L:L.map(v=>v.id)}),'Biếu quà làm lành')}`,
  /* the piece picker of the act, straight (tsgiftpick item / work; old save: no kind) */
  tspick_it: `()=>{const v=__V()[0];S.inv=S.inv.filter(e=>e.h);S.inv.push({k:__it()});return tsDil(mkP('tsgiftpick',{v:v.id,k:'it'}),'Biếu quà làm lành')}`,
  tspick_wk: `()=>{const v=__V()[0];S.inv=S.inv.filter(e=>e.h);S.inv.push(__wk('Khăn thêu hoa sen'));return tsDil(mkP('tsgiftpick',{v:v.id,k:'wk'}),'Biếu quà làm lành')}`,
  tspick_old: `()=>{const v=__V()[0];S.inv=S.inv.filter(e=>e.h);S.inv.push({k:__it()},__wk('Khăn cũ'));return tsDil(mkP('tsgiftpick',{v:v.id}),'Biếu quà làm lành')}`,
  /* «Làm lành» card (jts PEND.tsmend) */
  tsmend: `()=>{const v=__V()[0];return tsDil(mkP('tsmend',{v:v.id}),'Làm lành')}`,
  /* «Tặng quà» (giftpick) / «Dâng quà» (giftto) are item PICKERS (ring / grid UI): owned by HAU-CUNG2 + dlg-dead-scan ring_* / grid_*, not here */
  /* «Thư nhà» event (j7 letterhome: mẹ già lâm bệnh) */
  letterhome: `()=>{const E=EVI.letterhome;const pp=E.pp?E.pp():{};return pushDil(mkP('letterhome',pp||{}),'Thư nhà')}`,
  /* «Thư nhà: cha đòi tâu xin» (j4 PEND.tt1) */
  tt1: `()=>pushDil(mkP('tt1',{}),'Thư nhà')`,
  /* the «Thư nhà» item read from the chest */
  thunha_use: `()=>{S.inv.push({k:'thunha',from:'fam'});const ix=S.inv.length-1;const r=useItem(S,ix);if(r)log(r);if(!Q.length)Q.push({t:'Thư nhà',h:'<p>'+(r||'')+'</p>'});return 1}`,
  /* a letter from lãnh cung asking for help (j3 PEND.coldletter) */
  coldletter: `()=>{const v=__V()[0];return pushDil(mkP('coldletter',{f:v.id}),'Thư từ lãnh cung')}`,
  /* «Biếu quà nhà ngoại» (j55 tdAct gift: a court house) */
  tdgift: `()=>{const T=trS();const tc=Object.keys(T.H||{}).find(k=>T.H[k]&&T.H[k].dadOf!=='me');if(!tc)return -1;S.bac=Math.max(S.bac,400);try{used=0}catch(e){}tdAct('gift',{tc});return Q.length||document.getElementById('rtoast')?1:-3}`,
  /* poisoned gift event aimed at her (j7 poisongift) */
  poisongift: `()=>{const E=EVI.poisongift;const pp=E.pp?E.pp():null;if(!pp)return -1;return pushDil(mkP('poisongift',pp),'Quà tặng')}`,
};

async function openCase(p, name) {
  return p.evaluate(`(()=>{${PRE};const f=${CASES[name]};let r;try{if(window.DQ)DQ.user=(DQ.user||0)+1;const q0=Q.slice();window.__e68off=1;/* optional event cards (j68 evGate spread: held / dropped by design) are shown at once here; the spread itself is PLAYSTOP-DAYQ's */r=f();const mine=Q.find(m=>!q0.includes(m));window.__gfMine=mine||null;if(mine&&Q[0]!==mine){Q.splice(Q.indexOf(mine),1);Q.unshift(mine);document.getElementById('modal').hidden=true}if(Q.length)showModal()}catch(e){return {err:String(e&&e.stack||e).slice(0,300)}}finally{if(window.DQ)DQ.user--}const m=window.__gfMine||Q[0];return {r,q:Q.length,opts:m&&m.opts?m.opts.map(o=>o&&String(o.n||'').replace(/<[^>]+>/g,'').slice(0,50)):null,t:m&&m.t}})()`);
}
async function veilGone(p) { for (let k = 0; k < 40; k++) { const v = await p.evaluate(() => { const k = document.getElementById('kveil'); return !!k && !k.hidden && !k.classList.contains('out') }); if (!v) return k * 250; await p.waitForTimeout(250) } return -1 }
async function waitUp(p) { await veilGone(p); let st; for (let k = 0; k < 10; k++) { await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('.kfgain').forEach(e => e.remove())); st = await p.evaluate(READ); if (st.up || st.toast || st.ring) break } return st }

/* follow the flow to its end with real taps: result toast → ring/picker → next cards. Returns {ended, steps, trail, why} */
async function follow(p, rt, name, errs) {
  const trail = []; let lastSig = null, same = 0;
  for (let step = 0; step < 14; step++) {
    await p.waitForTimeout(900); const vg = await veilGone(p); if (vg < 0) return { ended: false, trail, why: 'VEIL «Đang bày…» never lifts (10 s)' }; await p.evaluate(() => document.querySelectorAll('.kfgain').forEach(e => e.remove()));
    const st = await p.evaluate(READ);
    if (!st.up && !st.toast && !st.ring) {
      if (st.q > 0) { trail.push('Q=' + st.q + ' but nothing shown (' + st.q0 + ')'); await p.waitForTimeout(6000); const s2 = await p.evaluate(READ); if (!s2.up && !s2.toast && !s2.ring && s2.q > 0) { const eb = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.getBoundingClientRect().width > 0 && /^(Sang buổi|Sang ngày mới|Chờ tin)/.test(b.textContent.replace(/\s+/g, ' ').trim())); return b ? b.textContent.replace(/\s+/g, ' ').trim().slice(0, 30) + (b.disabled ? ' (DISABLED)' : '') : 'none' }); return { ended: false, trail, why: 'HIDDEN QUEUE (6 s): Q has ' + s2.q + ' card(s) «' + s2.q0 + '» but no dialog shows; end button: ' + eb } } continue }
      return { ended: true, trail, veil: st.veil };
    }
    const sig = (st.up ? st.sig : '') + '|' + st.toast + st.toastTxt + '|' + st.ring;
    if (sig === lastSig) { same++; if (same >= 3) return { ended: false, trail, why: 'STUCK: same screen after 3 real taps «' + (st.t || st.toastTxt).slice(0, 60) + '»' } } else same = 0;
    lastSig = sig;
    if (st.skip && !st.scene) { const r = await p.evaluate(() => { const h = [...document.querySelectorAll('.kmhint')].find(e => e.getBoundingClientRect().width > 0); const q = h.getBoundingClientRect(); return { x: Math.round(q.left + q.width / 2), y: Math.round(q.top - 30) } }); await p.touchscreen.tap(r.x, r.y); trail.push('scene → tap «Chạm để bỏ qua»'); continue }
    if (st.up) await scrollEnd(p);
    const ways = await p.evaluate(WAYS);
    const en = ways.filter(w => !w.dis);
    /* preference: toast «Tiếp»/close → ring act → ring front → picker tile then kipgo → a close-type → last option card */
    const isClose = w => /^(✕|×|Đóng|Lui|Thôi|Để sau|Đã hiểu|Đã rõ|Biết rồi|Quay lại|Xong|Tiếp ▸|Tiếp|Bỏ qua)/.test(w.lab) || w.kind === 'x' || w.kind === 'ringx';
    let pick = en.find(w => w.kind === 'scene') || en.find(w => w.kind === 'toast' && /Tiếp|Đóng|Xong|✕|Đã/.test(w.lab)) || en.find(w => w.kind === 'toast')
      || en.find(w => w.kind === 'ringact') || (st.ring && !en.find(w => w.kind === 'ringact') && same === 0 && en.find(w => w.kind === 'ringfront')) || (st.ring && en.find(w => w.kind === 'ringx'))
      || en.find(w => w.kind === 'kipgo') || en.find(w => w.kind === 'tile')
      || en.find(w => w.kind === 'opt' && !isClose(w) && step === 0) || en.find(w => isClose(w)) || en.filter(w => w.kind === 'opt').pop() || en[0];
    if (!pick) return { ended: false, trail, why: 'NO WAY OUT on «' + (st.t || st.toastTxt).slice(0, 60) + '» (ways: ' + ways.map(w => w.lab + (w.dis ? '(off)' : '')).slice(0, 8).join(' / ') + ')' };
    await veilGone(p);/* the kit screen veil (#kveil «Đang bày cảnh…», jscrv) is up while a new scene's pictures load: she waits, then taps */
    const sel = `[data-gfw="${pick.tag}"]`;
    let ok = false; const n0 = rt.stats().deadList.length;
    for (let a = 0; a < 4 && !ok; a++) {
      ok = pick.kind === 'opt' ? await rt.choose(sel, { screen: name, label: pick.lab }) : await rt.tap(sel, { screen: name, label: pick.lab });
      const d = !ok && rt.stats().deadList.length > n0 ? rt.stats().deadList.slice(-1)[0] : null;
      if (!ok && !(await p.$(sel))) { ok = true; break }/* the button was re-drawn / the stage moved on under the tap: not dead, the next loop reads the new screen */
      if (ok) break; if (d && !/kveil|kscrv/.test(String(d.cover || ''))) break;/* a real DEAD under another layer stops here; no DEAD logged = disabled / fading in (pointer-events none until the stage ends): she waits and taps again */
      /* the kit veil came up over the new view («Đang bày cảnh…»): she sees the waiting word, waits, taps again — not a dead button */
      await p.waitForTimeout(800); if (await veilGone(p) < 0) break; if (!(await p.$(sel))) { ok = true; break }
    }
    trail.push(`${(st.t || (st.toast ? 'toast' : 'ring')).slice(0, 24)} → ${pick.kind}:${pick.lab.slice(0, 30)}${ok ? '' : ' (DEAD)'}`);
    if (!ok) { const d = rt.stats().deadList.length > n0 ? rt.stats().deadList.slice(-1)[0] : { k: 'disabled / gone (no DEAD logged) after 4 waits' }; return { ended: false, trail, why: 'DEAD/COVERED «' + pick.lab.slice(0, 40) + '»' + (d ? ' ' + JSON.stringify(d).slice(0, 200) : '') } }
    if (errs.length) return { ended: false, trail, why: 'PAGE ERROR ' + errs[0] };
  }
  return { ended: false, trail, why: 'flow did not end after 14 steps' };
}

async function runCase(p, dev, name, rows, errs) {
  const rt = RT.make(p, { dev, touch: true, shots: OUT });
  await clean(p);
  const o0 = await openCase(p, name);
  if (!o0 || o0.err || o0.r === -1 || o0.r === -2 || o0.r === -3) { rows.push({ dev, name, verdict: o0 && o0.err ? 'FAIL' : 'SKIP', why: o0 && o0.err ? 'producer threw: ' + o0.err : 'not reachable here (' + JSON.stringify(o0) + ')' }); return }
  const st0 = await waitUp(p);
  await p.screenshot({ path: path.join(OUT, `${dev}-${name}-open.jpg`), type: 'jpeg', quality: 50 });
  /* SAVE round trip of the open card (law: save loss / crash) */
  const sv = await p.evaluate(() => { try { const q0 = Q[0] && Q[0].t; save && save(); const d = loadSlot(SLOT); quiet = true; deser(d); quiet = false; try { render(); if (Q.length) showModal() } catch (e) { } return { ok: true, q0, after: Q[0] && Q[0].t, n: Q.length } } catch (e) { quiet = false; return { ok: false, err: String(e).slice(0, 200) } } });
  await clean(p);
  const nOpt = (o0.opts || []).length;
  const sub = [];
  const idxs = nOpt ? [...Array(nOpt).keys()] : [-1];
  for (const i of idxs) {
    await clean(p); const e0 = errs.length;
    const o = await openCase(p, name); if (o && o.err) { sub.push({ i, ok: false, why: 'producer threw ' + o.err }); continue }
    await waitUp(p);
    let chosen = true, lab = '';
    if (i >= 0) {
      lab = (o.opts || [])[i] || '';
      const tag = await p.evaluate(([i, lab]) => { document.querySelectorAll('[data-gfo]').forEach(e => e.removeAttribute('data-gfo')); const L = [...document.querySelectorAll('#modal .opts button[data-m], #modal button.opt, #modal .kpopts>button, #modal .k3btns>button, #modal #mr>button, .kri button.opt, .kri .opts button, .kri button[data-m]')].filter(b => b.getBoundingClientRect().width > 0); let b = L.find(b => b.dataset.m === String(i)) || L.find(b => lab && b.textContent.replace(/\s+/g, ' ').includes(lab.slice(0, 18)));
        /* «Thôi» / «Để sau» of a kit card is drawn as the frame ✕ (KIT: Thôi = kit ✕) */
        if (!b && /^(Thôi|Để sau|Bỏ qua|Không)/.test(lab)) b = [...document.querySelectorAll('#modal .kit-x,#modal [data-kx],#modal [aria-label="Đóng"],#modal .kpx')].find(x => x.getBoundingClientRect().width > 0); if (!b) return null; b.setAttribute('data-gfo', 'o' + i); return '[data-gfo="o' + i + '"]' }, [i, lab]);
      if (!tag) { sub.push({ i, lab, ok: false, why: 'option card not drawn / not found on screen' }); continue }
      await scrollEnd(p);
      const dis = await p.$eval(tag, b => b.disabled || b.getAttribute('aria-disabled') === 'true').catch(() => true);
      if (dis) { sub.push({ i, lab, ok: true, note: 'locked (shown greyed)' }); continue }
      chosen = await rt.choose(tag, { screen: name, label: lab });
      if (!chosen) { const d = rt.stats().deadList.slice(-1)[0]; sub.push({ i, lab, ok: false, why: 'DEAD/COVERED option' + (d ? ' cover=' + (d.cover || d.k || '') : '') }); await p.screenshot({ path: path.join(OUT, `${dev}-${name}-o${i}-dead.jpg`), type: 'jpeg', quality: 55 }); continue }
    }
    const f = await follow(p, rt, name + '#' + i, errs.slice(e0));
    const pe = errs.slice(e0);
    /* playable again: the board's act buttons can be hit */
    const PLAY = () => { const b = [...document.querySelectorAll('#acts button, .kact button, #dock button, #tabs button, nav button')].find(b => b.getBoundingClientRect().width > 0); if (!b) return { ok: null }; const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { ok: !!e && (e === b || b.contains(e) || e.closest('button') === b), cover: e && !(e === b || b.contains(e)) ? (e.id || e.className || e.tagName) : '', x: r.left + r.width / 2, y: r.top + r.height / 2 } };
    let play = f.ended ? await p.evaluate(PLAY) : null;
    /* KIT §kxcatch: an open info / result card keeps a transparent catcher; her first tap outside ONLY closes it (by design) → one real tap, then the board must answer */
    for (let k = 0; k < 2 && play && play.ok === false && /kxcatch/.test(play.cover); k++) { await p.touchscreen.tap(Math.round(play.x), Math.round(play.y - 40)); await p.waitForTimeout(700); play = await p.evaluate(PLAY) }
    const ok = f.ended && !pe.length && (!play || play.ok !== false);
    if (!ok) await p.screenshot({ path: path.join(OUT, `${dev}-${name}-o${i}-fail.jpg`), type: 'jpeg', quality: 55 });
    sub.push({ i, lab, ok, why: ok ? '' : (pe.length ? 'PAGE ERROR ' + pe[0] : f.why || ('board covered by ' + (play && play.cover))), trail: f.trail.slice(0, 8) });
  }
  /* --buoi N (EXPERIMENTAL, NOT A GATE — 28/11 D-PS-gift: the follower still mis-reads some day-change stages (dawn / Tuần lục / held news),
     so a «HIDDEN QUEUE» here is a lead to check by eye, not a verdict): after the last road, a few REAL buổi around it: real-tap the end-of-buổi button («Sang buổi» / «Sang ngày mới»), follow every card */
  const NB = +arg('buoi', 0);
  for (let k = 0; k < NB; k++) {
    const e0 = errs.length; await p.evaluate(() => { window.__e68off = 0; document.querySelectorAll('.kfgain').forEach(e => e.remove()) });
    { const f0 = await follow(p, rt, name + '#pre' + k, []); if (!f0.ended) { sub.push({ i: 'buoi' + k, ok: false, why: 'before end-of-buổi: ' + f0.why, trail: f0.trail }); break } }
    const tag = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.getBoundingClientRect().width > 0 && /^(Sang buổi|Sang ngày mới|Hết buổi|Kết thúc buổi)/.test(b.textContent.replace(/\s+/g, ' ').trim())); if (!b) return null; b.setAttribute('data-gfb', '1'); return b.disabled ? 'off' : '[data-gfb="1"]' });
    if (!tag) { sub.push({ i: 'buoi' + k, ok: false, why: 'no end-of-buổi button on the board' }); break }
    if (tag === 'off') { const f0 = await follow(p, rt, name + '#pre' + k, []); if (!f0.ended) { sub.push({ i: 'buoi' + k, ok: false, why: 'end-of-buổi disabled and ' + f0.why }); break } continue }
    await veilGone(p); const ok = await rt.tap(tag, { screen: name, label: 'end buổi' }); await p.evaluate(() => document.querySelector('[data-gfb]') && document.querySelector('[data-gfb]').removeAttribute('data-gfb'));
    if (!ok) { sub.push({ i: 'buoi' + k, ok: false, why: 'end-of-buổi button DEAD/COVERED' }); break }
    const f = await follow(p, rt, name + '#buoi' + k, errs.slice(e0)); const pe = errs.slice(e0);
    if (!f.ended || pe.length) { await p.screenshot({ path: path.join(OUT, `${dev}-${name}-buoi${k}-fail.jpg`), type: 'jpeg', quality: 55 }); sub.push({ i: 'buoi' + k, ok: false, why: pe.length ? 'PAGE ERROR ' + pe[0] : f.why, trail: f.trail.slice(0, 10) }); break }
    sub.push({ i: 'buoi' + k, ok: true, trail: f.trail.slice(0, 6) });
  }
  const bad = sub.filter(s => !s.ok);
  rows.push({ dev, name, t: o0.t, opts: o0.opts, save: sv, verdict: bad.length || !sv.ok ? 'FAIL' : 'ok', why: [!sv.ok ? 'SAVE ' + sv.err : '', ...bad.map(b => `#${b.i} «${b.lab}»: ${b.why}`)].filter(Boolean).join(' | '), sub });
}

(async () => {
  const b = await chromium.launch(); const rows = []; let fails = 0;
  for (const dev of DEVS) {
    const ctx = await b.newContext({ viewport: VP[dev], serviceWorkers: 'block', hasTouch: true, isMobile: false });
    await ctx.route('http://localhost:8818/**', r => { const u = new URL(r.request().url()); const f = path.join(ROOT, decodeURIComponent(u.pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: /\.html$/.test(f) ? 'text/html' : /\.js$/.test(f) ? 'application/javascript' : /\.json$/.test(f) ? 'application/json' : /\.css$/.test(f) ? 'text/css' : 'application/octet-stream' }) });
    await ctx.route(u => /^https?:/.test(u.href) && !/localhost:8818/.test(u.href), r => r.abort());
    const p = await ctx.newPage(); await require('./lib/kopts').install(p); p.setDefaultTimeout(240000); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
    await p.goto('http://localhost:8818/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof start === 'function' && typeof deser === 'function' && typeof mkP === 'function', null, { timeout: 240000 });
    await p.waitForTimeout(1500); await home(p);
    for (const name of Object.keys(CASES)) {
      if (ONLY && !ONLY.includes(name)) continue;
      try { await runCase(p, dev, name, rows, errs) } catch (e) { rows.push({ dev, name, verdict: 'FAIL', why: 'harness: ' + String(e).slice(0, 200) }) }
      const r = rows[rows.length - 1]; if (r.verdict === 'FAIL') fails++;
      console.log(JSON.stringify({ dev: r.dev, name: r.name, verdict: r.verdict, why: r.why, opts: r.opts, save: r.save && { ok: r.save.ok, q0: r.save.q0, after: r.save.after } }));
      if (r.verdict === 'FAIL' && r.sub) for (const s of r.sub) if (!s.ok) console.log('   ', JSON.stringify(s).slice(0, 600));
      await home(p);
    }
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'gift-flow-ps.json'), JSON.stringify(rows, null, 1));
  console.log(`| case | ${DEVS.join(' | ')} |`); console.log(`|---|${DEVS.map(() => '---').join('|')}|`);
  for (const n of [...new Set(rows.map(r => r.name))]) console.log(`| ${n} | ${DEVS.map(d => { const r = rows.find(x => x.name === n && x.dev === d); return r ? r.verdict : '' }).join(' | ')} |`);
  console.log(`gift-flow-ps: ${rows.length} cases, ${fails} FAIL`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
