/* ACT-MERGE J1 — the ONE deck-door path (jdoor.js DOOR.deck, MAIN 158 RV-ACT-MERGE F2). Registers sample rows the way the deck jobs do
   (hs: J3 «Nghỉ ngơi» / «Thỉnh an» / «Tai mắt»; cold: J5 «Nghỉ ngơi» lãnh cung), deals over seeds, and checks on the rendered Hành sự panel:
     1 a door shows only when ≥ 2 of its ways are dealt; its ways are no longer bare cards; a lone way stays bare;
     2 the deck itself is untouched (display only): every dealt card is still in `deck`;
     3 a door tap opens the DOOR.card choice card listing exactly its ways (+ Thôi), costs 0 khắc;
     4 picking a free way runs act(i) of that card: khắc spent = its cardCost, the card is done;
     5 0 page errors.
   usage: node dev/test/act-merge-j1-deck.test.js [url] — exit 1 on any failure */
const path=require('path');const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'../..');
const URL=process.argv[2]||'file://'+path.join(ROOT,'index.html');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:+(process.env.VP||'755x1000').split('x')[0],height:+(process.env.VP||'755x1000').split('x')[1]}});const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,160)));
 await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof DOOR==='object',null,{timeout:0});await p.waitForTimeout(2500);
 const R=await p.evaluate(async()=>{const sleep=t=>new Promise(r=>setTimeout(r,t));const F=[];let doors=0,runs=0,cards=0;const seen={};
  /* the deck jobs' real rows when they are registered (J3 hs, J5 srv/cold/kc); else sample rows with names of their own («Thử …»: no clash with a real door) */
  if(!DOOR.D.some(r=>r.roads.includes("hs"))){DOOR.deck({k:"t-nghi",n:"Thử nghỉ ngơi",roads:["hs"],h:"thử",re:/^(Nghỉ ngơi một lát|Nghỉ ngơi dưỡng sức|Dưỡng nhan)$/});
   DOOR.deck({k:"t-thinhan",n:"Thử thỉnh an",roads:["hs"],h:"thử",re:/^(Thỉnh an Thái hậu|Thỉnh an Hoàng hậu)$/});DOOR.deck({k:"t-taimat",n:"Thử tai mắt",roads:["hs"],h:"thử",re:/^(Sai cung nữ đi dò la|Nghe ngóng chung|Cài tai mắt)$/})}
  if(!DOOR.D.some(r=>r.roads.includes("cold")))DOOR.deck({k:"t-cold",n:"Thử nghỉ lãnh cung",roads:["cold"],h:"thử",re:/^(Nghỉ ngơi một lát|Đọc sách.*)$/});
  const R0=DOOR.D;/* every row, first match wins (the engine's own rule) */
  try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;
  for(let s=0;s<16;s++){let sd=900+s;Math.random=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646};
   try{start()}catch(e){}for(let k=0;k<30&&(isSrv()||(typeof isKc==="function"&&isKc()));k++)start();window.__nlInner=0;Q.length=0;
   if(s%4===3){S.out=1}used=0;S.bac=Math.max(S.bac||0,300);if(S.suc<60)S.suc=80;deal();tab="act";render();await sleep(30);Q.length=0;
   const road=DOOR.road();const R=R0.filter(r=>r.roads.includes(road));const D=DOOR.deckDoors();
   const dealt={};deck.forEach(a=>{for(const r of R){const k=r.key?r.key(a,deck):(r.re.test(a.n||"")?r.n:null);if(k){(dealt[k]=dealt[k]||[]).push(a.n);break}}});
   for(const n in dealt){const d=D.find(x=>x.n===n);if(dealt[n].length>=2&&!d)F.push(`${road}/${s}: «${n}» ${dealt[n].length} ways dealt, no door`);if(dealt[n].length<2&&d)F.push(`${road}/${s}: «${n}» door with one way`)}
   const bare=[...document.querySelectorAll('#panel .cards > button.kcard[data-i]')].map(x=>deck[+x.dataset.i]&&deck[+x.dataset.i].n);
   for(const d of D){doors++;seen[road+":"+d.n]=d.ways;d.ways.forEach(w=>{if(bare.includes(w))F.push(`${road}/${s}: way «${w}» also bare beside door ${d.n}`);if(!deck.some(a=>a.n===w))F.push(`${road}/${s}: way «${w}» not in deck`)})}
   const d=D.find(x=>x.free.length);if(!d)continue;const btn=document.querySelector(`#panel button[data-ddoor="${d.n}"]`);
   /* door-onetap (OD 27/11 ~01:03Z, jone.js): a door row is ONE (tap = act, the game picks the way) unless ONE.M lists it as TIER / keep (the choice card) */
   const row=DOOR.D.find(r=>r.n===d.n);const md=(typeof ONE==="object"&&ONE&&ONE.mode&&row)?ONE.mode(row.k):"keep";
   const doneNow=()=>new Set(deck.filter(x=>x.done));const was=doneNow();const wayCards=()=>d.ways.map(w=>deck.find(x=>x.n===w)).filter(Boolean);
   const newly=()=>wayCards().filter(x=>x.done&&!was.has(x));const u0=used;btn.click();await sleep(60);
   /* what the tap really did decides: a choice card (tier / keep door, or a ONE row the engine cuts to its own tiers) or the act itself */if(!(Q[0]&&Q[0].opts)){const nw=newly();Q.length=0;/* a repeatable card (Nghỉ ngơi …) is never marked done: it ran when khắc moved */if(!nw.length&&used===u0){F.push(`${road}/${s}: door ${d.n} (ONE) tap ran no way`);continue}cards++;runs++;if(!nw.length)continue;const a=nw[0];if(used-u0!==cardCost(a)&&!a.pk)F.push(`${road}/${s}: ONE door ${d.n} ran «${a.n}» spent ${used-u0}, card cost ${cardCost(a)}`);continue}
   const m=Q[0];if(!m||!m.opts){F.push(`${road}/${s}: door ${d.n} (${md}) opened no card`);continue}cards++;if(used!==u0)F.push(`${road}/${s}: door spent ${used-u0}`);
   /* tier doors title a row «<việc> · <nhẹ|vừa|nặng>»: compared by bare name, any order */const bareN=n=>String(n==null?'':n).replace(/ · (nhẹ|vừa|nặng)$/,'');
   const rows=m.opts.filter(o=>o.n!=="Thôi").map(o=>bareN(o.n));if(rows.slice().sort().join("|")!==d.ways.slice().sort().join("|")&&md!=="tier")F.push(`${road}/${s}: card rows ${rows} ≠ ways ${d.ways}`);/* K-TIER-RANGE (jone tierRows, kit keeper r2): a tier that runs ONE of several open ways is titled «<door> · <tier>» (range face, ways named in its note) → a row named by the door itself is legal */if(md==="tier"&&!rows.every(r=>d.ways.includes(r)||r===d.n))F.push(`${road}/${s}: tier card rows ${rows} not all in ways ${d.ways}`);
   const k=m.opts.findIndex(o=>o.n!=="Thôi"&&!o.off);if(k<0){Q.length=0;continue}
   chooseM(k);await sleep(60);Q.length=0;runs++;const nw=newly();if(!nw.length){if(used===u0)F.push(`${road}/${s}: «${m.opts[k].n}» ran no way`);continue}const a=nw[0];const tc=cardCost(a);
   if(used-u0!==tc&&!a.pk)F.push(`${road}/${s}: «${a.n}» spent ${used-u0}, card cost ${tc}`)}
  return{F,doors,runs,cards,seen}});
 console.log("ACT-MERGE J1 deck doors on",URL);for(const k in R.seen)console.log("  door",k,"←",R.seen[k].join(" · "));
 console.log(`doors drawn ${R.doors} · cards opened ${R.cards} · ways run ${R.runs} · page errors ${perr.length}`);perr.slice(0,4).forEach(e=>console.log("  perr",e));
 const U=[...new Set(R.F)];console.log("FAIL",U.length);U.slice(0,30).forEach(x=>console.log("  ✗",x));await b.close();process.exit(U.length||perr.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
