/* RARE CARD-ACTS UNIT 2 r2 (N16 #13–#19, E2-N16-U2-2): the RV-E2-41 lessons on the 7 unit-2 cards, at runtime —
   law 6b real givers (a named court person / her cung nữ / her father's house, never a nameless role), law 2 one tap = the whole result
   (#13 the bowl is swapped by the giver: no sleight step left for her; #19 an NPC's escape happens in the one tap), law 1 an NPC card that touches her
   reaches her log (#16 an enemy freed, #18 a card over hers, #19 a rival flees), law 3 the result line names the real change, law 4 no typed numbers
   in jcardv2.js (static scan). usage: node dev/test/card-acts-u2.test.js [dev/index.html]   (exit 1 on a fail) */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{let bad=0;const say=(g,m)=>{if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)};
 /* law 4 static: jcardv2.js code (comments stripped) holds no bare number other than 0/1/2 (index / tier / sev) and the 5 escape floor of LIVE rtEsc */
 {const src=fs.readFileSync(path.join(__dirname,'../build/jcardv2.js'),'utf8').replace(/\/\*[\s\S]*?\*\//g,"").replace(/`[^`]*`|"[^"]*"/g,'""');
  const n=(src.match(/(?<![\w.$])\d+(?![\w])/g)||[]).filter(x=>!["0","1","2","5","100"].includes(x))/* 100 = the engine's «sure» odds token (cvNpc / cvCards: o ≥ 100 = no roll) */;say(!n.length,`law 4: jcardv2.js has no typed number (${n.join(",")||"none"})`)}
 const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(240000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);SLOT=2;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(cdOf(S)&&!(S.origin&&S.origin.k==='cnv')&&!(typeof isSrvRoad==='function'&&isSrvRoad()))break}window.__nlInner=0;/* a palace life with the deck (a servant-road life has none) */Q.length=0;
  const R0=Math.random;const force=w=>{Math.random=()=>w?0:0.999};const free=()=>{Math.random=R0};
  const rich=P=>{Object.assign(P,{sung:60,th:60,hh:60,bac:999,tamco:60,suc:80,danh:50});if(P===S)S.rank=Math.max(S.rank,6);else P.rank=Math.max(P.rank,6)};
  const hand=(P,id)=>{const d=cdOf(P);if(!d)throw new Error(`no deck for ${P===S?"her":P.name} at ${id}: dead ${P.dead} srv ${typeof isSrvRoad==="function"&&isSrvRoad()} rank ${rkOf(P)} origin ${JSON.stringify(S.origin&&S.origin.k)}`);d.kho=d.kho.filter(t=>!CV[t.id]);const t=cdTok(P,id,{n:"thử"});t.at="hand";return t};
  const logs=()=>(S.logs||[]).slice(0,6).join(" ").replace(/<[^>]+>/g,"");
  rich(S);if(!S.maid)S.maid=newMaid("Thử",60);
  /* law 6b: every unit-2 door names a real person */
  const kid={name:"Thử nhi",alive:true,age:2,sex:"m"};S.kids.push(kid);rtS().ng=null;rtNgSet(kid,"emp",false);S.confined=2;S.origin=S.origin||{};
  const real={doi_bat:()=>[S.court.ty.name],kim_bac:()=>[S.maid.name],le_chua:()=>["Thái hậu"],keu_oan:()=>[S.court.tq.name],mat_chi:()=>[S.court.tq.name],doi_the:()=>[S.court.ksp.name],cai_trang:()=>{const h=q72Dad();if(h)return [h.name];let H=null;try{H=tdHeadOf(S)}catch(e){}return H&&H.name?[H.name]:["(no named father / house head: the door must stay shut)"]}};
  S.tamco=90;S.suc=90;S.rank=6;S.sung=Math.min(S.sung,BAL.cva.gate.theSung-1)/* r4: the KSP door is for one out of favour */;try{if(typeof cv2Mc!=="function"||!cv2Mc()){const s2={name:"Thử hoàng tử",alive:true,age:6,sex:"m",bt:S.turn-72};S.kids.push(s2)}}catch(e){}/* r4: the mật chỉ door needs a real son */
  try{const f=liveRivals(false).find(x=>!x.queen);if(f)f.ghen=100/* r4: «Kim bạc» opens for one who has a real foe (hostility ≥ gate.kimHate) */}catch(e){}
  for(const id in real){let g=null;try{CV2_EV=id==="doi_bat"?1:0/* r5: «Đổi bát» opens only in its event roll (cv2NgGet) */;g=CV[id].src(S)}catch(e){}finally{CV2_EV=0}const want=real[id]();ok(g&&want.some(w=>g.n.includes(w))||g&&g.debt||!g&&/door must stay shut/.test(want[0]),`${id}: giver is a real person «${g&&g.n}» (${want.join("/")})`)}
  S.confined=0;S.sung=60;
  /* ===== r4 (E2-N16-U2-FIX, RV-E2-48 items 1–7) ===== */
  try{/* item 2 (#14, law 1): an NPC of rank ≥ gate with a maid in her real staff gets the door, holds the card, plays it, and the guard is real */
   const L=liveRivals(false).filter(x=>!x.queen&&cdOf(x));for(const x of L)if(!(x.staff||[]).some(s=>s&&s.role==="maid")&&rkOf(x)>=BAL.cva.gate.rank){}
   const w=L.find(x=>rkOf(x)>=BAL.cva.gate.rank&&(x.staff||[]).some(s=>s&&s.role==="maid"));ok(!!w,`item 2: a ranked NPC with a maid exists (${w&&w.name})`);
   if(w){let g=null;const kh=BAL.cva.gate.kimHate;if(kh!=null){BAL.cva.gate.kimHate=1e9;ok(!CV.kim_bac.src(w)&&!CV.kim_bac.src(S),`item 2 rarity: no real foe → door shut both sides`);BAL.cva.gate.kimHate=kh}S.ro=S.ro||{};S.ro[w.id]=100/* she bears this NPC a real grudge → the NPC has a reason to fear poison (law 1: one rule) */;try{g=CV.kim_bac.src(w)}catch(e){}ok(g&&/cung nữ/.test(g.n),`item 2: NPC door open «${g&&g.n}» (rank ${rkOf(w)}, staff ${(w.staff||[]).map(s=>s.role).join("/")})`);
    const dv=cdOf(w);dv.kho=dv.kho.filter(t=>!CV[t.id]);w.cvKim=0;const r0=Math.random;Math.random=()=>0;try{for(const id in CV)if(id!=="kim_bac")dv.kho.push({id,at:"used"});cvDoors(w)}finally{Math.random=r0}
    dv.kho=dv.kho.filter(t=>!(t.at==="used"&&CV[t.id]&&!t.src));const t=dv.kho.find(z=>z.id==="kim_bac");if(t)t.at="hand"/* a new card sits in the Kho; an NPC carries it to hand at the season draw */;ok(!!t,`item 2: NPC gets the card through cvDoors (real door)`);
    if(t){force(true);cvNpc(w,t);free();ok((w.cvKim||0)>S.turn,`item 2: NPC plays it: guard on until turn ${w.cvKim}`);
     const k=BAL.cd.hm.poisonK[0];let o1=0,o0=0;try{const X=cdCtx;cdCtx=()=>({t:w,k});o1=odA(S,50);w.cvKim=0;o0=odA(S,50);w.cvKim=S.turn+1;cdCtx=X}catch(e){ok(false,"item 2 odds "+e)}ok(o1<o0,`item 2: her poison act on the NPC holder is harder (${o0} → ${o1})`)}}}catch(e){ok(false,`item 2: ${e}`)}
  try{/* item 3 (#18): no flip this week → the card is LOCKED with its Cần; nothing spent */
   const t=hand(S,"doi_the");S.preg=0;S.confined=0;S.out=0;S.block=1;const n=nightCh(S);const a=cvCards().find(z=>z.cv==="doi_the");ok(n===0&&a&&a.lock&&/được lật/.test(a.t),`item 3: nightCh ${n} → locked «${a&&a.t}»`);
   const b0=S.bac;if(a&&!a.lock){force(true);runOpt(a);free()}ok(S.bac===b0&&cvTokOf(S,"doi_the"),`item 3: bạc ${b0} → ${S.bac}, card kept`);S.block=0;
   const a2=cvCards().find(z=>z.cv==="doi_the");if(nightCh(S)>0&&a2&&!a2.lock){const n0=nightCh(S);force(true);runOpt(a2);free();ok(nightCh(S)>n0,`item 3: flip chance really rises ${n0} → ${nightCh(S)}`)}}catch(e){ok(false,`item 3: ${e}`)}
  try{/* item 4 (#18 rarity): the door = KSP officer + bạc + Sủng under gate.theSung + rank ≥ gate.rank, both sides */
   const w=liveRivals(false).find(x=>!x.queen&&cdOf(x));const s0=w.sung,b0=w.bac,r0=w.rank;Object.assign(w,{sung:BAL.cva.gate.theSung,bac:999,rank:6});const shut=!CV.doi_the.src(w);w.sung=BAL.cva.gate.theSung-1;const open=!!CV.doi_the.src(w);
   Object.assign(w,{sung:s0,bac:b0,rank:r0});ok(shut&&open,`item 4: NPC door shut at Sủng ${BAL.cva.gate.theSung}, open below (src ${BAL.cva.src.doi_the}/100)`)}catch(e){ok(false,`item 4: ${e}`)}
  try{/* item 5 (#13, law 1) r5 (RV-E2-53 1): the door IS the test event — the monthly door never opens it; at rtNgSet the NPC accuser gets it in HAND and
      plays it at once (oiled bowl, card spent), her card lands in HER HAND (not the Kho) and on the Hành sự cards now; a non-party gets nothing.
      The whole chain through monthTick + deal + her real tap: card-acts-u2r5-ng.js */
   const w=liveRivals(false).find(x=>!x.queen&&cdOf(x));const N0=rtS().ng;rtS().ng=null;for(const P of [S,w]){const d=cdOf(P);d.kho=d.kho.filter(t=>t.id!=="doi_bat")}
   const s0=BAL.cva.src.doi_bat;BAL.cva.src.doi_bat=100/* the door only */;const k2={name:"Thử nhi B",alive:true,age:2,sex:"m"};S.kids.push(k2);
   {const r0=Math.random;Math.random=()=>0;try{cvDoors(S);cvDoors(w)}finally{Math.random=r0}}const noM=!cvHas(S,"doi_bat")&&!cvHas(w,"doi_bat");
   const other=liveRivals(false).find(x=>x!==w&&!x.queen&&cdOf(x));if(other){const d=cdOf(other);d.kho=d.kho.filter(t=>t.id!=="doi_bat")}
   const r0=Math.random;Math.random=()=>0/* the roll wins */;try{deck=[];rtNgSet(k2,w.id,false)}finally{Math.random=r0}const N=rtS().ng;
   ok(noM,`item 5: no test → the monthly door (cvDoors) opens nothing, both sides (${noM})`);
   ok(N&&N.oil===true&&!cvHas(w,"doi_bat"),`item 5: test set → the accuser ${w.name} gets it in hand and plays it at once (oil ${N&&N.oil}, card spent ${!cvHas(w,"doi_bat")})`);
   const t=cvTokOf(S,"doi_bat");ok(!!t&&deck.some(a=>a&&a.cv==="doi_bat"&&!a.lock),`item 5: her card is in HER HAND (${t&&t.at}) and on the Hành sự cards, open`);
   ok(!other||!cvHas(other,"doi_bat"),`item 5: a non-party (${other&&other.name}) gets nothing`);
   BAL.cva.src.doi_bat=s0;rtS().ng=N0;Q.length=0;k2.alive=false;cdOf(S).kho=cdOf(S).kho.filter(t=>t.id!=="doi_bat")}catch(e){ok(false,`item 5: ${e}`)}
  try{/* item 6 (#17): a real name + a real gain; no son → locked */
   const m=cv2Mc();ok(!!m,`item 6: the mật chỉ names a real son (${m&&m.k.name})`);const t=hand(S,"mat_chi");const a=cvCards().find(z=>z.cv==="mat_chi");
   const v=cv2McMom(S);const f0=v?aff(v,S):0;const face=String(a.x||"").replace(/<[^>]+>/g,"");force(true);runOpt(a);free();const L=logs();
   ok(m&&L.includes(m.k.name),`item 6: line names ${m&&m.k.name} «${L.slice(0,150)}»`);ok(!v||aff(v,S)>f0,`item 6: ${v?v===S?"":v.name:"own son"} thiện cảm ${f0} → ${v?aff(v,S):"-"}`);
   const nf=(face.match(/thiện cảm ([+−-]\d+)/)||[])[1],nl=(L.match(/thiện cảm ([+−-]\d+)/)||[])[1];ok(!v||nf&&nf===nl,`item 6: face ${nf} = line ${nl} «${face.slice(0,120)}»`);
   const K=S.kids.filter(k=>k.alive&&k.sex==="m");const H=S.heir;for(const k of K)k.alive=false;S.heir=null;const R=rivals.map(x=>(x.kids||[]).filter(k=>k.alive&&k.sex==="m"));for(const L2 of R)for(const k of L2)k.alive=false;
   hand(S,"mat_chi");const a2=cvCards().find(z=>z.cv==="mat_chi");ok(!cv2Mc()&&a2&&a2.lock&&!CV.mat_chi.src(S),`item 6: no son → locked «${a2&&a2.t}», door shut`);for(const k of K)k.alive=true;for(const L2 of R)for(const k of L2)k.alive=true;S.heir=H}catch(e){ok(false,`item 6: ${e}`)}
  try{/* item 7 (#19): Bại names every real outcome; the NPC caught line names giáng / cấm túc / lãnh cung / ban chết (the ✓7 path) */
   const lx=CV.cai_trang.T[0][6](S);ok(/ban chết/.test(lx)&&/giáng/.test(lx)&&/cấm túc/.test(lx)&&/lãnh cung/.test(lx)&&/liên lụy/.test(lx),`item 7: Bại «${lx}»`);
   let bad=[],n=0;for(let i=0;i<20;i++){const L=liveRivals(false).filter(x=>!x.queen);const w=L[i%L.length];w.rank=Math.max(w.rank,6);const r0=w.rank;const ls=S.logSeq||0;CV.cai_trang.T[0][8](w);const ln=((S.logs||[]).slice(0,Math.max(1,(S.logSeq||0)-ls)).map(x=>String(x).replace(/<[^>]+>/g,"")).find(x=>/cải trang/.test(x))||"(no line)");n++/* the one line she reads about this flight must name the outcome itself */;
    if(!/(bị ban chết|giáng|cấm túc|lãnh cung)/.test(ln)||!/cải trang/.test(ln))bad.push(ln);w.alive=true;w.dead=false;w.out=false;w.rank=r0;w.confined=0}
   ok(!bad.length,`item 7: NPC caught names the outcome (${n} runs) ${bad[0]||""}`)}catch(e){ok(false,`item 7: ${e}`)}
  /* #13 one tap: the giver swaps the bowl, no sleight step left; a loss raises the heat */
  {const t=hand(S,"doi_bat");const a=cvCards().find(z=>z.cv==="doi_bat");force(true);runOpt(a);free();const N=S.rt.ng;ok(N&&N.P.swap===1&&N.cvSw===1&&N.mg==null,`#13 win: bowl swapped by the giver (swap ${N&&N.P.swap}, card swap ${N&&N.cvSw}, sleight ${N&&N.mg}) — no SWAP step left for her`);ok(/đổi bát/.test(logs()),`#13 line «${logs().slice(0,120)}»`);
   N.P={};N.mg=null;N.cvSw=0;const h0=S.rt.heat||0;hand(S,"doi_bat");const a2=cvCards().find(z=>z.cv==="doi_bat");force(false);runOpt(a2);free();ok((S.rt.heat||0)>h0,`#13 loss: Lời ra tiếng vào ${h0} → ${S.rt.heat}`);ok(/bắt quả tang/.test(logs()),`#13 loss line names it`)}
  /* NPC side */
  const v=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen&&cdOf(x));rich(v);v.alive=true;v.out=false;v.confined=0;v.preg=0;
  /* #16 an enemy of hers is freed → her log */
  {v.confined=2;v.ghen=90;const t=hand(v,"keu_oan");const n0=(S.logs||[]).length;force(true);cvNpc(v,t);free();ok(!v.confined,`#16 NPC kêu oan: ${v.name} freed (confined ${v.confined})`);ok(/kêu oan/.test(logs()),`#16 her log tells her: «${logs().slice(0,120)}»`)}
  /* #18 a rival's card over hers → her log, and her night share really falls (the rival's nightCh rises this week) */
  {S.preg=0;S.confined=0;S.out=0;S.block=0;S.thatS=0;S.ill=null;v.preg=0;v.confined=0;for(const x of liveRivals(false))if(x!==S&&!x.queen&&!sameHouse(S,x))Object.assign(x,{block:0,thatS:0,ill:null,preg:0,confined:0});const v2=liveRivals(false).find(x=>x!==S&&!x.queen&&!sameHouse(S,x)&&cdOf(x)&&nightCh(x)>0)||v;/* a rival who can be flipped this week (one in her monthly days, jflip cycleOf, cannot: real state) */const v0=v;{const v=v2;const w0=nightCh(v);const t=hand(v,"doi_the");force(true);cvNpc(v,t);free();ok(w0===0&&nightCh(S)===0||nightCh(v)>w0,`#18 NPC đổi thẻ: ${v.name} night chance ${w0} → ${nightCh(v)} (her share falls; both 0 = nobody can be flipped this week, e.g. the emperor ill/away) [preg ${v.preg} block ${v.block} conf ${v.confined} thatS ${v.thatS} ill ${!!illOf(v)} f ${illNightF(v)} grief ${JSON.stringify(Object.keys(v).filter(k=>/block|mourn|grief|night|sick|ban/i.test(k)))}]`);ok(nightCh(S)<=0||/thẻ của ngươi khó được lật hơn/.test(logs()),`#18 her log tells her (her own night chance ${nightCh(S)}; no line only when she cannot be flipped at all)`)}}
  /* #19 one tap: the NPC flees (or is caught) in the play itself, and she hears of it */
  {const w=liveRivals(false).find(x=>x!==v&&!sameHouse(S,x)&&!x.queen&&cdOf(x));w.alive=true;w.out=false;w.preg=0;w.clan="Đại tướng quân";w.sung=5;const t=hand(w,"cai_trang");force(true);cvNpc(w,t);free();ok(!w.alive&&w.fled,`#19 NPC win: ${w.name} gone in the one tap (alive ${w.alive}, fled ${w.fled})`);ok(/cải trang/.test(logs()),`#19 her log: «${logs().slice(0,110)}»`)}
  {const w=liveRivals(false).find(x=>x!==v&&x.alive&&!x.out&&!sameHouse(S,x)&&!x.queen&&cdOf(x));if(w){w.preg=0;w.clan="Đại tướng quân";w.sung=5;const t=hand(w,"cai_trang");force(false);cvNpc(w,t);free();ok(!w.alive||w.out,`#19 NPC loss: ${w.name} caught (out ${w.out}, alive ${w.alive})`);ok(/bị bắt/.test(logs()),`#19 her log tells the capture`)}}
  /* #15 Tâm = the mood bar, as named on the face */
  {const t=hand(S,"le_chua");S.confined=0;S.suc=80;const a=cvCards().find(z=>z.cv==="le_chua");runOpt(a);ok(/lễ chùa/.test(logs()),`#15 line «${logs().slice(0,140)}»`);ok(!(typeof mbOn==="function"&&mbOn())||/Tâm trạng/.test(a.x),`#15 face names Tâm trạng when the mood bar is on («${a.x.replace(/<[^>]+>/g,"").slice(0,80)}»)`)}
  return out});
 for(const [g,m] of R)say(g,m);say(!errs.length,`page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await b.close();process.exit(bad?1:0)})();
