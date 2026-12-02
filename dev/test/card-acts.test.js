/* RARE CARD-ACTS (N16, review/e2-n16-cards; jcardv.js): for EVERY one of the 19 card-acts —
   (1) the real door opens (src gives a named giver under a state that meets its gate; cvDoors hands the card through the season deck),
   (2) her flat set on Hành sự: ≤3 cards, one per tier nhẹ·vừa·nặng, each face says Tốn (khắc) · odds word · Thành · Hỏng (law 3 before),
   (3) she plays every tier that her state allows, both a win and a loss: the card is spent (Một lần gone / Thường trực used), a named line is logged,
   (4) an NPC holder plays it (law 1 two-way), on her where the card aims at a person, and the line names the card,
   (5) Kho bài rows render for a card-act; old save (no S.cd, no cvInit) loads and gets birth cards once.
   usage: node dev/test/card-acts.test.js [dev/index.html]   (exit 1 on a fail) */
const {chromium}=require('./lib/boot-life').pw(require('playwright'))/* boot-life: every life starts sync (__lifeStart, lib/boot-life.js) */;const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(240000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);
  SLOT=2;document.getElementById('title').hidden=true;for(const o of ["tt"].concat(ORIGINS.map(o=>o.k))){window.__forceOrigin=o;__lifeStart();if(!isSrvRoad()&&!(typeof isKc==="function"&&isKc()))break}window.__forceOrigin=null/* r3: a consort life — a random servant / khuê các start has no Hành sự deck (the «kho of null» crash) */;Q.length=0;
  const R0=Math.random;const force=w=>{Math.random=()=>w?0:0.999};const free=()=>{Math.random=R0};
  const ids=Object.keys(CV);const N=typeof cvCaiWin==="function"?19:12;ok(ids.length===N,`${N} card-acts (${ids.length}; unit 2 ${N===19?"in":"not yet in"})`);
  for(const id of ids){const C=CDC[id];ok(C&&C.fam==="viec"&&C.g==="hiem",`${id}: deck card fam Việc hiếm, grade Hiếm`);ok(C.sets.length>=1&&C.sets.length<=3,`${id}: flat set of ${C.sets.length} (≤3)`);
   const tiers=CV[id].T.map(t=>t[0]);ok(new Set(tiers).size===tiers.length&&tiers.every(t=>["nhẹ","vừa","nặng"].includes(t)),`${id}: one button per tier (${tiers.join(",")})`)}
  /* (1) doors: a state that meets every gate */
  const rich=P=>{Object.assign(P,{sung:80,th:80,hh:80,bac:999,tamco:90,suc:90,danh:80,doctor:1});if(P===S){S.rank=Math.max(S.rank,6);S.month=+FEST.newyear.m/* ✓9 opens on a đại lễ month */;try{const T=trS();for(const c of CLANS)if(T.H[c]&&T.H[c].dadOf!=="me"){T.H[c].af=T.H[c].af||{};T.H[c].af.me=Math.max(T.H[c].af.me||0,60)}}catch(e){}/* a real house likes her: ✓4 / ✓11 givers when her origin has no house head */}else P.rank=Math.max(P.rank,6)};
  const v0=liveRivals(false).find(x=>!sameHouse(S,x));const caseOn=t=>{if(t!==S&&!CLANS.includes(t.clan))t.clan=CLANS[1];S.cvImpPk={turn:S.turn,a:CLANS.find(c=>c!==tdHouse(t===S?S:t))||CLANS[0],t:t===S?"me":t.id}};caseOn(v0);
  rich(S);S.confined=2;S.preg=2;S.fake=0;
  try{const k=S.kids&&S.kids[0];}catch(e){}
  try{if(typeof cv2Mc==="function"&&!cv2Mc())S.kids.push({name:"Thử hoàng tử",alive:true,age:6,sex:"m",bt:S.turn-72})}catch(e){}/* r4: the mật chỉ needs a real son to name */
  const GH=liveRivals(false).map(f=>[f,f.ghen]);
  for(const id of ids){let g=null;const s0=S.sung;if(id==="kim_bac"){const f=liveRivals(false).find(x=>!x.queen);if(f)f.ghen=100/* r4: «Kim bạc» opens for one who has a real foe (hostility ≥ gate.kimHate); put back right after */}if(id==="doi_the"&&BAL.cva.gate.theSung)S.sung=BAL.cva.gate.theSung-1/* r4 (RV-E2-48 4): the KSP door is for one out of favour */;try{g=CV[id].src(S)}catch(e){g="ERR "+e}S.sung=s0;if(id==="kim_bac")for(const [f,x] of GH)f.ghen=x;ok(g&&g.n||id==="doi_bat",`${id}: door for her → giver «${g&&g.n}»`);
   /* r2 (RV-E2-41 12, law 6b): the giver is a real person, named — never a bare post */
   if(g&&g.n&&!CV[id].T.length<0)0;if(g&&g.n&&["mat_tau","th_tay","ngu_gia","ktg","tin_nha","mach_an","dem_ra","trao_thuoc","an_dien","nghe_len","ban_hon","dai_yen"].includes(id))ok(!/^(người gác cổng Thần Vũ|một quan Khâm Thiên giám|học trò của thái y|một dược đồng ở Thái y viện|tiểu thái giám hầu mực|thân phận)$/.test(g.n),`${id}: giver is a named real person «${g.n}»`)}
  {const m0=S.month;S.month=(+FEST.newyear.m%12)+1;if(S.month===+FEST.vantho.m)S.month=(S.month%12)+1;ok(!CV.an_dien.src(S),`an_dien: no door outside the đại lễ months (month ${S.month})`);S.month=m0}
  /* the season deck: cvDoors gives a card (forced roll), recorded giver, and it is drawn */
  {const d=cdOf(S);d.kho=d.kho.filter(t=>!CV[t.id]);force(true);cvDoors(S);free();const t=d.kho.find(t=>CV[t.id]);ok(t&&t.src&&t.src.n,`cvDoors gives a card-act with its giver: «${t&&CDC[t.id].n}» from «${t&&t.src.n}»`);
   if(t){t.c=1;cdDraw(S,true);ok(true,"season draw runs with a card-act in the carried deck")}}
  S.confined=0;S.preg=0;
  /* (2)+(3) her play, every tier, win and loss */
  const setup=id=>{const d=cdOf(S);d.kho=d.kho.filter(t=>!CV[t.id]);const t=cdTok(S,id,{n:"thử"});t.at="hand";rich(S);S.dead=false;S.out=false;S.fate="";S.confined=0;S.cutPay=0;S.preg=0;Q.length=0;
   if(S.maid==null)S.maid=newMaid("Thử",60);
   const v=liveRivals(false).find(x=>!sameHouse(S,x));if(v){v.ev=3;v.ill={k:Object.keys(ILL)[0],m:3};v.alive=true;v.out=false}
   if(id==="th_tay"||id==="keu_oan")S.confined=2;if(id==="tin_nha")S.rank=Math.max(S.rank,6);if(v&&id==="nghe_len")caseOn(v);if(v&&id==="trao_thuoc"){v.preg=2;v.fake=0}
   if(id==="an_dien"){const w=liveRivals(false).find(x=>x!==v&&!x.queen);if(w){w.out=true;w.coldFrom=w.rank}}
   if(id==="doi_bat"){const k={name:"Thử nhi",alive:true,age:2,sex:"m"};S.kids.push(k);rtS().ng=null;rtNgSet(k,"emp",false)}
   return t};
  const setupClean=()=>{const d=cdOf(S);d.kho=d.kho.filter(t=>!CV[t.id]);rich(S);S.dead=false;S.out=false;S.fate="";S.confined=0;S.cutPay=0;S.preg=0;Q.length=0;if(!S.maid)S.maid=newMaid("Thử",60)};
  const shown={};
  for(const id of ids)for(const win of [true,false]){let t=setup(id);const C=cvCards().filter(a=>a.cv===id);shown[id]=C.length;
   if(win){if(C.length>1){const D=(DOOR.D||[]).find(r=>r.k==="cv-"+id);ok(D&&C.every(a=>D.re.test(a.n))&&ONE.M["cv-"+id]&&ONE.M["cv-"+id].mode==="tier",`${id}: ${C.length} cards fold into ONE kit deck door «${D&&D.n}» (tier rows ${C.map(a=>a.cvT).join("·")})`)}}
   if(win)for(const a of C){ok(["nhẹ","vừa","nặng"].includes(a.cvT),`${id}: «${a.n}» has its tier ${a.cvT}`);ok(a.k>=1,`${id}: khắc on the face (${a.k})`);ok(a.lock||(a.x&&/kèm: .*lá «/.test(a.x)),`${id}: Thành + card cost on the face`);
    ok(a.lock||a.o>=100||a.lx,`${id} «${a.n}»: Hỏng on the face (rolled card)`);ok(a.lock||typeof word(a.o)==="string",`${id}: odds word «${word(a.o)}»`);
    /* r2 FACE SCAN (RV-E2-41 1–2, law 3 before): the row as she sees it (optLine = what the tier door rows and the plain card read): Bại present and
       real whenever the odds are under Rất vững; Thành never «không được gì», the kit hint never «chẳng được gì» */
    if(!a.lock){const d=document.createElement("div");d.innerHTML=optLine(a);const row=k=>{const r=d.querySelector(".kr-"+k);return r?(r.querySelector(".krv")||r).textContent.replace(/\s+/g," ").trim():""};
     const th=row("thanh"),bai=row("bai");let hint="";const D=(DOOR.D||[]).find(r=>r.k==="cv-"+id);if(D&&C.length>1)try{const L=C.map(z=>({id:"d:"+z.n,n:z.n,a:z,x:optLine(z),off:!!z.lock,why:"",cost:z.k}));const R=ONE.tierRows(D,L,"me").find(r=>r.m&&r.m.a===a);if(R&&typeof R.hint==="function")hint=R.hint(1)||""}catch(e){hint="ERR "+e}/* the «Gợi ý» row of the tier door (a plain card shows none) */
     ok(th&&!/Không được gì|chẳng được gì/i.test(th),`${id} «${a.n}» face Thành «${th.slice(0,90)}»`);ok(!/^chẳng được gì/.test(hint),`${id} «${a.n}» kit hint «${hint.slice(0,90)}»`);
     if(a.o<BAL.odds.cut[5])ok(bai&&!/Tốn công|chỉ uổng công|không mất gì/.test(bai),`${id} «${a.n}» (${word(a.o)}) face Bại «${bai.slice(0,90)}»`)}}
   for(const a0 of C){if(a0.lock)continue;t=setup(id);const a=cvCards().find(z=>z.cv===id&&z.n===a0.n);if(!a||a.lock)continue;if(!win&&a.o>=100)continue;
    const ls=S.logSeq||0,kho0=cdOf(S).kho.length;S.dead=false;force(win);let r;try{r=runOpt(a)}catch(e){ok(false,`${id} run ${e}`)}free();
    if(id==="cai_trang"&&win){ok(S.dead&&/Cải trang/.test(S.fate||""),`${id}: win ends the life as «${S.fate}»`);S.dead=false;continue}
    if(id==="dem_ra"&&a.cvT==="nặng"){ok(win?S.dead&&/Trốn khỏi cung/.test(S.fate||""):(S.out||S.dead||/bị bắt ngay ở cổng/.test((S.logs||[]).slice(0,6).join(" "))),`dem_ra nặng ONE tap ${win?"win: the life ends «"+S.fate+"»":"loss: caught at the gate (LIVE rtCaughtEsc: lãnh cung / ban chết / the newcomer's mercy) out="+!!S.out+" dead="+!!S.dead}`);S.dead=false;S.out=false;if(win)continue}
    const used=!cdOf(S).kho.includes(t)||t.at==="used";ok(used,`${id} «${a.n}» ${win?"win":"loss"}: card spent (${CDC[id].once?"gone":"used this season"})`);
    const L=(S.logs||[]).slice(0,Math.max(1,(S.logSeq||0)-ls)).join(" ").replace(/<[^>]+>/g,"");ok(L.length>10,`${id} «${a.n}» ${win?"win":"loss"}: result line «${L.slice(0,150)}»`)}}
  for(const id of ids)ok(shown[id]>=1,`${id}: on Hành sự (${shown[id]} cards)`);
  /* (4) NPC holders (law 1) */
  for(const id of ids){if(CV[id].npc&&CV[id].npc(liveRivals(false)[0],S)<0&&id!=="keu_oan")continue;
   const v=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen&&(id!=="doi_the"||(Object.assign(x,{block:0,thatS:0,preg:0,confined:0}),nightCh(x)>0)))||liveRivals(false)[0];rich(v);/* r4: «Đổi thẻ» needs a flip this week (Cần) — one who can be flipped */v.alive=true;v.out=false;v.preg=0;v.confined=id==="keu_oan"?2:0;v.cutPay=0;v.sung=id==="dem_ra"?10:80;
   S.dead=false;S.out=false;S.ill={k:Object.keys(ILL)[0],m:3};if(!S.maid)S.maid=newMaid("Thử",60);v.ghen=100;try{oanAdd(v,S,60)}catch(e){}v.evm=v.evm||{};v.evm[key(S)]=3;if(id==="nghe_len")caseOn(S);
   const dv=cdOf(v);dv.kho=dv.kho.filter(t=>!CV[t.id]);const t=cdTok(v,id,{n:"thử"});t.at="hand";force(true);let ln="";try{ln=cvNpc(v,t)}catch(e){ok(false,`${id} npc ${e}`)}free();
   const spent=!dv.kho.includes(t)||t.at==="used";ok(spent,`${id}: NPC ${v.name} plays it (card spent)`);
   const aims=CV[id].tgt&&CV[id].tgt.length>0;if(aims&&!["an_dien"].includes(id))ok(/Lá «/.test(ln),`${id}: NPC on her names the card «${String(ln).replace(/<[^>]+>/g,"").slice(0,140)}»`)}
  /* r2 REAL EFFECTS (RV-E2-41 3–13): each fixed claim is checked in the world state, not in words */
  {const v=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen&&cdOf(x));const t=x=>{const T=cdTok(S,x,{n:"thử"});T.at="hand";return T};const play=(id,tier,win)=>{const a=cvCards().find(z=>z.cv===id&&z.cvT===tier);if(!a||a.lock)return null;force(win);let r;try{r=runOpt(a)}finally{free()}return a};
   const lg=()=>(S.logs||[]).slice(0,4).join(" ").replace(/<[^>]+>/g,"");
   /* (4) ✓10 the overheard impeachment really happens */
   {setupClean();v.alive=true;v.out=false;caseOn(v);t("nghe_len");const n0=(S.cvImp||[]).length;const a=play("nghe_len","vừa",true);ok(a&&(S.cvImp||[]).length===n0+1,`nghe_len: the overheard case is scheduled (${JSON.stringify((S.cvImp||[]).slice(-1))})`);
    const c=(S.cvImp||[]).slice(-1)[0];if(c){c.due=S.turn;let ev="";try{ev=cvImpDue()}catch(e){ev="ERR "+e}ok(/hặc/.test(ev)&&!(S.cvImp||[]).includes(c),`nghe_len: on its month the LIVE impeachment runs «${String(ev).replace(/<[^>]+>/g,"").slice(0,120)}»`)}}
   /* (5) ✓11 the debt is written, to a real house */
   {setupClean();t("ban_hon");const q=q72();const d0=JSON.stringify(q.d);play("ban_hon","vừa",true);const ks=Object.keys(q.d).filter(k=>/^off:/.test(k));ok(ks.length&&JSON.stringify(q.d)!==d0,`ban_hon: nợ ân written ${ks.join(",")} = ${ks.map(k=>q.d[k]).join(",")} «${lg().slice(0,140)}»`)}
   /* (8) ✓3 a real night on the road */
   {setupClean();t("ngu_gia");const n0=S.nights||0,l0=(S.nightLog||[]).length;play("ngu_gia","vừa",true);ok((S.nights||0)===n0+1&&(S.nightLog||[]).length===l0+1,`ngu_gia: one night (nights ${n0}→${S.nights}) «${lg().slice(0,160)}»`)}
   /* (9) ✓8 nặng reaches the pregnancy */
   {setupClean();v.alive=true;v.out=false;v.preg=3;v.fake=0;v.hidden=false;v.ill=null;t("trao_thuoc");const a=play("trao_thuoc","nặng",true);ok(a&&!v.preg,`trao_thuoc nặng: ${v.name} loses the pregnancy (preg ${v.preg}) «${lg().slice(0,140)}»`)}
   /* (10) ✓9 a servant of hers sent to Tân Giả khố is traceable and can be freed */
   {setupClean();const s=mkServ("eunuch");s.name=s.name||"Thử Hầu";S.staff.push(s);try{OWN_C.set(s,S)}catch(e){}asOut(s,"tgk");ok((S.cvTgk||[]).includes(s),`asOut tgk: ${s.name} kept in S.cvTgk (law 6c)`);
    t("an_dien");const a=cvCards().find(z=>z.cv==="an_dien");ok(a&&/Tân Giả khố/.test(a.x),`an_dien: her own servant first «${a&&a.x.slice(0,100)}»`);play("an_dien","vừa",true);ok(S.staff.includes(s)&&!s.out,`an_dien: ${s.name} back in her staff`)}
   /* (11) ✓5 she catches an NPC's letter (two-way) */
   {setupClean();const ev0=evG(S,v);const T2=cdTok(v,"tin_nha",{n:"thử"});T2.at="hand";v.alive=true;v.out=false;v.rank=Math.max(v.rank,1);
    const R0=Math.random;Math.random=()=>0;let ln="";try{ln=cvSettle(v,T2,"tin_nha",0,null,false)}finally{Math.random=R0}ok(evG(S,v)>ev0&&/ngươi/.test(ln),`tin_nha: ${v.name}'s letter caught by her: chứng cứ ${ev0}→${evG(S,v)} «${ln.replace(/<[^>]+>/g,"").slice(0,120)}»`)}
   /* (6) ✓5 «Tâm» = her mood bar */
   {setupClean();t("tin_nha");const m0=(S.mood&&S.mood.v)||0;const a=play("tin_nha","nhẹ",true);ok(a&&/Tâm/.test(a.x)&&/Tâm/.test(lg()),`tin_nha nhẹ: Tâm (mood ${m0}→${S.mood&&S.mood.v}) «${lg().slice(0,120)}»`)}
   /* r3 (RV-E2-43 4, law 1): a rival's flight (✓7 nặng played by an NPC) — she may SEE it (the LIVE card «Bóng người đổi áo»: Báo / Giúp / Uy hiếp /
      Làm như không thấy, the flight ends after her choice) and, seen or not, the flight and its end reach her log */
   {const seq=a=>{let i=0;Math.random=()=>a[Math.min(i++,a.length-1)]};const w=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen&&x!==v)||v;
    const prep=()=>{setupClean();Object.assign(w,{alive:true,out:false,sung:5,tamco:90,preg:0,rtEsc:null,fled:0});w.kids=(w.kids||[]).filter(k=>!k.alive);const dw=cdOf(w);dw.kho=dw.kho.filter(t=>!CV[t.id]);const T=cdTok(w,"dem_ra",{n:"thử"});T.at="hand";return T};
    /* not seen, she flees */
    {const T=prep();const ls=S.logSeq||0;seq([0.999,0,0]);let ln="";try{ln=cvNpc(w,T)}finally{free()}ok(w.alive===false&&w.fled&&/mất tích|trốn/.test(String(ln)),`dem_ra NPC not seen: ${w.name} gone (alive ${w.alive}, fled ${w.fled}), her line «${String(ln).replace(/<[^>]+>/g,"").slice(0,140)}»`);w.alive=true;w.fled=0}
    /* not seen, caught */
    {const T=prep();seq([0.999,0.999,0.999]);let ln="";try{ln=cvNpc(w,T)}finally{free()}ok(/không thành|bị bắt/.test(String(ln))&&(w.out||w.alive===false),`dem_ra NPC caught: her line «${String(ln).replace(/<[^>]+>/g,"").slice(0,140)}» (out ${!!w.out}, alive ${w.alive})`);w.alive=true;w.out=false}
    /* seen: the LIVE card, then her choice ends the flight */
    {const T=prep();Q.length=0;seq([0]);let ln="";try{ln=cvNpc(w,T)}finally{free()}const q=Q.find(z=>(z.opts||[]).some(o=>/Làm như không thấy/.test(o.n)));
     ok(/bắt gặp/.test(String(ln))&&q&&w.rtEsc&&w.rtEsc.cv,`dem_ra NPC seen: «${String(ln).replace(/<[^>]+>/g,"").slice(0,120)}» → the LIVE card «${q&&q.t}» (${q?(q.opts||[]).map(o=>o.n).join(" / "):"none"})`);
     if(q){const o=q.opts.find(o=>/Làm như không thấy/.test(o.n));const ls=S.logSeq||0;seq([0]);try{o.go()}finally{free()}const L=(S.logs||[]).slice(0,Math.max(1,(S.logSeq||0)-ls)).join(" ").replace(/<[^>]+>/g,"");
      ok(!w.rtEsc&&(w.alive===false||w.out)&&/mất tích|trốn/.test(L),`dem_ra NPC seen → «Làm như không thấy»: the flight ends, her log «${L.slice(0,140)}»`)}
     w.alive=true;w.out=false;w.fled=0;w.rtEsc=null;Q.length=0}
    {const T=prep();Q.length=0;seq([0]);try{cvNpc(w,T)}finally{free()}const q=Q.find(z=>(z.opts||[]).some(o=>/Báo Cung Chính ti/.test(o.n)));if(q){const o=q.opts.find(o=>/Báo Cung Chính ti/.test(o.n));seq([0.999]);try{o.go()}finally{free()}
     ok(!w.rtEsc&&(w.out||w.alive===false),`dem_ra NPC seen → «Báo Cung Chính ti»: ${w.name} caught (out ${!!w.out}, alive ${w.alive})`)}else ok(false,"dem_ra NPC seen: no card to report");w.alive=true;w.out=false;w.rtEsc=null;Q.length=0}}
   /* r3 (RV-E2-43 2): «nhà mẹ đẻ thế lực» on ✓5 nặng only when her house is real */
   {setupClean();t("tin_nha");S.rank=Math.max(S.rank,6);const has=!!cvHouseH(S);const a=cvCards().find(z=>z.cv==="tin_nha"&&z.cvT==="nặng");ok(a&&(has?/thế lực/.test(a.x)&&new RegExp("nhà "+tdHouse(S)).test(a.x):!/thế lực/.test(a.x)),`tin_nha nặng: house ${has?tdHouse(S):"none"} → face «${a&&a.x.slice(0,120)}»`);
    const o0=S.origin;S.origin=Object.assign({},o0,{k:"cn"});const c0=S.clan;S.clan="";const b=cvCards().find(z=>z.cv==="tin_nha"&&z.cvT==="nặng");ok(!cvHouseH(S)?b&&!/thế lực/.test(b.x):true,`tin_nha nặng with no house: no «thế lực» promised «${b&&b.x.slice(0,100)}»`);S.origin=o0;S.clan=c0}
   /* r3 (RV-E2-43 3, law 6a): ✓6 giả thai → a real deed, real evidence */
   {setupClean();v.alive=true;v.out=false;v.preg=1;v.fake=1;v.pregWk=wk();v.cvFakeW=null;v.ill=null;t("mach_an");const e0=evG(S,v),d0=(v.wrongs||[]).length;const a=play("mach_an","vừa",true);
    ok(a&&(v.wrongs||[]).length>d0&&/nắm chứng cứ \+\d/.test(lg()),`mach_an fake: a real deed on ${v.name} (${d0}→${(v.wrongs||[]).length}), evidence ${e0}→${evG(S,v)} «${lg().slice(0,140)}»`)}
   /* (13) khắc as sếp's list */
   {setupClean();t("mat_tau");t("mach_an");const A=cvCards();for(const id of ["mat_tau","mach_an"]){const a=A.find(z=>z.cv===id);ok(a&&a.k===1,`${id}: 1 khắc (${a&&a.k})`)}}}
  /* (4b) unit 2 hooks do what the face says */
  if(N===19){const v=liveRivals(false).find(x=>!sameHouse(S,x)&&x.alive&&cdOf(x))||liveRivals(false).find(x=>cdOf(x));S.dead=false;
   {let B0=50;const od=()=>{const X0=ACTX;ACTX=actCtx(v,S,"poison");try{return odA(v,B0)}finally{ACTX=X0}};S.cvKim=0;for(B0=50;B0<=95&&od()<25;B0+=5);/* a base above the odds floor, so the −band bậc can show */const o0=od();S.cvKim=S.turn+6;const o1=od();S.cvKim=0;ok(o1<o0,`kim bạc: a poison act on her ${o0} → ${o1} (harder by ${BAL.cva.kim.band} bậc)`)}
   {/* the holder whose flip chance is above 0 now (her or an NPC: the same hook, law 1) */const P=[S].concat(liveRivals(false)).find(x=>{x.cvThe=null;return nightCh(x)>0&&nightCh(x)<60});
    if(P){const n0=nightCh(P);P.cvThe=wk();const n1=nightCh(P);P.cvThe=wk()-1;const n2=nightCh(P);P.cvThe=null;ok(n1>n0&&n2===n0,`đổi thẻ: ${P===S?"her":P.name+"'s"} flip chance ${n0} → ${n1} this week only (${n2} the week after)`)}else ok(false,"đổi thẻ: nobody with a flip chance")}
   {const k={name:"Thử nhi 2",alive:true,age:2,sex:"m"};S.kids.push(k);rtS().ng=null;const dv=cdOf(v);const t=cdTok(v,"doi_bat",{n:"thử"});t.at="hand";{const r0=Math.random;Math.random=()=>0/* r5: the accuser plays it at the event through cvNpc with the card's odds (law 1: as hers) — the won roll */;try{rtNgSet(k,v.id,false)}finally{Math.random=r0}}ok(rtS().ng&&rtS().ng.oil===true&&!dv.kho.includes(t),"đổi bát: an NPC accuser holding it plays it at the event: the oil in the bowl (card spent)");rtS().ng=null}}
  /* (5) Kho bài rows of a card-act; old save */
  {const t=cdTok(S,"th_tay",{n:"Thái hậu"});let h="";try{h=cdLine(t,S)}catch(e){h="ERR "+e}ok(/Việc hiếm/.test(h)&&/Hành sự/.test(h)&&/Thái hậu/.test(h),"Kho bài row: family, where it shows, giver")}
  {S.dead=false;const old=JSON.parse(JSON.stringify(ser()));delete old.cd;delete old.cvInit;let fine=true;try{deser(old);cdOf(S);monthTick()}catch(e){fine=false;out.push([false,"old save "+e])}ok(fine&&S.cd&&S.cvInit,"old save loads, deck made, birth pass once")}
  return out});
 let bad=0;for(const [g,m] of R){if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)}
 console.log(`${R.length-bad}/${R.length} PASS · page errors ${errs.length}`);if(errs.length)console.log(errs.slice(0,5));await b.close();process.exit(bad||errs.length?1:0)})();
