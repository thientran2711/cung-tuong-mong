/* E-TIER-B13 batch 3 gate (law 2: a look-alike way with the same story result folds into its sibling): in the built game
   (1) each folded road hồi has one way fewer, an old-way map om3 and no two ways left with the same result;
   (2) a folded way with its own odds (BAL oa) is her best fit on ONE general button: the odds = the better of the two, and the result line always
       names the method used (owner 27/11 ~01:00Z / ~01:03Z; RV3 fix 1); folds with different Tốn / Mất or a real choice are KEEP again (RV3 fix 2);
   (3) an old save (S.rcT 1 or none) holding a bạc pledge / a helper refusal on a removed way maps it to the merged sibling (rdcOm), S.rcT → 2.
   usage: node dev/test/tier-b13-b3.js */
const {chromium}=require('playwright');const D=require('./lib/device');const path=require('path');const ROOT=path.resolve(__dirname,'../..');
const F=[['tt_oan_11','c2','011',3],['tt_tranh_9','s1','001',3],['dtq_bien_11','c3','010',3],
 ['nc_vuong_7','s1','010',3],['bd_hoang_7','s1','010',3],['ch_benh_10','c3','001',3]];
/* RV3 fix 1/2 (28/11): folds whose Tốn / Mất differ, or whose hồi asks her to choose, are KEEP / KEEP-CHOICE again: every way back, no om3, no alt */
const K=[['nc_tuc_11','x1',3],['nc_tuc_11','x2',3],['bd_tuc_11','x1',3],['bd_tuc_11','x2',3],['bd_san_11','c1',3],['td_song_9','x1',3],['thd_tho_11','x1',3]];
let fail=0;const ok=(c,m,x)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m+(x!==undefined&&!c?' '+JSON.stringify(x).slice(0,600):''))};
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch();const ctx=await D.newDeviceContext(b,'fold',{deviceScaleFactor:1});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/\.(webp|png|jpe?g|mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>typeof start==='function'&&document.getElementById('title')&&window.__ctmBuilt===1,null,{timeout:120000});
 const R=await g.evaluate(F=>F.map(([id,bk,om,n0])=>{const a=ARC67[id],B=a&&a.B&&a.B[bk];if(!B)return{id,bk,err:'no beat'};
  return{id,bk,n:B.o.length,n0,om:B.om3,want:om,alt:B.o.filter(o=>o.alt).map(o=>o.alt.n),names:B.o.map(o=>typeof o.n==='string'?o.n:'fn')}}),F);
 const RK=await g.evaluate(K=>K.map(([id,bk,n0])=>{const B=ARC67[id]&&ARC67[id].B&&ARC67[id].B[bk];if(!B)return{id,bk,err:'no beat'};return{id,bk,n:B.o.length,n0,om:B.om3||null,alt:B.o.filter(o=>o.alt).length}}),K);
 for(const r of RK)ok(!r.err&&r.n===r.n0&&!r.om&&!r.alt,`KEEP ${r.id}:${r.bk}: ${r.n} ways (all back), no om3, no folded method`,r);
 /* RV3 fix 2: a fold keeps ways with the same Tốn / Mất only — the one best-fit fold left (tt_tranh_9 s1) has one BAL Tốn / Mất for both methods */
 const TM=await g.evaluate(()=>{const q=BAL.road.fx.tt_tranh_9.s1[0];return{c:q.c,l:q.l,o:!!q.o,oa:!!q.oa,n:Object.keys(BAL.road.fx).reduce((a,id)=>a+Object.values(BAL.road.fx[id]).filter(Array.isArray).reduce((b,ar)=>b+ar.filter(x=>x&&x.oa).length,0),0)}});
 ok(TM.o&&TM.oa&&TM.n===1,`best-fit folds left in BAL: ${TM.n} (tt_tranh_9 s1: one Tốn ${JSON.stringify(TM.c)} / Mất ${JSON.stringify(TM.l)} for both methods)`,TM);
 for(const r of R)ok(!r.err&&r.n===r.n0-1&&r.om===r.want,`${r.id}:${r.bk} ${r.n0} → ${r.n} ways, om3 ${r.om}${r.alt.length?' · folded method kept as best fit: «'+r.alt[0]+'»':''}`,r);
 /* (2) best fit: tt_tranh_9 s1 — ONE general button «Đáp lời ngài» (RV3 fix 1): odds = the better of «Thưa thật» (Đức) and «Đáp đùa» (Tài);
    the result ALWAYS names the method used, the kept one too */
 let se2=null;const se=await g.evaluate(()=>{try{SLOT=9;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}window.__forceOrigin='tt';start();['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});Q.length=0;return typeof S}catch(e){return 'err '+e.message}});
 /* RV3 fix 3: start() may set S after the call (the b3s wait) */
 if(se!=='object'){await g.waitForFunction(()=>typeof S==='object'&&S&&S.origin,null,{timeout:60000}).catch(()=>{});se2=await g.evaluate(()=>{['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});Q.length=0;return typeof S}).catch(e=>'err '+e.message)}
 ok((se2||se)==='object','a life starts ('+(se2||se)+')');
 const bf=await g.evaluate(()=>{const o=ARC67.tt_tranh_9.B.s1.o[0],A={a:'tt_tranh_9',f:{},sc:0,hist:[],used:[]};const d0=S.duc,t0=S.tai;const q=BAL.road.fx.tt_tranh_9.s1[0];
  S.duc=80;S.tai=0;const hiD=o.o(A),tD=o.rt(A),fD=o.rf(A),aD=rdOdds(q.o,A),bD=rdOdds(q.oa,A);S.duc=0;S.tai=80;const hiT=o.o(A),tT=o.rt(A),fT=o.rf(A),aT=rdOdds(q.o,A),bT=rdOdds(q.oa,A);S.duc=d0;S.tai=t0;
  return{n:o.n,hiD,hiT,aD,bD,aT,bT,tD,fD,tT,fT}});
 ok(bf.n==='Đáp lời ngài'&&bf.hiD===Math.max(bf.aD,bf.bD)&&bf.hiT===Math.max(bf.aT,bf.bT)&&/^Thưa thật mọi chuyện\. /.test(bf.tD)&&/^Thưa thật mọi chuyện\. /.test(bf.fD)&&/^Đáp đùa lại\. /.test(bf.tT)&&/^Đáp đùa lại\. /.test(bf.fT),
  `best fit «${bf.n}»: Đức high → odds ${bf.hiD}, result «${String(bf.tD).slice(0,34)}…»; Tài high → odds ${bf.hiT}, result «${String(bf.tT).slice(0,30)}…» (both outcomes name the method)`,bf);
 /* (3) old save: a pledge on the removed way 2 of tt_oan_11 c2 and a helper refusal on it map to the kept way 1 */
 const os=await g.evaluate(()=>{const A=newThread67('tt_oan_11');if(!A)return{err:'thread'};S.st.M=A;const b=beatDef67(A,'c2');
  S.pl67={a:A.a,b:'c2',t:thKey67(A),pp:{o:[100,100,100]},i:2,sev:1,due:absB67()+9,t0:absB67(),n:'x',h:'x',cost:1,chap:1};A.hpNo={b:'c2',i:[2]};S.rcT=1;rdcOm();
  const r1={pl:S.pl67.i,pp:S.pl67.pp.o.length,hp:A.hpNo.i,rcT:S.rcT,n:opts67(A,b).length};S.pl67.i=2;S.pl67.pp={o:[100,100,100]};A.hpNo={b:'c2',i:[2]};rdcOm();
  return Object.assign(r1,{again:S.pl67.i})});
 ok(!os.err&&os.pl===1&&os.hp.length===1&&os.hp[0]===1&&os.rcT===2&&os.pp<3&&os.again===2,`old save (S.rcT 1): pledge / refusal on the removed way 2 → merged way 1, card odds re-read (${os.pp}), S.rcT → 2, maps only once`,os);
 ok(errs.length===0,errs.length+' page errors '+(errs[0]||''));
 console.log(fail?`TIER-B13-B3: ${fail} FAIL`:'TIER-B13-B3: ALL PASS');await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
