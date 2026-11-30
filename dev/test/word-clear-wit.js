/* WORD-CLEAR (MAIN 210, owner 30/11 ~02:25Z «Xử nhân chứng … phải để tên cho rõ như là thủ tiêu nhân chứng và hiện thông tin»): the witness door
   on a person card is named for the deed and its person («Đối phó nhân chứng <tên>»), and the OPENED door shows each tier
   «Đe dọa bịt miệng» · «Mua chuộc nhân chứng» · «Thủ tiêu nhân chứng» with Tốn + Thành (Được) + Bại/Kèm (Mất) + an odds word BEFORE any tap.
   Reads the DOM of the real person pop-up and the real door card. Only covSaw is stubbed (she has a witness).
   usage: node dev/test/word-clear-wit.js [index.html] [WxH] [shotdir]   MUTATE=oldname | onemode (the old unlisted ONE-mode door) → must FAIL
   Family guard (law 11): no door row with tiers (DOOR row tier fn) sits in jone's default ONE mode (one tap = a picked tier run blind). */
const WW=require('./lib/witwait');const {chromium}=require('./lib/dlgs-off').pw('off');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const A=process.argv[2]||require('path').join(__dirname,'..','index.html');const URL=/^(file|https?):/.test(A)?A:'file://'+require('path').resolve(A);const MUT=process.env.MUTATE||"";
const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);const SH=process.argv[4]||"";
const ODDS=/Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững/;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 let who=null;for(let boot=0;boot<8&&!who;boot++){
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;start();quiet=false});
 for(let k=0;k<12;k++){const n=await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hidden||!Q.length)return 0;const B=[...M.querySelectorAll('button')].filter(b=>/Nhận thân phận|Vào cung ngay|Tiếp|Đóng|Thôi|Được/.test(b.textContent));if(B[0]){B[0].click();return 1}return 2});if(!n)break;await sleep(700)}
 await WW.settle(p);
 who=await p.evaluate((MUT)=>{try{Q.length=0;document.getElementById('modal').hidden=true;covSaw=()=>["x"];
  if(MUT==="oldname"){const r=DOOR.byK("wit");if(r)r.n="Xử nhân chứng"}if(MUT==="onemode")delete ONE.M.wit;
  let PL=[];try{PL=(places()||[]).map(x=>x.k)}catch(e){}for(const pl of ["home"].concat(PL)){try{goTo(pl)}catch(e){continue}render();const P=curPeople()||[];
   for(let i=0;i<P.length;i++){let c=null;try{c=PEND.door({i,k:"wit"})}catch(e){}if(c&&c.o&&c.o.filter(o=>o.go).length===3){window.__W=i;popIdx=i;popMsg="";renderStage();return {pl,kind:P[i].kind,name:covWho(covPerson(covWitId(P[i]))),real:String(P[i].name||""),named:typeof k61Named!=="function"||!P[i].ref||k61Named(P[i].ref)}}}}}catch(e){console.error(e)}return null},MUT)}
 const out=[];const ok=(c,m)=>out.push([!!c,m]);
 {const bad=await p.evaluate(()=>DOOR.T.filter(r=>typeof r.tier==="function"&&ONE.mode(r.k)==="one").map(r=>r.k+" "+r.n));ok(!bad.length,`family: no tiered door in ONE mode (${bad.join(", ")||"none"})`)}
 {const K=await p.evaluate(()=>({cat:kitActCat("Đối phó nhân chứng Bán Hạ"),art:JSON.stringify(kitActArt("Định tội theo chứng cứ")),art0:JSON.stringify(kitActArt("Xử tội")),
   lab:[...new Set(Object.values({a:typeof ACT==="object"?Object.values(ACT).map(x=>x&&x.n):[]}).flat())].filter(n=>/^(Xử tội|Ra tay)/.test(n||""))}));
  ok(K.cat==="muu-ke",`witness door in the «Mưu kế» group (${K.cat})`);ok(K.art===K.art0,"«Định tội theo chứng cứ» keeps the «Xử tội» picture");ok(!K.lab.length,`no ACT named «Xử tội / Ra tay…» (${K.lab.join(", ")})`)}
 ok(who,`a witness (${JSON.stringify(who)})`);
 if(who){await WW.settle(p,6000);
  /* 1. the person pop-up: the door button names the deed + the person */
  const pop=await p.evaluate(()=>{const B=[...document.querySelectorAll('#popw button, .pcpop button')].map(b=>b.innerText.replace(/\s+/g," ").trim());return B});
  const db=pop.find(t=>/nhân chứng/.test(t))||"";who.named=await p.evaluate(()=>{const P=curPeople()[__W];return typeof k61Named!=="function"||!P||!P.ref||k61Named(P.ref)});/* meeting her can teach the name: read it now */
  {const NM=await p.evaluate(()=>{const host=document.querySelector('#popw')||document.querySelector('.pcpop');const b=[...document.querySelectorAll('#popw button, .pcpop button')].find(x=>/^Đối phó nhân chứng/.test(x.innerText.trim()));if(!host||!b)return null;
   const tl=b.querySelector(".kan")||b.querySelector(".kat")||b;const nm=(tl.textContent||"").replace(/\s+/g," ").trim().replace(/^Đối phó nhân chứng\s*/,"").trim();const c=host.cloneNode(true);c.querySelectorAll('button').forEach(x=>x.remove());return {nm,seen:c.innerText.replace(/\s+/g," ")}});
  ok(/^Đối phó nhân chứng/.test(db)&&NM&&(!NM.nm||NM.nm.toLowerCase().split(/\s+/).every(w=>NM.seen.toLowerCase().includes(w))),`person card door «${db.slice(0,60)}» names the deed; its name «${NM&&NM.nm}» is one her card already shows (name mask)${process.env.DBG&&NM?" SEEN "+NM.seen.slice(0,400):""}`)}
  ok(!pop.some(t=>/^Xử nhân chứng/.test(t)),"no «Xử nhân chứng» left on the card");
  {const F=await p.evaluate(()=>{const b=[...document.querySelectorAll('#popw button, .pcpop button')].find(x=>/^Đối phó nhân chứng/.test(x.innerText.trim()));if(!b)return null;
    return [...b.querySelectorAll('.kr')].map(r=>({l:((r.querySelector('.krl')||{}).textContent||"").trim(),v:((r.querySelector('.krv')||{}).textContent||"").replace(/\s+/g," ").trim()}))});
   const g=n=>(F||[]).find(r=>r.l===n);const nt=g("Ghi chú");
   ok(F&&!g("Được")&&!g("Mất")&&!g("Thành")&&!g("Bại"),`face: no merged Được / Mất rows (rows ${(F||[]).map(r=>r.l).join(" · ")})`);
   ok(nt&&["Nhẹ — Đe dọa bịt miệng","Vừa — Mua chuộc nhân chứng","Nặng — Thủ tiêu nhân chứng"].every(x=>nt.v.includes(x))&&/tốn Sức \d+/.test(nt.v)&&/tốn \d+ lượng bạc/.test(nt.v)&&/Danh/.test(nt.v)&&(nt.v.match(/Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững/g)||[]).length>=3,`face: one whole line per tier with odds, Tốn, được, hỏng, kèm «${nt&&nt.v.slice(0,160)}…»`)}
  await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove());Q.length=0;const M=document.getElementById('modal');if(M)M.hidden=true});for(let ti=0;ti<5;ti++){const hit=await p.evaluate(ti=>{const vis=[...document.querySelectorAll('#popw button, .pcpop button')].filter(b=>b.getClientRects().length&&/nhân chứng/.test(b.innerText));if(vis.length)return 1;const T=[...document.querySelectorAll('#popw .ktab, #popw [role=tab], .pcpop .ktab, .pcpop [role=tab]')];if(!T.length){const B=[...document.querySelectorAll('#popw button, .pcpop button')].filter(b=>/\d+\/\d+$/.test(b.innerText.trim()));if(B[ti])B[ti].click();return 0}if(T[ti])T[ti].click();return 0},ti);if(hit)break;await sleep(500)}if(SH)await p.screenshot({path:`${SH}/wit-pop-${W}.png`});
  /* 2. the opened door: three tiers, each with Tốn · Được(Thành) · Mất(Bại/Kèm) · odds word, before any tap */
  /* REAL TAP on her button (the old ONE-mode face ran a picked tier on this tap): it must only OPEN the card — nothing done, nobody harmed */
  await WW.settle(p,8000);/* a late boot card (Thân phận kiếp này …) never counts as her tap */
  const before=await p.evaluate(()=>({log:S.logSeq||0,suc:S.suc,bac:S.bac,n:curPeople().length}));const L0=await p.evaluate(()=>(S.logs||[]).length);
  const tapped=await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove());/* the Luân hồi roulette of a fresh boot sits on top */const b=[...document.querySelectorAll('#popw button, .pcpop button')].find(x=>x.getClientRects().length&&/^Đối phó nhân chứng|^Xử nhân chứng/.test(x.innerText.trim()));if(!b)return 0;b.scrollIntoView();return 1});
  if(tapped){const bx=await p.evaluateHandle(()=>[...document.querySelectorAll('#popw button, .pcpop button')].find(x=>x.getClientRects().length&&/^Đối phó nhân chứng|^Xử nhân chứng/.test(x.innerText.trim())));try{await bx.asElement().click({timeout:8000})}catch(e){ok(0,`real tap failed: ${String(e.message).split("\n")[0]}`)}await WW.doorCard(p,8000)}
  const after=await p.evaluate(()=>({log:S.logSeq||0,suc:S.suc,bac:S.bac,n:curPeople().length}));if(process.env.DBG)console.log('Q',await p.evaluate(()=>JSON.stringify(Q.map(m=>[m.t,m.pid]))),'LOG',await p.evaluate(()=>JSON.stringify((S.log||[]).slice(-3)).slice(0,600)),await p.evaluate(()=>document.getElementById('modal').innerText.slice(0,300)));
  ok(tapped,"her button tapped (real click)");const newl=await p.evaluate(L0=>(S.logs||[]).slice(0,Math.max(0,(S.logs||[]).length-L0)).map(x=>String(typeof plain==="function"?plain(x):x).replace(/<[^>]+>/g,"")).join(" ‖ "),L0);
  ok(before.suc===after.suc&&before.bac===after.bac&&before.n===after.n&&!/đe dọa|bịt miệng|mua chuộc|thủ tiêu|không còn trên đời/i.test(newl),`the tap did nothing yet (Sức ${before.suc}→${after.suc}, bạc ${before.bac}→${after.bac}, people ${before.n}→${after.n}; new log «${newl.slice(0,160)}»)`);
  await p.evaluate(()=>{let n=0;while(Q.length>1&&!/nhân chứng/.test(String(Q[0].t||Q[0].h||""))&&n++<6)Q.shift();try{showModal()}catch(e){}});await WW.doorCard(p);/* a late boot story card queued before hers is dropped (test boot only) */
  let R=null;for(let tr=0;tr<4;tr++){if(tr){await WW.settle(p,6000);await p.evaluate(()=>{try{doorOpen(curPeople()[__W],"wit")}catch(e){}});await WW.doorCard(p)}
  R=await p.evaluate(()=>{const M=document.getElementById('modal');const L={};const ttl=((M.querySelector('h2,h3,.kt,.ktit')||{}).textContent||"").trim();
   for(const btn of M.querySelectorAll('button')){const t=btn.innerText.replace(/\s+/g," ");const k=/Đe dọa bịt miệng/.test(t)?"nhe":/Mua chuộc nhân chứng/.test(t)?"vua":/Thủ tiêu nhân chứng/.test(t)?"nang":null;if(!k||L[k])continue;
    const rows=[...btn.querySelectorAll('.kr')].map(r=>((r.querySelector('.krl')||{}).textContent||"").trim());L[k]={rows,txt:t}}
   return {L,ttl,hidden:M.hidden,all:M.innerText.replace(/\s+/g," ").slice(0,600)}});if(Object.keys(R.L).length===3)break;/* a late game card painted over hers: clear it, open her card again */}
  ok(!R.hidden,`door card open, title «${R.ttl}»`);ok(!/Xử nhân chứng/.test(R.all),"no «Xử nhân chứng» on the door card");
  for(const k of ["nhe","vua","nang"]){const x=R.L[k];ok(x,`${k}: tier button present`);if(!x)continue;
   ok(x.rows.includes("Tốn"),`${k}: Tốn row (${x.rows.join(" · ")})`);ok(x.rows.includes("Thành")||x.rows.includes("Được"),`${k}: Được/Thành row`);
   ok(x.rows.includes("Bại")||x.rows.includes("Mất")||x.rows.includes("Kèm"),`${k}: Mất (Bại/Kèm) row`);ok(ODDS.test(x.txt),`${k}: odds word before the tap «${(x.txt.match(ODDS)||[""])[0]}»`)}
  if(SH){await p.evaluate(()=>document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove()));await p.screenshot({path:`${SH}/wit-door-${W}.png`})}
 }
 let f=0;for(const [c,m] of out){console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}if(errs.length){console.log('PAGE ERRORS',errs.slice(0,5));f++}
 console.log(`WORD-CLEAR WIT ${W}x${H}${MUT?" (MUTATE="+MUT+")":""}: ${out.length-f}/${out.length}${f?' FAIL':' PASS'}`);await b.close();process.exit(f?1:0)})();
