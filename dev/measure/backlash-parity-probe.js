/* E2-BACKLASH-PARITY probe: who loses what when the blood mixes (a failed accuser), per side, idle play, 20 lives × N months.
   Run once on the BEFORE build root and once on the AFTER build root (same seeds). Her own ceremony is answered «Bằng lòng nghiệm máu»
   (rtNgRun, the scene stubbed) so tests against her child resolve; her own demand (PEND.rtNgNpc «Nghiệm ngay thẳng») is tapped when the game
   offers her the card (rtNgNpcCards / jkh lệch sổ card) and, in mode «dem», also forced on a rival's untested child at BAL-free rate 1 in 12 a month.
   Every failed accusation is recorded around the real code (rtNgWin / rtNgNpcRes / the dialog's go): the accuser's REAL Sủng / Danh change,
   the mother's real oán change toward the accuser (and the accuser's toward the mother), the punishment that really fell (giáng / cấm túc / death).
   modes: idle · foe (one rival Xảo quyệt, thiện cảm −100 + oán 100 to every mother, her child aged 2 at start) · dem (idle + her forced demands)
          · road (idle life; each month the three backlash codes are fired once on a fresh innocent child aged 2 with a clean bowl, accusers picked at
            random among living rivals: an NPC accuses her child (rtNgSet → rtNgRun), an NPC accuses another NPC's child (rtNgNpcAuto), she accuses
            an NPC's child (PEND.rtNgNpc «Nghiệm ngay thẳng»); the child is taken out again after the test) = the same failure on every side
   usage: node dev/measure/backlash-parity-probe.js <root> <out.json> [seeds=20] [months=36] */
require('../test/lib/bigpage');const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=process.argv[2],OUT=process.argv[3],SEEDS=+process.argv[4]||20,MON=+process.argv[5]||36;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1000,height:755},reducedMotion:'reduce'});
 await ctx.route('http://ts.local/**',r=>{const u=decodeURIComponent(new URL(r.request().url()).pathname);const f=path.join(ROOT,u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});
  r.fulfill({status:200,contentType:/\.html$/.test(f)?'text/html; charset=utf-8':/\.json$/.test(f)?'application/json':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/^https?:\/\/(?!ts\.local)/,r=>/image|media|font/.test(r.request().resourceType())?r.abort():r.continue());
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await page.goto('http://ts.local/index.html',{waitUntil:'domcontentloaded',timeout:180000});await page.waitForFunction(()=>typeof start==='function'&&typeof monthTick==='function',null,{timeout:180000});await page.waitForTimeout(2000);
 const res={root:ROOT,modes:{}};
 for(const mode of (process.env.MODES||'idle,foe,dem,road').split(',')){const R=[];for(let s=1;s<=SEEDS;s++){R.push(await page.evaluate(([mode,seed,MON])=>{
  const mb=a=>function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const R0=Math.random;Math.random=mb(seed*7919+13);try{localStorage.clear()}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}start();try{Q.length=0}catch(e){}window.__bot=1;
  const ev=[];const oOf=(x,y)=>x===S?((S.ro||{})[y.id]||0):y===S?(x.oan||0):((x.ro||{})[y.id]||0);let W=null;
  const K={rtNgWin,rtNgNpcRes,punish,deathSentence,rtNgScene,rtAfter,traitsOf};
  const begin=(road,acc,mom)=>({road,acc,mom,side:(acc===S?"her":"NPC")+"→"+(mom===S?"her":"NPC"),s0:acc.sung||0,d0:acc.danh||0,om0:oOf(mom,acc),am0:oOf(acc,mom),rk0:rkOf(acc),pun:"",fail:0});
  const end=w=>{if(!w.fail)return;ev.push({road:w.road,side:w.side,sung:(w.acc.sung||0)-w.s0,danh:(w.acc.danh||0)-w.d0,oanMom:oOf(w.mom,w.acc)-w.om0,oanAcc:oOf(w.acc,w.mom)-w.am0,pun:w.pun||"none",giang:rkOf(w.acc)<w.rk0?1:0})};
  punish=function(p,why,sev){if(typeof p==="string"){sev=why;why=p;p=S}if(W&&p===W.acc&&/vu cáo/.test(why)){W.fail=1;W.pun=W.pun||("lv"+(sev==null?1:sev))}return K.punish.apply(this,arguments)};
  deathSentence=function(p,why){const q=typeof p==="string"?S:p;if(W&&q===W.acc){W.fail=1;W.pun="death"}if(q===S)return;/* keep her life going: the probe counts, it does not end the run */return K.deathSentence.apply(this,arguments)};
  rtNgWin=function(vach){const N=S.rt&&S.rt.ng;const v=N&&RV(N.acc);if(!v)return K.rtNgWin.apply(this,arguments);const w=begin("rtNgWin",v,S);W=w;try{return K.rtNgWin.apply(this,arguments)}finally{W=null;end(w)}};
  rtNgNpcRes=function(v,k,acc,oil){if(!acc||W)return K.rtNgNpcRes.apply(this,arguments);const w=begin("rtNgNpcRes",acc,v);W=w;try{return K.rtNgNpcRes.apply(this,arguments)}finally{W=null;end(w)}};
  rtNgScene=(ok,kn,cb)=>cb();rtAfter=()=>{};
  let F=null;if(mode==="foe"){traitsOf=function(p){const t=K.traitsOf.apply(this,arguments);return p&&p===F?t.concat(["Xảo quyệt"]):t}}
  const foeSet=()=>{const L=liveRivals(true);if(!F||!L.includes(F))F=L.find(v=>!v.queen&&!(v.kids||[]).some(k=>k.alive))||L[0];if(!F)return;
   F.rl=F.rl||{};F.ro=F.ro||{};for(const v of L)if(v!==F){F.rl[v.id]=BAL.linkRange.rl[0];F.ro[v.id]=100}F.rel=BAL.linkRange.rl[0];F.oan=100};
  if(mode==="foe"){S.kids=S.kids||[];S.kids.push({name:"Thử nhi",alive:true,age:2,sex:"m",tf:null,tfOk:0})}
  const demand=(v,k)=>{const d=PEND.rtNgNpc({v:v.id,k:k.name});const o=d&&d.o.find(x=>/ngay thẳng/.test(x.n));if(!o)return;const w=begin("PEND.rtNgNpc",S,v);W=w;try{o.go()}finally{W=null;end(w)}};
  const o={seed,months:0,her:0};
  for(let m=0;m<MON&&!S.dead;m++){if(mode==="foe")foeSet();
   try{monthTick()}catch(e){o.err=String(e).slice(0,120);break}
   try{const q=(Q||[]).find(x=>x&&x.pid==="rtNg");Q.length=0;if(S.rt&&S.rt.ng){S.rt.ng.held=1;rtNgRun(false)}}catch(e){o.err=String(e).slice(0,120)}
   try{const cards=(typeof rtNgNpcCards==="function"?rtNgNpcCards():[]);const c=cards[0];let v=null,k=null;
    if(c){const id=String(c.id||c.rtId||"").replace(/^ngn_/,"");v=RV(id)||liveRivals(true).find(x=>String(x.id)===id);k=v&&(v.kids||[]).find(x=>x.alive&&!x.tfOk&&(x.age||0)>=1)}
    if(!v&&mode==="dem"&&Math.random()<1/12){v=liveRivals(true).find(x=>(x.kids||[]).some(y=>y.alive&&!y.tfOk&&(y.age||0)>=1));k=v&&(v.kids||[]).find(y=>y.alive&&!y.tfOk&&(y.age||0)>=1)}
    if(v&&k){o.her++;demand(v,k)}}catch(e){o.err=String(e).slice(0,120)}
   if(mode==="road")try{const L=liveRivals(true).filter(v=>v.alive!==false&&!v.out);const pk=a=>a[Math.floor(Math.random()*a.length)];
    if(L.length>=2&&!S.dead&&!S.out){const kid=()=>({name:"Thử nhi "+m,alive:true,age:2,sex:"m",tf:null,tfOk:0});
     if(S.rt&&!S.rt.ng){const k=kid();S.kids.push(k);const F1=pk(L);rtNgSet(k,F1.id,false);Q.length=0;if(S.rt.ng){S.rt.ng.held=1;rtNgRun(false)}S.kids=S.kids.filter(x=>x!==k)}
     const M1=pk(L),F2=pk(L.filter(v=>v!==M1)),k2=kid();M1.kids=(M1.kids||[]).concat([k2]);rtNgNpcAuto(M1,k2,F2,false);M1.kids=M1.kids.filter(x=>x!==k2);
     const M2=pk(L),k3=kid();M2.kids=(M2.kids||[]).concat([k3]);o.her++;demand(M2,k3);M2.kids=M2.kids.filter(x=>x!==k3)}}catch(e){o.err=String(e).slice(0,120)}
   try{Q.length=0}catch(e){}o.months=m+1}
  for(const k in K)window[k]=K[k];rtNgWin=K.rtNgWin;rtNgNpcRes=K.rtNgNpcRes;punish=K.punish;deathSentence=K.deathSentence;rtNgScene=K.rtNgScene;rtAfter=K.rtAfter;traitsOf=K.traitsOf;Math.random=R0;
  o.ev=ev;return o},[mode,s,MON]))}
  res.modes[mode]=R;const E=R.flatMap(r=>r.ev);const sides=[...new Set(E.map(e=>e.side))];
  console.log(`${mode}: lives ${R.length} · months ${R.reduce((a,r)=>a+r.months,0)} · her demands tapped ${R.reduce((a,r)=>a+r.her,0)} · failed accusations ${E.length} · errs ${R.filter(r=>r.err).length}`);
  for(const sd of sides){const X=E.filter(e=>e.side===sd);const av=k=>(X.reduce((a,e)=>a+e[k],0)/X.length).toFixed(1);const pc={};for(const e of X)pc[e.pun]=(pc[e.pun]||0)+1;
   console.log(`  ${sd.padEnd(10)} n ${String(X.length).padStart(3)} · avg Sủng ${av('sung')} · Danh ${av('danh')} · mother→accuser oán ${av('oanMom')} · accuser→mother oán ${av('oanAcc')} · punish ${JSON.stringify(pc)} · giáng ${X.filter(e=>e.giang).length}`)}}
 res.errs=errs;fs.writeFileSync(OUT,JSON.stringify(res,null,1));console.log('page errors',errs.length);await b.close()})();
