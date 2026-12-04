/* D-RESULT-MEASURE probe (law 3 after the tap: the result names exactly what changed). A seeded life is played through the REAL taps
   (every queued card: one option go() picked by a separate seeded picker, rivalsBuoi, endTurn), with her stats pushed before each step to a
   level of 0 / 3 / 50 / 95 / 100 and a «tiếng xấu» title (tham: Danh losses heavier), so the landed change often differs from the BAL amount.
   apply / ap(her) are wrapped: each call's landed change per stat (Sủng, Danh, Đức, Tâm cơ, Sắc, Tài) is recorded. Every log line written in that
   step is read: each HER piece «Danh +n / -n / không đổi» (an NPC piece carries the LW mark, or a rival is named before it in the same clause with no «ngươi» there: skipped) must name a landed change of that
   step (one call's change or the step's sum; «không đổi» = a call that landed 0). Rows: printed, landed set, ok.
   R2 (D-RESULT-MEASURE-2, the wider family): every piece «Sức | Thái hậu… | thiện cảm… / Thiện cảm… / lòng cung nhân | Mẫu tử | Tài con / Tài năng
   của con | Sức khỏe con | (an NPC's, LW-marked) Sủng / Danh / Đức / Tâm cơ / Sắc / Tài» must be one landed change of that key in the step, on ANY
   person the step touched (her, every rival, every servant, every child): the stats of rivals (incl. Sức / Thái hậu), servants' thiện cảm and the
   children's Mẫu tử / Tài / Sức khỏe are pushed to 0 / 3 / 50 / 95 / 100 (Sức ≥ 10, Thái hậu −100…100) before each step too. A range «a đến b»
   checks both ends. Rows are counted per label family (table «family»).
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
  /* R2: every apply / ap call's landed change on its person, wide keys (her Sức / Thái hậu / Hoàng hậu too; an NPC's six + Sức / Thái hậu) */
  const WKS=["sung","danh","duc","tamco","sac","tai","suc","th","hh"];let wcalls=[];
  const ww=(name,who)=>{const f0=window[name];if(typeof f0!=="function")return;window[name]=function(){const p=who(arguments);const b=p&&typeof p==="object"?WKS.map(k=>+p[k]||0):null;const r=f0.apply(this,arguments);if(b)wcalls.push(Object.fromEntries(WKS.map((k,i)=>[k,Math.round((+p[k]||0)-b[i])])));return r}};
  ww("apply",()=>S);ww("ap",a=>a[0]);
  {const l0=window.loyAdd;if(typeof l0==="function")window.loyAdd=function(o){const b=o&&typeof o==="object"?+o.loyal||0:0;const r=l0.apply(this,arguments);if(o&&typeof o==="object")wcalls.push({loyal:Math.round((+o.loyal||0)-b)});return r}}
  const lines=[];const l0=log;log=function(h){lines.push(String(h));return l0.apply(this,arguments)};
  const LV=[0,3,50,95,100];let li=0;const push=()=>{const v=LV[li++%LV.length];for(const k of ["danh","duc","tamco","sac","tai"])S[k]=v;S.dh=S.dh||{};S.dh.rp_tham={i:0}};
  const plain=t=>t.replace(/<[^>]+>/g,"").replace(/&nbsp;| | /g," ");
  const RX=/(^|[^\p{L}\d⁣])(Sủng|Danh|Đức|Tâm cơ|Sắc|Tài)(?!⁣)(?: năng)?:?\s*(không đổi|[+\-−]\d+)(?!\s*đến)/gu;
  const out=[];let pieces=0;const NMS=()=>{try{return (rivals||[]).concat(typeof liveRivals==="function"?liveRivals(true):[]).map(x=>x&&x.name).filter(Boolean)}catch(e){return[]}};
  /* R2 wide family: every tracked person (her, rivals, servants, children) and key */
  const WK={"Sức khỏe con":"hp","Tài năng của con":"tal","Tài con":"tal","Mẫu tử":"hM","lòng cung nhân":"loyal","Thiện cảm":"loyal","thiện cảm":"loyal","Thái hậu":"th","Sức":"suc"};
  const ents=()=>{const E=[];const add=(o,ks)=>{if(o&&typeof o==="object")E.push([o,ks])};const ST=["sung","danh","duc","tamco","sac","tai","suc","th","hh"];
   add(S,ST);for(const v of (rivals||[]))add(v,ST);try{for(const p of [S].concat(rivals||[])){add(p.maid,["loyal"]);for(const x of (p.staff||[]))add(x,["loyal"])}}catch(e){}
   try{for(const [k] of allKids())add(k,["hM","tal","hp"])}catch(e){}
   /* r4 (RV-D-48 r3 probe miss b): the men of the palace (S.men): their own loyal and their liking of her (af.me) */
   try{for(const x of (S.men||[])){add(x,["loyal"]);E.push([{__rel:1,get loyal(){try{return +((x.af||{}).me)||0}catch(e){return 0}}},["loyal"]])}}catch(e){}
   /* «thiện cảm» also names a consort's liking (aff, both ways): live readers under the same key */
   try{for(const v of (rivals||[])){E.push([{__rel:1,get loyal(){try{return aff(v,S)}catch(e){return 0}}},["loyal"]]);E.push([{__rel:1,get loyal(){try{return aff(S,v)}catch(e){return 0}}},["loyal"]])}}catch(e){}return E};
  const wsnap=()=>ents().map(([o,ks])=>[o,Object.fromEntries(ks.map(k=>[k,+o[k]||0]))]);
  const LVW={hp:[3,50,95,100],suc:[10,50,95,100],th:[-100,-98,0,95,100]};let wi=0;
  const wpush=()=>{const i=wi++;for(const [o,ks] of ents()){if(o===S){S.suc=LVW.suc[i%4];S.th=LVW.th[i%5];continue}for(const k of ks){const L=LVW[k]||LV;if(k==="hM"&&o[k]==null)continue;o[k]=L[i%L.length]}}};
  const WRX=/(^|[^\p{L}\d])(Sức khỏe con|Tài năng của con|Tài con|Mẫu tử|lòng cung nhân|[Tt]hiện cảm|Thái hậu|Sức|Sủng|Danh|Đức|Tâm cơ|Sắc|Tài)((?:\s(?:của|với|quý|thiện|cảm|cung|nữ|chủ|ngươi|nàng|[\p{Lu}][\p{Ll}]+)){0,4}?)(⁣)?(?: năng)?:?\s*(không đổi|[+\-−]\d+)(?:\s*đến\s*([+\-−]\d+|không đổi))?(?![\d\s]*→)/gu;
  const fam={};const famAdd=(f,ok)=>{fam[f]=fam[f]||[0,0];fam[f][0]++;if(!ok)fam[f][1]++};
  /* every write to a tracked key (s.loyal = …, loyAdd inside an IIFE, k.hM = …) is seen: an accessor for the step, a plain value again after */
  const trap=()=>{const T=[];for(const [o,ks] of ents()){if(o.__rel)continue;for(const k of ks){if(!Object.prototype.hasOwnProperty.call(o,k))continue;const dsc=Object.getOwnPropertyDescriptor(o,k);if(!dsc||!("value" in dsc)||!dsc.configurable)continue;let val=o[k];
    Object.defineProperty(o,k,{configurable:true,enumerable:true,get(){return val},set(x){const d=Math.round((+x||0)-(+val||0));if(d)wcalls.push({[k]:d});val=x}});T.push([o,k])}}return T};
  const untrap=T=>{for(const [o,k] of T){const v=o[k];delete o[k];o[k]=v}};
  const step=fn=>{push();wpush();calls=[];wcalls=[];lines.length=0;const wb=wsnap();const b=snap();const TR=trap();try{fn()}catch(e){}finally{untrap(TR)}const a=snap();
   {const D={};for(const [o,v0] of wb)for(const k in v0){const d=Math.round((+o[k]||0)-v0[k]);(D[k]=D[k]||new Set()).add(d)}for(const c of wcalls)for(const k in c)(D[k]=D[k]||new Set()).add(c[k]);
    for(const ln of lines){const t=plain(ln);if(/^\s*(Sang tuần mới:|Ngủ một đêm)/.test(t))continue;/* log-sync tick lines (jlogsync TICK: per-cause deltas from its own snapshots) and the j76 morning line (real before / after): measured by those units */let m;WRX.lastIndex=0;while((m=WRX.exec(t))){const lab=m[2];const her6=K[lab]&&!m[4]&&!m[3].trim();if(her6)continue;/* her six stats: the check below */
      let k=WK[lab]||K[lab];const pre=t.slice(0,m.index+m[1].length);const arrow=pre.match(/(\S+(?: \S+)?) → [^:→]{1,40}: $/);/* fmt / spGotSay «Hoàng hậu → ta: thiện cảm», «Nàng → ta: thiện cảm» */
      if(arrow){k=/Hoàng hậu$/.test(arrow[1])?"hh":/Thái hậu$/.test(arrow[1])?"th":null}if(!k)continue;const set=D[k]||new Set([0]);if(![...set].some(x=>x!==0)&&!calls.length&&!/không đổi/.test(m[5]))continue;/* nothing of that key moved and no write: a story line */
      const nums=[m[5]].concat(m[6]?[m[6]]:[]).map(x=>x==="không đổi"?0:+x.replace("−","-"));const ok=nums.every(n=>set.has(n));pieces++;famAdd(k,ok);
      if(!ok)out.push({lab:lab+(m[3]||""),n:nums.join(" đến "),landed:[...set].join("|"),txt:t.slice(Math.max(0,m.index-50),m.index+50)})}}}
   for(const ln of lines){const t=plain(ln);let m;RX.lastIndex=0;while((m=RX.exec(t))){const k=K[m[2]];const pre=t.slice(0,m.index+m[1].length);const cl=pre.split(/[.;«»]/).pop();if(NMS().some(x=>pre.endsWith(x+" ")||pre.endsWith(x+": ")||(cl.includes(x)&&!/ngươi|của ngươi/.test(cl))))continue;/* another person named right before the piece (no LW mark) */const n=m[3]==="không đổi"?0:+m[3].replace("−","-");pieces++;
     const set=new Set(calls.map(c=>c[k]));for(const c of wcalls)if(k in c)set.add(c[k]);/* R2: every write seen by the step accessors too */set.add(Math.round(a[k]-b[k]));const touched=calls.some(c=>c[k]!==0)||a[k]!==b[k];
     if(!touched&&!calls.some(c=>k in c))continue;/* no apply this step: a story line, not a result of this tap */
     const ok=set.has(n);if(!ok)out.push({lab:m[2],n,landed:[...set].join("|"),txt:t.slice(Math.max(0,m.index-50),m.index+40)})}}};
  for(let i=0;i<rounds&&!S.dead;i++){step(()=>rivalsBuoi());let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis&&!x.off);if(O.length){const c=O[pick(O.length)];step(()=>c.go())}}Q.length=0;if(S.mg)S.mg=null;step(()=>endTurn())}
  return {out,pieces,fam}},[seed,rounds]);
 await close();return {...r,errs}};
(async()=>{const root=process.argv[2]||'.';const seeds=(process.argv[3]||"1,2,3").split(",").map(Number),rounds=+(process.argv[4]||120),SHOW=process.argv.includes('--show');let bad=0,pc=0;const byT={},FAM={};
 for(const sd of seeds){const r=await run(root,sd,rounds);bad+=r.out.length;pc+=r.pieces;console.log(`seed ${sd}: her result pieces ${r.pieces}, mismatch ${r.out.length}${r.errs.length?", page errors "+r.errs.length:""}`);
  for(const f in r.fam){FAM[f]=FAM[f]||[0,0];FAM[f][0]+=r.fam[f][0];FAM[f][1]+=r.fam[f][1]}
  for(const o of r.out){const key=o.txt.replace(/[+\-−]?\d+/g,"#").slice(0,70);byT[key]=(byT[key]||0)+1;if(SHOW)console.log(`  ${o.lab} ${o.n} landed ${o.landed} «${o.txt}»`)}}
 const T=Object.entries(byT).sort((a,b)=>b[1]-a[1]);console.log("| printed piece (numbers as #) | mismatches |\n|---|---|");for(const [k,v] of T.slice(0,40))console.log(`| ${k.replace(/\|/g,"/")} | ${v} |`);
 console.log("| family (R2 wide check, her + NPC + servants + children) | pieces | mismatch |\n|---|---|---|");for(const f in FAM)console.log(`| ${f} | ${FAM[f][0]} | ${FAM[f][1]} |`);
 console.log(`pieces ${pc}, mismatch ${bad}`);console.log(bad?"FAIL":"PASS");process.exit(bad?1:0)})();
