/* d-ps-rank-scen.js — the scenarios of dev/test/d-ps-rank.js (area «rank»). Setup goes through the game's own functions (page.evaluate);
   everything a person does after it is a real tap (ctx.drive / ctx.tapAct). */
'use strict';
const ELIG = `(()=>{const nx=RANKS[S.rank+1];S.sung=nx.s+5;S.danh=nx.d+5;S.duc=Math.max(S.duc,nx.dd||0);S.lastPromo=S.turn-12;S.hh=40;S.th=60;S.confined=0;S.suc=90;S.bac=300;
 for(let i=0;i<24&&typeof pbKyAt==="function"&&!pbKyAt(pbA());i++){S.month=S.month%12+1;if(S.month===1)S.year++}tab='act';render();return {rank:S.rank,Q:Q.map(m=>m&&m.t),w1:S.ex&&S.ex.w1}})()`;
const deckSel = async (p, test) => p.evaluate(t => { const f = new Function('x', 'return ' + t); const i = deck.findIndex(x => { try { return f(x) } catch (e) { return false } }); return i < 0 ? null : `#panel button.card[data-i="${i}"]` }, test);
const tapDeck = async (C, test, label) => { await C.drive({ max: 30 }); await C.p.evaluate(() => { tab = 'act'; render() }); await C.p.waitForTimeout(300); await openAct(C); const s = await deckSel(C.p, test); if (!s) { C.note('no deck card ' + label); return false }
  const ok = await C.rt.tap(s, { screen: 'Hành sự', label }); if (!ok) await C.stop('covered', 'act card «' + label + '» covered / off-screen'); return ok };
const rankOf = p => p.evaluate(() => ({ rank: S.rank, srv: S.srv ? { rk: S.srv.rk, lau: S.srv.lau, mama: S.srv.mama } : null, cd: S.ex && S.ex.cd, turn: S.turn, pal: S.pal, house: (() => { try { return houseName(S) } catch (e) { return null } })() }));
const openAct = async C => { const n = await C.p.evaluate(() => [...document.querySelectorAll('#panel button.card')].filter(e => e.getBoundingClientRect().width > 3).length); if (n) return true;
  const t = await C.p.evaluate(() => { document.querySelectorAll('[data-pst]').forEach(e => e.removeAttribute('data-pst')); const b = [...document.querySelectorAll('#tabs button, #tabs [role=tab], button')].find(e => /^\s*Hành sự\s*$/.test(e.textContent) && e.getBoundingClientRect().width > 3); if (b) b.setAttribute('data-pst', '1'); return !!b });
  if (t) await C.rt.tap('[data-pst="1"]', { screen: 'page', label: 'Hành sự' }); await C.p.waitForTimeout(700); return C.p.evaluate(() => [...document.querySelectorAll('#panel button.card')].filter(e => e.getBoundingClientRect().width > 3).length > 0) };
const cardOrDoor0 = async (p, n) => p.evaluate(n => { document.querySelectorAll('[data-psc]').forEach(e => e.removeAttribute('data-psc')); const i = deck.findIndex(x => x.n === n); if (i < 0) return null;
  const vis = e => e.getClientRects().length && e.getBoundingClientRect().width > 3 && e.getBoundingClientRect().height > 3;
  let e = [...document.querySelectorAll(`#panel button.card[data-i="${i}"]`)].find(vis) || [...document.querySelectorAll('#panel button.card[data-ddoor]')].filter(vis).find(b => String(b.dataset.ddi || '').split(',').map(Number).includes(i));
  if (!e) return null; e.setAttribute('data-psc', '1'); return '[data-psc="1"]' }, n);
const cardOrDoor = async (p, n, C) => { if (C) { await C.drive({ max: 30 }); await openAct(C) } return cardOrDoor0(p, n) };
const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const buoiRun = async (C, N) => { /* a few real buổi: eligible for the next step, then «Sang buổi» + whatever comes, by taps (first named option) */
  await C.p.evaluate(ELIG + `;0`).catch(() => {}); const r0 = await rankOf(C.p); let n = 0;
  for (; n < N; n++) { const d = await C.drive({ pick: /Thi ngay|Bỏ qua|Xem kết quả|Môn kế tiếp|Nhận|Tạ ơn|Về nơi ở mới/, max: 60 }); if (!d.free) break; if (await C.p.evaluate(() => !!S.dead)) { C.note('life ended at buổi ' + n); break }
    const ok = await C.rt.tap('#next', { screen: 'page', label: 'Sang buổi' }); if (!ok) { const lr = C.res.rtlog[C.res.rtlog.length - 1] || {}; if (lr.k === 'disabled') { await C.p.waitForTimeout(2500); const d2 = await C.drive({ max: 20 }); if (d2.free && await C.p.evaluate(() => { const b = document.getElementById('next'); return b && b.disabled })) { await C.stop('hidden-queue', '«Sang buổi» disabled, page free'); break } continue } await C.stop('covered', '«Sang buổi» covered (' + (lr.cover || lr.k) + ')'); break } }
  const r1 = await rankOf(C.p); C.note(`${n} buổi; rank ${r0.rank}→${r1.rank} srv ${JSON.stringify(r0.srv)}→${JSON.stringify(r1.srv)} turn ${r0.turn}→${r1.turn}`) };
module.exports = [
  { k: 'exam-pass', run: async C => { /* window opens → «Thi ngay» → every round by taps → pass → edict → chest → reveal → page free */
    const a = await C.p.evaluate(ELIG + `;(window.__bar0=BAL.ex.bar.slice(),BAL.ex.bar=BAL.ex.bar.map(()=>0),{Q:Q.map(m=>m&&m.t)})`); C.note('Q ' + JSON.stringify(a.Q));
    const r0 = await rankOf(C.p); const d = await C.drive({ pick: /Thi ngay|Bỏ qua|Xem kết quả|Môn kế tiếp|Nhận|Tạ ơn|Bắt đầu|Vào thi|Tiếp/ , max: 90 });
    const r1 = await rankOf(C.p); C.note(`rank ${r0.rank}→${r1.rank} ${d.log.join(' > ')}`); if (d.free && r1.rank !== r0.rank + 1) await C.stop('no-rank', `exam passed by taps but rank ${r0.rank}→${r1.rank}`) } },
  { k: 'exam-fail', run: async C => {
    await C.p.evaluate(ELIG + `;(BAL.ex.bar=BAL.ex.bar.map(()=>99),0)`); const r0 = await rankOf(C.p); const d = await C.drive({ pick: /Thi ngay|Bỏ qua|Xem kết quả|Môn kế tiếp|Đã hiểu|Bắt đầu|Tiếp/, max: 90 });
    const r1 = await rankOf(C.p); C.note(`rank ${r0.rank}→${r1.rank} cd ${r1.cd} turn ${r1.turn} ${d.log.slice(0, 10).join(' > ')}`) } },
  { k: 'exam-later-card', run: async C => { /* «Để sau» on the window card, then the exam from the Hành sự card */
    await C.p.evaluate(ELIG + `;(BAL.ex.bar=BAL.ex.bar.map(()=>0),0)`); const d0 = await C.drive({ pick: /^Để sau/, max: 6 }); C.note('later: ' + d0.log.join(' > '));
    const r0 = await rankOf(C.p); if (await tapDeck(C, 'x.exam', 'Khảo hạch tấn phong')) { const d = await C.drive({ pick: /Thi ngay|Bỏ qua|Xem kết quả|Môn kế tiếp|Nhận|Tạ ơn|Bắt đầu|Tiếp|Đồng ý|Vào/, max: 90 }); const r1 = await rankOf(C.p); C.note(`card exam rank ${r0.rank}→${r1.rank} ${d.log.slice(0, 12).join(' > ')}`); if (d.free && r1.rank !== r0.rank + 1) await C.stop('no-rank', `card exam passed but rank ${r0.rank}→${r1.rank}`) } } },
  { k: 'exam-close-x', run: async C => { /* a person closes the exam frame mid-way with ✕ / Lui: the page must come back, nothing stuck */
    await C.p.evaluate(ELIG + `;(BAL.ex.bar=window.__bar0||BAL.ex.bar,0)`); await C.drive({ pick: /Thi ngay|Sẵn sàng/, max: 4 });
    const d = await C.drive({ pick: /^(✕|×|Lui|Quay lại|Thôi)$/, max: 30 }); C.note('close: ' + d.log.slice(0, 10).join(' > ')) } },
  { k: 'promo-direct', run: async C => { /* the month decree (promoteP) → edict → phẩm phục chest → person reveal → (phân cung) → free */
    for (let k = 0; k < 4; k++) { const t = await C.p.evaluate(ELIG + `;(()=>{BAL.ex.bar=BAL.ex.bar.map(()=>0);Q.length=0;$('modal').hidden=true;S.ex={to:S.rank+1,pass:1};const r0=S.rank;let t='';try{t=promote()}catch(e){t='ERR '+e.message}try{showModal()}catch(e){}render();return {r0,r1:S.rank,t:String(t).slice(0,80),Q:Q.map(m=>m&&m.t)}})()`);
      C.note(`promo ${t.r0}→${t.r1} Q ${JSON.stringify(t.Q)}`); const d = await C.drive({ pick: /Nhận|Tạ ơn|Về nơi ở mới|Tiếp|Đóng/, max: 40 }); C.note(d.log.slice(0, 8).join(' > ')); if (!d.free) break } } },
  { k: 'promo-month-decree', run: async C => { /* natural road: eligible + month end by tapping «Sang buổi» until the decree comes */
    await C.p.evaluate(ELIG + `;(BAL.ex.bar=BAL.ex.bar.map(()=>0),0)`); const r0 = await rankOf(C.p); let n = 0;
    for (; n < 40; n++) { const d = await C.drive({ pick: /Thi ngay|Bỏ qua|Xem kết quả|Môn kế tiếp|Nhận|Tạ ơn|Về nơi ở mới|Bắt đầu|Tiếp/, max: 60 }); if (!d.free) break; const r = await rankOf(C.p); if (r.rank > r0.rank) { C.note(`ranked up after ${n} taps of Sang buổi`); break }
      const ok = await C.rt.tap('#next', { screen: 'page', label: 'Sang buổi' }); if (!ok) { await C.stop('covered', '«Sang buổi» covered'); break } }
    C.note(`rank ${r0.rank}→${(await rankOf(C.p)).rank} after ${n} buổi`) } },
  { k: 'maid-exam', origin: 'cnv', run: async C => { /* serving maid: Công lao full + Chủ tin → Nội vụ phủ window → «Thi ngay» → next rung */
    const a = await C.p.evaluate(() => { if (!isSrv()) return { srv: false }; const rk = S.srv.rk; S.tin = 95; S.srv.cong = 999; S.srv.cl = 999; BAL.ex.bar = BAL.ex.bar.map(() => 0); let t = ''; try { exSrvOpen(Math.min(rk + 1, BAL.srvRk.nq)); } catch (e) { t = 'ERR ' + e.message } try { showModal() } catch (e) {} render(); return { srv: true, rk, t, Q: Q.map(m => m && m.t) } });
    C.note(JSON.stringify(a)); if (!a.srv) return; const d = await C.drive({ pick: /Thi ngay|Bỏ qua|Xem kết quả|Môn kế tiếp|Nhận|Tạ ơn|Bắt đầu|Tiếp/, max: 90 }); const r = await rankOf(C.p); C.note(`maid rung ${a.rk}→${r.srv && r.srv.rk} ${d.log.slice(0, 10).join(' > ')}`); if (d.free && r.srv && r.srv.rk !== a.rk + 1) await C.stop('no-rank', `maid exam passed but rung ${a.rk}→${r.srv.rk}`) } },
  { k: 'maid-acts', origin: 'cnv', run: async C => { /* every maid act card in Hành sự, tapped and driven to the end (first option each time) */
    const L = await C.p.evaluate(() => { if (!isSrv()) return []; tab = 'act'; render(); return deck.map((x, i) => ({ i, n: x.n })).filter(x => x.n) }); C.note('cards ' + L.length); await C.p.waitForTimeout(500); await C.p.screenshot({ path: '/home/user/wt/psrank-out/maid-acts-start.png' }); C.note(await C.p.evaluate(() => 'tab=' + tab + ' panelBtns=' + document.querySelectorAll('#panel button').length + ' vis=' + [...document.querySelectorAll('#panel button.card')].filter(e => e.getBoundingClientRect().width > 3).length));
    const seen = new Set(); for (let pass = 0; pass < 2; pass++) { const L2 = await C.p.evaluate(() => { S.suc = 90; S.bac = 300; S.tuan = 0; if (typeof used !== 'undefined' && used && typeof used === 'object') { try { for (const k in used) delete used[k] } catch (e) {} } tab = 'act'; render(); return deck.map((x, i) => ({ i, n: x.n })).filter(x => x.n) });
      for (const c of L2) { if (seen.has(c.n)) continue; seen.add(c.n); await C.p.evaluate(() => { S.suc = 90; S.bac = 300; S.dead = false; tab = 'act'; render() });
        const sel = await cardOrDoor(C.p, c.n, C); if (!sel) { C.note('no card/door: ' + c.n); continue }
        const ok = await C.rt.tap(sel, { screen: 'Hành sự', label: c.n }); if (!ok) { await C.stop('covered', 'act card / door of «' + c.n + '» covered'); continue } const d = await C.drive({ pick: new RegExp(esc(c.n)), max: 40 }); C.note(`${c.n}: ${d.log.slice(0, 4).join(' > ')}`); if (!d.free) break;
        if (await C.p.evaluate(() => !!S.dead)) { C.note('life ended on ' + c.n); return } } } } },
  { k: 'maid-acts-abort', origin: 'cnv', run: async C => { /* the same cards, but a person backs out (✕ / Lui) of every one */
    const L = await C.p.evaluate(() => { tab = 'act'; render(); return isSrv() ? deck.map(x => x.n).filter(Boolean) : [] });
    for (const n of L) { await C.p.evaluate(() => { S.suc = 90; S.bac = 300; tab = 'act'; render() }); const sel = await cardOrDoor(C.p, n, C); if (!sel) continue;
      if (!(await C.rt.tap(sel, { screen: 'Hành sự', label: n }))) continue; const d = await C.drive({ pick: /^(✕|×|Lui|Quay lại|Thôi|Để sau|Bỏ qua)$/, max: 12 }); C.note(`${n}: ${d.log.slice(0, 3).join(' > ')}`); if (!d.free) break } } },
  { k: 'tangia', origin: 'cnv', run: async C => { /* sent to Tân Giả khố: the laundry cards incl. «Nghỉ tay», then the term ends and she is reassigned */
    const a = await C.p.evaluate(() => { if (!isSrv()) return null; srvLaundry('thử', 2); Q.length = 0; $('modal').hidden = true; tab = 'act'; render(); return { lau: S.srv.lau, place: S.place, cards: deck.map(x => x.n).filter(Boolean) } }); C.note(JSON.stringify(a)); if (!a) return;
    for (let n = 0; n < 30; n++) { const st = await rankOf(C.p); if (!st.srv || st.srv.lau <= 0) { C.note('out of Tân Giả khố after ' + n + ' rounds, rung ' + (st.srv && st.srv.rk)); break }
      await C.p.evaluate(() => { S.suc = Math.max(S.suc, 60) }); const nm = n % 2 ? 'Giặt đồ' : 'Nghỉ tay một lát'; const sl = await cardOrDoor(C.p, nm, C); const t = sl && await C.rt.tap(sl, { screen: 'Hành sự', label: nm }); if (!sl) C.note('no ' + nm); if (t) { const d = await C.drive({ pick: new RegExp(esc(nm)), max: 30 }); C.note(nm + ': ' + d.log.slice(0, 3).join(' > ')); if (!d.free) break } 
      const d2 = await C.drive({ max: 30 }); if (!d2.free) break; const ok = await C.rt.tap('#next', { screen: 'page', label: 'Sang buổi' }); if (!ok) { await C.stop('covered', '«Sang buổi» covered in Tân Giả khố'); break } } } },
  { k: 'maid-to-consort', origin: 'cnv', run: async C => { /* a maid raised to Đáp ứng (the servant → consort door) */
    const a = await C.p.evaluate(() => { if (!isSrv()) return null; let t = ''; try { S.age = Math.max(S.age || 0, BAL.ageMin || 16); t = srvRise('Hoàng thượng để mắt') || '' } catch (e) { t = 'ERR ' + e.message } try { showModal() } catch (e) {} render(); return { t: String(t).slice(0, 80), Q: Q.map(m => m && m.t), srv: isSrv() } }); C.note(JSON.stringify(a)); if (!a) return;
    const d = await C.drive({ max: 40 }); C.note(d.log.slice(0, 8).join(' > ')) } },
  { k: 'phancung', run: async C => { /* the Nội vụ phủ phân cung edict (her + every live consort below Tần) → «Về nơi ở mới» */
    const a = await C.p.evaluate(() => { const L = [{ p: S }].concat(rivals.filter(v => v.alive && !v.out && rkOf(v) < 3).slice(0, 6).map(v => ({ p: v }))); let t = ''; window.__pcDone = 0; try { phanCungEdict({ list: L, then: () => { window.__pcDone = 1 } }) } catch (e) { t = 'ERR ' + e.message } return { n: L.length, t, Q: Q.map(m => m && m.t) } });
    C.note(JSON.stringify(a)); const d = await C.drive({ pick: /Về nơi ở mới/, max: 30 }); const done = await C.p.evaluate(() => window.__pcDone); C.note('done ' + done + ' ' + d.log.join(' > ')); if (d.free && !done) await C.stop('no-then', 'phân cung panel closed but its then() never ran') } },
  { k: 'promo-high', run: async C => { /* Phi → Quý phi → Hoàng quý phi / Hoàng hậu: the top decrees by taps */
    await C.p.evaluate(() => { S.rank = 4; try { palFix() } catch (e) {} render() });
    for (let k = 0; k < 3; k++) { const t = await C.p.evaluate(`(()=>{const nx=RANKS[S.rank+1];if(!nx)return {end:1,r:S.rank};S.sung=nx.s+5;S.danh=nx.d+5;S.duc=Math.max(S.duc,nx.dd||0);S.lastPromo=S.turn-12;S.confined=0;Q.length=0;$('modal').hidden=true;S.ex={to:S.rank+1,pass:1};const r0=S.rank;let t='';try{t=promote()}catch(e){t='ERR '+e.message}try{showModal()}catch(e){}render();return {r0,r1:S.rank,t:String(t).slice(0,80)}})()`);
      C.note('high ' + JSON.stringify(t)); if (t.end) break; const d = await C.drive({ pick: /Nhận|Tạ ơn|Về nơi ở mới|Đã hiểu|Tiếp/, max: 50 }); C.note(d.log.slice(0, 6).join(' > ')); if (!d.free) break } } },
  { k: 'buoi-consort', run: async C => buoiRun(C, 24) },
  { k: 'buoi-maid', origin: 'cnv', run: async C => buoiRun(C, 24) },
  { k: 'howpanel', run: async C => { /* KIT §6.2l «Cách làm» (goal link): a person who does NOT want to walk there must be able to close it */
    const a = await C.p.evaluate(() => { Q.length = 0; $('modal').hidden = true; render(); window.__went = 0; kitHowPanel({ who: 'Thái hậu', where: 'dtc', hours: 'mọi buổi', go: () => { window.__went = 1 } }); const M = document.getElementById('modal');
      return { Q: Q.map(m => m.t), x: !!M.querySelector('.kit-x'), kx: M.dataset.kx, btns: [...M.querySelectorAll('button')].filter(b => b.getBoundingClientRect().width > 0).map(b => (b.getAttribute('aria-label') || b.textContent).trim().slice(0, 16)) } });
    C.note('panel ' + JSON.stringify(a)); const d = await C.drive({ pick: /^(✕|×|Lui|Đóng|Thôi)$/, max: 8 }); const went = await C.p.evaluate(() => window.__went); C.note('close try: ' + d.log.join(' > ') + ' went=' + went);
    if (!a.x && !a.btns.some(b => /^(✕|×|Lui|Đóng|Thôi)$/.test(b))) await C.stop('no-close', '«Cách làm» panel has no ✕ / Lui: the only way out is «Đi tới» (she must walk there)', { panel: a }) } },
];
