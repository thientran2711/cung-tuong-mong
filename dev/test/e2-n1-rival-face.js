/* E2-N1-RIVAL r3 — RENDERED face + order check of the area-(a) flat tier plaques (RV-E2-13 FAIL 1 + 2; START_CORE law 2 + law 3, OD L2897).
   On the real game DOM (person pop-up card #popw → kitPick plaques button.kpk-b), Fold 755x1000 + iPad 1180x820, scenarios dau / cao / hh / con × every place ×
   every rival / Hoàng hậu / chest pop-up × every tab. For each plaque titled «<việc> · nhẹ|vừa|nặng» of a flat door (ONE.FLAT, option a.ftier):
     F1 the plaque face (lifted face block, kit §98.20b) carries another tier: a WORD-CLEAR-2 tier label («Nhẹ <việc>» / «Vừa …» / «Nặng …») or the name of a
        variant that is NOT in its own tier (the door's whole table, RV-E2-13 item 1)
     F2 the face (plaque + the card it stands for) names none of its own tier's pool variants (law 3: which ways can run)
     F3 (card behind the plaque) a tier with ≥ 2 pool variants lacks «ra một trong» or lists a variant outside the pool (the pick never runs it)
     F4 the face lacks Tốn, Được or Mất (law 3 «before: Tốn / Được / Mất + odds word»)
     F5 the face lacks the odds word while its card shows one (an open plot rolls; a sure way — no roll — has none on either)
     G0 / G1 the Được row is empty / holds HER OWN loss (thiện cảm −, oán ta +, her ghen +, quý ta −: RV-E2-24 FAIL 1; the TARGET's «nàng ghen +» is the deed, RV-E2-24 fix (b)); TT a doubled «ta ta» on the raw face;
     R1 a raw motive number on the face («cớ: ghen 31»)
     P1 (report-only until KIT READY) the lifted plaque face drops the card's Ghi chú row «ra một trong: …» (kitFaceOf reads odds / Tốn / Được / Mất only)
     O1 (law 2, KIT REQUEST kitPick, report-only until KIT READY: ORDER=1 makes it fail) the plaques of one set are not adjacent nhẹ → vừa → nặng on screen
   usage: node dev/test/e2-n1-rival-face.js [index.html] [WxH] → exit 1 on any F fail. */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');const {chromium}=require('playwright');
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const URL='file://'+path.resolve(process.argv[2]||path.join(ROOT,'dev/index.html'));const VPS=process.argv[3]?[process.argv[3]]:['755x1000','1180x820'];
const sleep=t=>new Promise(r=>setTimeout(r,t));
const RUN=async()=>{const sleep=t=>new Promise(r=>setTimeout(r,t));window.__bot=1;window.__kpcard=1;window.__awoff=1;
 const C={pop:0,plq:0,G0:0,G1:0,TT:0,R1:0,F1:0,F2:0,F3:0,F4:0,F5:0,O1:0,sets:0},BAD=[],SAMPLE=[];const bad=(k,s)=>{C[k]++;if(BAD.length<60||k!=="O1"&&BAD.length<120)BAD.push(k+" "+s)};
 const T=e=>String(e&&e.textContent!=null?e.textContent:e||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().replace(/nàng ta(?!\p{L})/gu,"nàng");/* r4 nit: LIVE writes «nàng ta» on screen, the way names keep «nàng» — compared as one */const TI=["nhẹ","vừa","nặng"];
 const go=k=>{Q.splice(0);used=0;S.confined=0;popIdx=null;window.__j77etq=1;window.__accStay=1;window.__walkFree=1;try{goTo(k)}catch(e){}finally{window.__j77etq=0;window.__accStay=0;window.__walkFree=0}return S.place===k};
 const places=()=>["home","tn","kn","vuon"].concat(rivals.filter(v=>v&&v.alive&&!v.out).map(v=>palaceOf(v))).filter((x,i,a)=>x&&a.indexOf(x)===i);
 const seen=new Set();
 for(const sc of ["dau","cao","hh","con"]){AA.scen(sc);S.bac=9999;
  for(const k of places()){if(!go(k))continue;try{tab='act';render()}catch(e){}await sleep(150);const P=curPeople();
   for(let i=0;i<P.length;i++){const p=P[i];if(!p||!["rival","hh","chest"].includes(p.kind))continue;const key=sc+"|"+k+"|"+p.kind+"|"+(p.name||"");if(seen.has(key))continue;seen.add(key);
    let A=[];try{A=talkOpts(p)}catch(e){continue}const FL=A.filter(a=>a&&a.ftier&&ONE.FLAT.has(a.door));if(!FL.length)continue;
    /* the door's members per tier (pool = what the tap can run) */
    const info={};const byDoor={};for(const a of FL)(byDoor[a.door]=byDoor[a.door]||[]).push(a);
    for(const a of FL){const r=DOOR.byK(a.door);if(!r||!Array.isArray(a.m))continue;const ti=a.ftier;/* a.m = the tier's own members (jone flat button) */
     const own=a.m.map(m=>T(m.n));const other=byDoor[a.door].filter(x=>x!==a&&Array.isArray(x.m)).flatMap(x=>x.m.map(m=>T(m.n))).filter(n=>!own.includes(n));
     const pool=ONE.pool(r,a.m).map(m=>T(m.n));info[`${r.n} · ${ti}`]={a,r,own,other,pool,set:r.n,ti}}
    popIdx=i;try{renderStage()}catch(e){continue}await sleep(400);let pc=document.querySelector('#popw .pc');if(!pc)continue;C.pop++;
    const nt=Math.max(1,pc.querySelectorAll('.pctabs [data-pct]').length);
    for(let t=0;t<nt;t++){if(nt>1){const tb=[...document.querySelectorAll('#popw .pctabs [data-pct]')][t];tb&&tb.click();await sleep(350)}
     const plq=[...document.querySelectorAll('.kpk button.kpk-b')];const titles=plq.map(x=>T(x.querySelector('.kfoc-t b')));
     /* O1: one set's plaques adjacent, nhẹ → vừa → nặng (screen order = DOM order of the plaques) */
     const bySet={};titles.forEach((n,j)=>{const f=info[n];if(f)(bySet[f.set]=bySet[f.set]||[]).push([j,f.ti])});
     for(const s in bySet){const L=bySet[s];C.sets++;const ord=L.map(x=>TI.indexOf(x[1]));if(L.some((x,q)=>q&&(x[0]!==L[q-1][0]+1||ord[q]<ord[q-1])))bad("O1",`${sc} ${k} ${p.kind} tab ${t}: «${s}» split on screen: ${titles.join(" | ").slice(0,200)}`)}
     const pc2=document.querySelector('#popw .pc');const pane=pc2&&(pc2.querySelector('.pcr .pcg.on')||pc2.querySelector('.pcr'));
     const nmB=b=>T(b.querySelector('.kan'))||(()=>{const c=b.cloneNode(true);c.querySelectorAll('small,.kaart,.kpabox,.kainfo').forEach(x=>x.remove());return T(c)})();
     const cards=pc2?[...pc2.querySelectorAll('.pcb:not(.rows)>button')]:[];
     plq.forEach((x,j)=>{const f=info[titles[j]];if(!f)return;C.plq++;const sm=x.querySelector(':scope > small.kfoc-kb')||x.querySelector('.kfoc-t small');const face0=T(sm);
      const cb=cards.find(b=>nmB(b)===titles[j]);const cardT=cb?T(cb).replace(titles[j],""):"";if(!cb){C.nocard=(C.nocard||0)+1;if(!C.ncs)C.ncs=`cards ${cards.length}: `+cards.slice(0,8).map(nmB).join(" | ")+" ; plq "+titles.slice(0,5).join(" | ")}const face=face0+" ‖ "+cardT;/* the plaque face + the card it stands for (its Ghi chú row holds the ways) */
const lk=x.classList.contains('kfoc-off')||x.disabled;if(!lk&&f.pool.length>1&&!/ra một trong/i.test(face0))C.P1=(C.P1||0)+1;
      const rows={};if(sm)sm.querySelectorAll('.kr').forEach(r=>{rows[T(r.querySelector('.krl'))]=T(r.querySelector('.krv'))});
      if(SAMPLE.length<14&&!SAMPLE.some(s=>s.startsWith(titles[j]+" ")))SAMPLE.push(`${titles[j]} [${sc} ${p.kind}${lk?" locked":""}] ⇒ ${face.slice(0,260)}`);
      const lab=face.match(/(^|[\s:;·(])(Nhẹ|Vừa|Nặng) [A-ZĐÂÊÔƠƯ]/u);if(lab)bad("F1",`${sc} ${p.kind} «${titles[j]}»: tier label «${lab[2]} …» on the face: ${face.slice(0,120)}`);
      const oth=f.other.filter(n=>n&&new RegExp("(^|[^\\p{L}])"+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^\\p{L}]|$)","u").test(face)&&!f.own.some(o=>o.includes(n)));if(oth.length)bad("F1",`${sc} ${p.kind} «${titles[j]}»: other tier's variant on the face: ${oth.join(", ")}`);
      const nm=(lk?f.own:f.pool).filter(n=>face.includes(n));if(!nm.length&&lk)C.P1=(C.P1||0)+1;/* a locked plaque names its way in the note only (kit plaque drops it: P1) */else if(!nm.length)bad("F2",`${sc} ${p.kind} «${titles[j]}»: names no variant of its tier (${f.pool.join(" / ")}): ${face.slice(0,900)}`);
      if(!lk&&f.pool.length>1){if(!/ra một trong/.test(face))bad("F3",`${sc} ${p.kind} «${titles[j]}»: ${f.pool.length} pool variants, no «ra một trong»`);
       const out=f.own.filter(n=>!f.pool.includes(n)&&face.includes("ra một trong")&&face.split("ra một trong")[1].includes(n));if(out.length)bad("F3",`${sc} ${p.kind} «${titles[j]}»: lists a way the pick never runs: ${out.join(", ")}`)}
      /* G0 (RV-E2-19 FAIL 1, law 3 + law 11): a harm / punish tier's plaque — open AND locked, one way or many — says what she GETS: the Được row holds the
         target's loss (the tier's «thành»), never empty / «không» / «Không được gì thêm» with the target's loss filed under Mất */
      {const dv=rows["Được"]==null?"":rows["Được"];if(!dv||/^(không|Không được gì thêm)$/i.test(dv)){C.G0=(C.G0||0)+1;C[lk?"G0l":"G0o"]=(C[lk?"G0l":"G0o"]||0)+1;bad("G0",`${sc} ${p.kind}${lk?" locked":""} «${titles[j]}»: Được empty: ${face0.slice(0,220)}`)}}
      /* G1 (RV-E2-24 FAIL 1, law 3 + law 11): her OWN loss never sits under Được — the target's regard / grudge / her jealousy changes (thiện cảm −, oán ta|ngươi +,
         ghen +, quý ta|ngươi −) are what SHE pays (Mất / Kèm), open AND locked */
      {const dv=rows["Được"]==null?"":rows["Được"];const g1=dv.match(/thiện cảm\s*[−-]|oán (?:ta|ngươi)\s*\+|(?<!nàng )(?<!nàng ta )ghen\s*\+|quý (?:ta|ngươi)\s*[−-]/u);if(g1){C[lk?"G1l":"G1o"]=(C[lk?"G1l":"G1o"]||0)+1;bad("G1",`${sc} ${p.kind}${lk?" locked":""} «${titles[j]}»: her own loss «${g1[0]}» under Được: ${face0.slice(0,220)}`)}}
      /* TT (RV-E2-24 «also seen»): a doubled pronoun «ta ta» on the RAW face text (T() folds «nàng ta» → «nàng» and would hide it); R1: no raw motive number «cớ: … 31» */
      {const raw=String(sm&&sm.textContent||"")+" ‖ "+String(cb&&cb.textContent||"");if(/(^|[^\p{L}])ta ta(?!\p{L})/u.test(raw)){bad("TT",`${sc} ${p.kind}${lk?" locked":""} «${titles[j]}»: «ta ta»: ${raw.replace(/\s+/g," ").slice(0,220)}`)}
       const rn=raw.match(/cớ:[^‖·)]*?\d+/);if(rn){bad("R1",`${sc} ${p.kind}${lk?" locked":""} «${titles[j]}»: raw motive number «${rn[0]}»`)}}
      const miss=["Tốn","Được","Mất"].filter(l=>!(l in rows));if(miss.length)bad("F4",`${sc} ${p.kind} «${titles[j]}»: face lacks ${miss.join("/")}: ${face0.slice(0,120)}`);
      if(!lk&&!(sm&&sm.querySelector('.kfoc-od,.kodm,.oc'))&&!new RegExp(KIT_ODDS.join("|")).test(face0)&&(cb?!!cb.querySelector('.kodm,.kodds,.oc')||new RegExp(KIT_ODDS.join("|")).test(cardT):true)/* r5: a SURE way (no roll: the Empress's «Khất bổng lộc», «Tịch thu») has no odds word on its card either — F5 = the card rolls but the plaque drops its word */)bad("F5",`${sc} ${p.kind} «${titles[j]}»: no odds word`)})}
    popIdx=null;try{renderStage()}catch(e){}}}}
 return {C,BAD,SAMPLE}};
(async()=>{let fail=0;for(const sz of VPS){const [W,H]=sz.split('x').map(Number);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},reducedMotion:'reduce',serviceWorkers:'block'});
  const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await sleep(1500);
  await p.evaluate(LIB);const R=await p.evaluate(RUN);await b.close();const c=R.C;
  console.log(`${sz}: pop-ups ${c.pop} flat plaques ${c.plq} sets ${c.sets} | G0 ${c.G0} (open ${c.G0o||0} · locked ${c.G0l||0}) G1 ${c.G1} (open ${c.G1o||0} · locked ${c.G1l||0}) TT ${c.TT} R1 ${c.R1} F1 ${c.F1} F2 ${c.F2} F3 ${c.F3} F4 ${c.F4} F5 ${c.F5} | O1 ${c.O1} · plaque without its ways note P1 ${c.P1||0} (report-only: KIT REQUEST plaque note row) · plaques with no card ${c.nocard||0} ${process.env.SAMPLE?c.ncs||"":""}${process.env.ORDER?"":" (report-only: KIT REQUEST kitPick)"} | page errors ${perr.length} ${perr.slice(0,2).join(' | ')}`);
  if(process.env.SAMPLE)R.SAMPLE.forEach(x=>console.log("  · "+x));R.BAD.sort((a,b)=>(a[0]==="O")-(b[0]==="O")).slice(0,25).forEach(x=>console.log("  "+x));
  if(c.G0+c.G1+c.TT+c.R1+c.F1+c.F2+c.F3+c.F4+c.F5+perr.length+(process.env.ORDER?c.O1:0)||!c.plq)fail=1}
 console.log(fail?"FAIL":"ALL PASS");process.exit(fail)})();
