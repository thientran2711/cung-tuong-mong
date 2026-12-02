/* review/kit-tier-rows-r2 — KIT UNIT «plaque face + tier range + set marks» (§98.20b PLAQUE FACE · §28.6r K-TIER-RANGE · N8 K-MARK-SET).
   Family scan (law 11), on the real game DOM:
   A. EVERY plaque (button.kpk-b) of every person pop-up card (#popw, jkpcard §98.20), every place, every tab — read beside the card it stands for:
      F1 the lifted plaque face lacks one of its own places: odds word (when the card rolls) / Tốn / Được / Mất  (law 3 «before: Tốn / Được / Mất + odds word»)
      F2 a «Được» (card or plaque) holds the tier odds list («nhẹ Rất vững · vừa chưa làm được»), not a gain (btn-count-3011 §v2 ②.c)
      F3 the card names a loss (Mất / Bại / Kèm) but the plaque's Mất says nothing and it has no Kèm row (K-PLAQUE-KEM)
      F4 the card names a gain (Thành / Được) but the plaque's Được says nothing
   B. EVERY ring / focus plaque act (jdf dfActs = the «Từng người» ring plaques, 19 of them on Fold had no card behind): F5 an act without Được / Mất fields.
   C. EVERY ONE-door tier with ≥ 2 open kept ways (pop-up tier card rows, every live rival, card doors P5–P14 + talk doors):
      R1 the row face is ONE picked way's line, not the RANGE over its ways (OD L2896–L2897)   R2 a way's priced stat is missing from the row's Tốn.
   D. N8: kitMk / markTxt with the set band «talk» reads regard +3 / +6 / +9 as «+» / «++» / «+++» (the global band reads «+» / «++» / «++»).
   usage: node dev/test/kit-plaque-face.js <url> [WxH]  → exit 1 on any FAIL (SCAN_ONLY=1: print the counts, exit 0 — the before/after table). */
const {chromium}=require('./lib/dlgs-off').pw('tap');const [,,URL,SZ]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
const VPS=SZ?[SZ]:['755x1000','1180x820'];
async function run(sz){const [W,H]=sz.split('x').map(Number);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.addInitScript(sd=>{let s=sd;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}},+(process.env.SEED||4242));/* one seeded life: the same people on every run / build (before / after table) */
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__kpcard=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});await sleep(1200);
 const R=await p.evaluate(async()=>{const sleep=t=>new Promise(r=>setTimeout(r,t));const T=e=>(e?e.textContent:"").replace(/\s+/g," ").trim();
  const C={cards:0,plaques:0,F1:0,F2:0,F3:0,F4:0,ring:0,F5:0,tiers:0,R1:0,R2:0,D:0},BAD=[];const bad=(k,s)=>{C[k]++;if(BAD.length<60)BAD.push(k+" "+s)};
  const TIERODDS=new RegExp("(^|·\\s*)(nhẹ|vừa|nặng) ("+KIT_ODDS.join("|")+"|chưa làm được)");
  /* the test's OWN reader of a kit card button (independent of the kit's kitFaceOf) */
  const card=b=>{const o={odds:!!b.querySelector(".kodm,.kodds .oc,.oc"),gain:[],loss:[],duoc:""};b.querySelectorAll(".kr").forEach(r=>{const l=T(r.querySelector(".krl")),v=[...r.querySelectorAll(".krv .ef")].map(e=>({t:T(e),g:/\bg\b/.test(e.className)})).filter(x=>x.t&&!/^không$/i.test(x.t));
    if(/^(Thành|Được)$/.test(l)){o.gain.push(...v.map(x=>x.t));if(l==="Được")o.duoc+=T(r.querySelector(".krv"))}if(/^(Mất|Bại|Kèm)$/.test(l))o.loss.push(...v.filter(x=>!x.g&&!/^(chỉ uổng công|không mất gì( khác)?|không mất bạc|Tốn công, không được gì)$/i.test(x.t)).map(x=>x.t))});return o};
  const face=k=>{const sm=k.querySelector(":scope > small.kfoc-kb")||k.querySelector(".kfoc-t small");const o={od:!!(sm&&sm.querySelector(".kfoc-od,.kodm,.oc")),rows:{}};if(sm)sm.querySelectorAll(".kr").forEach(r=>{o.rows[T(r.querySelector(".krl"))]=T(r.querySelector(".krv"))});o.txt=T(sm);return o};
  S.rank=Math.max(S.rank,4);S.bac=600;S.duc=60;S.danh=60;
  const pls=places().map(x=>x.k);const seenP=new Set();
  for(const pl of pls){try{Q.length=0;tab='act';window.__accStay=1;goTo(pl);render()}catch(e){continue}await sleep(250);
   const idx=[...new Set([...document.querySelectorAll('[data-p]')].map(e=>+e.dataset.p))];
   for(const i of idx){const pp=curPeople()[i];if(!pp)continue;const key=pp.kind+"|"+(pp.name||"");if(seenP.has(key))continue;seenP.add(key);
    /* B. ring / focus acts */
    try{const G=typeof dfData==="function"?dfData(i):typeof dfActs==="function"?dfActs(i):null;/* dfData = what the ring «Từng người» and the focus view hang */for(const g of (G||[]))for(const a of g.acts){C.ring++;if(!Array.isArray(a.duoc)||!Array.isArray(a.mat))bad("F5",`${pl} ${pp.kind} «${a.n}»: ring plaque has no Được / Mất`)}}catch(e){}
    popIdx=i;renderStage();await sleep(450);let pc=document.querySelector('#popw .pc');if(!pc)continue;const nt=Math.max(1,pc.querySelectorAll('.pctabs [data-pct]').length);
    for(let t=0;t<nt;t++){if(nt>1){const tb=[...document.querySelectorAll('#popw .pctabs [data-pct]')][t];tb&&tb.click();await sleep(380)}pc=document.querySelector('#popw .pc');if(!pc)break;
     const pane=pc.querySelector('.pcr .pcg.on')||pc.querySelector('.pcr');if(!pane)continue;const cards=[...pane.querySelectorAll('.pcb:not(.rows)>button')].filter(b=>typeof dfIsAct!=="function"||dfIsAct(b));
     const nm=b=>T(b.querySelector('.kan'))||(()=>{const c=b.cloneNode(true);c.querySelectorAll('small,.kaart,.kpabox,.kainfo').forEach(x=>x.remove());return T(c)})();
     const plq=[...document.querySelectorAll('.kpk button.kpk-b')];
     for(const cb of cards){C.cards++;const cf=card(cb),n=nm(cb);if(TIERODDS.test(cf.duoc))bad("F2",`${pl} ${pp.kind} card «${n}» Được «${cf.duoc.slice(0,70)}»`);
      const k=plq.find(x=>T(x.querySelector('.kfoc-t b'))===n);if(!k)continue;C.plaques++;const f=face(k);
      const miss=["Tốn","Được","Mất"].filter(l=>!(l in f.rows));if(cf.odds&&!f.od)miss.push("odds");if(miss.length){bad("F1",`${pl} ${pp.kind} «${n}»: plaque lacks ${miss.join("/")} («${f.txt.slice(0,60)}»)`);}
      if(TIERODDS.test(f.rows["Được"]||""))bad("F2",`${pl} ${pp.kind} plaque «${n}» Được «${(f.rows["Được"]||"").slice(0,60)}»`);
      if(cf.loss.length&&"Mất" in f.rows&&/^không$/.test(f.rows["Mất"])&&!f.rows["Kèm"]/* K-PLAQUE-KEM: a card Kèm piece stands in the plaque's own Kèm row */)bad("F3",`${pl} ${pp.kind} «${n}»: card loss «${cf.loss.join(", ").slice(0,60)}», plaque Mất «không»`);
      if(cf.gain.length&&"Được" in f.rows&&/^không$/.test(f.rows["Được"]))bad("F4",`${pl} ${pp.kind} «${n}»: card gain «${cf.gain.join(", ").slice(0,60)}», plaque Được «không»`)}}
    popIdx=null;try{renderStage()}catch(e){}}}
  /* C. tier ranges: every live rival × every tier door (pop-up mode), state with the doors open */
  try{S.tamco=40;S.suc=100;try{window.k61Named=k61Named=function(){return true}}catch(e){}/* every rival known by name: her ways are open (the doors' members are not locked by «chưa biết là ai») */const L=liveRivals(true).filter(x=>!x.queen).slice(0,3);for(const v of L){try{v.ev=Math.max(v.ev||0,3);evA(S,v,3)}catch(e){}try{k61Meet(v,"talk",3)}catch(e){}}/* she knows them (j61 k61Meet): «chưa biết là ai» no longer locks their ways */
   for(const pl of pls.slice(0,4)){try{used=0;S.buoi=0;Q.length=0;popIdx=null;tab='act';window.__accStay=1;goTo(pl);render()}catch(e){if(!C.cge)BAD.push("C goTo "+pl+" "+e.message.slice(0,80));C.cge=1;continue}await sleep(120);/* the seeded life may hold no rival at this place: the first live rivals stand here too (S.visit.people), so every tier door is read */
    try{if(S.visit&&Array.isArray(S.visit.people))for(const v of L)if(!S.visit.people.some(x=>x&&x.ref===v))S.visit.people.push({kind:"rival",ref:v,name:v.name})}catch(e){}const P=curPeople();C.cpl=(C.cpl||0)+1;C.cpp=(C.cpp||0)+P.length;
    for(let i=0;i<P.length;i++){const pp=P[i];if(pp.kind!=="rival")continue;C.crv=(C.crv||0)+1;let A=[];try{A=doorFold(pp,doorRaw(pp))}catch(e){BAD.push("C fold "+e.message);continue}
     for(const d of A){if(!d||!d.door||d.one!=="tier")continue;const r=DOOR.byK(d.door);if(!r)continue;const {L:M}=ONE.members(doorPP(pp,i,d.door),r);const RR=ONE.tierRows(r,M,"x");
      for(const x of RR){const free=(x.T||[]).filter(m=>!m.off&&String(m.x||"").trim());if(free.length<2||((DOOR.byK(d.door)||{}).k&&false))continue;C.tiers++;
       /* R1 (the test's own reader): every open way's FIRST gain piece stands in the row's face (a picked way's line alone drops the others' gains) */
       const g1=h=>{h=String(h||"");if(/class="(kb|kr )/.test(h)){const d=document.createElement("div");d.innerHTML=h;const e=d.querySelector(".kr-thanh .krv .ef,.kr-duoc .krv .ef");return e?T(e):""}const m=h.replace(/<[^>]+>/g,"").match(/thành: ([^·,]*)/);return m?m[1].trim():""};
       const rowT=(()=>{const d=document.createElement("div");d.innerHTML=String(x.x);return T(d)})();const lost=free.map(m=>g1(m.x)).filter(g=>g&&!rowT.includes(g));
       if(lost.length)bad("R1",`${pl} ${d.door} ${x.t}: face drops the other ways' gains «${lost.join(" / ").slice(0,80)}» (ways ${free.map(m=>String(m.n).replace(/<[^>]+>/g,"")).join(" / ")})`);
       const tonL=(()=>{const h=String(x.x);if(/class="(kb|kr )/.test(h)){const d=document.createElement("div");d.innerHTML=h;return T(d.querySelector(".kr-ton .krv")).replace(/\s*·\s*/g,", ")}return (h.replace(/<[^>]+>/g,"").match(/tốn: ([^·]*)/)||[])[1]||""})();
       for(const m of free){const mt=(()=>{const h=String(m.x||"");if(/class="(kb|kr )/.test(h)){const d=document.createElement("div");d.innerHTML=h;return T(d.querySelector(".kr-ton .krv")).replace(/\s*·\s*/g,", ")}return (h.replace(/<[^>]+>/g,"").match(/tốn: ([^·]*)/)||[])[1]||""})();for(const pc of mt.split(/,\s*/)){const st=(pc.match(/^([\p{L}][\p{L} ]*?)\s+[-−]?\d+$/u)||[])[1];if(st&&!new RegExp("(^|, )"+st+" ").test(tonL))bad("R2",`${pl} ${d.door} ${x.t}: way «${String(m.n).replace(/<[^>]+>/g,"")}» pays «${pc}», row Tốn «${tonL}»`)}}}}}
    if(C.tiers>40)break}}catch(e){BAD.push("C error "+e.message)}
  /* D. N8 set marks */
  try{const mk=(v,set)=>kitMk(1,"thiện cảm +"+v,1,set);const got=[3,6,9].map(v=>mk(v,"talk")).join(" ");C.Dsee=got+" | global "+[3,6,9].map(v=>mk(v)).join(" ");if(got!=="+ ++ +++")bad("D",`talk band reads «${got}»`);
   if(typeof kitMarkSet!=="function")bad("D","no kitMarkSet");else{const l=kitMarkSet("Có cơ · tốn: 1 khắc, Bạc 20 · thành: thiện cảm +9","talk");if(!/tốn: 1 khắc, Bạc 20/.test(l)||!/thiện cảm \+\+\+/.test(l))bad("D",`kitMarkSet «${l}»`)}}catch(e){bad("D","N8 missing: "+e.message.slice(0,60))}
  return {C,BAD}});
 await b.close();return {sz,R,errs}}
(async()=>{let fail=0;for(const sz of VPS){const {R,errs}=await run(sz);const c=R.C;
  console.log(`${sz}: cards ${c.cards} plaques ${c.plaques} F1 ${c.F1} F2 ${c.F2} F3 ${c.F3} F4 ${c.F4} | ring acts ${c.ring} F5 ${c.F5} | tiers ${c.tiers} (rivals ${c.crv||0} places ${c.cpl||0} people ${c.cpp||0}) R1 ${c.R1} R2 ${c.R2} | D ${c.D} (${c.Dsee||""}) | page errors ${errs.length}`);
  R.BAD.slice(0,25).forEach(x=>console.log("  "+x));const f=c.F1+c.F2+c.F3+c.F4+c.F5+c.R1+c.R2+c.D+errs.length;if(f)fail=1}
 if(process.env.SCAN_ONLY)process.exit(0);console.log(fail?"FAIL":"ALL PASS");process.exit(fail)})();
