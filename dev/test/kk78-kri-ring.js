/* kk78-kri-ring (KK78; FOREMAN E K-KRI-RING-BIEU «Biếu quà làm lành» ring mode: «Biếu» covered by .kscn-veil, no gift, same items each visit; law 11).
   Finding: in ring mode the grid dialog is HIDDEN (#modal.kri-hide) — its .kipgo is not a button a person can see; the robots tapped its rect and hit the veil.
   The person's way = tap the bright front piece → the ring's own «Biếu» (kri-main) → the result in place. This gate drives that way with REAL touch taps on
   Fold 755x1000 + iPad 1180x820, a 40-piece ring (fixture save-growth y05, the receiver with ≥ 4 pieces), outcome forced BẠI (Math.random .999) and THÀNH
   (.5), and checks: (1) the front piece and «Biếu» are topmost at their centres (not covered); (2) «Biếu» runs the gift (a result seal in the ring, Q no
   longer the picker loop); (3) K-KRI-TGT: every «Người ấy» item of the act result card (kaLastResult tgt rows) is in the ring's result, and the ring
   has no second «→ ta: thiện cảm» line for that person.  usage: node dev/test/kk78-kri-ring.js [root]   MUTATE=1: ring rows without the card's
   «Người ấy» (LIVE 06f1c98a form) → FAIL.  Needs dev/handover/fixtures/save-growth/y05-ncBtuc-035.json (handover branch; copy, never commit). */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
const SV=path.join(ROOT,'dev/handover/fixtures/save-growth/y05-ncBtuc-035.json');
let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,400):''));return c};const T=[];
const ctr=(p,sel,re)=>p.evaluate(([s,r])=>{const e=[...document.querySelectorAll(s)].find(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&(!r||new RegExp(r).test(e.textContent.trim())));if(!e)return null;const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,t=document.elementFromPoint(x,y);return{x,y,top:!!t&&(t===e||e.contains(t)),hit:t?t.className:null}},[sel,re||'']);
(async()=>{if(!fs.existsSync(SV)){console.log('no fixture',SV);process.exit(2)}const b=await chromium.launch();
 for(const [W,H,dev] of [[755,1000,'Fold'],[1180,820,'iPad']])for(const rnd of ['.999','.5']){
  const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true});await serve(ctx,ROOT);const p=await ctx.newPage();const pe=[];p.on('pageerror',e=>pe.push(String(e)));
  await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof PEND==='object'&&typeof kitRingItem==='object',null,{timeout:180000});await p.waitForTimeout(1500);
  await p.evaluate(d=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife').forEach(e=>e.remove());document.getElementById('title').hidden=true;SLOT=3;Q=[];quiet=true;deser(JSON.parse(d));quiet=false;try{Q.length=0;closeModal()}catch(e){}render()},fs.readFileSync(SV,'utf8'));
  await p.waitForTimeout(1500);if(process.env.MUTATE)await p.evaluate(()=>{window.kriTgtRows=r=>r});
  const o=await p.evaluate(()=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife').forEach(e=>e.remove());let V=null,d=null;for(const x of rivals.filter(x=>x.alive!==false&&!x.out)){const t=mkP('tsgiftpick',{v:x.id,k:'it'});if(t&&t.o.length>=4){V=x;d=t;break}}if(!d)return null;
   window.__V=V;Q.length=0;try{closeModal()}catch(e){}tsDil(d,'Biếu quà làm lành');showModal();return{n:d.o.length-1,v:V.name}});
  await p.waitForTimeout(2000);const tag=`${dev} ${rnd==='.999'?'BẠI':'THÀNH'}`;
  if(!ok(!!o,`${tag}: a receiver with ≥ 4 pieces`)){await ctx.close();continue}
  const ring=await p.evaluate(()=>({ring:!!document.querySelector('.kscn.kri'),hide:document.getElementById('modal').classList.contains('kri-hide'),tiles:document.querySelectorAll('.kri .kri-t').length}));
  ok(ring.ring&&ring.hide,`${tag}: ${o.n} pieces → RING mode (grid dialog hidden, its kipgo is no target)`,ring);
  const fr=await ctr(p,'.kri-t.kri-front');ok(fr&&fr.top,`${tag}: front piece topmost`,fr);if(!fr){await ctx.close();continue}
  await p.touchscreen.tap(fr.x,fr.y);await p.waitForTimeout(1500);
  const bz=await ctr(p,'.kri button.kri-main','^Biếu');ok(bz&&bz.top,`${tag}: ring «Biếu» shown + topmost (not under .kscn-veil)`,bz);if(!bz){await ctx.close();continue}
  await p.evaluate(r=>{Math.random=()=>+r},rnd);await p.touchscreen.tap(bz.x,bz.y);await p.waitForTimeout(2500);
  const R=await p.evaluate(who=>{const res=document.querySelector('.kri .kri-res');const t=res?res.innerText.replace(/\s+/g,' '):'';const K=window.kaLastResult;
   const tg=K&&Array.isArray(K.rows)?K.rows.filter(x=>x.k==='tgt').flatMap(x=>x.items.map(v=>String(v).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim())):[];
   return{seal:res?(res.querySelector('.seal')||{}).textContent:null,text:t.slice(0,300),tg,miss:tg.filter(v=>!t.includes(v)),dup:(t.match(/→ ta: thiện cảm/g)||[]).length&&tg.length?1:0,q0:Q[0]&&Q[0].pid||null}},o.v);
  ok(!!R.seal,`${tag}: «Biếu» ran — ring result seal ${R.seal}`,R.text);
  ok(R.tg.length>0&&!R.miss.length&&!R.dup,`${tag}: ring result = act card «Người ấy» (${R.tg.length} row)`,{miss:R.miss,dup:R.dup});
  T.push([dev,tag.split(' ')[1],o.n,R.seal,R.tg.join(' / ').slice(0,80),R.miss.length?'MISSING':'same']);
  if(process.env.SHOT)await p.screenshot({path:`${process.env.SHOT}/kri-${dev}-${rnd}.png`});
  ok(!pe.length,`${tag}: no page error`,pe.slice(0,2));await ctx.close()}
 await b.close();console.log('\n| device | outcome | pieces | seal | act card «Người ấy» | ring |\n|---|---|---|---|---|---|\n'+T.map(r=>'| '+r.join(' | ')+' |').join('\n'));
 console.log(bad?`FAIL ${bad}`:'ALL OK');process.exit(bad?1:0)})();
