/* notice-roads-pre.js — E2-NOTICE-FIX-4 (RV-E2-12 FAIL 3): robot proof per ENTRY ROAD for review/d-notice-fix.
   Preload for robot-rt.js (the real-tap robot plays the life; this file only READS, plus two SEEDS after her entry):
     NR_OUT=<file.json> node -r ./dev/test/notice-roads-pre.js dev/test/robot-rt.js <url> <dir> dev=fold origin=<k> seed=<n>
   Records (page side, 250 ms + wrappers that call the originals unchanged):
     stage timeline rankStage(S) (home / tunu / srv / rank) · her name in the ONE title readers (rkName / meRankN / kitTitleOf / #me-r) per stage
     → «rank named before edict» = samples at stage tunu naming a RANKS word, «Tú nữ at home» = samples at stage home reading «Tú nữ»
     every kitEdict / kitGloom / kitBloom call (date, S.rank) and every S.rank change (from, to, stage, scenes within 3 s)
     kỳ notices («là kỳ sắc phong») with the stage they were written in; birth lines + evidence lines (order).
   SEEDS (labelled in the output, the life is a seeded save from then on): (1) NR_UP buổi after the first «rank» sample she gets the game's own
   direct edict exDirectUp(S,"ân điển",{fx:1}) (jexam; the line it returns is logged as its callers do) — her first promotion; (2) at the same time one
   living NPC consort is set 8 months pregnant (known), so a real month tick brings an NPC birth (+ its evidence line if the deed fires). */
'use strict';
const fs = require('fs');
const OUT = process.env.NR_OUT || '/tmp/notice-roads.json';
const UPB = +(process.env.NR_UP || 3);
const pw = require('playwright');
const DATA = { rows: [], sum: null };
const flush = () => { try { fs.writeFileSync(OUT, JSON.stringify(DATA, null, 1)) } catch (e) {} };
const PAGE = (UPB) => {
  if (window.__nrOn) return; window.__nrOn = 1;
  const buf = []; const T = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 260);
  const dt = () => { try { return [S.year, S.month, S.tuan, S.buoi || 0].join('/') } catch (e) { return '-' } };
  const st = () => { try { return typeof rankStage === 'function' && typeof S !== 'undefined' && S ? rankStage(S) : '-' } catch (e) { return '?' } };
  const add = (k, o) => buf.push(Object.assign({ w: Date.now(), d: dt(), st: st(), k }, o));
  const wrapped = {};
  const wrap = (n, fn) => { try { const o = window[n]; if (typeof o !== 'function' || o.__nr) return; const f = function () { try { fn.apply(this, arguments) } catch (e) {} return o.apply(this, arguments) }; f.__nr = 1; window[n] = f; try { eval(n + '=f') } catch (e) {} wrapped[n] = 1 } catch (e) {} };
  let lastR = null, lastSt = null, seeded = 0, rankSeen = -1, buoiN = 0, lastB = null, npc = null;
  setInterval(() => {
    try { if (typeof S === 'undefined' || !S || !S.origin) return } catch (e) { return }
    for (const k of ['kitEdict', 'kitGloom', 'kitBloom']) wrap(k, o => add('scene', { s: k, t: T(o && (o.title || '')) + ' · ' + T(o && o.sub), r: S.rank }));
    wrap('log', h => { const t = T(h); if (/là kỳ sắc phong|kỳ sắc phong/.test(t) && /Ngươi|ngươi|Nội vụ phủ mở khảo hạch|Luật mới/.test(t)) add('ky', { t }); if (/sinh hạ|hạ sinh|lâm bồn/.test(t)) add('birth', { t }); if (/có thêm chứng cứ về/.test(t)) add('evid', { t }); if (/Tin sắc phong|phong <b>|Thánh chỉ|tấn phong/.test(String(h)) && /ngươi|Ngươi|S\.name/.test(t + '') || (S.name && t.includes(S.name) && /tấn phong/.test(t))) add('edictLine', { t }) });
    const s = st();
    if (s !== lastSt) { add('stage', { from: lastSt, to: s, r: S.rank }); lastSt = s }
    if (lastR !== null && S.rank !== lastR) add('rank', { from: lastR, to: S.rank, kmPre: typeof kmPre === 'function' ? kmPre() : null });
    lastR = S.rank;
    let nm = {}; try { nm = { rkName: rkName(S), meRankN: meRankN(), kitTitleOf: kitTitleOf(S), hud: (document.getElementById('me-r') || {}).textContent || '' } } catch (e) {}
    const RN = (RANKS || []).map(r => r.n);
    const bad = s === 'tunu' ? Object.entries(nm).filter(([k, v]) => RN.includes(String(v).trim())).map(([k]) => k) : [];
    const tuHome = s === 'home' ? Object.entries(nm).filter(([k, v]) => String(v).trim() === 'Tú nữ').map(([k]) => k) : [];
    add('name', { nm, bad, tuHome });
    const B = [S.year, S.month, S.tuan, S.buoi || 0].join('/'); if (B !== lastB) { lastB = B; if (rankSeen >= 0) buoiN++ }
    /* her entry: a «rank» stage AFTER a pre-entry stage (home / tunu); a cung nữ (srv) once her placement is written (S.selx.done) — the «rank» sample of the
       new-game screen before the selection starts is not an entry */
    if (s === 'home' || s === 'tunu') window.__nrPre = 1;
    if (rankSeen < 0 && ((s === 'rank' && window.__nrPre) || (s === 'srv' && S.selx && S.selx.done))) { rankSeen = 0; buoiN = 0; add('entered', { r: S.rank }) }
    const free = !document.getElementById('kg82') && !S.dead && !S.out;
    if (seeded < 2 && rankSeen >= 0 && buoiN >= UPB * (seeded + 1) && free) {
      const r0 = S.rank; let t = '', how = '';
      if (s === 'srv') { how = 'srvRise'; try { t = srvRise('Hoàng thượng để mắt tới') || ''; if (t) log(t) } catch (e) { t = 'ERR ' + e.message } }
      else if (s === 'rank') { how = 'exDirectUp'; try { t = exDirectUp(S, 'ân điển', { fx: 1 }); if (t) log(t) } catch (e) { t = 'ERR ' + e.message } seeded++ }
      if (!npc) try { const v = (liveRivals(true) || []).find(x => x && !x.queen && !x.out && x.alive !== false && !x.preg && x !== S); if (v) { v.preg = 8; v.fake = 0; v.pregUnk = 0; v.hidden = false; npc = v.name } } catch (e) {}
      if (how) add('seed', { how, up: T(t), from: r0, to: S.rank, npc, st2: st() });
      if (how === 'srvRise') buoiN = 0, seeded = Math.max(seeded, 0) + 0, window.__nrRisen = 1;
      try { render() } catch (e) {}
    }
    if (buf.length && window.__nrPush) { const b = buf.splice(0); window.__nrPush(b).catch(() => {}) }
  }, 250);
};
const hook = (ctx) => {
  ctx.exposeBinding('__nrPush', (src, rows) => { for (const r of rows) DATA.rows.push(r); flush() }).catch(() => {});
  ctx.addInitScript(`(${PAGE.toString()})(${UPB})`).catch(() => {});
  return ctx;
};
const C = pw.chromium;
const lpc = C.launchPersistentContext.bind(C);
C.launchPersistentContext = async function () { return hook(await lpc.apply(null, arguments)) };
const l0 = C.launch.bind(C);
C.launch = async function () { const b = await l0.apply(null, arguments); const nc = b.newContext.bind(b); b.newContext = async function () { return hook(await nc.apply(null, arguments)) }; return b };
process.on('exit', flush);
