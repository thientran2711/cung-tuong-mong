/* E2-BACKLASH-PARITY test (law 1 two-way + law 4 one core): when the blood mixes, the accuser who failed pays the SAME backlash whoever accused
   (her or an NPC) and whoever the mother is (her or an NPC), on every road. Drives the real code of each road with the scene / punishment stubbed
   (they only record): her child accused by a foe (rtNgSet → rtNgWin: roads A foe-forced, B lệch sổ, D witness report all end there), an NPC child
   accused by an NPC on road A (rtNgNpcAuto) and road B (jkh khNgNpc), and an NPC child accused by her (PEND.rtNgNpc «Nghiệm ngay thẳng»).
   Two kinds of failure: CLEAN (honest bowl, innocent child) and OILED (the accuser's oil was in the bowl and the blood mixed anyway: her side =
   she countered the oil / «Tố ngược»; NPC side = the guilty mother's alum; her as accuser = the N16 #13 swap, through rtNgBack(S,…,true)).
   Records per case: the accuser's Sủng / Danh asked for, the oán written (direction + amount), the punish level, death sentence.
   BEFORE (run it on the base build) shows the split; AFTER must have 0 differences inside each kind.
   usage: node dev/test/backlash-parity.js <root with built index.html>   → BACKLASH PARITY PASS|FAIL */
require('./lib/bigpage');const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const ROOT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1000,height:755},reducedMotion:'reduce'});
 await ctx.route('http://ts.local/**',r=>{const u=decodeURIComponent(new URL(r.request().url()).pathname);const f=path.join(ROOT,u);
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});
  r.fulfill({status:200,contentType:/\.html$/.test(f)?'text/html; charset=utf-8':/\.json$/.test(f)?'application/json':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/^https?:\/\/(?!ts\.local)/,r=>/image|media|font/.test(r.request().resourceType())?r.abort():r.continue());
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await page.goto('http://ts.local/index.html',{waitUntil:'domcontentloaded',timeout:180000});await page.waitForFunction(()=>typeof start==='function'&&typeof monthTick==='function',null,{timeout:180000});await page.waitForTimeout(1500);
 const out=await page.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}start();try{Q.length=0}catch(e){}window.__bot=1;
  if(typeof cv2NgGet==="function")cv2NgGet=()=>null;/* LE-3: no NPC card plays (N16 jcardv2 accuser oiled bowl / Đổi bát are random roads of their own; this test reads the backlash rule) */const L=liveRivals(false);const M=L[0],F=L[1];if(!M||!F)return{err:"need 2 rivals"};
  const keep={apply,ap,punish,deathSentence,oanAdd,rtNgScene,rtAfter,rtNgOil,roll};const logs=[];const lg0=log;
  let C=null;/* the case being recorded: {acc, mom} */
  apply=function(o){if(C&&C.acc===S&&o&&(o.sung<0||o.danh<0)){C.sung+=o.sung||0;C.danh+=o.danh||0}return keep.apply.apply(this,arguments)};
  ap=function(p,o){if(C&&p===C.acc&&p!==S&&o){C.sung+=o.sung||0;C.danh+=o.danh||0}return keep.ap.apply(this,arguments)};
  oanAdd=function(x,y,n){if(C&&((x===C.mom&&y===C.acc)||(x===C.acc&&y===C.mom)))C.oan.push(`${x===C.mom?"mẹ→kẻ tố":"kẻ tố→mẹ"} ${n}`);return keep.oanAdd.apply(this,arguments)};
  punish=function(p,why,sev){if(typeof p==="string"){sev=why;why=p;p=S}if(C&&p===C.acc)C.pun.push(sev==null?1:sev);};
  deathSentence=function(p){if(typeof p==="string")p=S;if(C&&p===C.acc)C.death++;};
  rtNgScene=(ok,kn,cb)=>cb();rtAfter=()=>{};log=function(t){if(C)C.log.push(String(t).replace(/<[^>]+>/g,""));return lg0.apply(this,arguments)};
  const kid=(tf)=>({name:"Thử nhi",alive:true,age:2,tf:tf?"m1":null,tfOk:0});
  const rows=[];const sk=S.kids,mk=M.kids,mt=M.tamco;const s0={sung:S.sung,danh:S.danh},f0={sung:F.sung,danh:F.danh};
  const run=(road,side,kind,acc,mom,fn)=>{C={road,side,kind,acc,mom,sung:0,danh:0,oan:[],pun:[],death:0,log:[]};S.sung=s0.sung;S.danh=s0.danh;F.sung=f0.sung;F.danh=f0.danh;
   try{fn()}catch(e){C.err=String(e.message||e).slice(0,120)}finally{S.kids=sk;M.kids=mk;M.tamco=mt;rtNgOil=keep.rtNgOil;roll=keep.roll;if(S.rt)S.rt.ng=null}
   const r=C;C=null;rows.push({road,side,kind,sung:r.sung,danh:r.danh,oan:r.oan.join(",")||"—",pun:r.pun.join(",")||"—",death:r.death,err:r.err||"",log:r.log.slice(-2).join(" | ")})};
  const herKid=(tf)=>{const k=kid(tf);k.mom=S.id;S.kids=[k];return k};
  /* her child accused by the foe F: rtNgSet then the ceremony ends in rtNgWin (roads A / B / D share it) */
  run("A·B·D rtNgWin","NPC → ngươi","clean",F,S,()=>{const k=herKid(0);rtS();rtNgSet(k,F.id,false);rtNgWin(false)});
  run("A·B·D rtNgWin","NPC → ngươi","oiled",F,S,()=>{const k=herKid(0);rtS();rtNgSet(k,F.id,true);rtNgWin(false)});
  run("A·B·D Tố ngược","NPC → ngươi","oiled",F,S,()=>{const k=herKid(0);rtS();rtNgSet(k,F.id,true);rtNgWin(true)});
  /* an NPC child accused by the NPC F: road A (rtNgNpcAuto) and road B (khNgNpc); oiled = a guilty mother's alum beat the oil */
  run("A rtNgNpcAuto","NPC → NPC","clean",F,M,()=>{const k=kid(0);M.kids=[k];rtNgNpcAuto(M,k,F,false)});
  run("A rtNgNpcAuto","NPC → NPC","oiled",F,M,()=>{const k=kid(1);M.kids=[k];M.tamco=99;rtNgNpcAuto(M,k,F,true)});
  if(typeof khNgNpc==="function"){
   run("B khNgNpc","NPC → NPC","clean",F,M,()=>{const k=kid(0);M.kids=[k];rtNgOil=()=>false;khNgNpc(F,M,k)});
   run("B khNgNpc","NPC → NPC","oiled",F,M,()=>{const k=kid(1);M.kids=[k];M.tamco=99;rtNgOil=()=>true;khNgNpc(F,M,k)})}
  /* an NPC child accused by HER: PEND.rtNgNpc «Nghiệm ngay thẳng» (roads B lệch sổ card + C evidence card open this dialog) */
  run("B·C PEND.rtNgNpc","ngươi → NPC","clean",S,M,()=>{const k=kid(0);M.kids=[k];const d=PEND.rtNgNpc({v:M.id,k:k.name});const o=d.o.find(x=>/ngay thẳng/.test(x.n));o.go()});
  /* her oiled bowl that mixed anyway exists only through N16 #13 (the mother swaps it); its fin(sh,true) calls rtNgBack(S,…,true) */
  if(typeof rtNgBack==="function")run("#13 swap → rtNgBack","ngươi → NPC","oiled",S,M,()=>{rtNgBack(S,M,true)});
  for(const k in keep)window[k]=keep[k];apply=keep.apply;ap=keep.ap;punish=keep.punish;deathSentence=keep.deathSentence;oanAdd=keep.oanAdd;rtNgScene=keep.rtNgScene;rtAfter=keep.rtAfter;log=lg0;
  const sig=r=>`${r.sung}|${r.danh}|${r.oan.replace(/(kẻ tố|mẹ)→(kẻ tố|mẹ)/,"$1→$2")}|${r.pun}|${r.death}`;
  const split={};for(const kind of ["clean","oiled"]){const R=rows.filter(r=>r.kind===kind);split[kind]=new Set(R.map(sig)).size-1}
  return{rows,split,back:BAL.ngh&&BAL.ngh.back||null,hasBack:typeof rtNgBack==="function"}});
 if(out.err){console.log('BACKLASH PARITY FAIL',out.err);process.exit(1)}
 console.log('kind  | road                  | accuser → mother | Sủng | Danh | oán            | punish | death | line');
 for(const r of out.rows)console.log(`${r.kind.padEnd(5)} | ${r.road.padEnd(21)} | ${r.side.padEnd(16)} | ${String(r.sung).padStart(4)} | ${String(r.danh).padStart(4)} | ${r.oan.padEnd(14)} | ${r.pun.padEnd(6)} | ${r.death}     | ${r.err?'ERR '+r.err:r.log}`);
 const bad=out.rows.filter(r=>r.err).length;
 console.log(`cases ${out.rows.length} · differences inside a kind: clean ${out.split.clean} · oiled ${out.split.oiled} · errors ${bad} · page errors ${errs.length} · BAL.ngh.back ${JSON.stringify(out.back)}`);
 const ok=out.hasBack&&out.split.clean===0&&out.split.oiled===0&&!bad&&!errs.length;console.log(ok?'BACKLASH PARITY PASS':'BACKLASH PARITY FAIL');await b.close();process.exit(ok?0:1)})();
