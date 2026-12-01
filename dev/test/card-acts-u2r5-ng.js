/* RARE CARD-ACTS UNIT 2 r5 (E2-N16-U2-FIX-2, RV-E2-53 item 1; law 1 + 3 + 12): «Đổi bát nước nghiệm máu» — THE DOOR IS THE BLOOD-TEST EVENT.
   Proved THROUGH the game's own order (rtNgSet → endTurn → monthTick → deal → rtNgDue → PEND «Trích huyết nghiệm thân»), never a hand-placed token:
   A1  her child, test set inside a buổi by an NPC accuser: the accuser gets the card IN HAND and plays it at once (robot, cvNpc: oiled bowl); her card
       lands in HER HAND and on the Hành sự cards at once, OPEN; it is still open at the last buổi before the test; the test is held at the next deal.
   A2  test set INSIDE monthTick in a season month (the rtMonth frame / khWorld spot, before the season draw): the draw keeps it in her hand; the deal
       that follows carries it OPEN; held a week later.
   N1  an NPC's child, an NPC accuser with oil (jkh khNgNpc inside monthTick): the NPC MOTHER gets the card and plays it (clean bowl) → the blood mixes
       (innocent child lives, the accuser bears vu cáo); control without the card: the oil wins, the child is taken.
   N2  her «Tâu xin nghiệm thân» + «Sai người nhỏ dầu vào bát» on an NPC's innocent child: the mother's card swaps the bowl → the blood mixes, she bears
       vu cáo, the line names the swap; control: the oil wins.
   UI  Fold 755x1000 + iPad 1180x820: her card on Hành sự (face Cần / Thành / Bại), a REAL tap (won roll forced around the tap), then the weeks run
       (endTurn) to the ceremony and a REAL tap on «Bằng lòng nghiệm máu»: the accuser's oil is void → «Hai giọt máu hòa làm một».
   RATES  default BAL (src.doi_bat): forced tests, her / accuser / NPC mother gets · plays (win).
   usage: node dev/test/card-acts-u2r5-ng.js [dev/index.html] [shot dir]   (exit 1 on a fail) */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const SHOT=process.argv[3]||'';if(SHOT)fs.mkdirSync(SHOT,{recursive:true});
const DEV=[["fold",755,1000],["ipad",1180,820]];
/* a fresh palace life + helpers, in the page */
const SETUP=()=>{window.__U5={};const U=window.__U5;
 U.life=()=>{SLOT=2;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(cdOf(S)&&!(S.origin&&S.origin.k==='cnv')&&!(typeof isSrvRoad==='function'&&isSrvRoad())&&!S.pal)break}
  Object.assign(S,{confined:0,out:0,preg:0,suc:90,bac:Math.max(S.bac||0,300)});S.rt=null;rtS();S.rt.ng=null;for(const P of [S].concat(liveRivals(true)))if(cdOf(P))cdOf(P).kho=cdOf(P).kho.filter(t=>t.id!=="doi_bat")};
 U.kid=(P,nm)=>{const k={name:nm,alive:true,age:3,sex:"m",bt:S.turn-36,hp:90,tal:20,fond:30};(P===S?S.kids:(P.kids=P.kids||[])).push(k);return k};
 U.acc=()=>liveRivals(false).find(x=>!x.queen&&x.alive&&!x.out&&cdOf(x));
 U.force=f=>{const r0=Math.random;Math.random=()=>0;try{return f()}finally{Math.random=r0}};
 U.qHas=id=>Q.some(q=>q&&q.pid===id);
 /* the game's own clock: endTurn (→ monthTick at the 3rd tuần → deal); the cards it raises (night choice, reports, news) are answered as a robot
    would (chooseM: «Thôi» if there, else the first road) — the ceremony «Trích huyết nghiệm thân» is left for her */
 U.run=(until,max)=>{for(let i=0;i<(max||40);i++){if(until())return true;S.mg=0;if(S.dead)return false;if(Q.length){if(Q[0].pid==="rtNg")return until();const m=Q[0];if(m.opts&&m.opts.length){let j=m.opts.findIndex(o=>/^Thôi/.test(o.n));if(j<0)j=0;try{chooseM(j)}catch(e){Q.shift()}}else Q.shift();continue}try{closeAll()}catch(e){}endTurn()}return until()};
 U.week=()=>{const w0=wk();return U.run(()=>wk()>w0||Q.some(q=>q&&q.pid==="rtNg"))};
 U.face=()=>{const a=deck.find(z=>z&&z.cv==="doi_bat");return a?{lock:!!a.lock,t:a.t,see:(a.kline||a.x||"")}:null}};
(async()=>{const b=await chromium.launch();let bad=0;const say=(g,m)=>{if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)};
 {const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(300000);await p.route(/^https?:/,r=>r.abort());
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');await p.evaluate(SETUP);
  const R=await p.evaluate(()=>{const U=__U5,out=[];const ok=(c,m)=>out.push([!!c,m]);window.__bot=1;const s0=BAL.cva.src.doi_bat;
   /* ---- A1: her child, set inside a buổi (as rtReport / rtCaughtBy do) ---- */
   try{U.life();BAL.cva.src.doi_bat=100/* the door roll only; the plays roll for real below except where forced */;deal();const k=U.kid(S,"Thử nhi Một");const w=U.acc();S.tuan=1;
    U.force(()=>rtNgSet(k,w.id,false));const N=S.rt.ng;
    ok(N&&N.oil===true&&!cvHas(w,"doi_bat"),`A1: accuser ${w.name} gets «Đổi bát» in hand at the event and plays it at once (robot cvNpc): oil ${N&&N.oil}, card spent ${!cvHas(w,"doi_bat")}`);
    const t=cvTokOf(S,"doi_bat"),f=U.face();ok(t&&t.at==="hand"&&f&&!f.lock,`A1: her card in HER HAND (${t&&t.at}) and on Hành sự NOW, open «${f&&f.t}»`);
    ok(!!cvTokOf(S,"doi_bat")&&!deck.some(a=>a&&(a.rtId==="ng_swap"||/^Sai người đổi bát/.test(a.n||""))),`A1: law 2 — while her card is in hand the look-alike LIVE prep card «Sai người đổi bát nước» steps aside (one bowl-swap button)`);
    ok(/con thoát nạn/.test(f&&f.see||"")&&/Lời ra tiếng vào/.test(f&&f.see||""),`A1: face Thành / Bại «${(f&&f.see||"").replace(/<[^>]+>/g,"").slice(0,220)}»`);
    const at=N.at;ok(at===wk()+1,`A1: test held at the next deal (at ${at}, now ${wk()})`);
    /* her buổi left: the card is still open; then the week ends → the deal holds the test */
    ok(!U.face().lock,`A1: still open in the last buổi before the test`);U.week();
    ok(N.held&&U.qHas("rtNg"),`A1: next deal (wk ${wk()}) → the test is held: «Trích huyết nghiệm thân» in Q (${N.held})`);
    const f2=U.face();ok(!f2||f2.lock,`A1: after the test is held the card is no longer playable (${f2?"locked «"+f2.t+"»":"not on the cards"})`)}catch(e){ok(false,"A1 "+e.stack)}
   /* ---- A2: set INSIDE monthTick, a season month (the rtMonth frame spot; the season draw runs after it) ---- */
   try{U.life();BAL.cva.src.doi_bat=100;deal();const k=U.kid(S,"Thử nhi Hai");const w=U.acc();S.tuan=2;while((S.turn+1)%BAL.cd.season!==0)S.turn++;
    const m0=rtMonth;let fired=0;rtMonth=function(){const ev=m0.apply(this,arguments);if(!fired){fired=1;U.force(()=>rtNgSet(k,w.id,false))/* RV-E2-54: the door roll forced won (src 100 is capped at BAL.odds.hi 85 → 15 % of runs drew no card: test flake) */}return ev};let sea=0;const d0=cdDraw;cdDraw=function(P){if(P===S)sea=1;return d0.apply(this,arguments)};
    try{U.run(()=>!!fired,80)}finally{rtMonth=m0;cdDraw=d0}const N=S.rt.ng,t=cvTokOf(S,"doi_bat"),f=U.face();
    ok(fired&&sea&&N&&!N.held,`A2: test set inside monthTick (rtMonth) in a season month, the season draw ran (${sea}), not held yet (now wk ${wk()}, at ${N&&N.at})`);
    ok(t&&t.at==="hand"&&f&&!f.lock,`A2: the season draw kept it in HER HAND (${t&&t.at}); the deal after monthTick carries it OPEN`);
    U.week();ok(N.held&&U.qHas("rtNg"),`A2: one week later the test is held (${N.held})`)}catch(e){ok(false,"A2 "+e.stack)}
   /* ---- N1: an NPC's child, an NPC accuser with oil, inside monthTick (jkh khNgNpc) ---- */
   const n1=(withCard)=>{U.life();BAL.cva.src.doi_bat=withCard?100:0;deal();const L=liveRivals(false).filter(x=>!x.queen&&x.alive&&!x.out&&cdOf(x));const m=L[0],a=L[1];const k=U.kid(m,"Thử nhi Ba");k.tf=0;a.tamco=99;
    const o0=BAL.route.oil;BAL.route.oil=100;const m0=rtMonth;let r=null;rtMonth=function(){const ev=m0.apply(this,arguments);if(!r){r=1;const r0=Math.random;Math.random=()=>0;try{r=khNgNpc(a,m,k)}finally{Math.random=r0}}return ev};
    try{U.run(()=>!!r,80)}finally{rtMonth=m0;BAL.route.oil=o0}return {m,a,k,r,card:cvHas(m,"doi_bat"),log:(S.logs||[]).slice(0,8).join(" ").replace(/<[^>]+>/g,"")}};
   try{const x=n1(true),c=n1(false);
    ok(x.k.alive&&!x.card&&!c.k.alive,`N1: NPC mother ${x.m.name} gets «Đổi bát» at the test and plays it (clean bowl): her innocent child lives (${x.k.alive}), card spent (${!x.card}); control without the card: the oil wins, child taken (${!c.k.alive})`);
    ok(x.k.tfOk===1,`N1: the test really ran (tfOk ${x.k.tfOk}); accuser ${x.a.name} bears vu cáo`)}catch(e){ok(false,"N1 "+e.stack)}
   /* ---- N2: her «Tâu xin nghiệm thân» + «Sai người nhỏ dầu vào bát» on an NPC's innocent child ---- */
   const n2=(withCard)=>{U.life();BAL.cva.src.doi_bat=withCard?100:0;const m=liveRivals(false).find(x=>!x.queen&&x.alive&&!x.out&&cdOf(x));const k=U.kid(m,"Thử nhi Bốn");k.tf=0;
    const d=mkP("rtNgNpc",{v:m.id,k:k.name});const o=d.o.find(z=>/nhỏ dầu/.test(z.n));const h0=S.danh;U.force(()=>o.go());return {m,k,go:!!o,vu:(S.logs||[]).slice(0,8).join(" ").replace(/<[^>]+>/g,""),card:cvHas(m,"doi_bat")}};
   try{const x=n2(true),c=n2(false);
    ok(x.go&&x.k.alive&&/vu cáo/.test(x.vu)&&/bát nước giếng sạch/.test(x.vu)&&!x.card,`N2: the mother's card swaps her oiled bowl → blood mixes, she bears vu cáo, line names the swap «${x.vu.slice(0,260)}»`);
    ok(!c.k.alive,`N2: control without the card: the oil wins (child taken ${!c.k.alive})`)}catch(e){ok(false,"N2 "+e.stack)}
   /* ---- RATES at the default BAL door (forced tests): gets · plays (win) ---- */
   try{BAL.cva.src.doi_bat=s0;const T={her:[0,0],acc:[0,0],accN:[0,0],mom:[0,0],n:0,nn:0};let role=null;const g0=cvGive;cvGive=function(P,id){if(id==="doi_bat"&&role&&T[role(P)])T[role(P)][0]++;return g0.apply(this,arguments)};
    try{for(let i=0;i<20;i++){U.life();deal();for(let j=0;j<6;j++){const k=U.kid(S,"Nhi "+i+"-"+j);const w=U.acc();S.rt.ng=null;role=P=>P===S?"her":"acc";rtNgSet(k,w.id,false);role=null;T.n++;const N=S.rt.ng;
       if(N&&N.oil)T.acc[1]++;const a=cvCards().find(z=>z.cv==="doi_bat");if(a&&!a.lock){if(roll(a.o)){a.go();T.her[1]++}else a.fail()}
       S.rt.ng=null;k.alive=false;cdOf(S).kho=cdOf(S).kho.filter(t=>t.id!=="doi_bat")}
      const L=liveRivals(false).filter(x=>!x.queen&&x.alive&&!x.out&&cdOf(x));for(let j=0;j<6&&L.length>1;j++){const m=L[j%L.length],a=L[(j+1)%L.length];const k=U.kid(m,"NN "+i+"-"+j);k.tf=0;
       role=P=>P===m?"mom":"accN";const r=rtNgNpcRes(m,k,a,false);role=null;T.nn++;if(r&&r.cv&&r.cv.swap)T.mom[1]++;if(r&&r.cv&&r.cv.oil)T.accN[1]++}}}finally{cvGive=g0}
    ok(true,`RATES (default BAL src.doi_bat ${s0}): ${T.n} tests on her child + ${T.nn} NPC-child tests: her gets ${T.her[0]} · plays and wins ${T.her[1]} | NPC accuser of her child gets ${T.acc[0]} · oils the bowl (win) ${T.acc[1]} | NPC accuser of an NPC child gets ${T.accN[0]} · oils ${T.accN[1]} | NPC mother gets ${T.mom[0]} · swaps (win) ${T.mom[1]}`)}catch(e){ok(false,"RATES "+e.stack)}
   BAL.cva.src.doi_bat=s0;window.__bot=0;return out});
  for(const [g,m] of R)say(g,m);say(!errs.length,`logic: page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await p.close()}
 /* ---- UI: real taps, Fold + iPad ---- */
 for(const [nm,w,h] of DEV){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  p.setDefaultTimeout(300000);await p.route(/\.(mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
  await p.evaluate(SETUP);await p.evaluate(()=>{try{localStorage.removeItem('hclh-opt')}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(S&&!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv())&&!S.pal&&cdOf(S))break}
   try{localStorage.setItem(SK(3),JSON.stringify(ser()))}catch(e){}const d=loadSlot(3);deser(d);try{LIFE.go=true}catch(e){}});
  for(let k=0;k<20;k++){const up=await p.evaluate(()=>{try{LIFE.go=true}catch(e){}const e=document.getElementById('klife');return !!e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0});if(!up)break;await p.waitForTimeout(500)}
  const CLEAR=async()=>{for(let k=0;k<16;k++){const on=await p.evaluate(()=>document.body.classList.contains('kdlg-on'));if(!on)break;
   const c=p.getByText('Chạm để mở');if(await c.count()&&await c.first().isVisible()){try{await c.first().tap({timeout:2000})}catch(e){}await p.waitForTimeout(1000);continue}
   const B=p.locator('button').filter({hasText:/^\s*(Nhận|Đã hiểu|Tiếp|Lui|Đóng|Cất|Xong|Mở|✕)\s*$/})/* exact words: never a road such as «Nhận tội» */;let did=false;const n=await B.count();for(let i=0;i<n&&!did;i++){const l=B.nth(i);if(await l.isVisible()){try{await l.tap({timeout:2000});did=true}catch(e){}}}
   if(!did)await p.touchscreen.tap(w/2,h/2);await p.waitForTimeout(900)}};
  await p.evaluate(()=>{Q.length=0;try{closeAll()}catch(e){}const M=document.getElementById('modal');if(M)M.hidden=true;try{tab="act";goTo("home")}catch(e){}deal();render()});await p.waitForTimeout(800);await CLEAR();
  {const t=p.locator('button').filter({hasText:'Hành sự'});const n=await t.count();for(let i=0;i<n;i++){const l=t.nth(i);if(await l.isVisible()){try{await l.tap({timeout:3000});break}catch(e){}}}await p.waitForTimeout(1200)}await CLEAR();
  /* the event: an NPC accuser demands the test on her innocent child inside this buổi (as rtReport does); the accuser's roll is forced to win (oiled bowl) */
  const ev=await p.evaluate(()=>{const s0=BAL.cva.src.doi_bat;window.__U5S0=s0;BAL.cva.src.doi_bat=100;Object.assign(S,{confined:0,out:0,preg:0,suc:90});S.rt=S.rt||null;rtS().ng=null;cdOf(S).kho=cdOf(S).kho.filter(t=>t.id!=="doi_bat");
   const k={name:"Hoàng tử Thử Ngọc",alive:true,age:3,sex:"m",bt:S.turn-36,hp:90,tal:20,fond:30};S.kids.push(k);const v=liveRivals(false).find(x=>!x.queen&&x.alive&&!x.out&&cdOf(x));if(cdOf(v))cdOf(v).kho=cdOf(v).kho.filter(t=>t.id!=="doi_bat");
   const r0=Math.random;Math.random=()=>0;try{rtNgSet(k,v.id,false)}finally{Math.random=r0}BAL.cva.src.doi_bat=s0;Q.length=0;try{closeAll()}catch(e){}tab="act";render();return {acc:v.name,oil:S.rt.ng&&S.rt.ng.oil,at:S.rt.ng&&S.rt.ng.at,wk:wk()}});
  await p.waitForTimeout(900);await CLEAR();
  const FACE=await p.evaluate(()=>{const e=[...document.querySelectorAll('#panel [data-i]')].find(e=>deck[+e.dataset.i]&&deck[+e.dataset.i].cv==="doi_bat");if(!e)return null;const o={};e.querySelectorAll('.kr').forEach(r=>{o[((r.querySelector('.krl')||{}).textContent||"").trim()]=((r.querySelector('.krv')||{}).textContent||"").replace(/\s+/g," ").trim()});const R=e.getBoundingClientRect();o.l=R.left;o.r=R.right;return o});
  say(ev.oil===true,`${nm}: accuser ${ev.acc} played her card at the event (oiled bowl ${ev.oil}); test at wk ${ev.at} (now ${ev.wk})`);
  say(FACE&&!/✗/.test(FACE["Cần"]||"")&&/con thoát nạn/.test(FACE["Thành"]||"")&&/Lời ra tiếng vào/.test(FACE["Bại"]||""),`${nm}: «Đổi bát nước» on Hành sự, OPEN: Cần «${FACE&&FACE["Cần"]}» · Thành «${FACE&&FACE["Thành"]}» · Bại «${FACE&&FACE["Bại"]}»`);
  {const twin=await p.evaluate(()=>!cvTokOf(S,"doi_bat")||[...document.querySelectorAll('#panel [data-i]')].some(e=>{const a=deck[+e.dataset.i];return a&&/^Sai người đổi bát/.test(a.n||"")}));say(!twin,`${nm}: law 2 — one bowl-swap button on Hành sự (the LIVE «Sai người đổi bát nước» steps aside while her card is in hand): twin shown ${twin}`)}
  say(FACE&&FACE.l>=-1&&FACE.r<=w+1,`${nm}: the card inside the width (${FACE&&Math.round(FACE.l)}–${FACE&&Math.round(FACE.r)})`);
  const TAP=async(txt,shot)=>{const sel='#panel button.card';for(let k=0;k<30;k++){if(k%3===0)await p.evaluate(()=>{const m=document.getElementById('modal');if(m)m.hidden=true;Q.length=0;try{closeAll()}catch(e){}try{tab="act";render()}catch(e){}});
    const c=p.locator(sel).filter({hasText:txt});
    if(await c.count()){try{await c.first().scrollIntoViewIfNeeded({timeout:3000})}catch(e){}
     const hit=await c.first().evaluate(e=>{const r=e.getBoundingClientRect();if(!r.width)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height/2,40));return !!h&&(e===h||e.contains(h))}).catch(()=>false);
     if(hit){if(SHOT&&shot)await p.screenshot({path:path.join(SHOT,`${nm}-r5-${shot}.png`)});try{await p.evaluate(()=>{window.__R0=Math.random;Math.random=()=>0});await c.first().tap({timeout:4000});await p.waitForTimeout(600);await p.evaluate(()=>{Math.random=window.__R0});return true}catch(e){await p.evaluate(()=>{if(window.__R0)Math.random=window.__R0})}}}
    const kn=p.locator('.kdv-next');let did=false;if(await kn.count()&&await kn.first().isVisible()){try{await kn.first().tap({timeout:2000});did=true}catch(e){}}
    if(!did){const B=p.locator('button').filter({hasText:/^(Tiếp|Đã hiểu|Nhận|✕|Lui|Đóng|Xong)/});const n=await B.count();for(let i=0;i<n&&!did;i++){const l=B.nth(i);if(await l.isVisible()){try{await l.tap({timeout:2000});did=true}catch(e){}}}}
    if(!did)await p.touchscreen.tap(w/2,h*0.4);await p.waitForTimeout(800)}return false};
  const tapped=await TAP(/^(?!Sai người)[\s\S]*Đổi bát nước/,'face');say(tapped,`${nm}: REAL tap on «Đổi bát nước»`);await p.waitForTimeout(900);
  const a1=await p.evaluate(()=>({swap:S.rt.ng&&S.rt.ng.P.swap,mg:S.rt.ng&&S.rt.ng.mg,sw:S.rt.ng&&S.rt.ng.cvSw,card:cvHas(S,"doi_bat"),log:(S.logs||[]).slice(0,4).join(" ").replace(/<[^>]+>/g,"")}));
  say(a1.swap===1&&a1.sw===1&&a1.mg==null&&!a1.card&&/bát nước giếng sạch/.test(a1.log),`${nm}: won tap → bowl swapped by the giver (swap ${a1.swap}), card spent, line «${a1.log.slice(0,200)}»`);
  if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-r5-after-tap.png`)});
  {const e=await p.evaluate(()=>({est:rtNgEst(),hi:BAL.odds.hi}));say(e.est>=e.hi,`${nm}: law 3 — after the card's swap the ceremony face «Bằng lòng nghiệm máu» reads the real odds (est ${e.est}, the top band ${e.hi}): no sleight is left`)}
  /* the weeks run on (endTurn → deal) until the ceremony is called; her REAL tap on «Bằng lòng nghiệm máu» */
  const held=await p.evaluate(()=>{window.__bot=1;Q.length=0;__U5.run(()=>!!(S.rt.ng&&S.rt.ng.held)&&Q.some(q=>q&&q.pid==="rtNg"),60);window.__bot=0;const q=Q.findIndex(z=>z&&z.pid==="rtNg");if(q>0){const x=Q.splice(q,1)[0];Q.unshift(x)}Q.splice(1);try{showModal()}catch(e){}return {held:!!(S.rt.ng&&S.rt.ng.held),q:Q.length&&Q[0].pid,wk:wk()}});
  await p.waitForTimeout(1200);say(held.held&&held.q==="rtNg",`${nm}: the weeks ran (endTurn → monthTick/deal): test held at wk ${held.wk}, «Trích huyết nghiệm thân» on screen`);
  {const o=p.locator('button').filter({hasText:'Bằng lòng nghiệm máu'});let ok=false;for(let k=0;k<16&&!ok;k++){const vis=await o.count()&&await o.first().isVisible();if(vis){try{await o.first().scrollIntoViewIfNeeded({timeout:2000})}catch(e){}if(SHOT)await p.screenshot({path:path.join(SHOT,`${nm}-r5-ceremony.png`)});try{await o.first().tap({timeout:3000});await p.waitForTimeout(900);ok=await p.evaluate(()=>!(Q.length&&Q[0].pid==="rtNg"))}catch(e){}}
    if(!ok&&!vis){/* the week's own pages first (story dialogs «Chạm để tiếp», curtain, Tuần lục book): close them as she would (tap / ✕ / next), then the queued ceremony */await CLEAR();const X=p.locator('button').filter({hasText:/^(✕|×|Tiếp|Đã hiểu|Xong|Nhận)$/});let did=false;const n=await X.count();for(let i=0;i<n&&!did;i++){const l=X.nth(i);if(await l.isVisible()){try{await l.tap({timeout:1500});did=true}catch(e){}}}
     await p.waitForTimeout(700);await p.evaluate(()=>{const M=document.getElementById('modal');if(Q.length&&Q[0].pid==="rtNg"&&(!M||M.hidden))try{showModal()}catch(e){}})}}
   say(ok,`${nm}: REAL tap on «Bằng lòng nghiệm máu»`)}
  let fin=null;for(let k=0;k<40;k++){await p.waitForTimeout(700);if(SHOT&&k===0)await p.screenshot({path:path.join(SHOT,`${nm}-r5-result.png`)});fin=await p.evaluate(()=>{const k=S.kids.find(z=>z.name==="Hoàng tử Thử Ngọc");return {done:!S.rt.ng,ok:k&&k.tfOk===1&&k.alive,log:(S.logs||[]).map(x=>String(x).replace(/<[^>]+>/g,"")).filter(x=>/giọt máu|nghiệm/.test(x)).slice(0,3).join(" ")}});if(fin.done)break;
   const B=p.locator('button').filter({hasText:/^\s*(Tiếp|Đã hiểu|Xong|Nhận|✕|×)\s*$/})/* the bowl scene (kit mini-game frame) closes with its ✕ — the result lands after */;if(await B.count()&&await B.first().isVisible()){try{await B.first().tap({timeout:1500})}catch(e){}}}
  say(ev.oil===true&&a1.swap===1&&fin&&fin.done&&fin.ok&&/Hai giọt máu hòa làm một/.test(fin.log)/* the accuser's bowl WAS oiled and HER card swapped it */,`${nm}: the accuser's oil is void (her clean bowl): «${fin&&fin.log.slice(0,160)}»`);

  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);say(ov<=1,`${nm}: no horizontal overflow (${ov})`);
  say(!errs.length,`${nm}: page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await ctx.close()}
 await b.close();process.exit(bad?1:0)})();
