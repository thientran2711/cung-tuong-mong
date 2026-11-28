/* d-ps-heir-scen.js — the scenarios of dev/test/d-ps-heir.js (area «heir»: night / thị tẩm summons, Kính sự phòng book + cycle,
   pregnancy news + thái y, pregnancy months (miscarriage / poison), birth scene + end button, children, reload mid-pregnancy).
   Setup goes through the game's own state / BAL (page.evaluate); everything a person does after it is a real tap (C.drive / C.rt.tap). */
'use strict';
const PICK = /Nhận|Đã hiểu|Tạ ơn|Tiếp|Ta biết rồi|Chuẩn bị thị tẩm|Tắm gội|Đồng ý|Xong|Được|Vào/;
/* one month on: put the calendar at the last buổi of the last tuần, then the person taps «Sang ngày mới» (→ endTurn → monthTick) */
const monthOn = async (C, pick) => {
  const d0 = await C.drive({ pick: pick || PICK, max: 60 }); if (!d0.free) return { free: false, log: d0.log };
  const s0 = await C.p.evaluate(() => { if (S.dead) return null; S.tuan = 2; S.buoi = B4L; used = 4; Q.length = Q.length; render(); return { turn: S.turn, preg: S.preg } });
  if (!s0) return { free: true, dead: true, log: [] };
  const ok = await C.rt.tap('#next', { screen: 'page', label: 'Sang ngày mới' });
  if (!ok) { const lr = C.res.rtlog[C.res.rtlog.length - 1] || {}; if (lr.k === 'disabled') { await C.p.waitForTimeout(2500); const d2 = await C.drive({ max: 20 }); const dis = await C.p.evaluate(() => { const b = document.getElementById('next'); return b && b.disabled && !S.dead });
      if (d2.free && dis) await C.stop('hidden-queue', '«Sang ngày mới» disabled, page free'); return { free: d2.free, log: d2.log } } await C.stop('covered', '«Sang ngày mới» covered (' + (lr.cover || lr.k) + ')'); return { free: false, log: [] } }
  const d = await C.drive({ pick: pick || PICK, max: 80 }); const s1 = await C.p.evaluate(() => ({ turn: S.turn, preg: S.preg, dead: !!S.dead, kids: (S.kids || []).length }));
  return Object.assign({ log: d.log, free: d.free }, s1, { t0: s0.turn }) };
/* tracer: any null / non-object card that reaches the notice queue Q (Q is reassigned in places, so the hook sits on Array.prototype) */
const QTRACE = `(()=>{if(window.__qtr)return;window.__qtr=[];const AP=Array.prototype;const bad=x=>x==null||typeof x!=='object';const rec=(k,a)=>{if(a.some(bad))__qtr.push({k,turn:S.turn,st:new Error().stack.split('\\n').slice(2,10).join(' | ').replace(/http:[^ )]*index.html:/g,'L')})};
 for(const k of ['push','unshift']){const f=AP[k];AP[k]=function(...a){if(this===Q)rec(k,a);return f.apply(this,a)}}const sp=AP.splice;AP.splice=function(i,n,...a){if(this===Q&&a.length)rec('splice',a);return sp.apply(this,arguments)};
 setInterval(()=>{try{if(Q.some(bad)&&!window.__qtrSeen){window.__qtrSeen=1;__qtr.push({k:'seen',turn:S.turn,q:Q.map(x=>x&&x.t||String(x))})}}catch(e){}},200)})()`;
const DIEHOOK = `(()=>{if(window.__dieHook)return;window.__dieHook=1;window.__die=[];const d0=die;die=function(w){try{const t=document.body.innerText;__die.push({w:String(w).slice(0,120),chip:/Hiểm sinh nở/.test(t),turn:S.turn,preg:S.preg})}catch(e){}return d0.apply(this,arguments)}})()`;
const st = p => p.evaluate(() => ({ died: (window.__die || []).slice(), preg: S.preg, hidden: !!S.hidden, unk: !!S.pregUnk, kids: (S.kids || []).length, dead: !!S.dead, why: S.dead ? String(S.deathWhy || S.why || '') : '', turn: S.turn, suc: S.suc, mis: S.misN || 0, still: S.stillN || 0, hard: S.hardN || 0 }));
/* her pregnancy known (as the thái y found it): month m, no cycle card, healthy */
const PREG = m => `(()=>{S.preg=${m};S.pregUnk=0;S.hidden=false;S.fake=0;S.cyc=null;S.suc=90;S.bac=300;S.anthai=0;S.ill=null;S.catplot=null;try{S.trueFather=null}catch(e){}tab='act';render();return 1})()`;
/* one pregnancy to its end by monthly taps; returns the months log and every screen title seen in the last 3 months before the end */
const toTerm = async (C, max) => { const L = []; let r; for (let i = 0; i < (max || 12); i++) { r = await monthOn(C); L.push({ i, preg: r.preg, kids: r.kids, dead: r.dead, free: r.free, screens: (r.log || []).map(x => x.split(' → ')[0]) });
    if (!r.free || r.dead || !r.preg || await C.p.evaluate(() => (window.__die || []).length)) break } return L };
const warnBefore = (L, re) => L.slice(0, -1).some(m => m.screens.some(t => re.test(t)));
module.exports = [
  { k: 'flip-her-night', run: async C => { /* Kính sự phòng lật thẻ bài của nàng: card → Tắm gội / Chuẩn bị thị tẩm → the night → morning, page free */
    for (let n = 0; n < 3; n++) {
      await C.drive({ max: 30 });
      const a = await C.p.evaluate(() => { S.preg = 0; S.block = 0; S.confined = 0; S.out = 0; S.cyc = null; S.sung = 70; const l0 = typeof ldPin === 'function' ? ldPin : null; window.__pinHer = 1;
        window.ldPin = function () { if (window.__pinHer) { window.__pinHer = 0; return S } return l0 ? l0.apply(this, arguments) : undefined }; S.tuan = 0; S.buoi = B4L; used = 4; render(); return { t: S.turn, b: S.buoi } });
      const ok = await C.rt.tap('#next', { screen: 'page', label: 'Sang ngày mới' }); if (!ok) { await C.stop('covered', '«Sang ngày mới» covered at evening'); return }
      const d = await C.drive({ pick: /Chuẩn bị thị tẩm|Tắm gội|Ta biết rồi|Nhận|Đã hiểu|Tạ ơn|Tiếp/, max: 80 });
      const s = await C.p.evaluate(() => ({ tonight: S.tonight === 'me' ? 'me' : S.tonight && S.tonight.name, preg: S.preg, lastNight: S.lastNight, buoi: S.buoi, tuan: S.tuan }));
      C.note(`night ${n}: ${JSON.stringify(s)} :: ${d.log.slice(0, 14).join(' > ')}`);
      /* then the next day buổi by buổi until morning free */
      for (let k = 0; k < 3; k++) { const d2 = await C.drive({ max: 40 }); if (!d2.free) break; const okn = await C.rt.tap('#next', { screen: 'page', label: 'Sang buổi' }); if (!okn) { const lr = C.res.rtlog[C.res.rtlog.length - 1] || {}; if (lr.k !== 'disabled') await C.stop('covered', '«Sang buổi» covered after the night (' + (lr.cover || lr.k) + ')'); break } }
    } } },
  { k: 'preg-news', run: async C => { /* a conception the thái y does not know yet (pregUnk) → «Có thai» news card / thái y visit by monthly taps */
    await C.p.evaluate(() => { S.preg = 1; S.pregUnk = 1; S.hidden = true; S.fake = 0; S.cyc = null; S.suc = 90; render() });
    const L = []; for (let i = 0; i < 4; i++) { const r = await monthOn(C); L.push((r.log || []).join(' > ').slice(0, 300)); const s = await st(C.p); if (!s.unk || !r.free) break }
    const s = await st(C.p); C.note('news: ' + JSON.stringify(s) + ' :: ' + L.join(' || '));
    if (s.unk && s.preg) C.note('pregnancy still unknown after 4 months (thái y routine)') } },
  { k: 'preg-term-normal', run: async C => { /* a healthy pregnancy to term: no miscarriage, no hard birth → birth scene → its end button → child in S.kids */
    await C.p.evaluate(() => { const B = BAL.mort.birth; B.misX = 0; B.hardX = 0; B.stillP = 0; B.stillAge = 0; BAL.pgRisk.lowSuc = 0; B.newbornP = 0 }); await C.p.evaluate(PREG(2));
    const k0 = (await st(C.p)).kids; const L = await toTerm(C, 11); const s = await st(C.p);
    C.note('term: ' + JSON.stringify(s) + ' last: ' + JSON.stringify(L[L.length - 1]));
    if (s.preg) await C.stop('no-birth', 'pregnancy did not end after 11 monthly taps', { L: L.slice(-3) });
    else if (s.kids !== k0 + 1 && s.kids !== k0 + 2 && !s.dead) await C.stop('no-child', `birth by taps but kids ${k0}→${s.kids}`, { L: L.slice(-2) }) } },
  { k: 'preg-miscarriage', run: async C => { /* the natural miscarriage roll forced: the loss card comes, page free, S.preg 0 — and was there a sign before? */
    await C.p.evaluate(() => { const B = BAL.mort.birth; B.misX = 40 }); await C.p.evaluate(PREG(2));
    const L = await toTerm(C, 4); const s = await st(C.p); C.note('mis: ' + JSON.stringify(s) + ' :: ' + JSON.stringify(L.map(m => m.screens)));
    if (s.preg && s.mis === 0) C.note('no miscarriage in 4 forced months') } },
  { k: 'preg-hard-keepmom', run: async C => { /* hard birth → the Emperor's choice «Giữ mẹ hay giữ con» → giữ mẹ → card → free, life goes on */
    await C.p.evaluate(() => { const B = BAL.mort.birth; B.misX = 0; B.stillP = 0; B.stillAge = 0; B.hardX = 100; B.choiceP = 100; B.emp.base = 300; birthRisk = () => 100 }); await C.p.evaluate(PREG(8));
    const L = await toTerm(C, 4); const s = await st(C.p); C.note('keepmom: ' + JSON.stringify(s) + ' :: ' + JSON.stringify(L.map(m => m.screens)));
    if (s.dead) await C.stop('death', 'giữ mẹ forced but she died: ' + s.why) } },
  { k: 'preg-hard-keepchild', run: async C => { /* the Emperor picks the child → she dies: is there a sign before, and does the ending screen give a way on? */
    await C.p.evaluate(() => { const B = BAL.mort.birth; B.misX = 0; B.stillP = 0; B.stillAge = 0; B.hardX = 100; B.choiceP = 100; B.emp.base = -300; birthRisk = () => 100 }); await C.p.evaluate(PREG(7)); await C.p.evaluate(DIEHOOK); C.res.chip7 = await C.p.evaluate(() => /Hiểm sinh nở/.test(document.body.innerText));
    const L = await toTerm(C, 5); const s = await st(C.p); const end = await C.p.evaluate(() => { const v = [...document.querySelectorAll('button')].filter(b => b.getClientRects().length).map(b => b.textContent.trim()).filter(Boolean); return v.slice(0, 12) });
    C.note('keepchild: ' + JSON.stringify(s) + ' end buttons ' + JSON.stringify(end) + ' :: ' + JSON.stringify(L.map(m => m.screens)));
    C.res.warnHard = warnBefore(L, /khó sinh|lâm bồn|thai|thái y|bắt mạch|sinh nở/i) } },
  { k: 'preg-hard-die', run: async C => { /* hard birth, no choice, hardDie: she dies in childbirth (the robot's lazy-1 «khó sinh» end) */
    await C.p.evaluate(() => { const B = BAL.mort.birth; B.misX = 0; B.stillP = 0; B.stillAge = 0; B.hardX = 100; B.choiceP = 0; B.hardDie = 100; birthRisk = () => 100 }); await C.p.evaluate(PREG(7)); await C.p.evaluate(DIEHOOK); C.res.chip7 = await C.p.evaluate(() => /Hiểm sinh nở/.test(document.body.innerText));
    const L = await toTerm(C, 5); const s = await st(C.p); C.note('harddie: ' + JSON.stringify(s) + ' :: ' + JSON.stringify(L.map(m => m.screens)));
    C.res.warnHard = warnBefore(L, /khó sinh|lâm bồn|thai|thái y|bắt mạch|sinh nở/i) } },
  { k: 'preg-still', run: async C => { /* stillbirth forced: card, grief, page free */
    await C.p.evaluate(() => { const B = BAL.mort.birth; B.misX = 0; B.stillP = 100; B.hardX = 0 }); await C.p.evaluate(PREG(8));
    const L = await toTerm(C, 4); const s = await st(C.p); C.note('still: ' + JSON.stringify(s) + ' :: ' + JSON.stringify(L.map(m => m.screens))) } },
  { k: 'preg-reload', run: async C => { /* save → reload (ser/deser round trip) at month 9 → the birth still comes by taps */
    await C.p.evaluate(() => { const B = BAL.mort.birth; B.misX = 0; B.hardX = 0; B.stillP = 0; B.newbornP = 0 }); await C.p.evaluate(PREG(8));
    await monthOn(C); const a = await C.p.evaluate(() => { const s = JSON.parse(JSON.stringify(ser())); deser(s); render(); return { preg: S.preg, kids: (S.kids || []).length } });
    const L = await toTerm(C, 4); const s = await st(C.p); C.note('reload: ' + JSON.stringify(a) + ' → ' + JSON.stringify(s));
    if (s.preg) await C.stop('no-birth', 'after a reload at month ' + a.preg + ' the birth never came', { L }) } },
  { k: 'preg-months-play', run: async C => { /* a pregnancy with the game's own risks ON (no BAL forcing), 10 monthly taps + 2 real buổi each month */
    await C.p.evaluate(PREG(1)); const L = []; for (let i = 0; i < 11; i++) { for (let b = 0; b < 2; b++) { const d = await C.drive({ pick: PICK, max: 40 }); if (!d.free) break; const ok = await C.rt.tap('#next', { screen: 'page', label: 'Sang buổi' }); if (!ok) break }
      const r = await monthOn(C); L.push({ preg: r.preg, kids: r.kids, dead: r.dead, sc: (r.log || []).map(x => x.split(' → ')[0]).slice(0, 8) }); if (!r.free || r.dead || !r.preg) break }
    const s = await st(C.p); C.note('play: ' + JSON.stringify(s) + ' :: ' + JSON.stringify(L).slice(0, 1500)) } },
  { k: 'kids-grow', run: async C => { /* two children (newborn + 5 y): 14 monthly taps — child cards, naming, growing up, no stopper */
    await C.p.evaluate(QTRACE); C.res.qtr = () => C.p.evaluate(() => window.__qtr);
    await C.p.evaluate(() => { S.preg = 0; S.cyc = null; const a = mkKid('m', 0), b = mkKid('f', 5); S.kids.push(a, b); render() });
    const L = []; for (let i = 0; i < 14; i++) { const r = await monthOn(C, /Nhận|Đã hiểu|Tạ ơn|Tiếp|Ta biết rồi|Đồng ý|Xong|Được|Đặt tên|Chọn/); L.push((r.log || []).map(x => x.split(' → ')[0]).slice(0, 6)); if (!r.free || r.dead) break }
    const s = await C.p.evaluate(() => (S.kids || []).map(k => ({ n: k.name, age: k.age, alive: k.alive !== false })));
    C.res.qtrace = await C.p.evaluate(() => window.__qtr); C.note('kids: ' + JSON.stringify(s) + ' :: ' + JSON.stringify(L).slice(0, 1200)) } },
  { k: 'cycle-months', run: async C => { /* Kính sự phòng monthly cycle (jcycle) left ON: 4 months of real buổi (each tuần's evening) */
    await C.p.evaluate(() => { S.preg = 0; S.block = 0; S.confined = 0; render() }); const L = [];
    for (let i = 0; i < 12; i++) { const d = await C.drive({ pick: /^Bỏ qua|^✕$|Nhận|Đã hiểu|Tạ ơn|Tiếp|Ta biết rồi|Chuẩn bị thị tẩm|Tắm gội|Đồng ý|Xong|Được/, max: 60 }); /* a mini-game on the way (Phối đồ): she lets the maid pick («Bỏ qua») */ if (!d.free) break; L.push(d.log.map(x => x.split(' → ')[0]).slice(0, 4).join('/'));
      await C.p.evaluate(() => { if (!S.dead) { S.buoi = B4L; used = 4; render() } }); const ok = await C.rt.tap('#next', { screen: 'page', label: 'Sang ngày mới' });
      if (!ok) { const lr = C.res.rtlog[C.res.rtlog.length - 1] || {}; if (lr.k === 'disabled') { await C.p.waitForTimeout(2500); const d2 = await C.drive({ max: 20 }); if (d2.free && await C.p.evaluate(() => { const b = document.getElementById('next'); return b && b.disabled && !S.dead })) { await C.stop('hidden-queue', '«Sang ngày mới» disabled in the cycle months'); break } continue } await C.stop('covered', '«Sang ngày mới» covered (' + (lr.cover || lr.k) + ')'); break } }
    const s = await C.p.evaluate(() => ({ turn: S.turn, cyc: S.cyc ? Object.keys(S.cyc) : null, preg: S.preg, dead: !!S.dead }));
    C.note('cycle: ' + JSON.stringify(s) + ' :: ' + L.filter(Boolean).join(' | ').slice(0, 1200)) } },
];
