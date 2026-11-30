/* CARD DECK phase 1 (N15, review/e-n15-phuc; jcard.js): starter deck, season draw, card bậc on her act (shown == rolled path odA),
   THỦ on an NPC act against her, spend rules (Một lần gone / Thường trực back), HỘ MỆNH poison + death sentence, NPC deck (law 1),
   Ân tình from the nợ ân ledger, old save (no S.cd) loads. usage: node dev/test/card-deck.test.js [dev/index.html] (exit 1 on a fail) */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(180000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cdOf==='function');
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);
  let seed=7;Math.random=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  SLOT=2;document.getElementById('title').hidden=true;start();Q.length=0;
  /* LIVE odds carry a small random jitter: read each pair with the same RNG seed so only the card differs */
  const od=(a,b,k)=>{const s0=seed;const r=actOdds(a,b,k);seed=s0;return r};
  if(isSrvRoad()){ok(cdOf(S)===null,"servant road: no deck");return out}
  const d=cdOf(S);const pts=d.kho.reduce((s,t)=>s+BAL.cd.pts[CDC[t.id].g],0);
  ok(pts===BAL.cd.starterPts,`starter deck ${S.origin.k}: ${pts} points`);
  for(const k in CD_START)ok(cdPtsOf(CD_START[k])===BAL.cd.starterPts,`starter ${k} = ${cdPtsOf(CD_START[k])} points`);
  for(const k in CD_NPC)ok(cdPtsOf(CD_NPC[k])===BAL.cd.starterPts,`npc starter ${k} = ${cdPtsOf(CD_NPC[k])}`);
  ok(cdHand(S).length===Math.min(BAL.cd.draw,d.kho.filter(t=>t.c).length),`first hand ${cdHand(S).length}`);
  /* every card names real acts */
  for(const id in CDC){const C=CDC[id];for(const k of (C.acts||[]).concat(C.guard||[]))ok(ACT[k],`${id}: act ${k} exists`)}
  /* her CÔNG card raises her shown odds by its bậc, and the roll spends it */
  d.kho.length=0;
  /* the rival she has the best (non-capped) odds on, so a LIVE cap never hides the card */
  const v=liveRivals(false).filter(x=>od(S,x,"frame")<BAL.odds.hi-30).reduce((m,x)=>!m||od(S,x,"frame")>od(S,m,"frame")?x:m,null)||liveRivals(false)[0];
const t1=cdTok(S,"c_tai",{n:"test"});t1.at="hand";
  const o1=od(S,v,"frame");t1.at="kho";const o0=od(S,v,"frame");t1.at="hand";
  /* a LIVE clamp after odA (rare, a protected target) can hide the bậc in the final number: then check the card bậc itself */
  const cb=(()=>{const X0=ACTX;ACTX=actCtx(S,v,"frame");try{return cdBonus(S)}finally{ACTX=X0}})();
  ok(o1>o0||o1===BAL.odds.hi||(o1===o0&&cb>0),`Vu oan odds with card ${o1} > without ${o0}, card bậc ${cb} (${S.origin.k} r${S.rank} → ${v.name} r${v.rank}${v===queenP()?" queen":""}${v.preg?" preg":""})`);
  const r1=runAct(S,v,"frame");ok(t1.at==="used",`Thường trực card used → "${t1.at}"`);ok(/Tai mắt trong cung nàng/.test(r1),"result names the card");
  const t2=cdTok(S,"c_gie",{n:"test"});t2.at="hand";runAct(S,v,"rumor");ok(!d.kho.includes(t2),"Một lần card gone after use");
  /* THỦ in her hand lowers an NPC's odds against her (law 1 two-way) */
  const t3=cdTok(S,"t_tho",{n:"test"});t3.at="kho";S.th=100;/* the rival with the highest odds on her, so the floor never hides the card */const vh=liveRivals(false).reduce((m,x)=>od(x,S,"frame")>od(m,S,"frame")?x:m);t3.at="hand";const g1=od(vh,S,"frame");t3.at="kho";const g0=od(vh,S,"frame");t3.at="hand";
  ok(g1<g0||g0===BAL.odds.lo,`Vu oan against her: ${g0} → ${g1} with THỦ`);S.th=0;t3.at="kho";const g0b=od(vh,S,"frame");t3.at="hand";const g2=od(vh,S,"frame");ok(g2===g0b,`Thái hậu card dims when S.th is low (law 6b): ${g0b} → ${g2}`);S.th=100;
  /* season end: used Thường trực back to the Kho bài, new hand drawn */
  S.turn=BAL.cd.season*5-1;Q.length=0;monthTick();ok(!d.kho.some(t=>t.at==="used"),"season: used cards back");ok(cdHand(S).length===Math.min(BAL.cd.draw,d.kho.filter(t=>t.c).length),"season: new hand");
  /* HỘ MỆNH poison: NPC poisons her with the card → never drunk */
  /* (her poisoning an NPC who holds it: the same function for every holder, law 1) */
  Q.length=0;const w=liveRivals(false).find(x=>x!==v&&!sameHouse(S,x))||v;const wd=cdOf(w);const h=cdTok(w,"h_chen",{n:"test"});h.at="hand";const suc0=w.suc;let saved=0,rr="";
  for(let i=0;i<60&&wd.kho.includes(h);i++){S.dead=0;S.bac=Math.max(S.bac||0,9999);const r=runAct(S,w,"poison");rr=r;if(/đổi chén/.test(r))saved=1}
  ok(saved&&!wd.kho.includes(h),"Có người đổi chén saved the NPC holder once and was spent: "+rr.replace(/<[^>]+>/g,"").slice(0,120));ok(w.alive,"holder alive");S.dead=0;
  /* HỘ MỆNH death sentence */
  const k1=cdTok(S,"h_kim",{n:"test"});k1.at="hand";S.dead=0;const r0=S.rank;deathSentence(S,"Bị xử tội chết thử","nang");
  ok(!S.dead&&!d.kho.includes(k1),`Miễn tử kim bài: alive, card handed back (rank ${r0}→${S.rank})`);
  /* NPC deck (law 1) */
  const vd=cdOf(v);ok(vd&&vd.kho.length&&cdPtsOf(vd.kho.map(t=>t.id))===BAL.cd.starterPts,"NPC starter deck, 6 points");
  /* bestow may bring a card */
  const n0=d.kho.length;const e0=BAL.cd.earn.bestow;BAL.cd.earn.bestow=100;const mr=Math.random;Math.random=()=>0;/* roll() caps at BAL.odds.hi */try{bestow(S,"night")}finally{Math.random=mr}BAL.cd.earn.bestow=e0;ok(d.kho.length===n0+1,"ban thưởng → +1 card");
  /* Ân tình from the ledger */
  try{q72DebtAdd(Object.assign({k:"rv",id:v.id,n:v.name},{}),2);const an=d.kho.filter(t=>t.id==="an");ok(an.length===2,`2 favours owed → ${an.length} Ân tình cards`);
   q72DebtAdd({k:"rv",id:v.id,n:v.name},-2);ok(d.kho.filter(t=>t.id==="an").length===0,"debt gone → Ân tình fades")}catch(e){ok(0,"ân tình: "+e.message)}
  /* Kho bài opens; HUD chip shows */
  Q.length=0;cdOpen();ok(Q[0]&&Q[0].t==="Kho bài"&&Q[0].opts.length===d.kho.length+1,"Kho bài card with one option per card + close");Q.length=0;
  render();ok(document.querySelector('[data-hx="bai"]'),"HUD chip «Bài»");
  ok(window.kitStageRail&&kitStageRail.items().some(x=>x.id==="khobai"),"stage-left rail item «Kho bài» (kit rail, art img/ui-khobai.webp)");
  ok((k3AsRows()||[]).some(r=>r[0]==="bai"),"stage Ân sủng column has the row «Bài trên tay» (find-ability on the LIVE layout)");
  /* old save: no S.cd → loads, deck made on first read */
  const sv=ser();delete sv.S.cd;for(const r of sv.R)delete r.cd;deser(JSON.parse(JSON.stringify(sv)));ok(!S.cd,"old save loads without a deck");ok(cdOf(S)&&S.cd.kho.length>0,"old save gets its starter on first read");
  const sv2=JSON.parse(JSON.stringify(ser()));deser(sv2);ok(S.cd&&S.cd.kho.length>0,"deck survives save/load");
  return out});
 let bad=0;for(const [g,m] of R){if(!g)bad++;console.log((g?"ok   ":"FAIL ")+m)}
 if(errs.length){bad++;console.log("page errors:",errs.slice(0,5))}console.log(bad?`${bad} FAIL`:"ALL OK");await b.close();process.exit(bad?1:0)})();
