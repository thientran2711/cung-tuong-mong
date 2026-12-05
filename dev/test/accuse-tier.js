/* review/d-accuse-tier (owner OD 29/11 ~23:50Z «… không biết được là cái chứng cứ nào là nó sẽ bị giáng cấp …»; MAIN rules (1)–(4)) — on the real page, her and an NPC (law 1).
   usage: node dev/test/accuse-tier.js <url> [W=755] [H=1000] [shotDir]   (exit 1 on a FAIL / page error)   MUTATE=1 breaks the 3-pool core (chPool = identity: kinds no longer fold) → must FAIL.
   Unit grid: charge (vp nhẹ·bổng, uh nhẹ·cấm túc, hd vừa, mh nặng) × proof count (need, need+per, need+2·per) × target (plain, pregnant, punished today, Đáp ứng, in lãnh cung):
   the PREVIEW (evidence row «Phạt», act line Được, plaque data accpProof) says the same weight + words the APPLIED penalty brings; reasons named in the result line;
   a miss shows Mất + Vì sao and the phản tọa at the same weight; an NPC accuser on her: her notice «Mức tội» = the weight, the jaccw warning record carries it.
   Real tap (shotDir): her evidence panel for a consort with 5 pieces of one charge — rows show «Phạt:» + «thêm k chứng cứ», both devices. */
const {chromium}=require('playwright');const [,,URL,W='755',H='1000',DIR]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));const MUT=!!process.env.MUTATE;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false})
 await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove());Q.length=0;try{closeModal()}catch(e){}render()});
 const R=await p.evaluate(async(MUT)=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);const r0=Math.random;Q.length=0;
  if(MUT){window.chPool=c=>c/* D-EVID-DOOR: kinds no longer fold into their pool */}
  const L=liveRivals(true).filter(x=>!x.queen);
  const clean=x=>{x.wrongs=[];x.dw=0;x.schemes=0;x.dws=0;x.dkeys=[];x.ev=0;x.evc={};x.ewc={};x.evq={};x.wsee={};x.punWk=null;x.punR=null;x.confined=0;x.mercy=1;x.nheWk=[];x.punDefer=null;x.preg=0;x.fake=0;x.coldLife=0;
   if(x!==S){x.scandal=0;x.affair=null;x.plan=null;x.out=false;x.alive=true;x.coldFrom=null;x.coldR=null;x.bac=300}};
  const reset=()=>{try{CHM.clear()}catch(e){}for(const x of L.concat([S]))clean(x);S.evc={};S.ewc={};S.evq={};S.out=0;S.coldFrom=null;S.coldRank=0;S.coldPend=null;S.confined=0;S.bac=500;Q.length=0;S.accw={};
   for(const x of liveRivals(true))if(x.queen)x.queen=false};
  const win=f=>{Math.random=()=>0;try{return f()}finally{Math.random=r0}};const lose=f=>{Math.random=()=>0.999;try{return f()}finally{Math.random=r0}};
  const DK={vp:"vp",uh:"trip",hd:"huydung",mh:"poison"};const T=h=>String(h||"").replace(/<[^>]+>/g,"");
  /* h holds n pieces of charge c on t, from a real deed of weight ≥ n (law 6a cap) */
  /* D-EVID-DOOR (OD L2934): the pool also needs its witnesses (Vừa 1 · Nặng 2 + rank plus) — real servants who were there */
  const witG=(h,t,c)=>{const wn=chWitNeed(t,c);if(chWit(h,t,c)>=wn)return;const ids=allServ().filter(s=>s&&s.sid!=null&&!s.out).slice(0,wn).map(s=>"s"+s.sid);for(const id of ids)chSawAdd(t,c,id);chWitS(h,t)[chPool(c)]=ids};
  const give=(h,t,c,n)=>{for(let i=0;i<Math.max(n,1);i++)deedAdd(t,DK[c],null,1,"việc "+c)/* one real deed per piece: the deed weight is re-read from BAL (jtruth deedSync), so n pieces need n deeds */;try{CHM.clear()}catch(e){}witG(h,t,c)/* witnesses first: a find while witnesses are short goes to a witness (chWitGo) */;evA(h,t,n,c);try{CHM.clear()}catch(e){}return chHave(h,t,c)};window.__give=give;/* E2-EVID-DOOR-2: the real-tap part (below) sets up a Tố giác the same way (n real deeds + the pool's witnesses) */
  const per=2/* D-EVID-DOOR OD L2934: extra pieces raise odds only — the grid still adds +per / +2·per pieces and expects the SAME weight */,O=BAL.charge.tierOrd;
  const expectX=(t,c,n)=>chTier(t,c)/* OD L2934: the pool's own weight whatever the count */;
  const A=L[0],B=L[1],G=L[2];
  /* state snapshot → what really fell */
  const snap=t=>({r:rkOf(t),out:!!(t===S?S.out:t.out),conf:t.confined|0,bac:t===S?S.bac:t.bac,def:!!t.punDefer});
  const fell=(a,z)=>z.def&&!a.def?"defer":z.out&&!a.out?"nang":z.r<a.r?"vua":z.conf>a.conf?"cam":z.bac<a.bac?"bong":"none";
  const want=(t,c,x,st)=>{if(st==="out"&&x!=="nhe")return"none"/* a nhẹ fine / cấm túc still lands inside lãnh cung (jaccw awOutNoop) */;if(st==="preg"&&x!=="nhe")return"defer";if(x==="nhe")return chLite(t,c)==="bong"?"bong":"cam";if(x==="vua"&&(st==="twice"||st==="r0"))return"cam";return x};
  const grid=[];
  for(const c of ["vp","uh","hd","mh"])for(const k of [0,1,2])for(const st of ["plain","preg","twice","r0","out"]){
   reset();const t=A;t.rank=st==="r0"?0:3;if(st==="preg")t.preg=3;if(st==="twice")t.punWk=wk();if(st==="out"){t.out=true;t.coldFrom=t.rank;t.coldR=t.rank-1;t.coldWk=wk()}
   const need=chNeed(t,c);const n=need+k*per;const got=give(S,t,c,n+chWitNeed(t,c));const wn=chWitNeed(t,c);
   if(chWit(S,t,c)<wn){const ids=allServ().filter(s=>s&&s.sid!=null&&!s.out).slice(0,wn).map(s=>"s"+s.sid);for(const id of ids)chSawAdd(t,c,id);S.ewc=S.ewc||{};chWitS(S,t)[c]=ids}
   const hv=chHave(S,t,c),xv=chTierBy(S,t,c),ex=expectX(t,c,hv);
   const prevW=T(chWinTxt("accuse",S,t,"X")||""),row=(chRows(S,t).find(r=>r[0].startsWith(chName(c)))||["",""])[1],pf=window.accpProof?accpProof(t,"a:accuse"):null;
   const a0=snap(t);ACCT.last="";const res=T(win(()=>ACT.accuse.f(S,t))||"")+" "+T(ACCT.last)/* rv r2-1: the explanation is its own line (ACCT.last) */;const z=snap(t);const got2=fell(a0,z),w2=want(t,c,xv,st);
   const pOk=prevW.includes(chPunTxt(t,c,null,xv))&&row.includes("Phạt: "+chPenShort(t,c,null,xv))&&(!pf||pf.x===punTierN(xv));
   const why=st==="preg"&&xv!=="nhe"?/mang long thai/.test(res):st==="twice"&&xv==="vua"?/vừa chịu phạt/.test(res):st==="r0"&&xv==="vua"?/phẩm thấp nhất/.test(res):st==="out"&&xv!=="nhe"?/đã ở lãnh cung/.test(res):true;
   const g=xv===ex&&got2===w2&&pOk&&why;grid.push([g,`${c} n=${hv} ${st}: weight ${xv} (want ${ex}) · fell ${got2} (want ${w2}) · preview ${pOk?"=":"≠"} · reason ${why?"named":"MISSING"}${g?"":` · «${res.slice(0,160)}» row «${row}»`}`]);
   t.preg=0;t.punDefer=null;t.out=false}
  const bad=grid.filter(x=>!x[0]);ok(!bad.length,`grid ${grid.length - bad.length}/${grid.length} cells (charge × proof count × target): preview = applied, reasons named${bad.length?"\n   "+bad.map(x=>x[1]).join("\n   "):""}`);
  /* the ladder really climbs: 5–6 pieces of vượt phẩm on a Quý nhân is no longer a fine */
  reset();A.rank=2;give(S,A,"vp",5);ok(chTierBy(S,A,"vp")==="nhe"&&/phạt bổng/.test(chPunTxt(A,"vp",S)),`OD L2934: 5 pieces of vượt phẩm stay in the Nhẹ pool (extra pieces raise odds only) → mức ${punTierN(chTierBy(S,A,"vp"))}: «${chPunTxt(A,"vp",S)}»`);
  reset();A.rank=2;deedAdd(A,"vp",null,5,"vượt phẩm");try{CHM.clear()}catch(e){}evA(S,A,2,"vp");{const mo=chMore(S,A,"vp");const row=chRows(S,A)[0][1];ok(!mo&&!/thêm \d+ chứng cứ thì thành/.test(row),`OD L2934: no «thêm k chứng cứ thì thành mức …» hint: «${row}»`)}
  reset();A.rank=2;deedAdd(A,"vp",null,1,"vượt phẩm");evA(S,A,1,"vp");ok(!chMore(S,A,"vp"),`no hint when no more real pieces exist (law 6a: cap ${chCapC(A,"vp")})`);
  /* rule (4): a miss says Mất + Vì sao, phản tọa at the SAME weight */
  reset();S.rank=3;A.rank=3;give(S,A,"vp",1+2*per);{const x=chTierBy(S,A,"vp");const s0=snap(S);ACCT.last="";lose(()=>ACT.accuse.f(S,A));const r=T(ACCT.last);const z=snap(S);
   ok(/Mất: Đức/.test(r)&&/Vì sao: .* không tin lời tố \(khả năng /.test(r)&&fell(s0,z)===(x==="nang"?"nang":x==="vua"?"vua":"bong"),`miss: «${r.slice(0,220)}» · she fell ${fell(s0,z)} (weight ${x})`)}
  /* law 1: an NPC accuser on her — same core, her notice row «Mức tội» */
  reset();S.rank=3;B.rank=4;give(B,S,"hd",chNeed(S,"hd")+per);{const x=chTierBy(B,S,"hd");Q.length=0;win(()=>ACT.accuse.f(B,S));const q=Q.find(e=>e&&e.kit);const rows=JSON.stringify(q&&q.kit&&q.kit.sections||Q.map(e=>e.h||"").join(" "));
   ok(x===chTier(S,"hd")&&S.rank<3&&rows.includes(`"Mức tội","${punTierN(x)}"`),`NPC ${B.name} accuses her with need+${per} pieces of hại dung nhan → weight ${x}, she ${S.rank<3?"giáng":"NOT punished"}; notice row Mức tội ${rows.includes(`"Mức tội","${punTierN(x)}"`)}`);S.out=0;S.coldFrom=null}
  /* her notice names the reason (rule 3): pregnant → held */
  reset();S.rank=3;S.preg=3;B.rank=4;give(B,S,"hd",chNeed(S,"hd"));Q.length=0;win(()=>ACT.accuse.f(B,S));{const q=Q.map(e=>JSON.stringify(e.kit||e.h||"")).join(" ");ok(!!S.punDefer&&/Hoãn hình phạt|mang long thai/.test(q),`her pregnancy holds the penalty and the notice says so`)}S.preg=0;S.punDefer=null;
  /* punished today → cấm túc, her notice row «Giảm / hoãn» */
  reset();S.rank=3;S.punWk=wk();B.rank=4;give(B,S,"hd",chNeed(S,"hd"));Q.length=0;win(()=>ACT.accuse.f(B,S));{const q=Q.map(e=>JSON.stringify(e.kit||e.h||"")).join(" ");ok(S.rank===3&&S.confined>0&&/Giảm \/ hoãn/.test(q)&&/vừa chịu phạt/.test(q),`punished today: cấm túc instead of giáng, row «Giảm / hoãn» named (rank ${S.rank}, confined ${S.confined}, ready ${!!chReady(B,S,"hd")}) «${q.slice(0,200)}»`)}
  /* the jaccw warning (NPC prepares a case on her) carries the same weight */
  reset();S.rank=3;B.rank=4;give(B,S,"hd",chNeed(S,"hd")+per);window.__awoff=0;try{win(()=>ACT.accuse.f(B,S))}catch(e){}window.__awoff=1;{const Rc=Object.values(S.accw||{}).find(r=>r&&chPool(r.c)===chPool("hd"));
   const card=Rc?PEND.accw({a:key(B)}):null;ok(Rc&&Rc.x===chTierBy(B,S,"hd")&&T(card&&card.t).includes(chTW(Rc.c,Rc.x)),`jaccw warning record weight ${Rc&&Rc.x} = core ${chTierBy(B,S,"hd")}; card «${T(card&&card.t).slice(0,140)}»`)}
  S.accw={};S.punWk=null;
  /* Uy hiếp / Bán chứng cứ name the charge and its weight */
  reset();A.rank=3;give(S,A,"hd",chNeed(A,"hd"));{const E=evidenceActs(A);const u=E.find(a=>a.k==="uyhiep"),bp=E.find(a=>a.k==="banphe"),ac=E.find(a=>a.k==="accuse"||a.k==="trinhhh");
   ok(u&&/tội (vừa|nặng)/.test(T(u.line))&&(!bp||/tội (nhẹ|vừa|nặng)/.test(T(bp.line)))&&ac&&/tội (nhẹ|vừa|nặng)|bị (giáng|đày|phạt|cấm)/.test(T(ac.line)),`family lines: Tố giác «${T(ac&&ac.line).slice(0,150)}» · Uy hiếp «${T(u&&u.line).slice(-90)}»`)}
  /* rv r1 F1: a Hoàng hậu punished today at vừa keeps her seat (cấm túc) — the seat loss is named only when it really goes */
  {const q={queen:true,punWk:wk(),name:"Q",rank:6};const q2={queen:true,punWk:null,name:"Q2",rank:6};
   ok(!chLiteWhy(q,"vua").some(x=>/ghế/.test(x))&&chSeatLoss(q,"vua")===""&&chSeatLoss(q2,"vua")==="mất ghế Hoàng hậu"&&chSeatLoss(q2,"nang")==="mất ghế Hoàng hậu"&&chSeatLoss({rank:3},"nang")==="",
    `seat loss: punished today «${chLiteWhy(q,"vua").join("; ")}» + seat «${chSeatLoss(q,"vua")}» · not punished «${chSeatLoss(q2,"vua")}»`)}
  /* rv r1 F2: with a Hoàng hậu sitting, Tố giác goes to her (Trình Hoàng hậu); a miss there says Mất + Vì sao too (no phản tọa on that road) */
  reset();{const Qn=rivals[0];Qn.queen=true;Qn.rank=6;Qn.alive=true;Qn.out=false;const A=L.find(x=>x!==Qn)||L[1];S.rank=3;A.rank=3;give(S,A,"hd",chNeed(A,"hd"));affAdd(Qn,S,40);const road=chTo(S,A);const s0=snap(S);const h0=Math.round(aff(Qn,S));ACCT.last="";lose(()=>ACT.accuse.f(S,A));const r=T(ACCT.last);const dh=Math.round(aff(Qn,S))-h0/* measured: the item is there iff her regard really moved (it has its own floor on this road) */;
   ok(road==="trinhhh"&&/Mất: Đức -\d+, Danh -\d+/.test(r)&&(dh?r.includes(`Hoàng hậu quý ngươi ${dh}`):!/Hoàng hậu quý/.test(r))&&/Vì sao: Hoàng hậu không tin lời tố \(khả năng /.test(r)&&!/phản tọa/.test(r)&&fell(s0,snap(S))==="none",`queen-road miss (regard ${h0} → ${h0+dh}): «${r.slice(0,230)}»`);Qn.queen=false}
  /* rv r3-1: her Hoàng hậu regard already at the floor → it does not move → «Tố hụt» names no Hoàng hậu item (never a typed −5) */
  reset();{const Qn=rivals[0];Qn.queen=true;Qn.rank=6;Qn.alive=true;Qn.out=false;const A=L.find(x=>x!==Qn)||L[1];S.rank=3;A.rank=3;give(S,A,"hd",chNeed(A,"hd"));
   const R=BAL.linkRange.rl;affAdd(Qn,S,-999);const h0=aff(Qn,S);ACCT.last="";lose(()=>ACT.accuse.f(S,A));const h1=aff(Qn,S);const r=T(ACCT.last);
   ok(h1===h0&&/^Tố hụt — Mất: Đức -\d+, Danh -\d+, \d+ chứng cứ đã trình bị hủy\./.test(r),`regard at floor (${h0} → ${h1}): «${r.slice(0,160)}»`);
   Qn.queen=false}
  /* rv r4 WHOLE FAMILY (law 3/4): every road × miss — the SHOWN log line names every stat / regard / grudge that really moved with its real signed number,
     and no stat number that did not move (the test measures on its own, then reads the line the player sees in S.logs) */
  {const sg=d=>`${d>0?"+":"-"}${Math.abs(d)}`;
   const ms=(a,P)=>{const me=a===S,W=me?"ngươi":a.name;const o={"Đức":Math.round(me?S.duc:a.duc),"Danh":Math.round(me?S.danh:a.danh),"Bạc":Math.round(me?S.bac:a.bac),"Sủng":Math.round((me?S.sung:a.sung)||0)};
    if(me)o["Thái hậu quý ngươi"]=Math.round(S.th||0);for(const p of P){if(!p||p===a)continue;const nm=p===S?"ngươi":p.queen?"Hoàng hậu":NM(p);o[`${nm} quý ${W}`]=Math.round(aff(p,a));o[`${nm} oán ${W}`]=Math.round(oan(p,a))}o.rank=rkOf(a);return o};
   const shown=async w=>{for(let i=0;i<3;i++)await Promise.resolve();return ((S.logs||[]).slice(0,8).map(T).find(x=>x.includes(w))||"").replace(/^.*?(?=Tố hụt|Uy hiếp hụt|Trình hụt|Ngươi bị phạt bổng)/,"")};
   const chk=async(name,a,P,fn,want,more)=>{const s0=ms(a,P);ACCT.last="";lose(fn);const s1=ms(a,P);const line=await shown(want);const need=[];
    for(const k in s0){if(k==="rank")continue;const d=s1[k]-s0[k];if(d)need.push(`${k} ${sg(d)}`)}if(s1.rank<s0.rank)need.push("bị giáng xuống");
    const miss=need.filter(x=>!line.includes(x)),bad=[...line.matchAll(/(Đức|Danh|Bạc|Sủng) ([+-]\d+)/g)].map(m=>m[0]).filter(x=>!need.includes(x));const mo=(more||[]).filter(x=>!line.includes(x));
    ok(line&&!miss.length&&!bad.length&&!mo.length&&!/ngươi (quý|oán) ngươi/.test(line),`family ${name}: «${line.slice(0,300)}» · moved [${need.join(", ")}]${miss.length?` · MISSING ${miss.join(", ")}`:""}${bad.length?` · NOT MOVED ${bad.join(", ")}`:""}${mo.length?` · MISSING words ${mo.join(", ")}`:""}`)};
   const qOn=()=>{const Qn=rivals[0];Qn.queen=true;Qn.rank=6;Qn.alive=true;Qn.out=false;Qn.evc={};Qn.punWk=null;Qn.confined=0;return Qn};
   const A2=()=>L.find(x=>x!==rivals[0]&&!x.queen)||L[1];const D0=()=>{S.danh=30;S.duc=30;S.th=60};
   /* A Tố giác, no Hoàng hậu */ reset();D0();S.rank=4;A.rank=3;give(S,A,"vp",5);await chk("A Tố giác miss",S,[A],()=>ACT.accuse.f(S,A),"Tố hụt —",["Bị phạt: phản tọa tội","Vì sao: Hoàng thượng không tin lời tố"]);
   /* B Trình Hoàng hậu */ reset();D0();{const Qn=qOn(),X=A2();S.rank=3;X.rank=3;give(S,X,"hd",chNeed(X,"hd"));await chk("B Trình Hoàng hậu miss",S,[X,Qn],()=>ACT.accuse.f(S,X),"Tố hụt —",["chứng cứ đã trình bị hủy","Vì sao: Hoàng hậu không tin lời tố"]);Qn.queen=false}
   /* C she accuses the Hoàng hậu herself (r4-1): phản tọa nhẹ bổng = Bạc + Danh + Đức, all named */ reset();D0();{const Qn=qOn();S.rank=5;give(S,Qn,"vp",chNeed(Qn,"vp"));await chk("C Tố giác Hoàng hậu miss",S,[Qn],()=>ACT.accuse.f(S,Qn),"Tố hụt —",["Bạc -","Bị phạt: phản tọa tội nhẹ"]);Qn.queen=false}
   /* C bare road (no full charge: j8 «phạm thượng» on top) */ reset();D0();{const Qn=qOn();S.rank=5;give(S,Qn,"vp",4);const cr=window.chReady;window.chReady=()=>null;try{await chk("C bare road (phạm thượng) miss",S,[Qn],()=>ACT.accuse.f(S,Qn),"Tố hụt —",["phạm thượng"])}finally{window.chReady=cr}Qn.queen=false}
   /* D an NPC accuses her (r4-3: «<tên> mất», the regard the right way round) */ reset();D0();S.rank=4;B.rank=3;give(B,S,"vp",5);await chk("D NPC on her, no HH, miss",B,[S],()=>ACT.accuse.f(B,S),"Tố hụt —",[`${B.name} mất:`]);
   reset();D0();{const Qn=qOn();const X=L.find(x=>x!==Qn&&x!==S)||B;S.rank=4;X.rank=3;give(X,S,"vp",5);await chk("D NPC on her, HH sits, miss",X,[S,Qn],()=>ACT.accuse.f(X,S),"Tố hụt —",[`${X.name} mất:`,"Hoàng hậu quý "+X.name]);Qn.queen=false}
   /* E Uy hiếp (r4-5) / Tố cáo (r4-6) / Trình Thái hậu (r4-7) */ reset();D0();A.rank=3;give(S,A,"vp",3);J78.cardV=A;await chk("E Uy hiếp miss",S,[A],()=>ACT.uyhiep.f(S,A),"Uy hiếp hụt —",["Danh -"]);
   reset();D0();A.rank=3;give(S,A,"vp",4);await chk("E Tố cáo miss",S,[A],()=>ACT.tocao.f(S,A),"Tố hụt —",["Bị phạt: phản tọa tội"]);
   reset();D0();A.rank=3;give(S,A,"vp",4);await chk("E Trình Thái hậu miss",S,[A],()=>ACT.trinhth.f(S,A),"Trình hụt —",["Thái hậu quý ngươi -"]);
   /* F she is the Hoàng hậu: her «Bác chứng cứ» on an NPC's case */ reset();D0();{S.queen=true;S.rank=7;const X=A,Y=B;Y.rank=3;X.rank=3;give(Y,X,"vp",5);const O=RCVJ.trinhhh.opts(Y,X,S),no=O.find(o=>o.id==="no");await chk("F her Bác chứng cứ",Y,[X,S],()=>no.go(),"Tố hụt —",[`${Y.name} mất:`]);S.queen=false;S.rank=3}
   /* tự thú (jaccw awConfess → chConfess): the nhẹ bổng line names every item that fell (measured) */ reset();D0();S.rank=3;deedAdd(S,"vp",null,1,"vượt phẩm")/* OD L2934: phạt bổng follows her real Nhẹ deeds (xa xỉ) */;try{CHM.clear()}catch(e){}await chk("tự thú nhẹ (bổng)",S,[],()=>chConfess(S,"vp","tự thú",B,"vua"),"Ngươi bị phạt bổng",[]);
   /* r4-4 preview = applied: the nhẹ bổng words carry the same BAL items the punishment takes (target Hoàng hậu, win) */
   reset();{const Qn=qOn();S.rank=5;Qn.danh=50;Qn.duc=50;Qn.bac=300;give(S,Qn,"vp",chNeed(Qn,"vp"));const pv=chPunTxt(Qn,"vp",S);const d0=[Qn.bac,Qn.danh,Qn.duc];win(()=>ACT.accuse.f(S,Qn));const dd=[Qn.bac-d0[0],Qn.danh-d0[1],Qn.duc-d0[2]].map(Math.round);
    ok(chTierBy(S,Qn,"vp")!=="nhe"||(pv===chBongTxt()&&dd[0]===-BAL.charge.fine&&dd[1]===BAL.charge.danh&&dd[2]===BAL.charge.duc&&pv.includes(`${BAL.charge.fine} lượng`)&&pv.includes(`${Math.abs(BAL.charge.danh)} Danh`)&&pv.includes(`${Math.abs(BAL.charge.duc)} Đức`)),
     `nhẹ bổng preview «${pv}» = applied Bạc ${dd[0]}, Danh ${dd[1]}, Đức ${dd[2]} (weight ${chTierBy(S,Qn,"vp")})`);Qn.queen=false}}
  Math.random=r0;return out},MUT);
 let fails=0;for(const [c,m] of R){console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++}
 if(DIR){await p.evaluate(()=>{Q.length=0;closeModal();const L=liveRivals(true).filter(x=>!x.queen&&!x.out);const v=L[0];v.wrongs=[];v.evc={};v.ev=0;S.evc={};S.out=0;S.rank=3;v.rank=3;
   deedAdd(v,"vp",null,5,"ăn vận vượt phẩm");deedAdd(v,"huydung",L[1],2,`hủy dung ${L[1].name}`);try{CHM.clear()}catch(e){}evA(S,v,5,"vp");evA(S,v,2,"hd");
   try{k61Know(v,"",true,2)}catch(e){}S.met=S.met||{};S.met[v.id]=wk();window.__ev=v;kitEvidencePanel(v)});await sleep(1700);
  const t=await p.evaluate(()=>(document.querySelector("#modal")||document.body).innerText);/* 3-pool panel (OD L2934): the tier word «Mức Nhẹ / Vừa / Nặng» on every record row */const okT=/Phạt:/.test(t)&&/Mức (Nặng|Vừa)|mức (nặng|vừa)|\((nặng|vừa)\)/.test(t);if(!okT)console.log("panel text:",t.replace(/\s+/g," ").slice(0,600));
  console.log((okT?"PASS ":"FAIL ")+`real tap evidence panel ${W}x${H}: «Phạt:» + weight shown`);if(!okT)fails++;
  await p.screenshot({path:`${DIR}/accuse-tier-evidence-${W}x${H}.png`});
  const sc=await p.evaluate(()=>{const M=document.getElementById("modal");if(!M)return 0;const h=[...M.querySelectorAll("h3,h4,.kpst,.kpsh")].find(e=>/Dùng chứng cứ/i.test(e.textContent||""));if(h){h.scrollIntoView({block:"start"});return 1}return 0});
  if(sc){await sleep(400);await p.screenshot({path:`${DIR}/accuse-tier-acts-${W}x${H}.png`})}
  await p.evaluate(()=>{const M=document.getElementById("modal");const h=M&&[...M.querySelectorAll("h3,h4,.kpst,.kpsh")][0];if(h)h.scrollIntoView({block:"start"})});await sleep(400);await p.screenshot({path:`${DIR}/accuse-tier-rows-${W}x${H}.png`})}
 if(DIR){/* rv r1 F2 real tap: the Hoàng hậu road miss — a real click on the «Tố giác» card of her evidence panel (j79 data-kevact → evidenceDo → doAct) */
  const road=await p.evaluate(()=>{Q.length=0;closeModal();const L=liveRivals(true).filter(x=>!x.out);for(const x of L)x.queen=false;const Qn=rivals[0];Qn.queen=true;Qn.rank=6;Qn.alive=true;Qn.out=false;const v=L.find(x=>x!==Qn);
   v.rank=3;v.wrongs=[];v.evc={};v.ev=0;v.punWk=null;S.evc={};S.rank=3;S.out=0;deedAdd(v,"huydung",L[1],1,`hủy dung ${L[1].name}`);window.__give(S,v,"hd",chNeed(v,"hd"))/* 3 pools: proof is capped to real deeds and Vừa needs its witness (RV-E2-11 #5a) */;
   S.place=whereOf(v)/* she stands with the accused: the act runs now */;try{k61Know(v,"",true,2)}catch(e){}window.__awoff=1;window.__lg0=(S.logs||[]).length;Q.length=0;kitEvidencePanel(v);return chTo(S,v)});
  await sleep(1500);await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove());window.__r0=Math.random;Math.random=()=>0.999});
  let clicked=false;try{await p.locator('#modal button.opt',{hasText:'Tố giác'}).first().click({timeout:5000});clicked=true}catch(e){}
  /* the roll is pinned only until the act has logged (a Pixi scene drawn with Math.random pinned at 0.999 threw «r.updateLocalTransform is not a function», RV-E2-11) */
  for(let k=0;k<24;k++){if(await p.evaluate(()=>(S.logs||[]).length>window.__lg0))break;await sleep(50)}await p.evaluate(()=>{Math.random=window.__r0});await sleep(1200);
  const t2=await p.evaluate(()=>{Math.random=window.__r0;return (S.logs||[]).filter(x=>/tố|bác/.test(x)).map(x=>x.replace(/<[^>]+>/g,"")).join(" ¦ ")});
  /* rv r2-1: the act's own line keeps its TRUE suffix (no «a → b» rise on a stat that fell: Đức / Danh fell on this miss) and the result card has no stray «· mất» item */
  const chk=await p.evaluate(()=>{const L=(S.logs||[]).map(x=>x.replace(/<[^>]+>/g,""));const act=L.find(x=>/bác chứng cứ/.test(x))||"";const rise=[...act.matchAll(/(Đức|Danh) (-?\d+) → (-?\d+)/g)].filter(m=>+m[3]>+m[2]).map(m=>m[0]);
   const card=[...document.querySelectorAll("#modal,.kares,.kresult,[data-kares]")].map(e=>e.innerText||"").join(" ");return {act,rise,mat:/·\s*mất\b/.test(card)}});
  const okS=chk.act&&!chk.rise.length&&!chk.mat;console.log((okS?"PASS ":"FAIL ")+`act line true suffix ${W}x${H}: «${chk.act.slice(0,200)}» rises ${JSON.stringify(chk.rise)} · card «· mất» ${chk.mat}`);if(!okS)fails++;
  try{await p.screenshot({path:`${DIR}/accuse-tier-qmiss-${W}x${H}.png`})}catch(e){}
  const okQ=clicked&&road==="trinhhh"&&/Vì sao: Hoàng hậu không tin lời tố \(khả năng /.test(t2)&&/Mất: Đức/.test(t2);
  console.log((okQ?"PASS ":"FAIL ")+`real tap queen-road miss ${W}x${H}: road ${road}, clicked ${clicked} · «${t2.slice(0,260)}»`);if(!okQ)fails++}
 console.log('page errors:',errs.length,JSON.stringify(errs.slice(0,3)));if(errs.length)fails++;
 console.log(fails?`accuse-tier: ${fails} FAIL`:'accuse-tier: ALL PASS');await b.close();process.exit(fails?1:0)})();
