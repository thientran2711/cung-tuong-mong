/* review/d-evid-door — the ONE door «Chứng cứ» + 3 pools + one-button Vu oan / Minh oan, on the real page (her + NPCs, law 1).
   usage: node dev/test/evid-door.js <url> [W=755] [H=1000] [shotDir]   exit 1 on a FAIL / page error.   MUTATE=1 breaks the door (old flat rows) → must FAIL.
   1 door table: P11 «Chứng cứ» holds every evidence trade; P12 / P15 gone; P16 «Vu oan» TIER; NPC deeds read the same tiers (DOOR.ofKey).
   2 card door: L1 = Giao dịch · nhẹ / Uy hiếp · vừa / Tố giác · nặng (+ Thôi); Giao dịch → L2 Mua / Bán / Đổi and nothing deeper (law 2, depth ≤ 2).
   3 pools (OD L2934): summary row «Nhẹ x/3+ · Vừa y/4+ (nhân chứng a/1+) · Nặng z/5+ (nhân chứng b/2+)», needs = BAL + rank plus; tier word on every record row.
   4 Vu oan Nhẹ / Vừa / Nặng: pieces land in that pool (+ a bought witness for Vừa / Nặng); Minh oan clears them and the framer carries a Vừa deed; on TRUE
     evidence Minh oan fails; an NPC framing her goes through the same act; her Minh oan from the holder's panel.
   5 real tap (both sizes): the Chứng cứ panel → «Giao dịch» → the L2 card (Mua / Bán / Đổi), no horizontal overflow. */
const {chromium}=require('playwright');const [,,URL,W='755',H='1000',DIR]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));const MUT=!!process.env.MUTATE;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false})
 await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove());Q.length=0;try{closeModal()}catch(e){}render()});
 const R=await p.evaluate(async(MUT)=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);const T=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();const r0=Math.random;
  if(MUT){const R1=DOOR.rowsJ2;EVDOOR.l1=(M)=>M.map(m=>({n:m.n,x:m.x,go:m.go}))}
  const win=f=>{Math.random=()=>0;try{return f()}finally{Math.random=r0}};const lose=f=>{Math.random=()=>0.999;try{return f()}finally{Math.random=r0}};
  const L=liveRivals(true).filter(x=>!x.queen&&!x.out&&!sameHouse(S,x));const v=L[0],w=L[1];
  const clean=x=>{x.wrongs=[];x.dw=0;x.schemes=0;x.dws=0;x.ev=0;x.evm={};x.evc={};x.ewc={};x.evq={};x.wsee={};x.voL=[]};
  const reset=()=>{for(const x of [S,v,w])clean(x);try{CHM.clear()}catch(e){}S.rank=3;v.rank=3;w.rank=3;S.bac=500;w.bac=500;v.bac=300;Q.length=0;BAL.vuoan.mo.npc=0;try{k61Know(v,"",true,2);k61Know(w,"",true,2)}catch(e){}S.met=S.met||{};S.met[v.id]=wk();S.met[w.id]=wk()};
  /* 1 door table */
  const P11=DOOR.byK("P11"),P16=DOOR.byK("P16");
  ok(P11&&P11.n==="Chứng cứ"&&!DOOR.byK("P12")&&!DOOR.byK("P15")&&["accuse","uyhiep","banphe","muachung","doichung","dbmua","dbdoi"].every(k=>P11.acts.a.includes(k)),`door table: P11 «Chứng cứ» holds every evidence trade; P12 / P15 folded (${P11&&P11.acts.a.join(",")})`);
  ok(P16&&P16.n==="Vu oan"&&ONE.mode("P16")==="tier"&&["vonhe","vovua","vonang"].every((k,i)=>DOOR.ofKey(k).tier===["nhẹ","vừa","nặng"][i]),`door «Vu oan» P16 TIER Nhẹ · Vừa · Nặng`);
  const TW={muachung:"nhẹ",banphe:"nhẹ",doichung:"nhẹ",dbmua:"nhẹ",dbdoi:"nhẹ",uyhiep:"vừa",accuse:"nặng",dbtrom:"nặng"};const bad=Object.keys(TW).filter(k=>{const m=DOOR.ofKey(k);return !m||m.tier!==TW[k]});
  ok(!bad.length,`two-way (law 1): an NPC deed reads the same tier ${bad.length?"BAD "+bad.join(","):"(8 acts)"}`);
  ok(["vonhe","vovua","vonang"].every(k=>BANDS.some(b=>b[2].includes(k))),`NPC minds can pick Vu oan (j24 BANDS)`);
  /* 2 card door rows */
  reset();for(let i=0;i<4;i++){deedAdd(v,"vp",null,1,"ăn vận vượt phẩm")}deedAdd(S,"trip",v,1,"ngáng chân nàng");try{CHM.clear()}catch(e){}evA(S,v,chNeed(v,"vp"),"vp");evA(v,S,1,"nhe");evA(v,w,1,"nhe");
  const i=rivals.indexOf(v);const c=PEND.door({r:i,k:"P11"});const N=c?c.o.map(r=>T(r.n).replace(/ · tội .*$/,"").replace(/Chứng cứ \d+\/\d+.*$/,"").trim()):[];
  ok(N.join("|")==="Giao dịch · nhẹ|Uy hiếp · vừa|Tố giác · nặng|Thôi",`card door L1 rows: ${N.join(" | ")}`);
  ok(c&&c.o.filter(r=>T(r.n)!=="Thôi").every(r=>/tốn:/.test(r.x)&&!/%/.test(r.x)),`every L1 row says Tốn before the tap, no % (law 3 / 7)`);
  {Q.length=0;const g=c&&c.o[0];if(g&&g.go)g.go();const q=Q[Q.length-1];const qo=q?(q.o||q.opts||[]):[];const n2=qo.map(r=>T(r.n));
   ok(q&&/Giao dịch/.test(q.t||"")&&n2.filter(x=>x!=="Thôi").every(x=>["Mua","Bán","Đổi"].includes(x))&&n2.length>=2,`Giao dịch → L2 ${n2.join(" | ")}`);
   ok(q&&qo.length&&qo.every(r=>T(r.n)==="Thôi"||/tốn:/.test(r.x||"")),`every L2 row is an act with its own Tốn (no third level)`);Q.length=0}
  /* 3 pools */
  {const s=chSumRow(S,v);const B=BAL.charge,rk=B.rkPlus[rkOf(v)]||0;const want=`Nhẹ ${chHave(S,v,"nhe")}/${B.tier.nhe.need+rk} · Vừa 0/${B.tier.vua.need+rk} (nhân chứng 0/${B.wit.need.vua+rk}) · Nặng 0/${B.tier.nang.need+rk} (nhân chứng 0/${B.wit.need.nang+rk})`;
   ok(s&&s[1]===want,`summary row «${s&&s[1]}» = BAL «${want}»`);
   ok(B.tier.nhe.need===3&&B.tier.vua.need===4&&B.tier.nang.need===5&&B.tier.tu.need===6&&B.wit.need.nhe===0&&B.wit.need.vua===1&&B.wit.need.nang===2&&B.wit.need.tu===3,`BAL pools Nhẹ 3/0 · Vừa 4/1 · Nặng 5/2 · tử tội 6/3`);
   const E=evidenceOf(v);ok(E.items.length&&E.items.every(e=>e.pool),`tier word on every record row (${E.items.map(e=>e.pool).join(",")})`);
   ok(chPool("vp")==="nhe"&&chPool("uh")==="nhe"&&chPool("hd")==="vua"&&chPool("kq")==="vua"&&chPool("vo")==="vua"&&chPool("mh")==="nang"&&chPool("tt")==="nang",`every kind maps to ONE pool (kq Khi quân giấu thai = Vừa)`)}
  {/* old save: a per-charge store folds into its pool */const m={vp:2,uh:1,hd:1};chFold(m);ok(m.nhe===3&&m.vua===1&&!m.vp&&!m.uh,`old save store {vp:2,uh:1,hd:1} → ${JSON.stringify(m)}`)}
  {/* tử tội = a Nặng deed that really took a life */reset();const d=deedAdd(v,"poison",w,1,"bỏ độc");try{CHM.clear()}catch(e){}const x0=chTier(v,"nang");const al=w.alive;w.alive=false;try{CHM.clear()}catch(e){}const x1=chTier(v,"nang");w.alive=al;
   ok(x0==="nang"&&x1==="tu",`Nặng ${x0} → victim dead → ${x1}`)}
  /* 4 Vu oan / Minh oan */
  reset();const cf=window.caught;window.caught=()=>"";try{
   const got=[0,1,2].map(j=>{const k=BAL.vuoan.k[j],P=BAL.vuoan.P[j];const h0=chHave(S,v,P);const r=T(win(()=>ACT[k].f(S,v)));return [P,chHave(S,v,P)-h0,r]});
   ok(got.every(g=>g[1]===BAL.vuoan.n[BAL.vuoan.P.indexOf(g[0])]),`Vu oan Nhẹ/Vừa/Nặng pieces land in their pool: ${got.map(g=>g[0]+"+"+g[1]).join(" ")} · «${got[1][2].slice(0,120)}»`);
   ok(got.every(g=>/(cài|thư mạo bút tích|mua)/.test(g[2])&&/chứng cứ tội (nhẹ|vừa|nặng)/.test(g[2])),`result names what was done + the pool`);
   const fr=T(win(()=>voMinh(v,S)));ok(/minh oan được/.test(fr)&&chHave(S,v,"nang")===0&&(S.wrongs||[]).some(d=>d&&d.k==="frame"),`Minh oan clears the newest plant, framer charged: «${fr.slice(0,140)}»`);
   reset();for(let k=0;k<3;k++)deedAdd(v,"vp",null,1,"xa xỉ");try{CHM.clear()}catch(e){}evA(S,v,2,"vp");const tr=T(win(()=>voMinh(v,S)));ok(/là thật/.test(tr)&&chHave(S,v,"nhe")===2,`Minh oan on TRUE evidence fails (law 6a): «${tr}»`);
   reset();const nr=T(win(()=>ACT.vovua.f(w,S)));ok((S.voL||[]).length===1&&chHave(w,S,"vua")>0,`NPC frames her through the same act: «${nr.slice(0,120)}»`);
   const E=evidenceOf(w);ok(E&&(E.back||[]).some(a=>a.k==="minhoan"),`her «Minh oan» button sits in the holder's panel`);
   const mr=T(win(()=>ACT.minhoan.f(S,w)));ok(/minh oan được/.test(mr)&&chHave(w,S,"vua")===0&&chHave(S,w,"vua")>0,`her Minh oan: «${mr.slice(0,150)}»`);
   /* 6 (E2-EVID-DOOR-2, RV-E2-11 #1 / #3 / #4) */
   ok(BAL.vuoan.k.every(k=>H95.has(k)),`#1 the NPC motive gate (j95 H95) covers the vo* acts`);
   ok(BANDS.every(b=>!b[2].some(k=>VO_OLD.includes(k)))&&RVGRP.every(g=>!g[1].some(k=>VO_OLD.includes(k))),`#1 old roads frame / plant / giahoa gone from every BANDS / RVGRP list`);
   /* RV-E2-18 #1 (law 1): the NPC mind menu offers the one-tap Vu oan at EVERY band — band 1 / 2 / 3 → vonhe / vovua / vonang (the tier voTierFor gives),
      never an old key, never an EMPTY menu (the old check passed on an empty one); measured for every live consort toward her and toward each other */
   reset();{const b0=bandVT,mo0=window.motiveOK,nk0=window.npcKnows;let B=1;bandVT=function(a,t){return B};window.motiveOK=()=>({ok:true,why:"test"});window.npcKnows=()=>true;
    const D=liveRivals(true).filter(x=>x!==S&&x.alive&&!x.out&&!x.coop).slice(0,6);const bad=[],hit={1:0,2:0,3:0},tot={1:0,2:0,3:0},seen=[];
    try{for(const b of [1,2,3]){B=b;for(const a of D){a.bac=Math.max(a.bac||0,500);for(const t of [S].concat(D)){if(t===a||sameHouse(a,t))continue;const M=win(()=>mindMenu(a,t));tot[b]++;
       window.__voRaw=1;let raw=[];try{raw=win(()=>mindMenu(a,t))/* same rolls as M (some layers roll: a slip, a mood) */}finally{window.__voRaw=0}const had=raw.some(x=>VO_OLD.includes(x[0]))/* the old roads LIVE would offer here */;
       const i=voTierFor(a,t),want=i>=0?BAL.vuoan.k[i]:null;if((had&&!M.length)||M.some(x=>VO_OLD.includes(x[0]))||(want&&had&&!M.some(x=>x[0]===want)))bad.push(`${b}:${a.name}>${t===S?"S":t.name}[${M.map(x=>x[0]).join(",")}]`);else if(want&&had)hit[b]++}}}
     /* a mind run on the band's key lands the Vừa / Nặng act itself */
     const F={};for(const k of BAL.vuoan.k){F[k]=ACT[k].f;ACT[k].f=function(a,t){seen.push(k);return F[k].apply(this,arguments)}}
     const pt0=BAL.ptime.on;BAL.ptime.on=false/* jptime: an NPC away sends a servant and the act lands later; here it runs now */;
     try{for(const b of [2,3]){B=b;const k=BAL.vuoan.k[b-BAL.vuoan.bandOff];for(const a of D.filter(x=>!sameHouse(x,S))){a.bac=500;if(voTierFor(a,S)!==b-BAL.vuoan.bandOff)continue;win(()=>mindRun(a,S,k));if(seen.includes(k))break}}}/* the first doer whose gates (time, place, cooldown) let her act now */finally{for(const k in F)ACT[k].f=F[k];BAL.ptime.on=pt0}}
    finally{bandVT=b0;window.motiveOK=mo0;window.npcKnows=nk0}
    ok(!bad.length&&hit[1]>0&&hit[2]>0&&hit[3]>0,`#1 NPC mind menu: band 1 / 2 / 3 hold vonhe / vovua / vonang wherever the old roads stood (${hit[1]}/${tot[1]} · ${hit[2]}/${tot[2]} · ${hit[3]}/${tot[3]}), no old key, never empty ${JSON.stringify(bad.slice(0,4))}`);
    ok(seen.includes("vovua")&&seen.includes("vonang"),`#1 an NPC mind run at band nặng / sát hại lands Vu oan Vừa / Nặng [${seen.join(",")}]`)}
   reset();{const L=VO_ALIAS||[];ok(!OWN70.frame&&!OWN70.plant&&!OWN70.giahoa&&!j70Wants(v,"frame"),`#2 j70: OWN70 has no old framing key, «Bày mưu» never opens for frame`);
    const c=start70(v,"frame");ok(c&&c.pid==="door"&&c.pp&&c.pp.k==="P16",`#2 start70(v,"frame") (any old caller) → the ONE «Vu oan» door P16 [${c&&c.pid}]`);
    /* E2-DCHAIN-1 restack on LIVE d0edf060: LIVE's jev3 (E2 tier pass, law 2 ONE FLAT SET) re-tiers the threat card into Nhẹ «Giữ mình» · Vừa «Xin Thái hậu che chở» ·
       Nặng «Ra đòn trước» (accuse, else spy); the stack's «Vu oan nàng trước» row is not one of them (Vu oan stays the P16 door on the person). What this
       check guards stays: no «Bày mưu» plot chain on the card, ≤3 rows, every row one tap (no row opens a plot card) */
    const O=thrOpts70(v);const tx=O.map(o=>o.n||"");ok(!tx.some(n=>/Bày mưu/.test(n))&&O.length<=3,`#2 threat card «Lời cảnh báo»: no «Bày mưu» chain, ≤3 rows (LIVE flat set) [${tx.join(" | ")}]`);
    {let bad=[];for(const r of O){Q.length=0;try{r.go&&r.go()}catch(e){}const q=Q[0];if(q&&(q.pid==="plot70"||/Bày mưu/.test(String(q.t||""))))bad.push(r.n)}Q.length=0;ok(!bad.length,`#2 no threat row opens a plot card [${bad.join(" | ")}]`)}
    ok(!(SG&&SG.K&&(SG.K.frame||SG.K.plant||SG.K.giahoa)),`#2 jsgame: no scheme mini-game on the old keys`);
    ok(["BIG","CRIME","ACAUGHT","DIRTY","EMO_HARM","RT_HARM","MIND_MENU","ORD70.canh","ORD70.giuchung"].every(n=>L.includes(n))&&ORD70.giuchung.acts.includes("vovua")&&BIG.includes("vonang"),`#2 law 11: tables keyed by the old act read vo* (her defence orders, BIG, crime, memory) [${L.join(",")}]`)}
   reset();{/* the redirect itself, measured with a spy on the vo* acts (the act's own roll / caught are tested above); a doer from another palace who stands with v */
    const u=liveRivals(true).find(x=>x!==v&&x!==S&&!x.out&&!x.queen&&!sameHouse(x,v)&&!x.coop)||w;u.bac=500;u.voL=[];v.voL=[];
    const seen=[];const F={};for(const k of BAL.vuoan.k){F[k]=ACT[k].f;ACT[k].f=function(a,t){seen.push(k);return F[k].apply(this,arguments)}}
    const mo0=window.motiveOK,nk0=window.npcKnows;window.motiveOK=()=>({ok:true,why:"test"})/* j95: the doer needs a grudge on the target (tested by j95) */;window.npcKnows=()=>true/* j61: she acts only on someone she knows */;
    const pt0=BAL.ptime.on;BAL.ptime.on=false/* jptime: an NPC away sends a servant and the act lands later; here it runs now */;
    let r="";try{const U=[u].concat(liveRivals(true).filter(x=>x!==u&&x!==v&&x!==S&&!x.out&&!x.queen&&!sameHouse(x,v)&&!x.coop&&!x.confined));/* RV-E2-18 #4 family (deterministic tests): an earlier check may have charged / confined the first doer → the next one */
     for(const d of U.slice(0,5)){seen.length=0;v.voL=[];d.bac=500;r="";for(const k of VO_OLD){r+=T(win(()=>runAct(d,v,k)))+" / "}if(seen.length===3){r+=T(win(()=>wdFrame(d,v)));break}}}finally{for(const k in F)ACT[k].f=F[k];window.motiveOK=mo0;window.npcKnows=nk0;BAL.ptime.on=pt0}
    ok(seen.length===3&&(v.voL||[]).length>=3&&!Q.some(q=>/vuoan|wdframe/.test(JSON.stringify(q.pp||q.p||q.pid||""))),`#1 runAct frame / plant / giahoa → vo* acts [${seen.join(",")}], wdFrame (giá họa) → Vu oan (voL ${(v.voL||[]).length}): «${r.slice(0,140)}»`)}
   reset();{const d=PEND.vuoan({a:key(w),why:"bị vu dùng bùa ngải"});const n=d?d.o.map(o=>T(o.n)):[];ok(n.join("|")==="Minh oan"&&/cách:/.test(d.o[0].hint||"")&&/tốn:/.test(d.o[0].j67||""),`#1 PEND.vuoan = ONE button [${n.join(" | ")}] «${d&&T(d.o[0].hint).slice(0,90)}»`)}
   reset();{let d=null;try{d=PEND.wdframe({a:key(w),k:"tramphuong"})}catch(e){}const n=d?d.o.map(o=>T(o.n)):[];ok(n.join("|")==="Minh oan|Nhận lỗi, xin khoan hồng",`#1 PEND.wdframe = ONE Minh oan button + the confess road (law 1, E2-DCHAIN-1) [${n.join(" | ")}]`)}
   reset();{const i2=rivals.indexOf(v);const c=PEND.door({r:i2,k:"P16"});const X=c?c.o.filter(o=>T(o.n)!=="Thôi").map(o=>String(o.x||"")):[];
    ok(X.length===3&&X.every(x=>/thành: <span class="g">nắm thêm \d+ chứng cứ về nàng \(mức (nhẹ|vừa|nặng)\)/.test(x)&&!/<span class="g">[^<]*·[^<]*<\/span>/.test(x)),/* E2-EVID-DOOR-4: the words the kit face keeps, no « · » inside a gain span; the RENDERED card: evid-card-scan.js */`#3 Vu oan rows mark the pieces as the gain (${X.map(x=>T(x).replace(/^.*thành:/,"thành:").slice(0,48)).join(" | ")})`);
    ok(/class="g"/.test(AOUT.vonhe[0])&&/class="g"/.test(AOUT.minhoan[0]),`#3 AOUT vo* / minhoan Thành marked as gain`)}
   /* RV-E2-18 #3 (VANPHONG person word): the whole vo* / Minh oan text family read with HER as the target says «ngươi», never «nàng»; with her as the
      doer it opens «Ngươi»; every tier × every real way (cài / thư / mua), the exposed / failed lines and both Minh oan lines */
   {const bad=[];const chk=(s,who)=>{s=T(s);if(who==="tS"&&/nàng/.test(s))bad.push(s.slice(0,120));if(who==="aS"&&s&&(s.includes(S.name)||/^Nàng /.test(s)))bad.push(s.slice(0,120))/* her as the doer is «ngươi», never her name or «nàng» */};
    const o0=window.odA,c0=window.caught;
    for(let rep=0;rep<12;rep++)for(let i=0;i<3;i++){reset();w.bac=500;S.bac=500;chk(voHit(w,S,i),"tS");reset();chk(voHit(S,v,i),"aS")}
    reset();caught=()=>"";odA=()=>0;try{chk(voDo(w,S,1),"tS");chk(voDo(S,v,1),"aS")}finally{odA=o0;caught=c0}
    reset();caught=()=>"[x] ";try{chk(voDo(w,S,1).replace(/^\[x\] /,""),"tS")}finally{caught=c0}
    reset();chk(voMinh(S,w),"aS");reset();win(()=>voHit(w,S,1));odA=()=>0;try{chk(voMinh(S,w),"aS")}finally{odA=o0}reset();win(()=>voHit(w,S,1));odA=()=>100;try{chk(voMinh(S,w),"aS")}finally{odA=o0}
    ok(!bad.length,`#3 vo* / Minh oan text family: her as target → «ngươi», her as doer → «ngươi» (never her name) (3 tiers × 12 draws + lộ / hỏng / Minh oan lines) ${JSON.stringify(bad.slice(0,3))}`)}
   reset();{const inv0=S.inv;S.inv=(S.inv||[]).filter(e=>!(IT[e.k]&&itm(e.k).il));const c0=(v.inv||[]).filter(e=>e&&e.k==="thumao").length;const r=T(win(()=>ACT.vonhe.f(S,v)));S.inv=inv0;const L=(v.inv||[]).filter(e=>e&&e.k==="thumao");
    ok(IT.thumao&&L.length===c0+1&&L.some(e=>e.gh===key(S)&&e.pl)&&/thư mạo bút tích/.test(r),`#4 «thư mạo bút tích» is a real item in her chest, traceable to the framer: «${r.slice(0,110)}»`);
    const m=T(win(()=>voMinh(v,S)));ok((v.inv||[]).filter(e=>e&&e.k==="thumao").length===c0&&/thư mạo bút tích bị đốt/.test(m),`#4 Minh oan finds and burns the letter: «${m.slice(0,140)}»`)}
  }finally{window.caught=cf}
  Math.random=r0;return out},MUT);
 let fails=0;for(const [c,m] of R){console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++}
 /* 5 real tap */
 await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}const L=liveRivals(true).filter(x=>!x.queen&&!x.out&&!sameHouse(S,x));const v=L[0],w=L[1];for(const x of [S,v])x.voL=[];
  v.wrongs=[];v.evc={};v.ev=0;S.evc={};S.rank=3;v.rank=3;S.bac=500;for(let i=0;i<4;i++)deedAdd(v,"vp",null,1,"ăn vận vượt phẩm");deedAdd(S,"trip",v,1,"ngáng chân nàng");try{CHM.clear()}catch(e){}
  evA(S,v,chNeed(v,"vp"),"vp");evA(v,S,1,"nhe");try{k61Know(v,"",true,2)}catch(e){}S.met=S.met||{};S.met[v.id]=wk();kitEvidencePanel(v)});await sleep(1500);
 await p.evaluate(()=>document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove()));
 const panel=await p.evaluate(()=>[...document.querySelectorAll('#modal button.opt')].map(b=>b.innerText.replace(/\s+/g," ").slice(0,40)));
 if(DIR)await p.screenshot({path:`${DIR}/evid-door-panel-${W}x${H}.png`});
 let clicked=false;try{await p.locator('#modal button.opt',{hasText:'Giao dịch'}).first().click({timeout:5000});clicked=true}catch(e){}await sleep(1200);
 /* RV-E2-11: a queued notice that is not this door (e.g. the «Bộ sưu tập» title once the Vu oan items fill her chest) is closed first, the L2 card must follow */
 for(let k=0;k<4;k++){const t=await p.evaluate(()=>{const M=document.getElementById('modal');return M?M.innerText:''});if(/Mua/.test(t)&&/Bán|Đổi/.test(t))break;await p.evaluate(()=>{const x=document.querySelector('#modal .kx,#modal [data-x],#modal button[aria-label="Đóng"]');if(x)x.click();else try{closeModal()}catch(e){}});await sleep(900)}
 const l2=await p.evaluate(()=>{const M=document.getElementById('modal');return {t:M?M.innerText.replace(/\s+/g," ").slice(0,300):"",ov:document.scrollingElement.scrollWidth>innerWidth+1}});
 if(DIR)await p.screenshot({path:`${DIR}/evid-door-l2-${W}x${H}.png`});
 const okT=clicked&&/Mua/.test(l2.t)&&/Bán|Đổi/.test(l2.t)&&!l2.ov&&panel.some(x=>/Giao dịch/.test(x))&&panel.some(x=>/Tố giác/.test(x));
 console.log((okT?"PASS ":"FAIL ")+`real tap ${W}x${H}: panel [${panel.join(" | ")}] → Giao dịch clicked ${clicked} → «${l2.t.slice(0,160)}» overflow ${l2.ov}`);if(!okT)fails++;
 console.log('page errors:',errs.length,JSON.stringify(errs.slice(0,3)));if(errs.length)fails++;
 console.log(fails?`evid-door: ${fails} FAIL`:'evid-door: ALL PASS');await b.close();process.exit(fails?1:0)})();
