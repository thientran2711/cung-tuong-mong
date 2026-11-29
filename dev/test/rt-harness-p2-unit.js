/* rt-harness-p2-unit.js — F-HARNESS-P2 unit tests (29/11), TEST-ONLY. Run: node dev/test/rt-harness-p2-unit.js   (add  --mutants  to also break each fix and see it FAIL)
   (1) MAP PAN: a pin under the right panel (outside mapFreeRect) is tapped by a REAL finger drag (touch) / real wheel (pointer iPad) + a real tap — never a JS click.
   (2) WARDROBE SEASON: the robot's wear picker prefers pieces valid for the current season per the game's own data (dcYSeasons/dcSeason stubs here), page probe + list filter. */
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const HERE = __dirname;
const MUT = process.env.RT_P2_MUT || '';           // '' | 'nopan' | 'noseason' | 'okalways'
const RTP = process.env.RT_P2_RT || path.join(HERE, 'realtap.js'), WEARP = process.env.RT_P2_WEAR || path.join(HERE, 'lib', 'rt-wear.js');
const RT = require(RTP), WEAR = require(WEARP);
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m) } else console.log('ok  ', m) };

const MAP_HTML = `<!doctype html><meta name=viewport content="width=device-width"><style>body{margin:0}
 .mapsc{position:absolute;left:0;top:0;width:1180px;height:820px;overflow:auto}.mapw{position:relative;width:2400px;height:1600px;background:#cde}
 #kshR{position:fixed;right:0;top:0;width:300px;height:820px;background:#ccc;z-index:5}.mspot{position:absolute;width:80px;height:40px}</style>
 <div class="mapsc"><div style="padding-right:320px;width:max-content"><div class="mapw">
  <button class="mspot" id="a" style="left:300px;top:300px">A</button><button class="mspot" id="b" style="left:1500px;top:900px">Phật đường</button>
  <button class="mspot" id="c" style="left:2200px;top:1400px">C</button></div></div><div id="kshR"><span class="k3l">panel</span></div>
 <script>window.hits=[];document.querySelectorAll('.mspot').forEach(b=>b.addEventListener('click',()=>hits.push(b.id)));
 /* the game's own free-rect rule: scroller box minus the right panel */
 function mapFreeRect(sc){const s=sc.getBoundingClientRect(),R=document.getElementById('kshR').getBoundingClientRect();return{l:s.left,t:s.top,r:Math.min(s.right,R.left-6),b:s.bottom}}</script>`;

async function mapCase(dev) {
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: dev !== 'ipad', isMobile: dev !== 'ipad' });
  const page = await ctx.newPage(); await page.setContent(MAP_HTML);
  const logs = []; const rt = RT.make(page, { dev, touch: dev !== 'ipad', log: d => logs.push(d) });
  // pin b starts at x=1500 (content) → screen 1500 > viewport: not hit-able in the fit view, and the right panel covers x>880 anyway
  const before = await page.evaluate(() => { const r = document.getElementById('b').getBoundingClientRect(); const t = document.elementFromPoint(Math.min(1170, r.left + 40), r.top + 20); return { x: r.left, cover: t && t.id } });
  const r1 = await rt.tap('#b', { screen: 'map', label: 'Phật đường' });
  const hits = await page.evaluate(() => window.hits.slice());
  const f = await page.evaluate(() => { const sc = document.querySelector('.mapsc'), b = document.getElementById('b').getBoundingClientRect(), g = mapFreeRect(sc); return { inside: (b.left + b.width / 2) < g.r && (b.left + b.width / 2) > g.l, sl: sc.scrollLeft } });
  ok(before.x > 880, `[${dev}] pin starts outside the free rect (x=${Math.round(before.x)})`);
  ok(r1 === true && hits.join() === 'b', `[${dev}] pin tapped by a real tap after the pan (tap=${r1}, hits=${hits})`);
  ok(f.inside && f.sl > 0, `[${dev}] map panned so the pin is inside the free rect (scrollLeft ${f.sl})`);
  ok(!logs.some(d => d.k === 'DEAD BUTTON'), `[${dev}] no DEAD BUTTON logged`);
  ok(rt.stats().pans >= 1 && logs.some(d => d.k === 'mappan'), `[${dev}] pan recorded (stats.pans=${rt.stats().pans})`);
  // far corner pin c needs several steps
  const r2 = await rt.tap('#c', { screen: 'map', label: 'C' }); const h2 = await page.evaluate(() => window.hits.slice());
  ok(r2 === true && h2.join() === 'b,c', `[${dev}] far pin reached by several drags (hits=${h2})`);
  // a pin already inside is not panned
  await page.evaluate(() => { const sc = document.querySelector('.mapsc'); sc.scrollLeft = 0; sc.scrollTop = 0 }); const p0 = rt.stats().pans;
  await rt.tap('#a', { screen: 'map', label: 'A' }); ok(rt.stats().pans === p0, `[${dev}] a pin already inside the free rect is tapped without panning`);
  await br.close();
}

const WEAR_HTML = `<!doctype html><button id=w0 data-wd="wear" data-ix="0">Mặc</button><button id=w1 data-wd="wear" data-ix="1">Mặc</button><button id=w2 data-wd="wear" data-ix="2">Mặc</button>
 <button id=t0 data-kidpick="wear" data-kid="ha2" data-kix="3">tile</button><button id=tr data-wd="wear" data-ix="4">Cài</button>
 <script>window.S={inv:[{k:'ha1'},{k:'thu1'},{k:'ha2'},{k:'x'},{k:'tram1'}]};window.WD_ITEMS={ha1:{sl:'y'},thu1:{sl:'y'},ha2:{sl:'y'},tram1:{sl:'tram'}};
 const YS={ha1:[1],ha2:[1],thu1:[3,2]};window.dcSeason=()=>3;window.dcYSeasons=k=>YS[k]||[];window.dcOffSeason=p=>!(window.__wornOK);</script>`;
async function wearCase() {
  const br = await chromium.launch(); const page = await br.newPage();
  await page.addInitScript(WEAR.INIT_SRC); await page.setContent(WEAR_HTML); await page.evaluate(WEAR.INIT_SRC);
  const rows = await page.evaluate(() => [...document.querySelectorAll('button')].map(e => ({ id: e.id, wr: window.__rtWear(e) })));
  const by = Object.fromEntries(rows.map(r => [r.id, r.wr]));
  ok(by.w0 && by.w0.y && by.w0.ok === false, 'page probe: Hạ-only piece is NOT valid in Thu (read from dcYSeasons/dcSeason)');
  ok(by.w1 && by.w1.y && by.w1.ok === true, 'page probe: Thu-valid piece is valid');
  ok(by.t0 && by.t0.y && by.t0.ok === false, 'page probe: kit-picker tile (data-kidpick) is read too');
  ok(by.tr && by.tr.y === false, 'page probe: a non-Y-phục slot (trâm) is left alone');
  ok(by.w3 === undefined && rows.find(r => r.id === 'w2').wr.ok === false, 'page probe: second Hạ piece also off-season');
  ok(by.w0.off === true, 'page probe: off-season worn piece flagged (dcOffSeason)');
  const list = rows.map(r => ({ t: r.id, wr: r.wr }));
  const P = WEAR.preferSeason(list);
  ok(P.every(x => !(x.wr && x.wr.y && !x.wr.ok)), 'preferSeason: no Hạ-only wear button is offered while a valid one exists');
  ok(P.length === 1 && P[0].t === 'w1', `preferSeason: off-season worn → ONLY the valid «Mặc» is offered (${P.map(x => x.t)})`);
  // worn piece already valid: bad ones dropped, valid + other slots stay
  const list2 = rows.map(r => ({ t: r.id, wr: r.wr && r.wr.y ? { ...r.wr, off: false } : r.wr })), P2 = WEAR.preferSeason(list2);
  ok(P2.some(x => x.t === 'w1') && P2.some(x => x.t === 'tr') && !P2.some(x => x.t === 'w0' || x.t === 'w2' || x.t === 't0'), 'preferSeason: worn valid → off-season wear dropped, valid + trâm stay');
  // nothing valid owned → untouched (never starve the picker)
  const list3 = list.filter(x => x.t !== 'w1'), P3 = WEAR.preferSeason(list3); ok(P3.length === list3.length, 'preferSeason: no valid piece owned → list untouched');
  ok(WEAR.preferSeason([{ t: 'q' }]).length === 1, 'preferSeason: rows without .wr untouched');
  await br.close();
}

const HAND_HTML = (mode) => `<!doctype html><style>button{display:block;width:200px;height:50px;margin:6px}</style><div id=modal><div class="dlg"><div class="opts khand"><button class="ka kopt" id=card>Chọn</button>
 </div><div class="khconf" hidden><button class="khok" id=ok>✓</button></div></div></div><div class="kfocroot" id=root></div>
 <script>window.log=[];const c=document.getElementById('card'),cf=document.querySelector('.khconf');c.onclick=()=>{cf.hidden=false};
 document.getElementById('ok').onclick=()=>{if('${mode}'==='intro')cf.hidden=true;window.log.push('ok');if('${mode}'==='intro')setTimeout(()=>{const d=document.createElement('div');d.className='kgr kfoc-intro';d.innerHTML='<button class="kfoc-introgo" style="width:200px;height:50px">Sẵn sàng</button>';document.getElementById('root').appendChild(d);d.querySelector('button').onclick=()=>{d.remove();window.log.push('go')}},700)}</script>`;
async function introCase() {
  for (const mode of ['intro', 'miss']) {
    const br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: 800, height: 600 } }); const page = await ctx.newPage(); await page.setContent(HAND_HTML(mode));
    const logs = []; const rt = RT.make(page, { dev: 'ipad', touch: false, log: d => logs.push(d) });
    const r = await rt.choose('#card', { screen: 'hand', label: 'Chọn' }); const L = await page.evaluate(() => window.log.slice());
    if (mode === 'intro') { ok(r === true && L.join() === 'ok,go', `intro after ✓: «Sẵn sàng» tapped by a real tap (${L})`); ok(logs.some(d => d.k === 'intro' && d.tapped), 'intro after ✓ logged') }
    else { ok(logs.some(d => d.k === 'chooseMiss' && d.dump && 'Q' in d.dump && 'modal' in d.dump), 'nothing after ✓ (no intro): chooseMiss dump with Q / DF.play / intro / modal') }
    await br.close();
  }
}

(async () => {
  if (!process.argv.includes('--mutants') || MUT) {
    await mapCase('fold'); await mapCase('ipad'); await wearCase(); await introCase();
    console.log(fail ? `RESULT FAIL (${fail})` : 'RESULT PASS'); process.exit(fail ? 1 : 0);
  }
  /* MUTATE: break each fix in a temp copy → this test must FAIL */
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p2mut-')); fs.mkdirSync(path.join(tmp, 'lib'));
  const rt0 = fs.readFileSync(path.join(HERE, 'realtap.js'), 'utf8'), wr0 = fs.readFileSync(path.join(HERE, 'lib', 'rt-wear.js'), 'utf8');
  const mk = (name, rtSrc, wrSrc) => { fs.writeFileSync(path.join(tmp, name + '-realtap.js'), rtSrc); fs.writeFileSync(path.join(tmp, name + '-wear.js'), wrSrc) };
  const must = (src, a, b) => { if (!src.includes(a)) throw new Error('mutation anchor missing: ' + a); return src.replace(a, b) };
  mk('nopan', must(rt0, "await panPin(h, info);\n    let p = await h.evaluate(PROBE)", ";\n    let p = await h.evaluate(PROBE)"), wr0);
  mk('nointro', must(rt0, "      if (intro) { const ok = await tap(", "      if (false) { const ok = await tap("), wr0);
  mk('noseason', rt0, must(wr0, "const okW = wears.filter(x => x.wr.ok);", "const okW = [];"));
  mk('okalways', rt0, must(wr0, "dcYSeasons(k).includes(dcSeason()) : true;", "true : true;"));
  let bad = 0;
  for (const m of ['nopan', 'nointro', 'noseason', 'okalways']) {
    const r = cp.spawnSync(process.execPath, [__filename], { env: { ...process.env, RT_P2_MUT: m, RT_P2_RT: path.join(tmp, m + '-realtap.js'), RT_P2_WEAR: path.join(tmp, m + '-wear.js') }, encoding: 'utf8' });
    const failed = r.status !== 0; console.log(`MUTANT ${m}: ${failed ? 'caught (test FAILS)' : 'NOT CAUGHT'}`); if (!failed) bad++;
  }
  // the mutated realtap lives in tmp: its require('path') still works; PROBE etc. are self-contained
  console.log(bad ? `MUTANTS: ${bad} NOT CAUGHT` : 'MUTANTS: all caught'); process.exit(bad ? 1 : 0);
})();
