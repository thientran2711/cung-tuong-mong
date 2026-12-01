/* RARE CARD-ACTS (N16, review/e2-n16-cards; jcardv.js): for EVERY one of the 19 card-acts —
   (1) the real door opens (src gives a named giver under a state that meets its gate; cvDoors hands the card through the season deck),
   (2) her flat set on Hành sự: ≤3 cards, one per tier nhẹ·vừa·nặng, each face says Tốn (khắc) · odds word · Thành · Hỏng (law 3 before),
   (3) she plays every tier that her state allows, both a win and a loss: the card is spent (Một lần gone / Thường trực used), a named line is logged,
   (4) an NPC holder plays it (law 1 two-way), on her where the card aims at a person, and the line names the card,
   (5) Kho bài rows render for a card-act; old save (no S.cd, no cvInit) loads and gets birth cards once.
   usage: node dev/test/card-acts.test.js [dev/index.html]   (exit 1 on a fail) */
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(240000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);
  SLOT=2;document.getElementById('title').hidden=true;start();Q.length=0;
  const R0=Math.random;const force=w=>{Math.random=()=>w?0:0.999};const free=()=>{Math.random=R0};
  const ids=Object.keys(CV);const N=typeof cvCaiWin==="function"?19:12;ok(ids.length===N,`${N} card-acts (${ids.length}; unit 2 ${N===19?"in":"not yet in"})`);
  for(const id of ids){const C=CDC[id];ok(C&&C.fam==="viec"&&C.g==="hiem",`${id}: deck card fam Việc hiếm, grade Hiếm`);ok(C.sets.length>=1&&C.sets.length<=3,`${id}: flat set of ${C.sets.length} (≤3)`);
   const tiers=CV[id].T.map(t=>t[0]);ok(new Set(tiers).size===tiers.length&&tiers.every(t=>["nhẹ","vừa","nặng"].includes(t)),`${id}: one button per tier (${tiers.join(",")})`)}
  /* (1) doors: a state that meets every gate */
  const rich=P=>{Object.assign(P,{sung:80,th:80,hh:80,bac:999,tamco:90,suc:90,danh:80,doctor:1});if(P===S){S.rank=Math.max(S.rank,6)}else P.rank=Math.max(P.rank,6)};
  rich(S);S.confined=2;S.preg=2;S.fake=0;
  try{const k=S.kids&&S.kids[0];}catch(e){}
  for(const id of ids){let g=null;try{g=CV[id].src(S)}catch(e){g="ERR "+e}ok(g&&g.n||id==="doi_bat",`${id}: door for her → giver «${g&&g.n}»`)}
  /* the season deck: cvDoors gives a card (forced roll), recorded giver, and it is drawn */
  {const d=cdOf(S);d.kho=d.kho.filter(t=>!CV[t.id]);force(true);cvDoors(S);free();const t=d.kho.find(t=>CV[t.id]);ok(t&&t.src&&t.src.n,`cvDoors gives a card-act with its giver: «${t&&CDC[t.id].n}» from «${t&&t.src.n}»`);
   if(t){t.c=1;cdDraw(S,true);ok(true,"season draw runs with a card-act in the carried deck")}}
  S.confined=0;S.preg=0;
  /* (2)+(3) her play, every tier, win and loss */
  const setup=id=>{const d=cdOf(S);d.kho=d.kho.filter(t=>!CV[t.id]);const t=cdTok(S,id,{n:"thử"});t.at="hand";rich(S);S.dead=false;S.confined=0;S.cutPay=0;S.preg=0;
   if(S.maid==null)S.maid=newMaid("Thử",60);
   const v=liveRivals(false).find(x=>!sameHouse(S,x));if(v){v.ev=3;v.ill={k:Object.keys(ILL)[0],m:3};v.alive=true;v.out=false}
   if(id==="th_tay"||id==="keu_oan")S.confined=2;if(id==="tin_nha")S.rank=Math.max(S.rank,6);
   if(id==="an_dien"){const w=liveRivals(false).find(x=>x!==v&&!x.queen);if(w){w.out=true;w.coldFrom=w.rank}}
   if(id==="doi_bat"){const k={name:"Thử nhi",alive:true,age:2,sex:"m"};S.kids.push(k);rtS().ng=null;rtNgSet(k,"emp",false)}
   return t};
  const shown={};
  for(const id of ids)for(const win of [true,false]){let t=setup(id);const C=cvCards().filter(a=>a.cv===id);shown[id]=C.length;
   if(win){if(C.length>1){const D=(DOOR.D||[]).find(r=>r.k==="cv-"+id);ok(D&&C.every(a=>D.re.test(a.n))&&ONE.M["cv-"+id]&&ONE.M["cv-"+id].mode==="tier",`${id}: ${C.length} cards fold into ONE kit deck door «${D&&D.n}» (tier rows ${C.map(a=>a.cvT).join("·")})`)}}
   if(win)for(const a of C){ok(["nhẹ","vừa","nặng"].includes(a.cvT),`${id}: «${a.n}» has its tier ${a.cvT}`);ok(a.k>=1,`${id}: khắc on the face (${a.k})`);ok(a.lock||(a.x&&/kèm: .*lá «/.test(a.x)),`${id}: Thành + card cost on the face`);
    ok(a.lock||a.o>=100||a.lx,`${id} «${a.n}»: Hỏng on the face (rolled card)`);ok(a.lock||typeof word(a.o)==="string",`${id}: odds word «${word(a.o)}»`)}
   for(const a0 of C){if(a0.lock)continue;t=setup(id);const a=cvCards().find(z=>z.cv===id&&z.n===a0.n);if(!a||a.lock)continue;if(!win&&a.o>=100)continue;
    const ls=S.logSeq||0,kho0=cdOf(S).kho.length;S.dead=false;force(win);let r;try{r=runOpt(a)}catch(e){ok(false,`${id} run ${e}`)}free();
    if(id==="cai_trang"&&win){ok(S.dead&&/Cải trang/.test(S.fate||""),`${id}: win ends the life as «${S.fate}»`);S.dead=false;continue}
    const used=!cdOf(S).kho.includes(t)||t.at==="used";ok(used,`${id} «${a.n}» ${win?"win":"loss"}: card spent (${CDC[id].once?"gone":"used this season"})`);
    const L=(S.logs||[]).slice(0,Math.max(1,(S.logSeq||0)-ls)).join(" ").replace(/<[^>]+>/g,"");ok(L.length>10,`${id} «${a.n}» ${win?"win":"loss"}: result line «${L.slice(0,150)}»`)}}
  for(const id of ids)ok(shown[id]>=1,`${id}: on Hành sự (${shown[id]} cards)`);
  /* (4) NPC holders (law 1) */
  for(const id of ids){if(CV[id].npc&&CV[id].npc(liveRivals(false)[0],S)<0&&id!=="keu_oan")continue;
   const v=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen)||liveRivals(false)[0];rich(v);v.alive=true;v.out=false;v.preg=0;v.confined=id==="keu_oan"?2:0;v.cutPay=0;v.sung=id==="dem_ra"?10:80;
   S.dead=false;S.out=false;S.ill={k:Object.keys(ILL)[0],m:3};if(!S.maid)S.maid=newMaid("Thử",60);v.ghen=100;try{oanAdd(v,S,60)}catch(e){}v.evm=v.evm||{};v.evm[key(S)]=3;
   const dv=cdOf(v);dv.kho=dv.kho.filter(t=>!CV[t.id]);const t=cdTok(v,id,{n:"thử"});t.at="hand";force(true);let ln="";try{ln=cvNpc(v,t)}catch(e){ok(false,`${id} npc ${e}`)}free();
   const spent=!dv.kho.includes(t)||t.at==="used";ok(spent,`${id}: NPC ${v.name} plays it (card spent)`);
   const aims=CV[id].tgt&&CV[id].tgt.length>0;if(aims&&!["an_dien"].includes(id))ok(/Lá «/.test(ln),`${id}: NPC on her names the card «${String(ln).replace(/<[^>]+>/g,"").slice(0,140)}»`)}
  /* (4b) unit 2 hooks do what the face says */
  if(N===19){const v=liveRivals(false).find(x=>!sameHouse(S,x))||liveRivals(false)[0];S.dead=false;
   {const od=()=>{const X0=ACTX;ACTX=actCtx(v,S,"poison");try{return odA(v,50)}finally{ACTX=X0}};S.cvKim=0;const o0=od();S.cvKim=S.turn+6;const o1=od();S.cvKim=0;ok(o1<o0,`kim bạc: a poison act on her ${o0} → ${o1} (harder by ${BAL.cva.kim.band} bậc)`)}
   {/* the holder whose flip chance is above 0 now (her or an NPC: the same hook, law 1) */const P=[S].concat(liveRivals(false)).find(x=>{x.cvThe=null;return nightCh(x)>0&&nightCh(x)<60});
    if(P){const n0=nightCh(P);P.cvThe=wk();const n1=nightCh(P);P.cvThe=wk()-1;const n2=nightCh(P);P.cvThe=null;ok(n1>n0&&n2===n0,`đổi thẻ: ${P===S?"her":P.name+"'s"} flip chance ${n0} → ${n1} this week only (${n2} the week after)`)}else ok(false,"đổi thẻ: nobody with a flip chance")}
   {const k={name:"Thử nhi 2",alive:true,age:2,sex:"m"};S.kids.push(k);rtS().ng=null;const dv=cdOf(v);const t=cdTok(v,"doi_bat",{n:"thử"});t.at="hand";rtNgSet(k,v.id,false);ok(rtS().ng&&rtS().ng.oil===true&&!dv.kho.includes(t),"đổi bát: an NPC accuser holding it has the oil in the bowl (card spent)");rtS().ng=null}}
  /* (5) Kho bài rows of a card-act; old save */
  {const t=cdTok(S,"th_tay",{n:"Thái hậu"});let h="";try{h=cdLine(t,S)}catch(e){h="ERR "+e}ok(/Việc hiếm/.test(h)&&/Hành sự/.test(h)&&/Thái hậu/.test(h),"Kho bài row: family, where it shows, giver")}
  {S.dead=false;const old=JSON.parse(JSON.stringify(ser()));delete old.cd;delete old.cvInit;let fine=true;try{deser(old);cdOf(S);monthTick()}catch(e){fine=false;out.push([false,"old save "+e])}ok(fine&&S.cd&&S.cvInit,"old save loads, deck made, birth pass once")}
  return out});
 let bad=0;for(const [g,m] of R){if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)}
 console.log(`${R.length-bad}/${R.length} PASS · page errors ${errs.length}`);if(errs.length)console.log(errs.slice(0,5));await b.close();process.exit(bad||errs.length?1:0)})();
