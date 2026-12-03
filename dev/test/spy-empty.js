/* D-SPY-EMPTY (laws 3 + 6a + 11, whole family): every spy / dò la / nghe lén / maid-spy / scout road, player + NPC (law 1 two-way),
   is forced to WIN against a CLEAN target (no wrong done → no evidence can be added). Its after-text (return + new log lines + new modal)
   must NOT claim any evidence gain. Control run: the same roads against a GUILTY target must still name the gain when evidence was added.
   Also: the j78 «bị phát hiện» rel/oán line lives in spyActF (a lost dò la names the real thiện cảm / oán change).
   usage: node dev/test/spy-empty.js http://127.0.0.1:PORT/index.html   (exit 1 on any FAIL) */
const {chromium}=require('playwright');
const URL=process.argv[2];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 await ctx.route(u=>!/^(http:\/\/127\.0\.0\.1|file:)/.test(String(u)),r=>r.abort());
 await ctx.route(/\.(webp|png|jpe?g|mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());
 await ctx.addInitScript(()=>{let s=4242*7919+12345;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});/* seeded: the same court every run (LIVE vs fixed compare) */
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;start()});
 await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.name&&S.origin,null,{timeout:120000});
 const R=await p.evaluate(()=>{
  /* a gain claim: «chứng cứ +N», «thêm N/một chứng cứ», «nắm (thêm/được) N chứng cứ», «tìm ra chuyện», «nắm được chuyện» */
  const GAIN=/chứng cứ[^.;·]{0,30}\+\d|thêm (\d+|một|hai|ba) chứng cứ|nắm (thêm |được )?(\d+|một|hai|ba) chứng cứ|tìm ra chuyện|nắm được (chuyện|một chuyện)|có thêm chứng cứ|chứng cứ: \+/i;
  const plain=s=>String(s||"").replace(/<[^>]+>/g,"");
  const out=[];Q.length=0;const Q0=()=>Q.length;
  const L=liveRivals(true);
  const clean=L.filter(v=>!deedsOf(v).length);
  const tv=clean[0],tw=clean[1]||clean[0];
  const forceWin=()=>{const s={aRoll:window.aRoll,roll:window.roll};window.aRoll=()=>true;window.roll=()=>true;return()=>{window.aRoll=s.aRoll;window.roll=s.roll}};
  const forceLose=()=>{const s={aRoll:window.aRoll,roll:window.roll};window.aRoll=()=>false;window.roll=()=>false;return()=>{window.aRoll=s.aRoll;window.roll=s.roll}};
  const evSum=()=>{let n=0;const P=[S].concat(liveRivals(true));for(const h of P)for(const t of P)if(h!==t)n+=evG(h,t);return n};
  function probe(name,fn,mode){Q.length=0;try{used=0}catch(e){}S.bac=Math.max(S.bac,999);const e0=evSum();const ls=S.logSeq||0;const q0=Q0();const undo=(mode==="lose"?forceLose:forceWin)();let r="";
   try{r=fn()}catch(e){r="ERR "+e.message}finally{undo()}
   const logs=(S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-ls)).map(plain).reverse();const mods=Q.slice(q0).map(m=>plain((m.t||"")+" "+(m.h||"")));Q.length=q0;
   const txt=[plain(typeof r==="string"?r:"")].concat(logs,mods).filter(Boolean).join(" | ");const added=evSum()-e0;
   out.push({name,mode:mode||"win",added,claims:GAIN.test(txt),txt:txt.slice(0,900)})}
  if(!tv)return{err:"no clean rival"};
  /* make sure every clean target stays clean during the run (no wrong is created by the probe itself) */
  const i=rivals.indexOf(tv);
  /* -- PLAYER roads -- */
  probe("ACT.spy (runAct S→clean)",()=>runAct(S,tv,"spy"));
  probe("ACT.spyk (Tự đi dò la, S→clean)",()=>ACT.spyk?runAct(S,tv,"spyk"):"(none)");
  probe("doAct spy (card)",()=>{if(typeof doAct==="function"&&i>=0)return doAct(i,"spy")});
  const land=f=>()=>{const w=typeof PT==="object"&&PT;const o=w?w.landing:0;if(w)w.landing=1;try{return f()}finally{if(w)w.landing=o}};/* real-time mode: the servant's landing runs the same spyMaidRun (jptime ptReg spy) */
  probe("spyMaidRun (trusted maid, landing)",land(()=>{S.mspy={id:tv.id,b:bkey()};const ox=window.j78maidT;window.j78maidT=()=>tv;try{spyMaidRun(tv)}finally{window.j78maidT=ox}}));
  const eu=(S.staff||[]).find(s=>s.role==="eunuch"||s.role==="maid");
  if(eu)probe("spyMaidRun (household servant, landing)",land(()=>{S.mspy={id:tv.id,b:bkey()};const ox=window.j78maidT;window.j78maidT=()=>tv;try{spyMaidRun(tv,eu)}finally{window.j78maidT=ox}}));
  probe("j78maidSpy direct",()=>{S.mspy={id:tv.id,b:bkey()};return j78maidSpy()});
  probe("overhear (Nghe lén câu chuyện)",()=>{const k=whereOf(tv);const keep=liveRivals(true).filter(v=>whereOf(v)===k);if(keep.length<2)tw.__where=k;const ow=window.whereOf;window.whereOf=v=>v===tv||v===tw?k:ow(v);try{const lr=window.liveRivals;window.liveRivals=x=>lr(x).filter(v=>v===tv||v===tw);try{return overhear(k)}finally{window.liveRivals=lr}}finally{window.whereOf=ow}});
  probe("spyListen (Nghe ngóng chung)",()=>spyListen(eu||whyMaidInit(S.maid)));
  probe("scout (dò nơi ở)",()=>{S.dead=0;return typeof scout==="function"?scout(tv.id):""});
  /* -- NPC roads (two-way) -- */
  const npc=L.find(v=>v!==tv&&v!==tw)||tw;
  probe("ACT.spy NPC→clean NPC",()=>runAct(npc,tv,"spy"));
  probe("ACT.spyk NPC→clean NPC",()=>ACT.spyk?runAct(npc,tv,"spyk"):"");
  const meClean=!deedsOf(S).length;
  if(meClean){probe("ACT.spy NPC→player(clean)",()=>runAct(npc,S,"spy"));probe("SOC.spy.run NPC→player",()=>SOC.spy&&SOC.spy.run(npc,S))}
  probe("SOC.spy.run NPC→clean NPC",()=>SOC.spy&&SOC.spy.run(npc,tv));
  /* -- the lost dò la (j78 «bị phát hiện» add-on folded into spyActF) -- */
  probe("ACT.spy LOST (S→clean)",()=>runAct(S,tv,"spy"),"lose");
  /* -- CONTROL: a guilty target (one real wrong) → the gain must be named -- */
  const g=L.find(v=>v!==tv&&v!==npc)||npc;
  const giveDeed=()=>{try{if(typeof deedAdd==="function")deedAdd(g,"poison","bỏ độc vào chén trà");else{g.deeds=(g.deeds||[]).concat([{k:"poison",x:"bỏ độc vào chén trà",w:wk()}])}}catch(e){}};
  giveDeed();
  const gInfo={deeds:deedsOf(g).length,cap:typeof deedCap==="function"?deedCap(g):null};
  probe("CONTROL ACT.spy S→guilty",()=>runAct(S,g,"spy"));
  giveDeed();probe("CONTROL spyMaidRun S→guilty (landing)",land(()=>{S.mspy={id:g.id,b:bkey()};const ox=window.j78maidT;window.j78maidT=()=>g;try{spyMaidRun(g)}finally{window.j78maidT=ox}}));
  /* -- her chưởng sự finds a planted tai mắt whose buyer is already at the deed cap (evA adds 0) -- */
  {const buyer=npc;S.staff=S.staff||[];const st0=S.staff.slice();const cs=mkServ("maid");cs.rk=BAL.srvRk.cs;const spyS=mkServ("maid");spyS.spyFor=key(buyer);S.staff.push(cs,spyS);
   const cap=typeof deedCap==="function"?deedCap(buyer):0;const g0=evG(S,buyer);if(g0<cap)evA(S,buyer,cap-g0);
   const b0=evG(S,buyer);probe(`searchMaids: tai mắt found, buyer at cap ${cap}`,()=>{S.dead=0;const r=searchMaids(S);const d=evG(S,buyer)-b0;out.__sm={d};return r});out[out.length-1].sm=out.__sm;S.staff=st0}
  return{out,gInfo,tv:tv.name}});
 let fail=0;
 if(R.err){console.log("ERR",R.err);process.exit(1)}
 console.log("guilty control:",JSON.stringify(R.gInfo));
 console.log("| road | mode | evidence added | claims gain | verdict | text |");console.log("|---|---|---|---|---|---|");
 for(const o of R.out){let v="ok";const ctl=/^CONTROL/.test(o.name);
  if(!ctl&&o.claims&&o.added<=0){v="FAIL (claims evidence not added)";fail++}
  if(ctl&&o.added>0&&!o.claims){v="FAIL (gain not named)";fail++}
  if(ctl&&o.added<=0)v="n/a (control found nothing)";
  if(/LOST/.test(o.name)&&o.name.includes("ACT.spy")&&!/thiện cảm|quý ngươi/.test(o.txt)){v="FAIL (loss names no real change)";fail++}
  if(/^ERR/.test(o.txt)){v="FAIL (error)";fail++}
  if(o.sm){const m=/tra xét cung nữ: lôi ra [^|]*?tai mắt của [^(|.]*(\(chứng cứ \+(\d+)\))?/.exec(o.txt);o.sm.shown=m&&m[2]?+m[2]:0}
  if(o.sm&&o.sm.shown!==o.sm.d){v=`FAIL (search line shows chứng cứ +${o.sm.shown}, added ${o.sm.d})`;fail++}
  console.log(`| ${o.name} | ${o.mode} | ${o.added} | ${o.claims?"yes":"no"} | ${v} | ${o.txt.replace(/\|/g,"/").slice(0,420)} |`)}
 if(errs.length){console.log("page errors:",errs.slice(0,5));}
 console.log(fail?`FAIL ${fail}`:"PASS");await b.close();process.exit(fail?1:0)})();
