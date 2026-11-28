/* AG-ALL checks (review/ag-all; design dev/handover/reports/ag-all.md §10). One fresh life, N days of bot play.
   // PART A
   1 day plan: drawn ONCE per day for the Emperor, Thái hậu and every live consort (4 slots each); the record follows the plan
   2 histogram per group (consort / hh / th / maid / srv / emp) of the deeds the day plans chose over N days
   3 no NPC-only hidden act: every chosen deed key maps to a button the player of that group has (TW, Sủng deck, j2 cards, Empress buttons)
   4 old drips off while the day plan runs (npcStudy monthly dice studies nothing; BAL.ag.day.on=0 → it studies again)
   5 ONE function for the Empress: hhAct(S, v, "reward") moves the same numbers as the NPC Empress's hh:reward (BAL.tw)
   6 old save (no S.ag.day) loads and plans; perf: day draw p95 ≤ BAL.ag.perf.p95 ms
   usage: node dev/test/ag-all.test.js [dev/index.html] [days]  → exit 1 on any FAIL or page error */
const {chromium}=require('./lib/dlgs-off').pw('off');/* checks cards / screens: side-line dialogue scenes off (lib/dlgs-off.js) */const URL0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+require('path').resolve(URL0);const DAYS=+process.argv[3]||10;
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>{localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<40&&isSrv();i++)start();/* F3: a consort start (a servant start hides the Dư đồ '!' by design) */window.__nlInner=0;window.__bot=1;window.__agAll=1;quiet=false;/* STALE-TESTS-7: since jnf the last buổi's «Sang ngày mới» first turns the night card and HOLDS the day on the «Kính sự phòng» choice (pid nfch) until she
   answers; clearing Q left the day held for ever (day plan drawn 0×, no Emperor evening). She answers «Thôi» by the card's own option (chooseM, the drain of
   ledger.js / coop-night0.js); every other card is dropped as before. */window.__agQ=()=>{for(let n=0;n<40&&Q.length;n++){const m=Q[0];if(m&&m.pid==="nfch"&&m.opts){const j=m.opts.findIndex(o=>o.n==="Thôi");try{chooseM(j<0?m.opts.length-1:j)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift()}};Q.length=0;try{deal()}catch(e){}render()});
 /* make one NPC the Empress so her acts can be chosen (the seat may be empty at the start) */
 await p.evaluate(()=>{if(!queenP()){const v=liveRivals(true).find(x=>!x.out);v.queen=true;v.rank=7}});
 const r=await p.evaluate(async(DAYS)=>{let D0={P:{}};const out={draws:[],follow:0,diff:0,by:{},byG:{consort:{},hh:{},th:{},maid:{},srv:{}},days:0};const by0=Object.assign({},AG.stat.by);
  /* F3: the group of a plan row by agGrp on the real person (staff rows are "s<sid>" → maid / srv) */
  const grpOf=id=>{if(id==="th")return"th";if(id==="emp")return"emp";if(id[0]==="s"){const s=asStaff().find(x=>"s"+x.sid===id);if(s)return agGrp(s);const k=(D0.P[id]||[]).find(x=>x&&x.k);return k&&/^(maid|srv):/.test(k.k)?k.k.split(":")[0]:"staff?"}/* a staff row whose person left this buổi (wed / out): her deed key names her group */const v=RV(+id.slice(1));return v&&v.queen?"hh":v?"consort":"?"};
  for(let d=0;d<DAYS;d++){const d0=AGD.stat.draw;
   for(let bb=0;bb<4;bb++){placeWhere();agFlush();const R=S.roster;const D=agDz();
    D0=D;for(const id in D.P){const s=D.P[id][S.buoi||0];if(!s)continue;if(s.k){const g=grpOf(id);out.byG[g]=out.byG[g]||{};out.byG[g][s.k]=(out.byG[g][s.k]||0)+1}
     if(/^v/.test(id)&&R&&R.P[id]){const v=RV(+id.slice(1));if(v&&!v.out&&!v.confined){if(R.P[id][0][0]===s.pl)out.follow++;else out.diff++}}}
    __agQ();S.mg=0;try{nextBuoi()}catch(e){out.nb=e.message}__agQ()}
   /* STALE-TESTS-7: her answer to the night choice lets the held day turn: one more «Sang ngày mới» (at most a few) until the day really turns */{const w0=wk();for(let n=0;n<4&&wk()===w0;n++){__agQ();S.mg=0;try{nextBuoi()}catch(e){out.nb=e.message}__agQ()}}
   out.draws.push(AGD.stat.draw-d0);out.days++}
  if(AGD.q)agDaySlice(1);/* the later buổi of the day plan are drawn in slices over the next frames */const D=agDz();out.cover={emp:!!D.P.emp,th:S.thDead||!!D.P.th,consorts:liveRivals(true).filter(v=>v.alive&&!v.out).every(v=>D.P["v"+v.id]&&D.P["v"+v.id][S.buoi||0]&&D.I["v"+v.id]&&D.I["v"+v.id].g.length>=1)};
  for(const k in AG.stat.by)out.by[k]=AG.stat.by[k]-(by0[k]||0);out.ms=AGD.ms.slice();out.errs=AGD.errs.concat(AG.errs).slice(0,5);return out},DAYS);
 ok(r.draws.every(n=>n<=1)&&r.draws.filter(n=>n===1).length>=r.days-1,'day plan: drawn once per day',r.draws);
 ok(r.cover.emp&&r.cover.th&&r.cover.consorts,'hybrid day: every live consort has a day intent and a pick for this buổi; Emperor and Thái hậu planned',r.cover);
 ok(r.follow>=(r.follow+r.diff)*.85,'record follows the plan (≥85 %; the rest = cards / invitations / trysts that bind her)',{follow:r.follow,diff:r.diff});
 console.log('HISTOGRAM per group (planned deeds over '+r.days+' days):');for(const g in r.byG)console.log('  '+g+': '+JSON.stringify(r.byG[g]));
 console.log('LANDED deeds: '+JSON.stringify(r.by));
 const tot=Object.values(r.byG.consort||{}).reduce((a,b)=>a+b,0);ok(tot>0,'consorts choose deeds from their act list',tot);
 /* 3 every chosen key = a player button of that group */
 const r3=await p.evaluate((byG)=>{const P=new Set(Object.keys(TW).concat(["effort"]));for(const k in AGCX)P.add("cx:"+k);["cx:study","cx:thHelp","cx:hhShield","cx:buy","cx:gift","cx:ally","cx:portrait","cx:humble","cx:tqGift"].forEach(k=>P.add(k));/* AG-ALL-2: a cx2 deed counts only if its player button label is really in the game's code */const SRC=[...document.scripts].map(x=>x.textContent).join("\n");for(const k in AGC2BTN)if(SRC.includes('n:"'+AGC2BTN[k])||SRC.includes('n:`'+AGC2BTN[k])||SRC.includes('>'+AGC2BTN[k]+'<'))P.add("cx2:"+k);/* AG-ALL-2e: cx3 (jagacts3) by the same rule */if(typeof AGC3BTN!=="undefined")for(const k in AGC3BTN)if(SRC.includes('n:"'+AGC3BTN[k])||SRC.includes('n:`'+AGC3BTN[k])||SRC.includes('>'+AGC3BTN[k]+'<')||SRC.includes('"'+AGC3BTN[k]+'"'))P.add("cx3:"+k);/* role-parity part 2: cx4 (jagacts4) by the same rule */if(typeof AGC4BTN!=="undefined")for(const k in AGC4BTN)if(SRC.includes('n:"'+AGC4BTN[k])||SRC.includes('n:`'+AGC4BTN[k])||SRC.includes('>'+AGC4BTN[k]+'<')||SRC.includes('"'+AGC4BTN[k]+'"'))P.add("cx4:"+k);
  for(const k in AGHH)P.add("hh:"+k);const TH=new Set(["th:gift","th:admon","th:release"]);const EMP=new Set(["emp:summon","emp:visit","emp:tea"]);/* the Emperor is never the player: his summons mirrors her Xin hầu cờ / đánh đàn (jgift kmEmpAct) *//* Thái hậu is never the player: her acts mirror the Empress's Ban thưởng / Khuyên / Ân xá */
  /* F3: every prefixed key mapped to its player button: harm:* → the rival card (j15 RVGRP, + Tẩm đồ / workshop); maid:* / srv:* → the player maid's SRVA rows */
  const RVK=new Set(RVGRP.flatMap(g=>g[1]).concat(["taint","cook"]));const okK=(g,k)=>{const m=/^(harm|maid|srv):(.+)$/.exec(k);
   if(m)return m[1]==="harm"?(g==="consort"||g==="hh")&&RVK.has(m[2]):(m[1]===g&&(!!SRVA[m[2]]||(g==="maid"&&m[2]==="empTea")));/* empTea = the player maid's "Quỳ dâng trà" (j42 card, jagmaid amDo: one rule) */return (g==="consort"||g==="hh")&&P.has(k)};
  const bad=[];for(const g in byG)for(const k in byG[g]){if(g==="emp"?!EMP.has(k):g==="th"?!TH.has(k):!okK(g,k))bad.push(g+":"+k)}return bad},r.byG);
 ok(r3.length===0,'no NPC-only hidden act: every chosen deed is a button of the player of that group',r3);
 /* 4 */
 const r4=await p.evaluate(()=>{const v=liveRivals(true).find(x=>!x.out);vNorm(v);const sum=()=>Object.values(v.artp||{}).reduce((a,b)=>a+b,0)+Object.values(v.vir||{}).reduce((a,b)=>a+b,0);
  const a0=sum();for(let i=0;i<60;i++)npcStudy(v);const on=sum()-a0;BAL.ag.day.on=0;const a1=sum();for(let i=0;i<60;i++)npcStudy(v);const off=sum()-a1;BAL.ag.day.on=1;return{on,off}});
 ok(r4.on===0&&r4.off>0,'old monthly study dice off while the day plan runs; back with BAL.ag.day.on=0',r4);
 /* 5 */
 /* AG-ALL-2d4: the NPC Empress of line 16 can die / be deposed during the bot days (a real game outcome: base run crashed on q.bac of null);
    the Empress checks below need an NPC Empress and the player below rank 7 (queenP() = S → AGREG.hh.acts(S) = [] and agNeedsG(S) has no
    "order" → the 'Ban thưởng' + 'F5' pair fail together — the only state where both are empty, proven from jagacts agReg / agRegNeeds) */
 const qs=await p.evaluate(()=>{const o={before:queenP()?(queenP()===S?"me":"npc"):"none",srank:S.rank};if(S.rank>=7)S.rank=6;if(!queenP()){const v=liveRivals(true).find(x=>x!==S&&x.alive&&!x.out&&!x.confined);v.queen=true;v.rank=7;const i=rivals.indexOf(v);if(i>0){rivals.splice(i,1);rivals.unshift(v)}}return o});
 console.log('EMPRESS before the Empress checks: '+JSON.stringify(qs));
 const r5=await p.evaluate(()=>{/* stat-pace (review/stat-pace): this check compares the exact BAL.tw.g.reward gain of one person twice in a row; the stat-pace rule (own test dev/test/stat-pace.js) would slow the 2nd rise of the same Danh, so it is off for this check only */const sp0=typeof BAL.stp==="object"?BAL.stp.on:null;if(sp0!=null)BAL.stp.on=0;try{const q=queenP();const v=liveRivals(true).find(x=>x!==q&&!x.out);const g=BAL.tw.g.reward;
  q.bac=500;v.hh=0;const h0=v.hh||0,d0=v.danh;hhAct(q,v,"reward");const npc=[(v.hh||0)-h0,v.danh-d0];
  /* the player AS the Empress (queenP() = S while S.rank ≥ 7): v.hh is then HER regard (j24 hhBind: "Hoàng hậu với X" = the Empress's own aff) */const rk0=S.rank;S.rank=7;S.bac=500;v.hh=0;const h1=v.hh||0,d1=v.danh;hhAct(S,v,"reward");const me=[(v.hh||0)-h1,v.danh-d1];S.rank=rk0;return{npc,me,want:[g[1],g[2]]}}finally{if(sp0!=null)BAL.stp.on=sp0}});
 ok(r5.me[0]>=r5.want[0]&&r5.me[1]===r5.want[1]&&r5.npc[1]===r5.want[1]&&r5.npc[0]>=r5.want[0],'Empress: one function for her button and the NPC Empress (same numbers, BAL.tw)',r5);
 /* 5b the Empress's and Thái hậu's acts are offered when their gates hold */
 const r5b=await p.evaluate(()=>{const q=queenP();const v=liveRivals(true).find(x=>x!==q&&!x.out);(q.rl=q.rl||{})[v.id]=Math.max(60,netTh(q,"than2"));/* ROW 9 r3: the gate is HER «than2» (35–80 by her nết) *//* review ag-all-2 r2 fix2: v.hh IS aff(Empress, v) and its setter goes through affAdd, which her 'slow to warm' trait shrinks (j28 persF trust: 60 → 49 < rewardHh 50, the C-run red); set her regard itself */q.bac=500;const O=AGREG.hh.acts(q,agNeedsC(q),null).map(o=>o.k);
  const f=liveRivals(true).find(x=>!x.out&&x!==q)||v;f.th=80;f.thGiftWk=null;const N=agNeedsG("th");const T=AGREG.th.acts("th",N,null).map(o=>o.k+">"+(o.t===S?"me":o.t&&o.t.name));return{O,T,N}});
 ok(r5b.O.includes('hh:reward'),'Empress: Ban thưởng is her option when the gate holds',r5b.O);ok(r5b.T.some(x=>/^th:gift/.test(x)),'Thái hậu: Ban thưởng is her option for a consort she favours',r5b);
 /* 5c F5 weight pass: the Empress has a duty need (order) her buttons serve; the Thái hậu's favour gate is reachable (netTh("th","than")) */
 const r5c=await p.evaluate(()=>{const q=queenP();const v=liveRivals(true).find(x=>x!==q&&!x.out);(q.rl=q.rl||{})[v.id]=netTh(q,"than2");/* fix2: her regard itself (see 5b) */q.bac=500;const N=agNeedsG(q);
  const O=agOptsG(q,N,"order").map(o=>o.k);v.th=netTh("th","than");v.thGiftWk=null;const T=agNeedsG("th");return{order:N.order,O:[...new Set(O)],fond:T.fond,fondTh:netTh("th","than")}});
 ok(r5c.order>0&&r5c.O.some(k=>/^hh:/.test(k)),'F5: the Empress\'s duty need (order) is served by her own buttons',r5c);ok(r5c.fond>0&&r5c.fondTh<60,'F5: the Thái hậu favours a consort at netTh("th","than")',r5c);
 const hhN=Object.values(r.byG.hh||{}).reduce((a,b)=>a+b,0),thN=Object.values(r.byG.th||{}).reduce((a,b)=>a+b,0);console.log('Empress / Thái hậu planned deeds over '+r.days+' days: hh '+JSON.stringify(r.byG.hh)+' th '+JSON.stringify(r.byG.th));
 if(r.days>=40)ok(hhN+thN>0,'F5: over '+r.days+' days the Empress / Thái hậu act',{hhN,thN});
 /* 6 */
 const r6=await p.evaluate(()=>{delete S.ag.day;const e=AGD.errs.length;try{placeWhere();agFlush()}catch(x){return{err:x.message}}const D=agDz();
  const L=AGD.ms.slice().sort((a,b)=>a-b);return{planned:D.d===wk()&&Object.keys(D.P).length>2,errs:AGD.errs.length-e,p95:L[Math.min(L.length-1,Math.floor(.95*L.length))],budget:BAL.ag.perf.p95}});
 ok(r6.planned&&!r6.errs&&!r6.err,'old save without a day plan loads and plans',r6);ok(r6.p95<=r6.budget,'perf: day draw p95 within BAL.ag.perf.p95 ms',r6);
 /* 7 AG-ALL-2: the Emperor's visit / tea are HIS plan (NPC consorts too), bestowal by regard, the player's cards read BAL.ag.cx2 */
 const r7=await p.evaluate(async()=>{const o={};const L=liveRivals(true).filter(v=>v.alive&&!v.out);for(const v of L){v.sung=75;v.an=40;v.preg=0;v.confined=0}S.sung=75;
  const tea0=BAL.ag.emp3.tea,des0=BAL.ag.emp3.desire;BAL.ag.emp3.tea=4;BAL.ag.emp3.desire=des0*4;/* the mechanism, not the rate: a stronger wish for tea AND for the evening visit so 14 days surely hold one (review ag-all-2 r2 fix2: his desire is × tsMoodW, which sits at .25 for whole fortnights in a bad mood; measured at sung 75, default BAL: 1–5 visits per 14 days, 6–15 per 42 days, i.e. a 0 in one 14-day window is the real rate, not a fault) */const vs0=AG2.stat.visit,te0=AG2.stat.tea;const ks={};let npcNight=0,roll0=0;const vr=visRoll;
  for(let d=0;d<14;d++){for(let bb=0;bb<4;bb++){placeWhere();agFlush();const D=agDz();const s=D.P.emp&&D.P.emp[S.buoi||0];if(s&&s.k)ks[s.k]=(ks[s.k]||0)+1;
    if(S.visNpc&&S.visNpc.w===wk()&&S.tonight&&S.tonight.id===S.visNpc.id)npcNight++;__agQ();S.mg=0;try{nextBuoi()}catch(e){o.nb=e.message}__agQ()}
   {const w0=wk();for(let n=0;n<4&&wk()===w0;n++){__agQ();S.mg=0;try{nextBuoi()}catch(e){o.nb=e.message}__agQ()}}}
  BAL.ag.emp3.tea=tea0;BAL.ag.emp3.desire=des0;o.ks=ks;o.visit=AG2.stat.visit-vs0;o.tea=AG2.stat.tea-te0;o.npcNight=npcNight;o.rollOff=visRoll()==="";
  /* bestowal: his regard decides at the site's own %; off → the plain roll */
  const lo=L[0],hi=L[1]||L[0];lo.sung=5;lo.an=0;hi.sung=95;hi.an=80;let a=0,c=0;for(let i=0;i<3000;i++){if(empGive(lo,30,"t"))a++;if(empGive(hi,30,"t"))c++}o.give={lo:a/30,hi:c/30};
  /* the player's card reads the same table */
  /* STALE-TESTS-7: since act-merge (jdoor, OD 26/11 ~07:25Z) «Tâng bốc» is a way inside the door «Hầu chuyện»: read the raw ways (doorRaw = the list the door folds) */const A=typeof doorRaw==="function"?doorRaw({kind:"emp"}):talkOpts({kind:"emp"});const f=A.find(x=>x.n==="Tâng bốc");o.card=f&&f.w.sung===BAL.ag.cx2.flat.w.sung&&f.o===od(cx2O(S,"flat"));
  o.npcO=L.map(v=>AGREG.consort.cx2(v,agNeedsC(v),null).map(x=>x.k)).flat();return o});
 console.log('AG-ALL-2 Emperor plan slots over 14 days: '+JSON.stringify(r7.ks)+' visits '+r7.visit+' (NPC nights '+r7.npcNight+') tea '+r7.tea);
 ok(r7.visit>0&&(r7.ks["emp:visit"]||0)>0,'AG-ALL-2: Ngự giá lâm cung is the Emperor\'s own evening plan (NPC consorts too)',{v:r7.visit,ks:r7.ks});
 ok(r7.npcNight>0,'AG-ALL-2: his visit to an NPC consort gives her the night (tablet path)',r7.npcNight);
 ok(r7.tea>0,'AG-ALL-2: his tea drop-by is his own day plan',r7.tea);
 ok(r7.rollOff,'AG-ALL-2: the daily visit roll is off while the plan runs',r7.rollOff);
 ok(r7.give.hi>r7.give.lo,'AG-ALL-2: bestowal = his choice from regard (high regard more often at the same site %)',r7.give);
 ok(r7.card,'AG-ALL-2: the player\'s Emperor card reads BAL.ag.cx2 through cx2O (ONE CORE)',r7.card);
 ok(r7.npcO.some(k=>/^cx2:/.test(k)),'AG-ALL-2: consorts get the missing cards as options',[...new Set(r7.npcO)]);
 ok(errs.length===0&&(r.errs||[]).length===0,'no page errors / agent errors',{page:errs.slice(0,3),ag:r.errs});
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`${f} FAIL`:`AG-ALL: ALL ${res.length} PASS`);process.exit(f?1:0)})();
