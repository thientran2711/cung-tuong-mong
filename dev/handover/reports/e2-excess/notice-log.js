/* notice-log.js — NOTICE-SEQ audit (MAIN 210, 30/11): READ-ONLY recorder of every notice the player sees, in time order.
   Page side: wraps (calls the original unchanged) log / newsAdd / kitNotice / over / resultShow / srvToast, and polls the
   visible layers (#modal, .dlg, [role=dialog], #rtoast.on, .kne, .kscn, .kmov, #kpodov, .kpop) every 250 ms; a new visible
   text = one row. Node side: rows appended to <file> as JSONL {w:wallms, d:'Y/M/T/buoi', k:kind, t:text}. */
'use strict';
const fs = require('fs');
module.exports = async function (p, file) {
  const out = fs.openSync(file, 'a');
  await p.exposeBinding('__nlPush', (src, rows) => { try { for (const r of rows) fs.writeSync(out, JSON.stringify(r) + '\n') } catch (e) {} }).catch(() => {});
  const PAGE = () => {
    if (window.__nlOn) return; window.__nlOn = 1;
    const buf = []; const clean = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 400);
    const dt = () => { try { return S ? [S.year, S.month, S.tuan, S.buoi || 0, S.age].join('/') + (S.dead ? '/DEAD' : '') : '-' } catch (e) { return '-' } };
    const add = (k, t) => { t = clean(t); if (!t) return; buf.push({ w: Date.now(), d: dt(), k, t }) };
    const wrap = (n, fmt) => { try { const o = window[n]; if (typeof o !== 'function' || o.__nl) return false; const f = function () { try { add(n, fmt(arguments)) } catch (e) {} return o.apply(this, arguments) }; f.__nl = 1; window[n] = f; try { eval(n + '=f') } catch (e) {} return true } catch (e) { return false } };
    const J = a => [...a].map(x => typeof x === 'string' ? x : (x && typeof x === 'object' ? (x.title || x.t || '') + ' ' + (x.line || x.h || x.sub || x.text || '') : '')).join(' | ');
    const W = { log: a => a[0], newsAdd: a => '[' + (a[0] && (a[0].name || a[0].id) || a[0]) + '] ' + (a[1] || '') + ' ' + (a[2] || '') + (a[3] ? ' (toMe)' : ''),
      kitNotice: a => J(a), over: a => 'OVER ' + J([a[1], a[2]]), kg82Play: a => 'MG ' + a[0], mgPlayLv: a => 'MGL ' + a[0], resultShow: a => J(a), srvToast: a => J(a) };
    const done = {}; const tryWrap = () => { for (const n in W) if (!done[n] && wrap(n, W[n])) done[n] = 1 };
    const SEL = '#modal,.dlg,[role=dialog],#rtoast.on,.kne,.kscn,.kmov,#kpodov,.kpop,.kxcatch';
    const last = new WeakMap(); let lastAll = '';
    setInterval(() => {
      tryWrap();
      try {
        const vis = [...document.querySelectorAll(SEL)].filter(e => !e.hidden && e.getClientRects().length && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden');
        for (const e of vis) { if (vis.some(o => o !== e && o.contains(e))) continue; const t = clean(e.innerText).slice(0, 300); if (!t) continue; if (last.get(e) === t) continue; last.set(e, t);
          const id = e.id ? '#' + e.id : '.' + String(e.className || '').trim().split(/\s+/).slice(0, 2).join('.'); add('SHOW ' + id, t) }
      } catch (e) {}
      if (buf.length && window.__nlPush) { const b = buf.splice(0); window.__nlPush(b).catch(() => {}) }
    }, 250);
  };
  await p.addInitScript(PAGE).catch(() => {}); await p.evaluate(PAGE).catch(() => {});
};
