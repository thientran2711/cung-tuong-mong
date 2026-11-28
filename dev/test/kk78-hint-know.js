/* kk78-hint-know (KK78; RV-195 note «pulse rows' kit hint reads «Được: Có thai +»», law 11 + 3 + 7): a KNOWING phrase of a «thành:» line
   («rõ Sức · rõ bệnh và có thai hay chưa», «biết …», «thấy mưu hại ngầm (nếu có)») tells what she will LEARN, not a stat that moves. The kit hint
   (jk2b kitHintPhrase) matched its words against the no-number stat labels («có thai» → «Có thai +», «bệnh / thuốc» → «Thân thể +», «chứng cứ»,
   «nghi / quở / giáng») and printed a gain that does not exist. Fix: a knowing phrase with no number is a story phrase (its own words).
   Scan: every «thành: …» / «được: …» piece in dev/build/j*.js (static), each run through kitHintPhrase in the page; a KNOWING piece that comes out
   as a stat mark (+ / −) = BAD. Also the real thái y pulse cards (illCards) through kitHint: no «Có thai +».
   usage: node dev/test/kk78-hint-know.js [root]   MUTATE=1: the knowing guard off (LIVE 06f1c98a form) → FAIL. */
const {chromium}=require('./lib/dlgs-off').pw('off');/* checks cards / screens: side-line dialogue scenes off (lib/dlgs-off.js) *//* KK79: + the real «Chọn mức» tier dialog (deck card «Bắt mạch, chữa bệnh», Fold + iPad, real taps, ILL, Bạc 0 · Sức 6 → vừa + nặng/Truyền locked) — see the block at the end */const fs=require('fs'),path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
const KNOW=/^(rõ|biết|thấy|hiểu|dò ra|đoán ra|nhận ra|tìm ra)\s|hay chưa|hay không/i;
const P=new Set();for(const f of fs.readdirSync(path.join(ROOT,'dev/build')).filter(f=>/^j.*\.js$/.test(f))){const s=fs.readFileSync(path.join(ROOT,'dev/build',f),'utf8');
 for(const m of s.matchAll(/(?:thành|được):\s*([^`"'<>]{3,240})/g)){const seg=m[1].split(/\s·\s(?:kèm|hỏng|tốn|nhưng|bại|mất):/)[0];for(const piece of seg.split(/\s·\s|,\s|;\s/)){const t=piece.replace(/\$\{[^}]*\}?/g,'').replace(/[:\s]+$/,'').trim();if(t&&KNOW.test(t)&&!/\d/.test(t))P.add(t)}}}
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000}});await serve(ctx,ROOT);const p=await ctx.newPage();
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof kitHintPhrase==='function'&&typeof kitHint==='function',null,{timeout:180000});
 const SV=path.join(ROOT,'dev/handover/fixtures/save-growth/y05-ncBtuc-035.json');if(fs.existsSync(SV)){await p.waitForFunction(()=>typeof deser==='function');await p.evaluate(d=>{SLOT=3;Q=[];quiet=true;deser(JSON.parse(d));quiet=false},fs.readFileSync(SV,'utf8'))}
 if(process.env.MUTATE)await p.evaluate(()=>{window.KIT_HINT_KNOW=/^\b$/});
 const R=await p.evaluate(L=>L.map(t=>{const out=[0,1,2].map(lv=>{try{const r=kitHintPhrase(t,1,"",lv);return r?r[lv]:null}catch(e){return 'ERR '+e}});return{t,out,bad:out.some(x=>x&&/[+−]$/.test(String(x).trim()))}}),[...P]);
 let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?"ok  ":"FAIL")+" "+m+(x!==undefined&&!c?" "+JSON.stringify(x).slice(0,400):""));return c};const rows=R.map(r=>{if(r.bad)bad++;return `| ${r.t.slice(0,60)} | ${String(r.out[1]).slice(0,60)} | ${r.bad?'BAD (stat mark)':'ok (own words)'} |`});
 /* the real pulse cards */
 const pulse=await p.evaluate(()=>{const xs=["self","pay"].map(k=>{try{return (window.illCards?illCards():[]).map(a=>a.n+' → '+[0,1,2].map(l=>kitHint({n:a.n,x:a.x},null,l).hint).join(" ‖ "))}catch(e){return['ERR '+e]}});return [...new Set(xs.flat())]});
 const pb=pulse.filter(h=>/Có thai [+−]|Thân thể [+−]/.test(h));bad+=pb.length;
 console.log('| knowing phrase | hint (lv1) | verdict |\n|---|---|---|\n'+rows.join('\n'));console.log('\npulse cards:',JSON.stringify(pulse));
 console.log(`${P.size} knowing phrases, ${R.filter(r=>r.bad).length} read as a stat; pulse cards with a made-up gain: ${pb.length}`);
 /* KK79 (RV-196 FAIL-1): the REAL tier dialog the player sees — Hành sự deck card «Bắt mạch, chữa bệnh» → «Chọn mức» (jone tierRows), real taps,
    Fold 755x1000 + iPad 1180x820: the visible Được row and the «Gợi ý» row of every tier never read a made-up gain («Có thai ±», «Thân thể ±», «Bạc +»),
    and a LOCKED tier (Bạc 0) shows its member's own price (Tốn has «Bạc», never «không») — law 3 + 4 + 11 */
 const DT=[];if(fs.existsSync(SV))/* KK81: on LIVE 51a310e2 (unit E, RV-195) the WELL door has ONE tier (the two pulse roads share «vừa», side by side) → no «Chọn mức» dialog; the dialog with a
    LOCKED tier is the ILL door (nhẹ · vừa · nặng cure roads; Bạc 0 → «Sang Thái y viện xin thuốc · vừa» and «Truyền thái y · nặng» locked) — the gate drives that one */
 for(const [W,H,dev] of [[755,1000,'Fold'],[1180,820,'iPad']]){const c2=await b.newContext({viewport:{width:W,height:H},hasTouch:true});await serve(c2,ROOT);const q=await c2.newPage();
  await q.goto(BASE,{waitUntil:'domcontentloaded',timeout:180000});await q.waitForFunction(()=>typeof deser==='function'&&typeof PEND==='object'&&typeof illCards==='function'&&typeof kitRingItem==='object',null,{timeout:180000});await q.waitForTimeout(1500);
  if(process.env.MUTATE)await q.evaluate(()=>{window.KIT_HINT_KNOW=/^\b$/;window.KIT_HINT_NEED=/^\b$/});
  await q.evaluate(d=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife').forEach(e=>e.remove());document.getElementById('title').hidden=true;SLOT=3;Q=[];quiet=true;deser(JSON.parse(d));quiet=false;S.ill={k:"lao",st:1,known:true};S.bac=0;S.suc=6;deck=illCards().concat(deck);Q.length=0;try{closeModal()}catch(e){}const M=document.getElementById('modal');if(M)M.hidden=true;render();document.querySelectorAll('#kload,#kroul,#kroulw,#klife').forEach(e=>e.remove())},fs.readFileSync(SV,'utf8'));
  await q.waitForTimeout(1500);await q.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}const M=document.getElementById('modal');if(M)M.hidden=true;render();document.querySelectorAll('#kload,#kroul,#kroulw,#klife').forEach(e=>e.remove())});await q.waitForTimeout(800);const tp=async f=>{const pt=await q.evaluate(f);if(pt){await q.touchscreen.tap(pt[0],pt[1]);await q.waitForTimeout(1500)}return pt};
  await tp(()=>{const e=[...document.querySelectorAll('nav.bar button, nav.bar [data-tab]')].find(x=>/Hành sự/.test(x.textContent));if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
  const fc=()=>{const all=[...document.querySelectorAll('button.card')].filter(e=>/Bắt mạch, chữa bệnh/.test(e.textContent)&&e.getClientRects().length);const e=all[all.length-1];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]};let cd=await tp(fc);if(!cd){await q.waitForTimeout(2000);await tp(()=>{const e=[...document.querySelectorAll('nav.bar button, nav.bar [data-tab]')].find(x=>/Hành sự/.test(x.textContent));if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});cd=await tp(fc)}

  if(!ok(!!cd,`${dev}: deck card «Bắt mạch, chữa bệnh» found + tapped`))continue;
  const D=await q.evaluate(()=>{const M=document.getElementById('modal');if(!M||M.hidden)return null;const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
   return [...M.querySelectorAll('.opt')].filter(o=>o.getClientRects().length).map(o=>{const row=k=>T([...o.querySelectorAll('.kr')].find(r=>new RegExp('^'+k,'i').test(T(r.querySelector('.krl')||r))));
    return{n:T(o).split(/T[Ốố]N/i)[0].slice(0,60),ton:row('Tốn').replace(/^Tốn/i,''),duoc:row('Được').replace(/^Được/i,''),hint:T(o.querySelector('.kr-hint')).replace(/^Gợi ý/,''),off:o.disabled||o.classList.contains('off')||o.getAttribute('aria-disabled')==='true'}}).filter(o=>/·\s*(nhẹ|vừa|nặng)/.test(o.n))});
  if(process.env.SHOT)await q.screenshot({path:`${process.env.SHOT}/hint-${dev}.png`});
  if(!ok(D&&D.length>=2,`${dev}: «Chọn mức» tier dialog open (${D&&D.length} tiers)`,D))continue;
  for(const o of D){const madeUp=/Có thai [+−]|Bạc \+|Sức \+/.test(o.duoc+' '+o.hint)||/bắt mạch/i.test(o.n)&&/Thân thể [+−]/.test(o.duoc+' '+o.hint);/* KK81: a cure road's «Thân thể +» is real; a pulse road's is made up; Bạc 0 · Sức 6 → no row gains the Bạc / Sức it costs */ok(!madeUp,`${dev} ${o.n}: Được / Gợi ý own words (no made-up gain)`,{duoc:o.duoc,hint:o.hint.slice(0,80)});
   if(o.off)ok(o.ton&&!/^\s*không\s*$/.test(o.ton)&&!/chưa làm được|Thiếu|cần\s*\d/i.test(o.ton+' '+o.duoc),`${dev} ${o.n}: locked tier shows its member's own price (Tốn ${o.ton})`);DT.push([dev,o.n,o.ton,o.duoc.slice(0,50),o.off?'locked':'open'])}
  await c2.close()}
 console.log('\n| device | tier row | Tốn | Được | |\n|---|---|---|---|---|\n'+DT.map(r=>'| '+r.join(' | ')+' |').join('\n'));
 await b.close();console.log(bad?`FAIL ${bad}`:'ALL OK');process.exit(bad?1:0)})();
