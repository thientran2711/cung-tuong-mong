/* D-RESULT-MEASURE probe (law 3 after the tap: the result names exactly what changed). A seeded life is played through the REAL taps
   (every queued card: one option go() picked by a separate seeded picker, rivalsBuoi, endTurn), with her stats pushed before each step to a
   level of 0 / 3 / 50 / 95 / 100 and a «tiếng xấu» title (tham: Danh losses heavier), so the landed change often differs from the BAL amount.
   apply / ap(her) are wrapped: each call's landed change per stat (Sủng, Danh, Đức, Tâm cơ, Sắc, Tài) is recorded. Every log line written in that
   step is read: each HER piece «Danh +n / -n / không đổi» (an NPC piece carries the LW mark, or a rival is named before it in the same clause with no «ngươi» there: skipped) must name a landed change of that
   step (one call's change or the step's sum; «không đổi» = a call that landed 0). Rows: printed, landed set, ok.
   Server: in-process (lib/face-pace-page.js), never a background python server.
   usage: node dev/test/result-measure.js <root> [seeds=1,2,3] [rounds=120] [--show]   exit 1 on any mismatch */
const L=require('./lib/face-pace-page.js');const path=require('path');
const run=async(root,seed,rounds)=>{const {p,errs,close}=await L.open(path.resolve(root),{seed,noStart:1});
 const r=await p.evaluate(([seed,rounds])=>{let s=seed*104729+7;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  Math.random=rnd;let clk=1.7e12;Date.now=()=>(clk+=1000);let pc=0;performance.now=()=>(pc+=5);const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}
  SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;window.__nlInner=1;try{start()}finally{window.__nlInner=0}
  let ps=seed*7919+13;const pick=n=>{ps=(Math.imul(ps,1103515245)+12345)>>>0;return n?ps%n:0};
  const K={"Sủng":"sung","Danh":"danh","Đức":"duc","Tâm cơ":"tamco","Sắc":"sac","Tài":"tai"};const KS=Object.values(K);
  let calls=[];const snap=()=>Object.fromEntries(KS.map(k=>[k,+S[k]||0]));
  const wr=(name,her)=>{const f0=window[name];if(typeof f0!=="function")return;window[name]=function(){const mine=her(arguments);const b=mine?snap():null;const r=f0.apply(this,arguments);if(mine){const a=snap();calls.push(Object.fromEntries(KS.map(k=>[k,Math.round(a[k]-b[k])])))}return r}};
  wr("apply",()=>true);wr("ap",a=>a[0]===S);
  const lines=[];const l0=log;log=function(h){lines.push(String(h));return l0.apply(this,arguments)};
  const LV=[0,3,50,95,100];let li=0;const push=()=>{const v=LV[li++%LV.length];for(const k of ["danh","duc","tamco","sac","tai"])S[k]=v;S.dh=S.dh||{};S.dh.rp_tham={i:0}};
  const plain=t=>t.replace(/<[^>]+>/g,"").replace(/&nbsp;| | /g," ");
  const RX=/(^|[^\p{L}\d⁣])(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài)(?!⁣)(?: năng)?:?\s*(không đổi|[+\-−]\d+)(?!\s*đến)/gu;
  const out=[];let pieces=0;const NMS=()=>{try{return (rivals||[]).concat(typeof liveRivals==="function"?liveRivals(true):[]).map(x=>x&&x.name).filter(Boolean)}catch(e){return[]}};
  const step=fn=>{push();calls=[];lines.length=0;const b=snap();try{fn()}catch(e){}const a=snap();
   for(const ln of lines){const t=plain(ln);let m;RX.lastIndex=0;while((m=RX.exec(t))){const k=K[m[2]];const pre=t.slice(0,m.index+m[1].length);const cl=pre.split(/[.;«»]/).pop();if(NMS().some(x=>pre.endsWith(x+" ")||pre.endsWith(x+": ")||(cl.includes(x)&&!/ngươi|của ngươi/.test(cl))))continue;/* another person named right before the piece (no LW mark) */const n=m[3]==="không đổi"?0:+m[3].replace("−","-");pieces++;
     const set=new Set(calls.map(c=>c[k]));set.add(Math.round(a[k]-b[k]));const touched=calls.some(c=>c[k]!==0)||a[k]!==b[k];
     if(!touched&&!calls.some(c=>k in c))continue;/* no apply this step: a story line, not a result of this tap */
     const ok=set.has(n);if(!ok)out.push({lab:m[2],n,landed:[...set].join("|"),txt:t.slice(Math.max(0,m.index-50),m.index+40)})}}};
  for(let i=0;i<rounds&&!S.dead;i++){step(()=>rivalsBuoi());let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis&&!x.off);if(O.length){const c=O[pick(O.length)];step(()=>c.go())}}Q.length=0;if(S.mg)S.mg=null;step(()=>endTurn())}
  return {out,pieces}},[seed,rounds]);
 await close();return {...r,errs}};
(async()=>{const root=process.argv[2]||'.';const seeds=(process.argv[3]||"1,2,3").split(",").map(Number),rounds=+(process.argv[4]||120),SHOW=process.argv.includes('--show');let bad=0,pc=0;const byT={};
 for(const sd of seeds){const r=await run(root,sd,rounds);bad+=r.out.length;pc+=r.pieces;console.log(`seed ${sd}: her result pieces ${r.pieces}, mismatch ${r.out.length}${r.errs.length?", page errors "+r.errs.length:""}`);
  for(const o of r.out){const key=o.txt.replace(/[+\-−]?\d+/g,"#").slice(0,70);byT[key]=(byT[key]||0)+1;if(SHOW)console.log(`  ${o.lab} ${o.n} landed ${o.landed} «${o.txt}»`)}}
 const T=Object.entries(byT).sort((a,b)=>b[1]-a[1]);console.log("| printed piece (numbers as #) | mismatches |\n|---|---|");for(const [k,v] of T.slice(0,40))console.log(`| ${k.replace(/\|/g,"/")} | ${v} |`);
 console.log(`pieces ${pc}, mismatch ${bad}`);console.log(bad?"FAIL":"PASS");process.exit(bad?1:0)})();
