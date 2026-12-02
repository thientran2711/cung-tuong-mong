/* F-LAW1-GAPS-A proof (law 1 two-way: her and an NPC follow ONE rule). Seeded Math.random + frozen clock (f-law1-rolls.js harness).
   mode "gaps" (default): her vs an NPC through the REAL functions, one JSON line:
   - j21 bed book: her ONE road kspBook(S) (the Nhẹ «Xem sổ thị tẩm» and the court «Hỏi chuyện», same act) vs the NPC's agent deed AGRUN["cx2:book"]
     → share of whole-book reads, Tổng quản regard gained, rows learned; the chooser offers it (cx2 provider) and not again while fresh;
     the NPC's later choice moves: haScoreT0(v, x, "sung") weight of the rival she read, before / after; the j78 fact the player can learn.
   - j29 servant nết month: one palace of twin servants (same nết, same lòng) for her and for an NPC, servTraitMonth N months →
     per kind decisions (npcWhy fires), nết learned (her s.kn / the NPC's s.netK), market (her card offered / the NPC buys, item in her rương),
     a servant who leaves (really moves, to a palace with room), blab (Danh −), steal (bạc −).
   mode "econ": L lives × M months (monthTick + servTraitMonth), NPC alive / mean Sức / Sức ≤ 10 / mean bạc / bạc < 0 / exceptions.
   usage: node dev/test/f-law1-gaps-a.js <index.html> [gaps N | econ L M] */
const {chromium}=require('playwright');const path=require('path');
const MODE=process.argv[3]||'gaps';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});
 const errs=[];
 const open=async()=>{const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(1500);return pg};
 const SEED=`(seed)=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;
  {let tk=1.7e12;Date.now=()=>(tk+=1)}
  let a=seed>>>0;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;try{log=function(){}}catch(e){}}`;
 if(MODE==='econ'){const L=+(process.argv[4]||24),M=+(process.argv[5]||48);const rows=[];
  for(let l=0;l<L;l++){const pg=await open();
   const r=await pg.evaluate(([SEED,seed,M])=>{eval(SEED)(seed);let ex=0;const ers=[];
    for(let m=0;m<M;m++){try{monthTick()}catch(e){ex++;ers.push(String(e).slice(0,120))}try{servTraitMonth()}catch(e){ex++;ers.push(String(e).slice(0,120))}Q.length=0;try{S.tho=999}catch(e){}}
    const R=rivals.filter(v=>v&&!v.coop);const A=R.filter(v=>v.alive);
    return{n:R.length,alive:A.length,suc:A.reduce((s,v)=>s+(v.suc||0),0),low:A.filter(v=>(v.suc||0)<=10).length,bac:A.reduce((s,v)=>s+(v.bac||0),0),neg:A.filter(v=>(v.bac||0)<0).length,ex,ers:ers.slice(0,3),
     mk:R.reduce((s,v)=>s+(v.staff||[]).filter(x=>x.netK).length,0),inv:R.reduce((s,v)=>s+(v.inv||[]).filter(e=>IT[e.k]&&itm(e.k).il).length,0)}},[SEED,1000+l,M]);
   rows.push(r);await pg.close()}
  const sum=k=>rows.reduce((s,r)=>s+r[k],0);const al=sum('alive');
  console.log(JSON.stringify({mode:'econ',lives:L,months:M,npcAlive:`${al} / ${sum('n')}`,meanSuc:+(sum('suc')/al).toFixed(1),sucLe10:sum('low'),meanBac:Math.round(sum('bac')/al),bacNeg:sum('neg'),exceptions:sum('ex'),ers:rows.flatMap(r=>r.ers).slice(0,5),servKnownByNpc:sum('mk'),blackItemsInNpcChests:sum('inv'),errors:errs.slice(0,5)}));
  await b.close();return}
 const N=+(process.argv[4]||600);const pg=await open();
 const r=await pg.evaluate(([SEED,N])=>{eval(SEED)(0x9e3779b9);const out={};
  const v=liveRivals(true).find(x=>x.alive&&!x.out&&!x.coop)||rivals[0];const u=liveRivals(true).filter(x=>x!==v&&x.alive&&!x.out).sort((a,b)=>b.sung-a.sung)[0];
  /* ---------- j21 bed book ---------- */
  {const c=S.court.ksp;const nAll=consorts().filter(p=>!p.out).length;
   let herFull=0,npcFull=0,herAf=0,npcAf=0,npcRows=0;
   /* her ONE road = the Nhẹ button «Xem sổ thị tẩm» (talk option run) and the court card «Hỏi chuyện» (courtAct hoi ksp): both kspBook(S) */
   const opt=talkOpts({kind:"ksp"}).find(a=>a&&a.n==="Xem sổ thị tẩm");const herK={talk:talkK(opt),court:kspBookK()};
   for(let i=0;i<N;i++){c.afW={};/* each read in a fresh regard window (the cap is tested below) */const a0=c.af.me||0;const h=i%2?opt.run():(courtAct("hoi","ksp"),(Q.shift()||{}).h||"");if(/fbook/.test(h)&&!/chỉ xem lướt/.test(h))herFull++;herAf+=(c.af.me||0)-a0;used=0;Q.length=0;
    const b0=c.af[v.id]||0;v.kfW=null;v.kf={};AGRUN["cx2:book"](v);const n=Object.keys(v.kf).length;npcRows+=n;if(n===nAll-1)npcFull++;npcAf+=(c.af[v.id]||0)-b0}
   const lo=liveRivals(true).filter(x=>x.alive&&!x.out&&!x.confined&&!x.queen).sort((a,b)=>a.sung-b.sung)[0];const N0=agNeeds(lo);lo.kfW=null;const bo=(AGREG.consort.cx2(lo,N0,"sung")||[]).find(o=>o.k==="cx2:book");const offered=bo?{who:lo.name,u:+bo.u.toFixed(2),at:bo.at(0)}:false;AGRUN["cx2:book"](lo);const offeredFresh=(AGREG.consort.cx2(lo,N0,"sung")||[]).some(o=>o.k==="cx2:book");
   /* the later choice: whom she weighs to strike for Sủng (a low consort: rivals she reads AHEAD of her weigh BAL.ag.cx2.book.aim more) */
   const tgts=others(lo).filter(x=>x===S||x.alive&&!x.out);const W=()=>{const T={};let s=0;for(const x of tgts){const w=haScoreT0(lo,x,"sung");T[x===S?"her":x.name]=+w.toFixed(1);s+=w}return{T,sum:+s.toFixed(1)}};
   lo.kf={};lo.kfW=null;const before=W();kspLearn(lo);const after=W();
   const top=Object.entries(after.T).sort((a,b)=>b[1]-a[1])[0][0];
   lo.kf={};kspLearn(lo);const fact=(j78facts(lo)||[]).find(f=>/^kf:/.test(f.k));
   out.j21={her:{fullShare:+(herFull/N).toFixed(3),afPerRead:+(herAf/N).toFixed(2),khac:herK},npc:{fullShare:+(npcFull/N).toFixed(3),afPerRead:+(npcAf/N).toFixed(2),rowsPerRead:+(npcRows/N).toFixed(2)},
    chooser:{offered,offeredWhileFresh:offeredFresh,fresh:BAL.ag.cx2.book.fresh},laterChoice:{who:lo.name,herSung:lo.sung,before:before.T,after:after.T,topAfter:top,shareTopBefore:+(before.T[top]/before.sum).toFixed(3),shareTopAfter:+(after.T[top]/after.sum).toFixed(3)},
    playerSees:fact?fact.txt.replace(/<[^>]+>/g,""):null};
   /* F-RV16 regard cap (one rule her + NPC): two reads in one tuần → +meTop then 0 (the book still whole, the text names no regard); after BAL.eff.j21.meTopWk tuần → +meTop again */
   {c.afW={};const rd=(x)=>{const id=x===S?"me":x.id,a0=c.af[id]||0;let t;if(x===S)t=opt.run();else{x.kfW=null;x.kf={};t=AGRUN["cx2:book"](x)||""}return{af:(c.af[id]||0)-a0,rows:x===S?(String(t).match(/fbrow/g)||[]).length:Object.keys(x.kf).length,noRegardTxt:/không quý thêm/.test(String(t))}};
    const xBefore=talkOpts({kind:"ksp"}).find(a=>a&&a.n==="Xem sổ thị tẩm").x;const h1=rd(S),h2=rd(S);const xAfter=talkOpts({kind:"ksp"}).find(a=>a&&a.n==="Xem sổ thị tẩm").x;const n1=rd(v),n2=rd(v);
    const t0=S.tuan,u0=S.turn;S.turn+=BAL.eff.j21.meTopWk;const h3=rd(S),n3=rd(v);S.turn=u0;S.tuan=t0;
    out.j21.regardCap={key:"BAL.eff.j21.meTopWk="+BAL.eff.j21.meTopWk,her:[h1,h2,h3],npc:[n1,n2,n3],cardBefore:xBefore.replace(/<[^>]+>/g,""),cardAfter:xAfter.replace(/<[^>]+>/g,""),
     PASS:h1.af===BAL.eff.j21.meTop&&h2.af===0&&h3.af===BAL.eff.j21.meTop&&n1.af===BAL.eff.j21.meTop&&n2.af===0&&n3.af===BAL.eff.j21.meTop&&h2.noRegardTxt&&n2.noRegardTxt&&!h1.noRegardTxt&&!n1.noRegardTxt&&h2.rows===h1.rows&&n2.rows===n1.rows}}}
  /* ---------- j29 servant nết month ---------- */
  {const nets=[["greed","Tham lam"],["sharp","Lanh lợi"],["talk","Lắm lời"],["loyal","Trung thành"],["timid","Nhút nhát"]];
   /* one servant per nết kind found in the pool of every palace: take a servant whose traits hit it, clone him for each side */
   const pool=[].concat(...consorts().map(p=>p.staff||[]));try{const P=npool();for(const k in P)pool.push(...(P[k]||[]))}catch(e){}
   const proto={};for(const [k] of nets){const s=pool.find(x=>x&&netIs(x,k)&&!x.coop);if(s)proto[k]=s}
   let sid=900000;const mk=(s)=>{const c=JSON.parse(JSON.stringify(s));c.sid=sid++;c.loyal=40;c.kn=0;c.netK=0;c.spyFor=null;c.svM=null;return c};
   const H={},V={};for(const k in proto){H[k]=mk(proto[k]);V[k]=mk(proto[k])}
   const cnt={her:{},npc:{}};const inc=(side,k)=>{cnt[side][k]=(cnt[side][k]||0)+1};
   const w0=npcWhy;npcWhy=function(kind,c,done){const r=w0.apply(this,arguments);if(r&&c&&(c.p===S||c.p===v)&&/^sv/.test(kind))inc(c.p===S?"her":"npc",kind);return r};
   let mcN=0;
   const fs0=fireServ;fireServ=function(p){if(p===v)inc("npc","fired");return ""};
   const allS=Object.values(H).concat(Object.values(V));const strip=()=>{for(const p of consorts())if(p.staff)p.staff=p.staff.filter(s=>!allS.includes(s))};
   const sv={S:{staff:S.staff,bac:S.bac,danh:S.danh,rank:S.rank,lastPromo:S.lastPromo,out:S.out},v:{staff:v.staff,bac:v.bac,danh:v.danh,rank:v.rank,lastPromo:v.lastPromo,inv:v.inv}};
   let moved={her:0,npc:0,toRoomOk:0,toFull:0},buy=0,blab={her:0,npc:0},learn={her:0,npc:0};
   const T0=S.turn;
   for(let i=0;i<N;i++){S.turn=T0+i;try{NPW.cd={}}catch(e){}strip();S.staff=Object.values(H);v.staff=Object.values(V);for(const s of allS){s.kn=0;s.netK=0;s.loyal=40}
    S.out=0;S.rank=0;v.rank=0;S.lastPromo=v.lastPromo=S.turn-13;S.bac=v.bac=500;S.danh=v.danh=50;v.inv=[];
    Q.length=0;servTraitMonth();mcN+=Q.filter(c=>c&&c.t==="Hàng chợ đen").length;Q.length=0;
    for(const s of Object.values(H)){if(s.kn)learn.her++;if(!S.staff.includes(s)){moved.her++;const o=ownerOf(s);if(o){const k=s.role==="maid"?0:1;if(hhHas(o)[k]<=capOf(o)[k]&&rkOf(o)>0)moved.toRoomOk++;else moved.toFull++}}}
    for(const s of Object.values(V)){if(s.netK)learn.npc++;if(!v.staff.includes(s)){moved.npc++;const o2=ownerOf(s);(moved.npcTo=moved.npcTo||{})[o2?(o2===S?"her":"rk"+rkOf(o2)):"none"]=((moved.npcTo||{})[o2?(o2===S?"her":"rk"+rkOf(o2)):"none"]||0)+1;const o=ownerOf(s);if(o){const k=s.role==="maid"?0:1;if(hhHas(o)[k]<=capOf(o)[k])moved.toRoomOk++;else moved.toFull++}}}
    buy+=v.inv.filter(e=>IT[e.k]&&itm(e.k).il).length;if(S.danh<50)blab.her++;if(v.danh<50)blab.npc++}
   npcWhy=w0;fireServ=fs0;strip();Object.assign(S,sv.S);Object.assign(v,sv.v);
   out.j29={servants:Object.keys(proto),months:N,decisions:cnt,learned:learn,market:{herCardsOffered:mcN,npcBought:buy},moved,blabDanh:blab}}
  return out},[SEED,N]);
 console.log(JSON.stringify({mode:'gaps',res:r,errors:errs.slice(0,5)}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
