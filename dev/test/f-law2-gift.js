/* F-LAW2-GIFT proof (START_CORE ★ law 2 ONE FLAT SET + NO MULTI-STEP CHAINS, law 3, law 1, law 6c) on the gift-picker family:
   (A) Lễ tấn phong (NPC host card tsLeNpcCard): ONE «Gửi lễ mừng» (no «Gửi quà mừng» look-alike); its road = tsLePick(S, host); an NPC guest in the same
       purse / chest gives by the same pick (tsLeGifts); bạc and piece both real faces; a tap moves exactly the face (Bạc −leBac / the piece leaves her rương)
       and the log names it; no 2nd choice card.
   (B) «Dâng lễ vật» / «Dâng quà lên …» / talk «Tặng quà» / act «Tặng quà»: ONE tap, the piece giftToPick names = jmind giftPickIx (the chooser the NPC
       givers use) for an NPC holding the same chest; the piece leaves her rương; the log names it; no 2nd card (giftto / giftpick never opens).
   (B3) F-RV19: a consort not in the same place gets the gift by a servant (ptSend), no servant = locked «Chưa sai ai đi được» (no teleport), the co-op
       friend by hand (ASK inside giveTo); no khắc = locked (no dead tap).
   (C) «Bỏ độc»: the gift dialog of a dish carries, per target, ONE flat set Nhẹ · Vừa · Nặng (BAL.tbl.PGTIER), one draw inside a tier, every held poison
       a face over draws; odds word on each row; a tap runs at once (dish + poison leave). NPC poisoner: tier by oán (npcOan), nearest held tier, ACT.pgift runs it.
   (D) «Làm lành với <người>» PEND.tsmend: ≤ 3 buttons, each with ONE tier word, ≤ 1 per tier; Tạ lỗi and Nhún nhường are both faces over states.
   (E) mutant: the old «Gửi quà mừng» opener (push giftpick) is caught by (A). Mutants run by hand: by-hand road for an apart consort (B3) and
       «strongest poison» rows (C) are caught.
   usage: node dev/test/f-law2-gift.js <index.html>      exit 1 on FAIL */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const r=await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;const t=document.getElementById('title');if(t)t.hidden=true;window.__nlInner=1;
  let a=0x51ed27a1;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;const LOG=[];log=function(x){LOG.push(String(x==null?"":x).replace(/<[^>]*>/g,""))};
  const out={f:[],A:{},B:{},C:{},D:{}};const pl=s=>String(s==null?"":s).replace(/<[^>]*>/g,"").trim();
  const V=liveRivals(true).filter(x=>x.alive!==false&&!x.out&&!x.coop);const v=V[0],w=V[1],u=V[2]||V[1];const X=BAL.tsx;
  const inv0=(S.inv||[]).slice();const pieces=()=>Object.keys(IT).filter(k=>IT[k]&&IT[k].pr>0&&!IT[k].vl&&!IT[k].keep&&!IT[k].il).slice(0,40);
  const isChoice=m=>m&&Array.isArray(m.opts)&&m.opts.filter(o=>o&&!/^(Thôi|Để sau|Lui|Đã rõ|Đã hiểu)$/.test(pl(o.n))).length>=2;
  const setup=(bac,withItems)=>{S.inv=inv0.filter(e=>e&&e.h);if(withItems){for(const k of pieces())S.inv.push({k});S.inv.push({k:"hacdinh"})/* a poison of high price: never an auto-picked gift */}S.bac=bac;S.khac=8;used=0;S.suc=80;S.danh=Math.max(S.danh||0,30)};
  const tapO=(o,tag,pid)=>{Q.length=0;LOG.length=0;const m={t:tag,h:"",opts:[o],pid:pid||"x"};pushModal(m);const b0=S.bac,n0=(S.inv||[]).length;chooseM(0);
   const second=Q.filter(x=>x!==m&&isChoice(x)).map(x=>(x.pid||"")+"|"+pl(x.t));const res={tag,bac:S.bac-b0,items:(S.inv||[]).length-n0,log:LOG.slice(-3),second};Q.length=0;return res};
  const second=()=>Q.filter(x=>isChoice(x)||/^(giftto|giftpick|pgpick)$/.test(x.pid||"")).map(x=>(x.pid||"")+"|"+pl(x.t));
  /* (A) Lễ tấn phong */
  const leBtns=()=>{const m=tsLeNpcCard(v,3,"lễ",true);const O=(m&&(m.opts||m.o))||[];return O.filter(o=>o&&/^Gửi (lễ|quà) mừng/.test(pl(o.n)))};
  for(const [bac,items,tag] of [[300,true,"rich+items"],[300,false,"rich"],[0,true,"poor+items"],[5,false,"broke"]]){setup(bac,items);
   const B=leBtns();out.A[tag]=B.map(o=>pl(o.n)+"/"+o.tsg);if(B.length!==1){out.f.push(`A ${tag}: ${B.length} lễ mừng buttons`);continue}const o=B[0];const P=tsLePick(S,v);
   if(!P||o.tsg!==P.k)out.f.push(`A ${tag}: face ${o.tsg} ≠ pick ${P&&P.k}`);if(P&&P.k==="piece"&&(IT[P.o.e.k]||{}).il)out.f.push(`A ${tag}: picked a forbidden piece`);
   if(P.k==="piece"&&!pl(JSON.stringify(o.ton||"")+(o.x||"")+(o.j67||"")).includes(giftName(P.o.e)))out.f.push(`A ${tag}: face does not name ${giftName(P.o.e)}`);
   /* law 1: an NPC guest with the same purse / chest gives the same */
   {const sv={bac:w.bac,inv:w.inv,a:aff(w,v)};w.bac=S.bac;w.inv=S.inv.map(e=>Object.assign({},e));const PN=tsLePick(w,v);const g0=giveTo;let did=null;
    giveTo=(x,y,i)=>{if(x===w){did={k:"piece",key:x.inv[i]&&x.inv[i].k};return""}return g0.apply(this,arguments)};
    const nt0=netTh;netTh=()=>-1e9;try{tsLeGifts([w],v)}finally{giveTo=g0;netTh=nt0}
    if(!did&&w.bac===S.bac-X.leBac)did={k:"bac"};w.bac=sv.bac;w.inv=sv.inv;
    const exp=PN.none?null:{k:PN.k,key:PN.k==="piece"?PN.o.e.k:undefined};if(JSON.stringify(did)!==JSON.stringify(exp))out.f.push(`A ${tag}: NPC gave ${JSON.stringify(did)} ≠ its pick ${JSON.stringify(exp)}`)}
   if(!P.none){const T=tapO(o,"Lễ tấn phong","tsLeNpc");(out.A.taps=out.A.taps||[]).push(T);if(T.second.length)out.f.push(`A ${tag}: 2nd card ${T.second}`);
    if(P.k==="bac"&&(T.bac!==-X.leBac||!T.log.some(l=>l.includes(`Mất: ${X.leBac} bạc`))))out.f.push(`A ${tag}: bạc tap ${JSON.stringify(T)}`);
    if(P.k==="piece"&&(T.bac!==0||T.items!==-1||!T.log.some(l=>l.includes(giftName(P.o.e)))))out.f.push(`A ${tag}: piece tap ${JSON.stringify(T)}`)}
   out.A["road:"+P.k+(P.none?"(locked)":"")]=1}
  for(const k of ["road:piece","road:bac"])if(!out.A[k])out.f.push(`A ${k} never a face`);
  /* (E) mutant: the old look-alike opener */
  {setup(300,true);const m=tsLeNpcCard(v,3,"lễ",true);const O=(m.opts||m.o).slice();O.splice(1,0,tsOpt({n:"Gửi quà mừng",go:()=>pushDil(mkP("giftpick",{v:v.id}),"Quà mừng")}));
   const n=O.filter(o=>o&&/^Gửi (lễ|quà) mừng/.test(pl(o.n))).length;const T=tapO(O.find(o=>/^Gửi quà mừng/.test(pl(o.n))),"mut","tsLeNpc");out.mutant={n,second:T.second};
   if(!(n>1||T.second.length))out.f.push("mutant (old Gửi quà mừng) not caught")}
  /* (B) one-tap gifts to a person */
  const runB=(tag,t,fire)=>{setup(300,true);Q.length=0;LOG.length=0;const P=giftToPick(t);if(!P){out.f.push(`B ${tag}: no pick`);return}
   const key=P.e.k,nm=giftName(P.e);if(IT[key]&&(IT[key].il||PGX[key]))out.f.push(`B ${tag}: picked a forbidden piece ${key}`);const w2={inv:S.inv.map(e=>Object.assign({},e))};const iN=giftPickIx(Object.assign(w2,{}),t,giftToOk(t));
   if(iN<0||w2.inv[iN].k!==key)out.f.push(`B ${tag}: NPC chooser ${iN>=0&&w2.inv[iN].k} ≠ hers ${key}`);
   const n0=S.inv.length;fire();const sec=second();out.B[tag]={piece:nm,items:S.inv.length-n0,log:LOG.slice(-1),second:sec};
   const back=giveTo.out==="back"||giveTo.out==="refused";out.B[tag].out=giveTo.out||"";
   if(sec.length)out.f.push(`B ${tag}: 2nd card ${sec}`);if(!back&&S.inv.length-n0!==-1)out.f.push(`B ${tag}: piece not gone (${S.inv.length-n0})`);if(!LOG.some(l=>l.includes(nm)))out.f.push(`B ${tag}: log does not name ${nm}`);
   if(back&&LOG.some(l=>/Mất: /.test(l)))out.f.push(`B ${tag}: returned piece but the log says Mất`);Q.length=0};
  runB("emp door",'emp',()=>{const M=DOOR.more({kind:"emp"},DOOR.byK("dl"));const o=M.find(x=>x.id==="x:giftemp");if(!o){out.f.push("B emp: no row");return}if(!o.x.includes(giftName(giftToPick("emp").e)))out.f.push("B emp: face does not name the piece");o.go()});
  if(!S.thDead)runB("th talk",'th',()=>{const o=talkOpts({kind:"th"}).find(a=>a&&a.n==="Dâng lễ vật");if(!o){out.f.push("B th: no row");return}o.open()});
  {const tg0=together;together=()=>true;try{runB("rival talk",v,()=>{const o=talkOpts({kind:"rival",ref:v}).find(a=>a&&a.n==="Tặng quà");if(!o){out.B.talkSkip=1;giftToGo(v);return}if(o.door&&o.m){const x=o.m.find(z=>z.n==="Tặng quà");if(x)return(x.open||x.go)()}(o.open||o.go||(()=>giftToGo(v)))()});}finally{together=tg0}}
  runB("kgmgive",'emp',()=>{const B=courtMeet("emp").join("");if(!/data-kgmgive/.test(B))out.f.push("B kgmgive: no button");giftToGo("emp")});
  /* (B2) a poison / forbidden good is never the auto pick (her chest: Hạc đỉnh hồng + one cheap piece) */
  {const cheap=pieces().sort((x,y)=>IT[x].pr-IT[y].pr)[0];setup(0,false);S.inv.push({k:"hacdinh"},{k:cheap},{k:"hacdinh"});
   for(const [tag,t] of [["emp","emp"],["th","th"],["rival",v]]){const P=giftToPick(t);out.B["forbid:"+tag]=P&&P.e.k;if(P&&(IT[P.e.k].il||PGX[P.e.k]))out.f.push(`B2 ${tag}: picked ${P.e.k}`)}
   for(const [tag,P] of [["le",tsLePick(S,v)],["mend",tsGiftPick(S,[v])]]){out.B["forbid:"+tag]=P&&P.k+(P.o?":"+P.o.e.k:"");if(P&&P.k==="piece"&&(IT[P.o.e.k].il||PGX[P.o.e.k]))out.f.push(`B2 ${tag}: picked ${P.o.e.k}`)}}
  /* (B3) F-RV19 blocking 1: a consort NOT in the same place gets the gift by a servant (the old jptime §8 road), never by hand */
  {const tg0=together,bs0=bestSent,ps0=ptSend,gv0=giveTo;let sent=null,hand=null;ptSend=o=>{sent=o;return{}};giveTo=function(a,r,i){hand={r:r&&r.name||r};return gv0.apply(this,arguments)};
   try{together=()=>false;
    setup(300,true);bestSent=()=>null;const why=giftToWhy(v),n0=S.inv.length;giftToGo(v);out.B.apartNone={why,items:S.inv.length-n0,sent:!!sent,hand};
    if(!ptOn())out.f.push("B3 ptOn is off: cannot test the apart road");if(!/^Chưa sai ai đi được/.test(why))out.f.push(`B3 apart+no servant: not locked «${why}»`);if(S.inv.length!==n0||sent||hand)out.f.push("B3 apart+no servant: something moved (teleport)");
    setup(300,true);sent=null;hand=null;const sv={name:"Tiểu Thúy",sid:7,loyal:60};bestSent=()=>sv;const P=giftToPick(v),line=giftToLine(v);const m0=S.inv.length;giftToGo(v);
    out.B.apartSend={line,items:S.inv.length-m0,sent:sent&&{who:sent.who,kind:sent.kind,item:sent.a&&sent.a.item&&sent.a.item.k},hand};
    if(!sent||sent.kind!=="gift"||!sent.a||sent.a.item!==P.e)out.f.push("B3 apart+servant: no ptSend with the picked piece");if(hand)out.f.push("B3 apart+servant: given by hand too");if(S.inv.length!==m0-1)out.f.push("B3 apart+servant: piece not out of her chest");if(!line.includes(sv.name))out.f.push("B3 face does not name the servant");
    setup(300,true);sent=null;hand=null;v.coop=1;giftToGo(v);delete v.coop;out.B.coop={sent:!!sent,hand};if(sent||!hand)out.f.push("B3 co-op friend: not the by-hand (ASK) road");
    /* advisory 3: no dead tap — khắc out → the talk row is locked */
    setup(300,true);together=()=>true;used=BAL.time.khac;const o=talkOpts({kind:"rival",ref:v}).find(a=>a&&a.n==="Tặng quà");out.B.noKhac=o&&{lock:!!o.lock,t:o.t};const wk=giftToWhy(v);out.B.noKhac.why=wk;if(!wk)out.f.push("B3 giftToWhy empty without khắc");if(o&&!o.lock)out.f.push("B3 talk Tặng quà not locked without khắc");used=0}
   finally{together=tg0;bestSent=bs0;ptSend=ps0;giveTo=gv0;delete v.coop}}
  /* (C) Bỏ độc: per target ONE flat set Nhẹ · Vừa · Nặng (BAL.tbl.PGTIER), one draw inside a tier; NPC by the same table */
  {setup(300,false);const dish=Object.keys(IT).find(k=>typeof pgFood==="function"&&pgFood({k}));const pks=Object.keys(PGX);for(const k of pks)S.inv.push({k});S.inv.push({k:dish});
   const ix=S.inv.length-1;const INV0=S.inv.map(e=>Object.assign({},e));const T=BAL.tbl.PGTIER.k;const seen={};const TW=["nhẹ","vừa","nặng"];const preg0=u.preg,hid0=u.hidden;u.preg=1;u.hidden=false;
   for(let n=0;n<30;n++){const d=PEND.giftpick({ix});const R=(d&&d.o||[]).filter(o=>o&&o.kgg==="pg");if(!n){out.C.rows=R.length;if(d&&d.o.some(o=>o&&/^Bỏ độc vào…/.test(o.n||"")))out.f.push("C old opener row still there")}
    const per=new Map();for(const o of R){const k=typeof o.pgt==="object"?"v"+o.pgt.id:o.pgt;const tw=(pl(o.n).match(/ · (nhẹ|vừa|nặng)$/)||[])[1];if(!tw){out.f.push(`C row ${pl(o.n)} has no tier word`);continue}
     if(TW[T[o.pgk]]!==tw)out.f.push(`C row ${pl(o.n)}: tier ${tw} ≠ table ${TW[T[o.pgk]]}`);const m=per.get(k)||{};m[tw]=(m[tw]||0)+1;per.set(k,m);if(o.pgt===u)seen[o.pgk]=1;
     if(!n&&!/^(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)/.test(pl(o.x||"")))out.f.push(`C row ${pl(o.n)}: no odds word`)}
    for(const [k,m] of per){const c=Object.values(m);if(c.some(x=>x>1)||c.length>3)out.f.push(`C target ${k}: ${JSON.stringify(m)}`)}}
   out.C.seenOnPregnant=Object.keys(seen);for(const k of pks)if(!seen[k])out.f.push(`C poison ${k} never a face for a pregnant consort`);
   const o=(PEND.giftpick({ix}).o||[]).find(x=>x&&x.kgg==="pg"&&x.pgt&&typeof x.pgt==="object"&&!x.off&&!x.lock);if(o){const n0=S.inv.length;Q.length=0;LOG.length=0;const m={t:"Tặng quà",opts:[o],pid:"giftpick",pp:{ix}};pushModal(m);chooseM(0);
    const sec=Q.filter(x=>x!==m&&isChoice(x)&&x.pid!=="pgin").map(x=>x.pid);out.C.tap={row:pl(o.n),items:S.inv.length-n0,second:sec};if(sec.length)out.f.push(`C 2nd card ${sec}`);if(S.inv.length-n0!==-2)out.f.push(`C dish + poison not gone (${S.inv.length-n0})`);
    if(S.inv.some(e=>e===o.pgk))0;Q.length=0}
   u.preg=preg0;u.hidden=hid0;
   /* law 1: the NPC poisoner — its tier by oán (BAL.tbl.PGTIER.npcOan), the nearest held tier, a held poison of it; ACT.pgift runs that pick */
   const C=BAL.tbl.PGTIER.npcOan;const sv=w.inv;w.inv=INV0.filter(e=>e.k!=="xahuong");const oan0=oan;const g0=pgGive;out.C.npc={};
   try{for(const [h,want] of [[0,0],[C[0],1],[C[1],2]]){oan=()=>h;let pk=null;pgGive=(a,t,i,k)=>{pk=k;return""};ACT.pgift.f(w,u);out.C.npc[h]=pk;if(!pk||T[pk]!==want)out.f.push(`C NPC oán ${h}: poison ${pk} tier ${pk&&T[pk]} ≠ ${want}`)}
    w.inv=INV0.filter(e=>e.k!=="hacdinh"&&e.k!=="xahuong");oan=()=>C[1];let pk=null;pgGive=(a,t,i,k)=>{pk=k;return""};ACT.pgift.f(w,u);out.C.npcNoNang=pk;if(!pk||T[pk]!==1)out.f.push(`C NPC with no nặng poison: ${pk} not the nearest lower tier`)}
   finally{oan=oan0;pgGive=g0;w.inv=sv}}
  /* (D) tsmend flat set */
  const q=rivals[0]&&rivals[0].queen?rivals[0]:null;const nq=V.find(x=>!x.queen&&x!==q&&x.alive!==false&&!x.out);/* E2-DCHAIN-1: a rival still alive at (D) — case (C)'s poisoned gift can kill V[0] under another RNG order */const faces={};
  for(const [tv,tag] of [[nq,"rival"],[q,"queen"]].filter(x=>x[0]))for(const rk of [0,7]){setup(300,false);const r0=S.rank;S.rank=rk;S.buoi=0;oanAdd(tv,S,20);
   const d=mkP("tsmend",{v:tv.id});S.rank=r0;if(!d){out.f.push(`D ${tag}: no card`);continue}const O=d.o.filter(o=>o&&!/^Thôi$/.test(pl(o.n)));const T={};
   for(const o of O){const m=pl(o.n).match(/ · (nhẹ|vừa|nặng)$/)||(o.tier!=null?[0,["nhẹ","vừa","nặng"][o.tier]]:null);if(!m){out.f.push(`D ${tag}: «${pl(o.n)}» has no tier word`);continue}T[m[1]]=(T[m[1]]||0)+1;faces[pl(o.n).replace(/ · (nhẹ|vừa|nặng)$/,"")]=1}
   if(O.length>3)out.f.push(`D ${tag}: ${O.length} buttons`);for(const k in T)if(T[k]>1)out.f.push(`D ${tag}: ${T[k]} ${k}`);out.D[tag+rk]=O.map(o=>pl(o.n))}
  for(const n of ["Tạ lỗi","Nhún nhường","Biếu quà làm lành"])if(!faces[n])out.f.push(`D ${n} never a face`);
  return out});
 r.errs=errs;console.log(JSON.stringify(r,null,1));const ok=!r.f.length&&!errs.length;console.log(ok?"F-LAW2-GIFT PASS":"F-LAW2-GIFT FAIL");await b.close();process.exit(ok?0:1)})();
