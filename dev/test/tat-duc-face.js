/* D-DATA-CD unit (c) gate — law 3 (Tốn exact, OD 26/11 ~22:02Z: «tốn gì vẫn ghi rõ, được mất thì không rõ») + law 11 (whole family).
   Family = her in-person Hậu cung acts (BAL.df.inPerson: Tát, Phạt quỳ, Hắt nước, Hắt trà, Quạt mực — the slap-bar family + Phạt quỳ).
   For every act: the REAL Đức each outcome takes (every tier 1..3 + a dodged one, forced through the act's own f / the jslap dodge wrapper)
   → sure = the Đức EVERY tap takes (the smallest loss). The faces must say it:
     (A) the act's Tốn (fmt(ACT[k].c), what every printer prints: j6 / j15 / jone costX / jdf plaque),
     (B) the REAL plaque on the person view (DOM aria-label of «<door> · <tier>», staged person, popIdx), Tốn row: «Đức N» exact
         (or, for a tier shared by several acts, a range «Đức a đến b» that holds N),
     (C) when outcomes differ (a harder tier takes more), the plaque's Được/Mất/Kèm names a Đức mark too.
   usage: node dev/test/tat-duc-face.js <index.html> [WxH] [mutation-js]   → RESULT PASS / RESULT FAIL n
   (build offline first: CTM_IMG_BASE="" bash dev/site/build_site.sh; every http(s) request is aborted — the D-box CDN 403 recipe) */
const {chromium}=require('playwright');const path=require('path');const [,,HTML,SZ,MUT]=process.argv;const [W,H]=(SZ||'755x1000').split('x').map(Number);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,serviceWorkers:'block'});await ctx.route(/^https?:/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:60000});await sleep(2000);
 const R=await p.evaluate((MUT)=>{try{kitRoulette=function(){};kitReward=window.kitReward=function(){}}catch(e){}try{(window.KLIFE||LIFE).off=true}catch(e){}localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;
  document.getElementById('modal').hidden=true;document.querySelectorAll('#kload,#klife,.kroul,#kroulw').forEach(e=>e.remove());if(S.selx2&&S.selx2.days)S.selx2.days=null;Q.length=0;
  if(MUT)(0,eval)(MUT);
  /* stage: a known, lower-rank rival of another palace, together with her at home (law 1 acts need «together») */
  const V=liveRivals(true).filter(x=>x!==S&&!x.out&&!x.coop&&!x.queen&&x.alive!==false&&!sameHouse(S,x));if(S.rank<4)S.rank=4;const v=V.filter(x=>rkOf(x)<rkOf(S))[0]||V[0];if(rkOf(v)>=rkOf(S))v.rank=Math.max(0,S.rank-2);
  try{const K=k61S();if(K)K[kOf61(v)]=3}catch(e){}S.met=S.met||{};if(S.met[v.id]==null)S.met[v.id]=0;window.__walkFree=1;goTo("home");
  const c0=curPeople;const mp=rp(v);curPeople=window.curPeople=function(){const L=c0.apply(this,arguments)||[];const f=L.find(x=>x&&x.ref===v);return f?[f]:[mp]};
  const oT=together;together=window.together=function(a,t){if((a===S&&t===v)||(a===v&&t===S))return true;return oT.apply(this,arguments)};
  const fresh=()=>{v.slap=null;v.pen=null;v.alive=true;v.out=false;S.duc=60;S.bac=600;Q.length=0;try{for(const k of ["uot","smu","tocam","tra","muc"])if(v[k])v[k]=null;if(v.look)v.look={};if(v.lk)v.lk={}}catch(e){}};
  const fam=(BAL.df&&BAL.df.inPerson)||["tat","phatquy","nuoc","tea","ink"];const rows=[];const T=x=>String(x||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
  const oRoll=window.roll;
  for(const k of fam){const A=ACT[k];if(!A){rows.push({k,miss:"no act"});continue}const real=[];
   const lk=typeof LK_ACT==="object"&&LK_ACT[k];
   for(const lv of (k==="phatquy"?[0]:[1,2,3,-1])){fresh();const d0=S.duc;try{
     if(k==="tat"){if(lv<0){/* a dodged slap: the jslap dodge wrapper (mg2) with the target's dodge roll forced */if(!(typeof mg2On==="function"&&mg2On()))continue;window.roll=()=>true;try{SLAP.next=1;runAct(S,v,"tat")}finally{window.roll=oRoll;SLAP.next=0}}else{SLAP.next=lv;try{A.f(S,v)}finally{SLAP.next=0}}}
     else if(lk){LKG.next=lv;try{A.f(S,v)}finally{LKG.next=0}}
     else A.f(S,v)}catch(e){real.push("ERR "+e.message);continue}
    real.push(S.duc-d0)}
   const nums=real.filter(x=>typeof x==="number");const sure=nums.length?Math.max(...nums):0;const varies=nums.some(x=>x!==sure);
   const ton=T(fmt(A.c||{}));const tonN=(()=>{const m=/Đức\s*[-−]?\s*(\d+)/.exec(ton);return m?-(+m[1]):0})();
   let door=null,tier=null;try{const dm=DOOR.ofId("a:"+k);if(dm){door=dm.r.n;tier=(dm.r.tiers||{})["a:"+k]||null}}catch(e){}
   rows.push({k,n:A.n,real:real.join("/"),sure,varies,ton:ton||"—",tonN,door,tier})}
  window.__tdfFresh=fresh;return rows},MUT||"");
 for(const r of R){if(r.miss)continue;await p.evaluate(()=>{__tdfFresh();popIdx=0;tab="act";try{render()}catch(e){}});await sleep(1500);
  const q=await p.evaluate(([door,tier])=>{if(!door||!tier)return null;const el=[...document.querySelectorAll('[aria-label]')].find(e=>e.offsetParent&&e.getAttribute('aria-label').normalize('NFC').startsWith(`${door} · ${tier}`));return el?el.getAttribute('aria-label').normalize('NFC'):null},[r.door,r.tier]);
  /* RV-D-33: a shared tier plaque shows only the acts on it this time (Phạt quỳ is off the «vừa» plaque when fxAuth fails) — judge B/C only when
     the plaque really carries this act (its own AOUT win words, «nàng» → «nàng ta» by the kit); else «not on the plaque» = skip (Tát must be on it, below) */
  const on=q==null?false:await p.evaluate(([k,q])=>{try{const L=AOUT[k];const w=String((L&&L[0])||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().replace(/^nàng\s+/,"").split(/[:,]/)[0].trim().normalize('NFC');return !w||q.includes(w)}catch(e){return true}},[r.k,q]);
  if(q!=null&&!on){r.A=r.tonN===r.sure;r.B=null;r.C=true;r.plTon="(plaque without this act)";r.extraMark="n/a";r.door=r.door&&r.tier?`${r.door} · ${r.tier}`:"—";continue}
  let plTon=null,plDuc=null,plRest="";if(q){const mt=/Tốn\s+(.*?)(?=\s·\s(Được|Mất|Thành|Kèm|Bại|Ghi chú)\b|$)/.exec(q);plTon=mt?mt[1]:"";plRest=mt?q.slice(mt.index+mt[0].length):q;
   const r2=/Đức\s*[-−]?\s*(\d+)\s*đến\s*[-−]?\s*(\d+)/.exec(plTon),r1=/Đức\s*[-−]?\s*(\d+)/.exec(plTon);plDuc=r2?[-(+r2[2]),-(+r2[1])]:r1?[-(+r1[1]),-(+r1[1])]:[0,0]}
  r.A=r.tonN===r.sure;r.B=q==null?null:(plDuc[0]<=r.sure&&r.sure<=plDuc[1]&&(plDuc[0]!==plDuc[1]||plDuc[0]===r.sure));r.C=!r.varies?true:q==null?null:/Đức/.test(plRest);
  r.plTon=q==null?"(no plaque here)":plTon;r.extraMark=r.varies?(q==null?"?":/Đức/.test(plRest)?"yes":"NO"):"n/a";r.door=r.door&&r.tier?`${r.door} · ${r.tier}`:"—"}
 let fail=0;console.log("| act | real Đức per outcome (nhẹ/vừa/nặng/né) | sure | Tốn (fmt c) | plaque | plaque Tốn | extra Đức mark | A | B | C |");console.log("|---|---|---|---|---|---|---|---|---|---|");
 for(const r of R){if(r.miss){console.log(`| ${r.k} | ${r.miss} |`);continue}for(const x of ["A","B","C"])if(r[x]===false)fail++;
  console.log(`| ${r.n} (${r.k}) | ${r.real} | ${r.sure} | ${r.ton} | ${r.door} | ${r.plTon} | ${r.extraMark} | ${r.A?"PASS":"FAIL"} | ${r.B==null?"skip":r.B?"PASS":"FAIL"} | ${r.C==null?"skip":r.C?"PASS":"FAIL"} |`)}
 const seen=R.filter(r=>r.B!=null).length;if(!R.find(r=>r.k==="tat"&&r.B!=null))/* Tát must be read on its own plaque */{console.log("tat plaque not found on the staged person view → FAIL (the gate must see the real face)");fail++}
 if(errs.length)console.log("page errors:",errs.slice(0,4));console.log(`plaques read: ${seen}/${R.length} · ${W}x${H}`);console.log(fail?`RESULT FAIL ${fail}`:"RESULT PASS");await b.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
