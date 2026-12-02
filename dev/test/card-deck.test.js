/* CARD DECK phase 1 (N15, review/e-n15-phuc; jcard.js): starter deck, season draw, card bậc on her act (shown == rolled path odA),
   THỦ on an NPC act against her, spend rules (Một lần gone / Thường trực back), HỘ MỆNH poison + death sentence, NPC deck (law 1),
   Ân tình from the nợ ân ledger, old save (no S.cd) loads. usage: node dev/test/card-deck.test.js [dev/index.html] (exit 1 on a fail) */
const {chromium}=require('./lib/boot-life').pw(require('./lib/dlgs-off').pw('off'))/* boot-life: every life starts sync (__lifeStart, lib/boot-life.js) */;const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
/* STATIC SCAN (law 11, RV-E2-8 items 2 + 3): every site that rolls an act outside runAct must run inside the card spend scope, and every
   poison road must reach a HỘ MỆNH hook. Fails on a NEW «ACTX=actCtx(» site that is not in this table. */
const fs=require('fs');const BD=path.join(__dirname,'../build');const SRC=f=>fs.readFileSync(path.join(BD,f),'utf8');const SCAN=[];
{const KNOWN={"j9.js":["actOdds (display only: no spend)","runAct → ACT[k].f (wrapped by cdWrapF)"],"jaccw.js":["her accusation window → ACT[R.k].f (wrapped by cdWrapF)"],"j8.js":["plantHereGo → plantItem (wrapped: cdScope plant)"]};
 const ORDER=SRC("assemble.py").match(/for f in \[([^\]]+)\]/)[1].match(/'([^']+)'/g).map(x=>x.slice(1,-1)).filter(f=>!/\.\./.test(f));
 for(const f of ORDER.filter(f=>f!=="jcard.js")){const n=(SRC(f).match(/ACTX=actCtx\(/g)||[]).length;if(!n)continue;const k=KNOWN[f]||[];SCAN.push([n===k.length,`ACTX=actCtx site ${f}: ${n} (known ${k.length}: ${k.join("; ")||"NONE — add a cdScope"})`])}
 const J=SRC("jcard.js");SCAN.push([/plantHereGo=function\(v,i\)\{return cdScope\(S,v,"plant"/.test(J),"jcard wraps plantHereGo in cdScope"],[/pgGive=function[^}]*cdScope\(a,t,"pgift"/.test(J),"jcard wraps pgGive in cdScope"],[/for\(const k in ACT\)cdWrapF\(k\)/.test(J),"jcard wraps every ACT[k].f"]);
 SCAN.push([/function wkPoison[\s\S]{0,400}ACT\.poison\.f\(/.test(SRC("j83.js")),"poison road j83 wkPoison → ACT.poison.f (hooked: crisis on her, fold on an NPC holder)"],[/cdPgHit\(f,hitNow,found\)/.test(SRC("jpoison.js")),"poison road jpoison pgin (her food gift) → cdPgHit"],[/A\("pgift"[\s\S]{0,600}pgGive\(/.test(SRC("jpoison.js")),"poison road ACT pgift → pgGive (scope + fold through pgOdds)"])}
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(180000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cdOf==='function');
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);
  let seed=7;Math.random=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  SLOT=2;document.getElementById('title').hidden=true;for(const o of ["tt"].concat(ORIGINS.map(o=>o.k))){window.__forceOrigin=o;__lifeStart();if(!isSrvRoad()&&!(typeof isKc==="function"&&isKc()))break}window.__forceOrigin=null/* r3: a consort life (a servant start has no deck) */;Q.length=0;
  /* LIVE odds carry a small random jitter: read each pair with the same RNG seed so only the card differs */
  const od=(a,b,k)=>{const s0=seed;const r=actOdds(a,b,k);seed=s0;return r};
  if(isSrvRoad()){ok(cdOf(S)===null,"servant road: no deck");return out}
  const d=cdOf(S);const pts=d.kho.reduce((s,t)=>s+BAL.cd.pts[CDC[t.id].g],0);
  ok(pts===BAL.cd.starterPts,`starter deck ${S.origin.k}: ${pts} points`);
  for(const k in CD_START)ok(cdPtsOf(CD_START[k])===BAL.cd.starterPts,`starter ${k} = ${cdPtsOf(CD_START[k])} points`);
  ok(cdHand(S).length===Math.min(BAL.cd.draw,d.kho.filter(t=>t.c).length),`first hand ${cdHand(S).length}`);
  /* every card names real acts */
  for(const id in CDC){const C=CDC[id];for(const k of (C.acts||[]).concat(C.guard||[]))ok(ACT[k],`${id}: act ${k} exists`)}
  /* her CÔNG card raises her shown odds by its bậc, and the roll spends it */
  d.kho.length=0;
  /* the rival she has the best (non-capped) odds on, so a LIVE cap never hides the card */
  const v=liveRivals(false).filter(x=>!sameHouse(S,x)&&od(S,x,"frame")<BAL.odds.hi-30).reduce((m,x)=>!m||od(S,x,"frame")>od(S,m,"frame")?x:m,null)||liveRivals(false)[0];
const t1=cdTok(S,"c_tai",{n:"test"});t1.at="hand";
  const o1=od(S,v,"frame");t1.at="kho";const o0=od(S,v,"frame");t1.at="hand";
  /* a LIVE clamp after odA (rare, a protected target) can hide the bậc in the final number: then check the card bậc itself */
  const cb=(()=>{const X0=ACTX;ACTX=actCtx(S,v,"frame");try{return cdBonus(S)}finally{ACTX=X0}})();
  ok(o1>o0||o1===BAL.odds.hi||(o1===o0&&cb>0),`Vu oan odds with card ${o1} > without ${o0}, card bậc ${cb} (${S.origin.k} r${S.rank} → ${v.name} r${v.rank}${v===queenP()?" queen":""}${v.preg?" preg":""})`);
  let r1="";for(let i=0;i<12&&t1.at!=="used";i++){S.dead=0;r1=runAct(S,v,"frame")}ok(t1.at==="used",`Thường trực card used → "${t1.at}"`);ok(/Tai mắt trong cung nàng/.test(r1),"result names the card");
  const t2=cdTok(S,"c_gie",{n:"test"});t2.at="hand";for(let i=0;i<12&&d.kho.includes(t2);i++){S.dead=0;runAct(S,v,"rumor")}ok(!d.kho.includes(t2),"Một lần card gone after use");
  /* THỦ in her hand lowers an NPC's odds against her (law 1 two-way) */
  const t3=cdTok(S,"t_tho",{n:"test"});t3.at="kho";S.th=100;/* the rival with the highest odds on her, so the floor never hides the card */const vh=liveRivals(false).reduce((m,x)=>od(x,S,"frame")>od(m,S,"frame")?x:m);t3.at="hand";const g1=od(vh,S,"frame");t3.at="kho";const g0=od(vh,S,"frame");t3.at="hand";
  ok(g1<g0||g0===BAL.odds.lo,`Vu oan against her: ${g0} → ${g1} with THỦ`);S.th=0;t3.at="kho";const g0b=od(vh,S,"frame");t3.at="hand";const g2=od(vh,S,"frame");ok(g2===g0b,`Thái hậu card dims when S.th is low (law 6b): ${g0b} → ${g2}`);S.th=100;
  /* season end: used Thường trực back to the Kho bài, new hand drawn */
  S.turn=BAL.cd.season*5-1;Q.length=0;monthTick();ok(!d.kho.some(t=>t.at==="used"),"season: used cards back");ok(cdHand(S).length===Math.min(BAL.cd.draw,d.kho.filter(t=>t.c).length),"season: new hand");
  /* LAW 3 before (item 6): the act face names the card her roll will use */
  {const tf=cdTok(S,"c_tai",{n:"test"});tf.at="hand";ok(/kèm: Lá «Tai mắt trong cung nàng» dùng hết mùa này/.test(ACT.frame.x),"act face (ACT.frame.x) names the card: "+String(ACT.frame.x).slice(-70));
   const tg=cdTok(S,"c_gie",{n:"test"});tg.at="hand";ok(/tốn: Lá «Lời gièm đúng lúc» -1/.test(ACT.accuse.x),"Một lần card on the accuse face");d.kho.splice(d.kho.indexOf(tf),1);
   /* item 2: the jaccw road (ACTX=actCtx then ACT.accuse.f directly, no runAct) spends the card */
   const p2=liveRivals(false).find(x=>x!==v&&!sameHouse(S,x)&&rkOf(x)<7)||v;evA(S,p2,accNeed(p2)+5);const X0=ACTX;let ra="";for(let i=0;i<12&&d.kho.includes(tg);i++){S.dead=0;ACTX=actCtx(S,p2,"rumor");try{ra=ACT.rumor.f(S,p2)||""}finally{ACTX=X0}}
   ok(!d.kho.includes(tg),"jaccw road (ACTX=actCtx + ACT[k].f, no runAct): Một lần card spent: "+String(ra).replace(/<[^>]+>/g,"").slice(0,140));
   /* plantHereGo (j8) opens the same scope */
   const tp=cdTok(S,"c_tai",{n:"test"});tp.at="hand";const ii=S.inv.findIndex(e=>e&&!e.h);if(ii>=0){let pe="";for(let i=0;i<12&&tp.at!=="used";i++){S.dead=0;const j=S.inv.findIndex(e=>e&&!e.h);if(j<0)break;try{plantHereGo(p2,j)}catch(e){pe=e.message}}ok(tp.at==="used",`plantHereGo: Thường trực card used (${pe||plantItem.out||""} · ${String((S.log||[]).slice(-1)[0]||"").replace(/<[^>]+>/g,"").slice(0,90)})`)}d.kho.splice(d.kho.indexOf(tp),1)}
  /* HỘ MỆNH «Có người đổi chén» on an NPC target (item 3b/4): her shown odds = the odds the roll uses, × (100 − save); never 0 */
  Q.length=0;const w=liveRivals(false).find(x=>x!==v&&!sameHouse(S,x))||v;const wd=cdOf(w);
  {const p0=od(S,w,"poison");const h=cdTok(w,"h_chen",{n:"test"});h.at="hand";const p1=od(S,w,"poison");const want=oddsCl(Math.round(p0*(100-cdHmOdds("poison"))/100));
   /* r3 (E2-N16-FIX-2, «rv saw 5/6 — find why»): when the folded odds land at / under the floor BAL.odds.lo the fold cannot lower them — the floor is applied BEFORE the mood points (jmood odA wrapper oddsCl(r + mbOdPts)), so a shown 7 / 8 = floor 5 + mood 2 / 3 stays 7 / 8. The old gate only excused p0 ≤ lo. */
   ok((p1<p0||p0<=BAL.odds.lo||want<=BAL.odds.lo)&&p1>0,`her poison odds on a đổi chén holder ${p0} → ${p1} (fold × (100 − ${cdHmOdds("poison")}) / 100 ≈ ${want}, + LIVE jitter): lower, never 0 (shown == rolled: dev/test/shown-odds.test.js)`);
   ok(cdHmOdds("poison")<=BAL.odds.hi&&cdHmOdds("death")<=BAL.odds.hi,`hộ mệnh odds ${cdHmOdds("poison")} / ${cdHmOdds("death")} ≤ BAL.odds.hi ${BAL.odds.hi} (never sure)`);
   let r="";for(let i=0;i<30&&wd.kho.includes(h);i++){S.dead=0;S.mercy=1;w.alive=true;S.bac=Math.max(S.bac||0,9999);r=runAct(S,w,"poison")}
   ok(!wd.kho.includes(h),"đổi chén spent after her roll read it: "+String(r).replace(/<[^>]+>/g,"").slice(0,160));S.dead=0;S.mercy=1}
  /* HỘ MỆNH on HER: an NPC's poison waits for her answer (item 5: an option in the crisis, not auto-spent) */
  for(const pick of [0,1]){Q.length=0;const h=cdTok(S,"h_chen",{n:"test"});h.at="hand";const suc0=S.suc;const r=ACT.poison.f(w,S);
   const c=Q[0];ok(c&&c.t==="Chén có độc"&&c.opts&&c.opts.length===2&&c.opts[0].p===cdHmOdds("poison")&&/tốn: Lá «Có người đổi chén» -1/.test(c.opts[0].x),`her crisis card «Chén có độc» with the card option (odds ${c&&c.opts[0].p}) + keep option`);
   ok(d.kho.includes(h)&&S.suc===suc0,"nothing spent / drunk before she answers");
   const mr=Math.random;Math.random=()=>0;try{c.opts[pick].go()}finally{Math.random=mr}
   ok(pick===0?!d.kho.includes(h):d.kho.includes(h),pick===0?"used: card gone":"kept: card still in hand");if(pick===1)d.kho.splice(d.kho.indexOf(h),1);S.dead=0;w.alive=true}
  /* every poison road reaches a hook: ACT poison / slowpoison (j83 wkPoison runs ACT.poison.f), pgift (pgOdds fold + pgGive scope), her food gift (jpoison pgin → cdPgHit) */
  ok(CDC.t_bac.guard.includes("pgift")&&BAL.cd.hm.poisonK.includes("pgift"),"pgift guarded by Bát bạc thử độc and đổi chén");
  /* HỘ MỆNH «Miễn tử kim bài»: the FREE first-year mercy first, card kept (item 5) */
  {const k1=cdTok(S,"h_kim",{n:"test"});k1.at="hand";S.dead=0;S.turn=0;S.mercy=0;Q.length=0;deathSentence(S,"Bị xử tội chết thử","thuong");
   ok(!S.dead&&S.mercy&&d.kho.includes(k1),"first-year free mercy used, kim bài kept");
   S.turn=BAL.eff.j8.mercyTurn+1;Q.length=0;deathSentence(S,"Bị xử tội chết thử","nang");const c=Q[0];
   ok(!S.dead&&c&&c.t==="Tội chết"&&c.opts.length===2&&c.opts[0].p<100&&d.kho.includes(k1),`death crisis card, kim bài option odds ${c&&c.opts[0].p}, nothing spent yet`);
   const r0=S.rank;const mr=Math.random;Math.random=()=>0;try{c.opts[0].go()}finally{Math.random=mr}ok(!S.dead&&!d.kho.includes(k1),`kim bài used and saved her (rank ${r0}→${S.rank})`)}
  /* NPC kim bài (law 1): she uses it herself; it can fail */
  {const z=liveRivals(false).find(x=>x!==v&&x!==w&&x.alive)||w;cdOf(z);const k2=cdTok(z,"h_kim",{n:"test"});k2.at="hand";const mr=Math.random;Math.random=()=>0;try{deathSentence(z,"Bị ban chết vì thử","nang")}finally{Math.random=mr}
   ok(z.alive!==false&&!z.cd.kho.includes(k2),"NPC holder: kim bài used, alive");}
  /* NPC decks by identity (item 10) */
  {let n=0,bad=0;for(const x of liveRivals(false)){if(!x.cd)continue;const birth=x.cd.kho.filter(t=>t.src&&t.src.birth).map(t=>t.id).sort().join();const want=(CD_START[cdNpcKey(x)]||CD_START._).slice().sort().join();n++;if(birth!==want)bad++}
   ok(n&&!bad,`NPC birth decks follow their identity (clan → ${Object.entries(BAL.cd.npcDeck).map(e=>e.join("=")).join(", ")}): ${n} checked, ${bad} off`);
   const y=liveRivals(false).find(x=>x.cd)||v;const ty=cdTok(y,"t_tho",{n:"test"});ty.at="hand";const th0=y.th;y.th=0;ok(!cdReal(y,ty),"NPC «Thái hậu đang thương» needs her own Thái hậu favour (gate)");y.th=BAL.cd.real.th;ok(cdReal(y,ty),"… and works at BAL.cd.real.th");y.th=th0;y.cd.kho.splice(y.cd.kho.indexOf(ty),1)}
  /* bestow may bring a card */
  const n0=d.kho.length;const e0=BAL.cd.earn.bestow;BAL.cd.earn.bestow=100;const mr=Math.random;Math.random=()=>0;/* roll() caps at BAL.odds.hi */try{bestow(S,"night")}finally{Math.random=mr}BAL.cd.earn.bestow=e0;ok(d.kho.length===n0+1,"ban thưởng → +1 card");
  /* Ân tình from the ledger; fades when the debt is gone or the debtor turns enemy (item 7) */
  try{q72DebtAdd(Object.assign({k:"rv",id:v.id,n:v.name},{}),2);const an=d.kho.filter(t=>t.id==="an");ok(an.length===2,`2 favours owed → ${an.length} Ân tình cards`);
   q72DebtAdd({k:"rv",id:v.id,n:v.name},-2);ok(d.kho.filter(t=>t.id==="an").length===0,"debt gone → Ân tình fades");
   q72DebtAdd({k:"rv",id:v.id,n:v.name},1);ok(d.kho.filter(t=>t.id==="an").length===1,"1 favour → 1 card");const H0=window.hostility;window.hostility=()=>999;try{cdAnSync()}finally{window.hostility=H0}
   ok(d.kho.filter(t=>t.id==="an").length===0,"debtor turned enemy → Ân tình fades");q72DebtAdd({k:"rv",id:v.id,n:v.name},-1)}catch(e){ok(0,"ân tình: "+e.message)}
  /* Kho bài opens; HUD chip shows */
  Q.length=0;cdOpen();ok(Q[0]&&Q[0].t==="Kho bài"&&Q[0].opts.length===d.kho.length+1&&kitCancelIx(Q[0])===d.kho.length&&!Q[0].opts.some(o=>/Đóng kho/.test(o.n)),"Kho bài: one option per card + the kit close entry drawn as the frame ✕ (kitCancelIx), no close-only card (E2)");
  ok(/class="kb kpkb"/.test(Q[0].h)&&!/<p>[^<]*<span class="kchips/.test(Q[0].h)&&!/<small>/.test(Q[0].h),"Kho bài rows are kit kitRows tables (A9/A11), no private <p>/<small> rows");Q.length=0;
  render();ok(document.querySelector('[data-hx="bai"]'),"HUD chip «Bài»");
  ok(window.kitStageRail&&kitStageRail.items().some(x=>x.id==="khobai"),"stage-left rail item «Kho bài» (kit rail, art img/ui-khobai.webp)");
  ok((k3AsRows()||[]).some(r=>r[0]==="bai"),"stage Ân sủng column has the row «Bài trên tay» (find-ability on the LIVE layout)");
  /* PERF (RV-E2-39 item 1): the hand / picked-card memo lives only inside one render part, is cleared on every deck change, and never
     changes a number: the same act's odds read inside the memo window == outside it (shown == applied, one engine) */
  try{ok(typeof CDM!=="undefined"&&CDM===null,"memo off outside a render part");let inPass=null;const RP0=window.cdHand0;
   const v3=liveRivals(false).find(x=>cdOf(x)&&cdHand(x).length)||liveRivals(false)[0];
   const ks=Object.keys(ACT).filter(k=>ACT[k]&&ACT[k].f).slice(0,40);const outR=ks.map(k=>od(S,v3,k));
   let calls=0;const H0=cdHand0;cdHand0=function(){calls++;return H0.apply(this,arguments)};
   const inR=(()=>{CDM=new Map();try{inPass=CDM;return ks.map(k=>od(S,v3,k))}finally{CDM=null}})();cdHand0=H0;
   ok(JSON.stringify(inR)===JSON.stringify(outR),`odds inside the memo window == outside (${ks.length} acts × her vs ${v3&&v3.name})`);
   ok(calls<=2,`memo: ${ks.length} odds reads fold the hands with ${calls} hand scans (≤ 2: her + the target)`);
   const t5=cdHand(S)[0];if(t5){CDM=new Map();try{const h1=cdHand(S).length;cdSpend(S,t5,"");const h2=cdHand(S).length;ok(h2===h1-1||(!CDC[t5.id].once&&h2===h1-1),`a spend inside the window clears the memo (hand ${h1} → ${h2})`)}finally{CDM=null}}
   let seen=0;const RS=renderStage;CDM=null;render();ok(CDM===null,"render() leaves the memo off");void RS;void seen;void RP0;void inPass}catch(e){ok(0,"memo: "+e.message)}
  /* old save: no S.cd → loads, deck made on first read */
  const sv=ser();delete sv.S.cd;for(const r of sv.R)delete r.cd;deser(JSON.parse(JSON.stringify(sv)));ok(!S.cd,"old save loads without a deck");ok(cdOf(S)&&S.cd.kho.length>0,"old save gets its starter on first read");
  const sv2=JSON.parse(JSON.stringify(ser()));deser(sv2);ok(S.cd&&S.cd.kho.length>0,"deck survives save/load");
  return out});
 let bad=0;for(const [g,m] of SCAN.concat(R)){if(!g)bad++;console.log((g?"ok   ":"FAIL ")+m)}
 if(errs.length){bad++;console.log("page errors:",errs.slice(0,5))}console.log(bad?`${bad} FAIL`:"ALL OK");await b.close();process.exit(bad?1:0)})();
