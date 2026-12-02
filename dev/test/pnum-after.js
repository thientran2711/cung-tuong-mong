/* F-PNUM-2 (C-PLAY-1 number family; laws 3 + 11): changes the SAME tap makes after its act ran must be told with their number.
   A. looks (jlooks lkAfterAct: ám khói / tóc rối / móc chỉ = Sắc −N, say nắng = Sức −8) — every looks roll forced to hit (BAL.looks env 100):
      a deck act (runOpt) and a dialog option (chooseM) whose name is a cooking act; the bar's Sắc moves → the tap's result card must say «Sắc −N».
      Before F-PNUM-2 the looks landed after the card was drawn (card silent, only a Sổ ghi line).
   B. a no-choice Kỳ ngộ on arrival (jky fireMe, CA-B2: «stays one read card, its result is on it») after an act that walks her (jstagehere actMove,
      e.g. «Cầu tự · nhẹ» → Đức Thọ cung): its read card's line must name the real Danh / Đức / Sức rise. The arrival is rolled until such a card fires.
   usage: node dev/test/pnum-after.js <index.html> [WxH] → «PNUM-AFTER faults N» (N must be 0) */
const {chromium}=require('playwright');const path=require('path');const [,,FILE,SIZE,SEED]=process.argv;/* SEED: Math.random seed (default 1) — LIVE and the branch play the same life */
(async()=>{const [W,H]=(SIZE||"755x1000").split("x").map(Number);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:W<1100,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(300000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.addInitScript(sd=>{let a=sd>>>0;Math.random=function(){a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}},(+SEED||1)*7919);
 await p.goto('file://'+path.resolve(FILE),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof runOpt==='function');await p.waitForTimeout(2500);
 const R=await p.evaluate(async()=>{const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;
  const T=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();const W=()=>new Promise(r=>setTimeout(r,0));const out=[];let faults=0;window.__bot=0;
  for(let i=0;i<200;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&!isSrv()&&!S.selx&&!(S.selx2&&!S.selx2.done))break}try{nlAccept()}catch(e){}
  window.__bot=1;let g=0;while(Q.length&&g++<60){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(0);else closeModal();if(Q[0]===m)Q.shift()}catch(e){Q.shift()}}window.__bot=0;Q.length=0;
  await W();await W();/* timers between taps (selxResHold clears on a 0 ms timer, as between her real taps) */const base=ser();const bar=k=>typeof rkVal==="function"?rkVal(k):k==="sac"&&typeof sacShow==="function"?+String(sacShow(S)).split(" ")[0]:S[k]||0;
  const said=(items,nm)=>{let s=0,any=false;for(const it of items){const m=String(it).match(new RegExp("^"+nm+"\\s*([+−-])\\s?(\\d+)"));if(m){any=true;s+=(m[1]==="+"?1:-1)*+m[2]}}return any?s:null};
  let CARDS=[];{let _k=null;Object.defineProperty(window,"kaLastResult",{configurable:true,get(){return _k},set(v){_k=v;try{if(v&&v.rows)CARDS.push(...v.rows.filter(r=>r.k==="duoc"||r.k==="mat").flatMap(r=>(r.items||[]).map(T)))}catch(e){}}})}
  const flushAA=()=>{try{if(window.__aaNote&&typeof aaNoteFlush==="function"){Q.length=0;aaNoteFlush()}}catch(e){}};
  /* ---- A. looks ---- */
  try{const L=BAL.looks;Object.assign(L.env,{canh:100,khoi:100});}catch(e){}
  const fresh=()=>{deser(base);Q.length=0;S.bac=Math.max(S.bac,600);S.suc=Math.max(S.suc,80);S.dead=false;S.buoi=0;used=0;S.stain=null;S.lk=null;if(S.toilette)S.toilette.lk=null;CARDS=[];window.kaLastResult=null;window.__aaNote=null};
  /* every act counts as outdoors in Ngự hoa viên (jweather wxOutActAny), every looks roll hits: the act's real result card must name the Sắc the looks took */
  const wx0=window.wxOutActAny;const A=[];try{deal()}catch(e){}
  for(const a of (deck||[]).slice(0,40)){if(A.length>=4)break;if(a.lock||a.done||a.aaMG||/Điểm trang|toilette/i.test(a.n))continue;/* Điểm trang redoes hair + makeup = clears looks (not an outdoor act) */A.push(["deck",a.n,()=>{deal();const i=deck.findIndex(x=>x.n===a.n);if(i>=0)act(i)}])}
  A.push(["dialog","Hái hoa dâng Thái hậu",()=>{Q.unshift({t:"Thử",h:"",opts:[{n:"Hái hoa dâng Thái hậu",fx:{},x:"thành: Đức +1",go:()=>apply({duc:1})},{n:"Thôi",fx:{},go:()=>{}}]});chooseM(0)}]);
  for(const [kind,n,run] of A){fresh();await W();S.place="vuon";window.wxOutActAny=wxOutActAny=()=>true;const s0=bar("sac");try{run()}catch(e){out.push("A "+kind+" err "+e.message)}window.wxOutActAny=wxOutActAny=wx0;let q=0;while(Q.length&&q++<6){try{closeModal()}catch(e){}Q.shift();await W()}flushAA();
   const d=Math.round(bar("sac")-s0),sd=said(CARDS,"Sắc");const ok=(!d&&!sd)||sd===d;if(!ok)faults++;out.push(`A ${kind} «${n}»: bar Sắc ${d>=0?"+":""}${d} · card ${sd==null?"—":(sd>=0?"+":"")+sd} · ${ok?"OK":"FAULT"} · card: ${CARDS.join(" | ").slice(0,110)}`)}
  {const hitA=out.filter(x=>/^A .*bar Sắc -[1-9]/.test(x)).length;out.push(`A: ${hitA} taps with a looks Sắc loss`);if(!hitA){faults++;out.push("A: no looks hit — not tested (FAULT)")}}
  /* ---- B. no-choice Kỳ ngộ read card ---- */
  {let hit=0,tries=0;const KS=[["danh","Danh"],["duc","Đức"],["suc","Sức"]];try{Object.assign(BAL.kyngo,{p0:100,pMax:100,cd:[0,0,0,0]})}catch(e){}
   let lifeB=0,baseB=base;const freshB=()=>{deser(baseB);Q.length=0;S.dead=false;S.buoi=0;used=0;CARDS=[];window.kaLastResult=null;window.__aaNote=null};
   while(hit<4&&tries++<1200){if(tries%300===0&&!hit&&lifeB<3){lifeB++;for(let i=0;i<200;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&!isSrv()&&!S.selx&&!(S.selx2&&!S.selx2.done))break}try{nlAccept()}catch(e){}
     window.__bot=1;let g2=0;while(Q.length&&g2++<60){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(0);else closeModal();if(Q[0]===m)Q.shift()}catch(e){Q.shift()}}window.__bot=0;Q.length=0;await W();await W();baseB=ser()}
    freshB();await W();if(S.ky&&typeof S.ky==="object")Object.assign(S.ky,{m:0,cd:-1,last:-1,seen:{}});S.place="home";const b0={};for(const [k] of KS)b0[k]=bar(k);
    try{KY.arrive(S,"tn","walk")}catch(e){}const m=Q[0];if(!m||!m.ky||(m.opts&&m.opts.length)){Q.length=0;continue}
    const x=String(m.h||"").match(/<p class="past">([\s\S]*?)<\/p>/);const line=T(x?x[1]:"");const moved=KS.filter(([k])=>Math.round(bar(k)-b0[k]));if(!moved.length){Q.length=0;continue}hit++;
    const bad=moved.filter(([k,nm])=>{const d=Math.round(bar(k)-b0[k]);const re=new RegExp(nm+"\\s*([+−-])\\s?(\\d+)");const mm=line.match(re);return !mm||(mm[1]==="+"?1:-1)*+mm[2]!==d});if(bad.length)faults++;
    out.push(`B «${T(m.t)}» ${moved.map(([k,nm])=>nm+" "+Math.round(bar(k)-b0[k])).join(", ")} · read card: «${line.slice(0,90)}» · ${bad.length?"FAULT":"OK"}`);Q.length=0}
   out.push(`B: ${hit} no-choice kỳ ngộ with a bar move in ${tries} arrivals`);if(!hit){faults++;out.push("B: none fired — not tested (FAULT)")}}
  out.unshift(`life: ${S.origin&&S.origin.k} · rank ${S.rank} · ${isSrv()?"servant":"consort"}`);return {out,faults}});
 console.log(R.out.join("\n"));if(errs.length)console.log("page errors",errs.length,errs.slice(0,3));console.log("PNUM-AFTER faults "+R.faults);await b.close()})();
