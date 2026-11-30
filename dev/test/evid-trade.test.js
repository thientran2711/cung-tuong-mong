/* EVID-TRADE test (worker EVID-TRADE, MAIN CHÍNH 213; owner 30/11 ~06:35Z): buy / trade / sell evidence, both directions (law 1), real pieces (law 6c),
   real bạc (law 4), one flat set per matter (law 2).
   her → NPC : Mua chứng cứ (her own proof bought back and burnt; proof on a foe bought), Đổi chứng cứ (her proof on the holder ↔ the holder's proof on her)
   NPC → NPC : the same two acts through runAct; a refusal; «Bán cho phe khác» where the buyer really pays
   NPC → her : an NPC who wants her proof / sells her proof asks her (choice card PEND etOffer, saved with the game); her answer moves pieces and bạc
   doors     : «Đổi chác chứng cứ» = Đổi · nhẹ, Mua · vừa (≤ 3 rows, distinct tiers); «Mặc cả chứng cứ» = Bán · nhẹ, Uy hiếp · nặng
   conservation: every piece that leaves a holder reaches the buyer, or goes back to its own subject (burnt) — never vanishes; bạc paid = bạc received
   usage: node dev/test/evid-trade.test.js [dev/index.html]   (python3 dev/build/assemble.py first) → exit 1 on any failure */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'../..');
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const URL='file://'+path.resolve(process.argv[2]||path.join(ROOT,'dev/index.html'));
const RUN=String.raw`(()=>{const R=[];const ok=(c,m,x)=>R.push([!!c,m,x===undefined?"":JSON.stringify(x)]);
 /* RV-E2-11 #5b: the rolls this test measures are seeded (mulberry32, ET_SEED or 20261130) — the same world and the same NPC choices every run */
 {let s=(+window.__etSeed||20261130)>>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296};
  /* E2-EVID-DOOR-3 (RV-E2-18 #4): the world seed itself comes from crypto (j52 nlSeed, j67 rnd67, jrank) — pinned too, so start() draws the same world (traits / nết) every run */
  crypto.getRandomValues=function(a){for(let i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*4294967296)%(2**(8*(a.BYTES_PER_ELEMENT||1)));return a}}
 AA.scen("cao");S.nkn=null;window.__e68off=1;BAL.evtrade.npc.host=0;
 const L=rivals.filter(x=>x.alive&&!x.out&&!x.queen&&!sameHouse(S,x));const v=L[0],o=L[1],z=L[2];
 for(let k=0;k<6;k++){deedAdd(S,"plot",v);deedAdd(v,"plot",S);deedAdd(z,"plot",o);deedAdd(o,"plot",v);deedAdd(v,"plot",z)}
 S.bac=500;v.bac=200;o.bac=200;z.bac=200;const P=BAL.evtrade.price;
 ok(P===BAL.eff.j78.bacBanphe&&P>0,"one evidence price (BAL.eff.j78.bacBanphe)",P);
 /* her → NPC: buy back her own proof */
 evA(v,S,2);evA(S,v,2);const i=rivals.indexOf(v);
 {const a=ACT.muachung;ok(a.ok(S,v)&&etWant(S,v)===S,"Mua: she wants her own proof back first");const v0=v.bac,s0=S.bac;const pay0=etPay;let gotV=0;etPay=function(f,t,g){if(t===v&&f===S)gotV+=g;return pay0.apply(this,arguments)}/* D-EVID-DOOR: the holder's gain measured on the trade itself (other NPC turns in the same tap may move v's bạc) */;used=0;Q.length=0;AA.force=true;doAct(i,"muachung");AA.force=null;etPay=pay0;
  ok(evG(v,S)===0&&S.bac===s0-2*P&&gotV===2*P,"Mua: 2 pieces on her bought back and burnt; she paid 2 × price, the holder got exactly that (no bạc made or lost)",[evG(v,S),s0-S.bac,gotV])}
 /* her → NPC: trade — her proof on v for v's proof on z */
 evA(v,z,1);{const s=etSwap(S,v);ok(s.y===v&&s.x===z&&s.n===1,"Đổi: she gives v her OWN proof, takes v's proof on z",[key(s.y),key(s.x),s.n]);
  const a0=evG(S,v),b0=evG(v,z),c0=evG(S,z);used=0;Q.length=0/* doAct waits while a card is queued (an earlier NPC turn may have queued one) */;AA.force=true;doAct(i,"doichung");AA.force=null;
  ok(evG(S,v)===a0-1&&evG(v,z)===b0-1&&evG(S,z)===c0+1,"Đổi: one piece each way, the one on v burnt by v, the one on z now hers",[evG(S,v),evG(v,z),evG(S,z)])}
 /* NPC → NPC: buy with real payment, real move */
 evA(v,z,2);{const n0=evG(v,z),m0=evG(o,z),b0=o.bac,c0=v.bac;AA.force=true;const r=runAct(o,v,"muachung");AA.force=null;const m=evG(o,z)-m0;
  ok(m>0&&evG(v,z)===n0-m&&o.bac===b0-m*P&&v.bac===c0+m*P,"NPC↔NPC Mua: pieces move holder → buyer, buyer pays the holder",[m,r])}
 /* NPC → NPC: refusal keeps everything */
 evA(v,z,1);{const n0=evG(v,z),b0=o.bac;AA.force=false;const r=runAct(o,v,"muachung");AA.force=null;ok(evG(v,z)===n0&&o.bac===b0,"NPC↔NPC refusal: nothing moves",r)}
 /* NPC → NPC: trade back each other's proof */
 evA(v,o,1);evA(o,v,1);{AA.force=true;runAct(o,v,"doichung");AA.force=null;ok(evG(v,o)===0&&evG(o,v)===0,"NPC↔NPC Đổi: each gets her own proof back",[evG(v,o),evG(o,v)])}
 /* NPC → her: an NPC wants her proof on herself → she is asked */
 evA(S,v,2);Q.length=0;{const r=ACT.muachung.f(v,S);const m=Q[0];ok(m&&m.pid==="etOffer"&&m.opts&&m.opts.length===2,"NPC → her: the holder (her) is asked (choice card)",m&&m.t);
  ok(JSON.stringify(ser()).includes("etOffer"),"the offer is saved with the game (PEND)");
  const op=m&&m.opts.find(x=>/^Bán/.test(x.n));const e0=evG(S,v),s0=S.bac,v0=v.bac;if(op)op.go();Q.length=0;
  ok(evG(S,v)===0&&S.bac===s0+e0*P&&v.bac===v0-e0*P,"NPC → her: «Bán cho nàng» moves the pieces (burnt by their subject) and the bạc",[evG(S,v),S.bac-s0])}
 /* NPC sells to her: offer, «Mua» */
 evA(o,z,2);{Q.length=0;const t0=o.bac;PEND.etOffer&&pushDil(mkP("etOffer",{a:o.id,k:"banphe",x:key(z)}),"x");const m=Q[0];const op=m&&m.opts.find(x=>x.n==="Mua");const n0=evG(o,z),h0=evG(S,z),s0=S.bac;if(op)op.go();Q.length=0;const g=evG(S,z)-h0;
  ok(op&&g>0&&evG(o,z)===n0-g&&S.bac===s0-g*P&&o.bac===t0+g*P,"NPC sells to her: she pays, the pieces are hers",[g])}
 /* «Bán cho phe khác»: the buyer pays from her own bạc (no bạc from nowhere) */
 evA(S,v,2);{const b=j78buyer(S,v);if(b&&b!==S){const n=etSellN(S,v,b);const g0=evG(b,v),bb=b.bac,s0=S.bac;used=0;Q.length=0;doAct(i,"banphe");const m=evG(b,v)-g0;
  ok(m===n&&m>0&&b.bac===bb-m*P&&S.bac===s0+m*P,"Bán cho phe khác: the buyer holds the pieces and paid for them",[m,n])}else ok(true,"Bán cho phe khác: no NPC buyer in this world (skipped)")}
 /* conservation under a full buyer: a holder with no room takes nothing, the seller keeps everything */
 {const c=etRoom(o,z);const r=etMove(v,o,z,c+5);ok(evG(o,z)<=deedCap(z),"etMove never puts more than the subject's real deeds allow",[evG(o,z),deedCap(z)])}
 /* NPC turn: the trade happens from npcAct (law 1) */
 evA(S,v,1);v.bac=200;Q.length=0;{const p0=BAL.evtrade.npc.p;BAL.evtrade.npc.p=100;const nk0=window.npcKnows;window.npcKnows=(a,h)=>h===S/* the deal partner = her (the pick among people she knows is etNpcPick's own test) */;try{npcAct(v,S)}finally{window.npcKnows=nk0}BAL.evtrade.npc.p=p0;ok(Q.some(m=>m.pid==="etOffer")||evG(S,v)===0,"npcAct: an NPC turn can be an evidence deal (offer to her)",Q.map(m=>m.pid))}
 /* doors (law 2) */
 {const r=DOOR.byK("P11");ok(r&&r.n==="Chứng cứ"&&!DOOR.byK("P15")&&!DOOR.byK("P12")&&["muachung","doichung","banphe","uyhiep"].every(k=>r.acts.a.includes(k)),"D-EVID-DOOR: one door «Chứng cứ» (P11) holds Mua / Đổi / Bán / Uy hiếp; P12 / P15 folded");
  ok(["muachung","doichung","banphe"].every(k=>DOOR.ofKey(k).tier==="nhẹ")&&DOOR.ofKey("uyhiep").tier==="vừa","tiers: Giao dịch (Mua / Bán / Đổi) nhẹ · Uy hiếp vừa");
  ok(DOOR.ofKey("muachung")&&DOOR.ofKey("muachung").k==="P11"&&DOOR.ofKey("doichung").k==="P11","two-way: an NPC deed sits in the same door + tier (DOOR.ofKey)");
  ok(BAL.df.person.includes("muachung")&&BAL.df.person.includes("doichung"),"face to face acts (BAL.df.person)")}
 /* law 3 on the door rows: a price is never read as a gain */
 {const h=kitHint({n:"x",x:"tốn: 2 khắc, Chứng cứ -2 · thành: Bạc +30"}).hint;ok(!/Chứng cứ \+/.test(h),"door hint: a spent piece is a price, not a gain",h);
  ok(typeof doorTonSg==="function"&&doorTonSg("Bạc 30")==="Bạc -30"&&doorTonSg("2 khắc")==="2 khắc","door rows read the TỐN row back with its sign")}
 return R})()`;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000}})).newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(LIB);await p.evaluate(s=>{window.__etSeed=s},process.env.ET_SEED||"");const R=await p.evaluate(RUN);let f=0;for(const [c,m,x] of R){if(!c)f++;console.log((c?'ok  ':'FAIL')+' '+m+(x?' '+x:''))}
 if(perr.length){f++;console.log('FAIL page errors',perr.slice(0,3))}console.log(f?f+' FAIL':'ALL PASS');await b.close();process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(1)});
