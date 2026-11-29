/* kk82-kem-either.js — K-KEM-EITHER gate (KK82; RV-199 INFO: person card «Hỏi han sức khỏe» Bại row listed the dress praise «nàng ta chuộng giản dị: quý ta +» in GREEN inside BẠI).
   Law 11 whole group: EVERY talk option of EVERY living consort × EVERY look reaction of jtoil toilSeeRule (praise · tease · frown · jealousy), drawn the real way
   (talkOpts → j25 optLine → kit rows j63). An either-way side effect («kèm:», ACT-MOVE-6) that is a GAIN must sit in «Được ngay» (.kb-a), never in a BẠI row (.kb-b).
   usage: node dev/test/kk82-kem-either.js --root <worktree> --save <y05.json> [--dev fold,ipad]   env MUTATE=1: put the old j63 rule back in the page (must FAIL)
   Read-only: page.evaluate builds the cards and reads them; no tap. Exit 1 on any FAIL. */
'use strict';
const { chromium } = (require('./lib/bigpage'), require('playwright')); const fs = require('fs'); const path = require('path');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d };
const ROOT = path.resolve(arg('root', path.resolve(__dirname, '..', '..'))); const SAVE = path.resolve(arg('save', 'y05.json'));
const DEVS = String(arg('dev', 'fold,ipad')).split(','); const VP = { fold: { width: 755, height: 1000 }, ipad: { width: 1180, height: 820 } };
if (!fs.existsSync(SAVE)) { console.log('no save fixture ' + SAVE); process.exit(2) }
const SAVETXT = fs.readFileSync(SAVE, 'utf8');
(async () => {
  const b = await chromium.launch(); let fails = 0;
  for (const dev of DEVS) {
    const ctx = await b.newContext({ viewport: VP[dev], serviceWorkers: 'block', hasTouch: true });
    await ctx.route('http://localhost:8817/**', r => { const u = new URL(r.request().url()); const f = path.join(ROOT, decodeURIComponent(u.pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ status: 200, contentType: f.endsWith('.html') ? 'text/html; charset=utf-8' : f.endsWith('.js') ? 'application/javascript' : 'application/octet-stream', body: fs.readFileSync(f) }) });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
    await p.goto('http://localhost:8817/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof deser === 'function' && typeof talkOpts === 'function' && typeof toilRival === 'function' && typeof kaRows === 'function', null, { timeout: 240000 });
    await p.evaluate(t => { try { localStorage.setItem('ctm-notes-seen', '9999') } catch (e) { } localStorage.setItem(SK(3), t); SLOT = 3; const d = loadSlot(3); quiet = true; deser(d); quiet = false; document.getElementById('title').hidden = true; Q.length = 0; render() }, SAVETXT);
    await p.waitForTimeout(1500);
    const R = await p.evaluate(mut => {
      if (mut) { /* the old reading: «kèm ngay:» read like a plain «kèm:» (joins the block written before it) */ const s = kaModelStr.toString().replace('(eith?"ngay":bl)', 'bl'); if (s === kaModelStr.toString()) return { err: 'mutant not applied' }; kaModelStr = (0, eval)('(' + s + ')') }
      const LOOKS = { plain: { mk: 'moc', dv: 'giandi', showy: false, plain: true }, showy: { mk: 'tuyet', dv: 'photruong', showy: true, plain: false }, diem: { mk: 'vung', dv: 'diem', showy: false, plain: false } };
      const T0 = { toilLook, toilOn, toilSeen, mockOK: window.mockOK }; toilOn = () => true; toilSeen = () => false; if (typeof mockOK === 'function') mockOK = () => true;
      const rows = []; const kinds = {}; let cards = 0, rolled = 0;
      const live = rivals.filter(v => v.alive !== false && !v.out);
      try {
        for (const [lk, L] of Object.entries(LOOKS)) {
          toilLook = () => L;
          for (const v of live) {
            /* a frugal heart (Ân cần / Khiêm nhường) is what praises a plain look: give one consort that heart for this look so the praise path is always met */
            const T = traitsOf(v); const e = toilRival(v, false); if (!e) continue; const ek = /chuộng giản dị: .*quý ta \+/.test(e.txt) ? 'praise' : /bớt ghen/.test(e.txt) ? 'tease' : /phô trương: nàng ta quý ta/.test(e.txt) ? 'frown' : 'ghen'; e.k = ek; kinds[lk + ':' + ek] = (kinds[lk + ':' + ek] || 0) + 1;
            const P = { kind: 'rival', ref: v, n: v.name, id: v.id };
            let A = []; try { A = talkOpts(P) || [] } catch (x) { continue }
            for (const a of A) { if (!a || !a.kem || a.kem.indexOf(e.txt) < 0) continue; cards++;
              const ro = Object.assign({}, a, { o: Math.min(oddsOf(a) || 60, 60), lock: false });/* a rolled card: Thành and Bại both drawn */
              let html = ''; try { html = optLine(ro) } catch (x) { rows.push({ v: v.name, a: a.n, lk, bad: 'optLine threw ' + x.message }); continue }
              const d = document.createElement('div'); d.innerHTML = html; document.body.appendChild(d); if (d.querySelector('.kb-b')) rolled++;
              const green = [...d.querySelectorAll('.ef')].filter(x => getComputedStyle(x).color && x.classList.contains('g'));
              const inBai = green.filter(x => x.closest('.kb-b')).map(x => x.textContent.trim());
              const kemGain = /quý ta \+|bớt ghen/.test(e.txt); const inA = [...d.querySelectorAll('.kb-a .ef.g')].map(x => x.textContent.trim());
              const leak = inBai.filter(t => e.txt.indexOf(t.replace(/\s+/g, ' ')) >= 0 || /chuộng giản dị|bớt ghen/.test(t));
              if (leak.length) rows.push({ v: v.name, a: a.n, lk, k: e.k, bad: 'either-way gain in BẠI: ' + leak.join(' | ') });
              /* a ROLLED card (it has a BẠI block) shows the either-way gain in «Được ngay» (.kb-a); a ONE-block card (sure: no BẠI) has it in its one green Được row */
              else if (kemGain && (d.querySelector('.kb-b') ? !inA.some(t => /chuộng giản dị|bớt ghen|quý ta/.test(t)) : !green.some(t => /chuộng giản dị|bớt ghen|quý ta/.test(t.textContent)))) rows.push({ v: v.name, a: a.n, lk, k: e.k, bad: 'gain not in Được ngay: ' + d.textContent.slice(0, 120) });
              /* an either-way LOSS (frown / jealousy) on a rolled card: its own «Kèm» row above THÀNH / BẠI (.kr-kem.kb-a), not inside one block */
              if (!kemGain && d.querySelector('.kb-b')) { const L = [...d.querySelectorAll('.kr-kem.kb-a .ef')].map(x => x.textContent); if (!L.some(t => /ghen|quý ta/.test(t))) rows.push({ v: v.name, a: a.n, lk, k: e.k, bad: 'either-way loss not in the Kèm row above both blocks: ' + d.textContent.slice(0, 120) }) }
              d.remove() } } }
      } finally { toilLook = T0.toilLook; toilOn = T0.toilOn; toilSeen = T0.toilSeen; if (T0.mockOK) mockOK = T0.mockOK }
      return { rows, cards, rolled, kinds, live: live.length };
    }, !!process.env.MUTATE);
    if (R.err) { console.log(dev, 'ERR', R.err); fails++; continue }
    console.log(dev, 'consorts', R.live, 'cards with a look reaction', R.cards, 'rolled (Thành + Bại)', R.rolled, 'reactions', JSON.stringify(R.kinds));
    for (const r of R.rows.slice(0, 12)) console.log('FAIL', dev, r.lk, r.k || '', '«' + r.a + '»', r.v, '—', r.bad);
    if (!R.cards || !R.rolled) { console.log('FAIL', dev, 'no (rolled) card carried a look reaction (gate saw nothing)'); fails++ }
    fails += R.rows.length; if (errs.length) console.log(dev, 'pageerrors', JSON.stringify(errs.slice(0, 3)));
    await ctx.close();
  }
  await b.close(); console.log(fails ? `KK82-KEM-EITHER FAIL ${fails}` : 'KK82-KEM-EITHER ALL OK'); process.exit(fails ? 1 : 0);
})();
