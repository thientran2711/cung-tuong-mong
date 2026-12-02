/* WORD-CLEAR (MAIN 210, owner 30/11 ~02:25Z «Xử nhân chứng … phải để tên cho rõ như là thủ tiêu nhân chứng và hiện thông tin»): the witness door
   on a person card is named for the deed and its person («Đối phó nhân chứng <tên>»), and the OPENED door shows each tier
   «Đe dọa bịt miệng» · «Mua chuộc nhân chứng» · «Thủ tiêu nhân chứng» with Tốn + Thành (Được) + Bại/Kèm (Mất) + an odds word BEFORE any tap.
   Reads the DOM of the real person pop-up and the real door card. Only covSaw is stubbed (she has a witness).
   usage: node dev/test/word-clear-wit.js [index.html] [WxH] [shotdir]   MUTATE=oldname | onemode (the old unlisted ONE-mode door) | noface (the old «2 khắc» face) | noname (door without the witness name) → must FAIL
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
 /* WORD-CLEAR-2 (RV-215 flake): a boot card can arrive late («Thân phận kiếp này», a story card) and sit over the pop-up — clear the boot queue
    until it stays empty for 2 s (one stable answer for a reviewer) */
 for(let quietN=0,k=0;k<40&&quietN<4;k++){const n=await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hidden||!Q.length)return 0;const B=[...M.querySelectorAll('button')].filter(b=>/Nhận thân phận|Vào cung ngay|Tiếp|Đóng|Thôi|Được/.test(b.textContent));if(B[0]){B[0].click();return 1}return 2});quietN=n?0:quietN+1;await sleep(500)}
 await WW.settle(p);
 who=await p.evaluate(([MUT,AWAY])=>{try{Q.length=0;document.getElementById('modal').hidden=true;/* D-WCW-36: the stub keeps the REAL guard of covSaw (jcover: no ledger identity / the Emperor / Thái hậu → never a witness), so the test never picks a
   role-only NPC (e.g. «Quản sự Tân Giả khố», covWitId null) that the game can never make a witness — that pick showed «người ấy» and no door (2 in 7 Fold runs) */
  const sawOk=id=>!!(id&&id!=="emp"&&id!=="th"&&chWitP(id));covSaw=(a,id)=>sawOk(id)?["x"]:[];
  /* D-WCW-36: a fresh buổi (the boot can spend her khắc: «hết khắc buổi này» greyed the door, 1 in 10 Fold runs) — state only, no check changed */used=0;
  if(MUT==="oldname"){const r=DOOR.byK("wit");if(r)r.n="Xử nhân chứng"}if(MUT==="onemode")delete ONE.M.wit;if(MUT==="noface")ONE.face=()=>null;if(MUT==="noname")covWitName=()=>{};/* D-WCW-36 mutation: the door without the witness name → the line-36 check must FAIL */
  let PL=[];try{PL=(places()||[]).map(x=>x.k)}catch(e){}for(const pl of (AWAY?[]:["home"]).concat(PL)){try{goTo(pl)}catch(e){continue}render();const P=curPeople()||[];
   for(let i=0;i<P.length;i++){let c=null;try{c=PEND.door({i,k:"wit"})}catch(e){}if(c&&c.o&&c.o.filter(o=>o.go).length===3){window.__W=i;popIdx=i;popMsg="";renderStage();return {pl,kind:P[i].kind,name:covWho(covPerson(covWitId(P[i]))),real:String(P[i].name||""),named:typeof k61Named!=="function"||(()=>{const w=covPerson(covWitId(P[i]));/* D-WCW-36: the name mask of the WITNESS herself (another palace's cung nữ has no .ref; the screen masks her to «cung nữ» until she learns the name) */return w&&w!==S?k61Named(w):(!P[i].ref||k61Named(P[i].ref))})()}}}}}catch(e){console.error(e)}return null},[MUT,process.env.AWAY==="1"])}
 const out=[];const ok=(c,m)=>out.push([!!c,m]);
 {const bad=await p.evaluate(()=>DOOR.T.filter(r=>typeof r.tier==="function"&&ONE.mode(r.k)==="one").map(r=>r.k+" "+r.n));ok(!bad.length,`family: no tiered door in ONE mode (${bad.join(", ")||"none"})`)}
 {const K=await p.evaluate(()=>({cat:kitActCat("Đối phó nhân chứng Bán Hạ"),art:JSON.stringify(kitActArt("Định tội theo chứng cứ")),art0:JSON.stringify(kitActArt("Xử tội")),
   lab:[...new Set(Object.values({a:typeof ACT==="object"?Object.values(ACT).map(x=>x&&x.n):[]}).flat())].filter(n=>/^(Xử tội|Ra tay)/.test(n||""))}));
  ok(K.cat==="muu-ke",`witness door in the «Mưu kế» group (${K.cat})`);ok(K.art===K.art0,"«Định tội theo chứng cứ» keeps the «Xử tội» picture");ok(!K.lab.length,`no ACT named «Xử tội / Ra tay…» (${K.lab.join(", ")})`)}
 ok(who,`a witness (${JSON.stringify(who)})`);
 if(who){await WW.settle(p,6000);await p.evaluate(()=>{if(Q.length&&!/nhân chứng/.test(String(Q[0].t||""))){Q.length=0;const M=document.getElementById('modal');if(M)M.hidden=true;popIdx=window.__W;popMsg="";renderStage()}});
  /* D-WCW-36: a late boot card settled above can move her (a place card): the picked witness is found again at the picked place (same person, same checks) */
  await p.evaluate(w=>{try{if(S.place!==w.pl){goTo(w.pl);render()}const i=(curPeople()||[]).findIndex(x=>String(x&&x.name||"")===w.real);if(i>=0&&i!==window.__W)window.__W=i;if(popIdx!==window.__W){popIdx=window.__W;popMsg="";renderStage()}}catch(e){}},who);
  /* 1. the person pop-up: the door button names the deed + the person */
  await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove());Q.length=0;const M=document.getElementById('modal');if(M)M.hidden=true;used=0;/* D-WCW-36: still a fresh buổi when the face is read */renderStage()});for(let ti=0;ti<5;ti++){const hit=await p.evaluate(ti=>{/* D-WCW-36: a late card («Có khách tới thăm», a boot card) that is not hers is closed before each look, never counted */{const M=document.getElementById('modal');if(M&&!M.hidden&&!/nhân chứng/.test(M.innerText)){Q.length=0;M.hidden=true}}const vis=[...document.querySelectorAll('#popw button, .pcpop button')].filter(b=>b.getClientRects().length&&/nhân chứng/.test(b.innerText));if(vis.length)return 1;const T=[...document.querySelectorAll('#popw .ktab, #popw [role=tab], .pcpop .ktab, .pcpop [role=tab]')];if(!T.length){const B=[...document.querySelectorAll('#popw button, .pcpop button')].filter(b=>/\d+\/\d+$/.test(b.innerText.trim()));if(B[ti])B[ti].click();return 0}if(T[ti])T[ti].click();return 0},ti);if(hit)break;await sleep(500)}if(SH)await p.screenshot({path:`${SH}/wit-pop-${W}.png`});
  /* WORD-CLEAR-2: read the door button AFTER the tab switch (iPad: the «Mưu kế» tab is not open first), its title only (before the ⓘ / its rows) */
  const pop=await p.evaluate(()=>[...document.querySelectorAll('#popw button, .pcpop button')].map(b=>({t:b.innerText.replace(/\s+/g," ").trim(),title:(((b.querySelector('h4,.kan,.kname,b')||{}).textContent)||b.innerText.split(/ⓘ|\n/)[0]).replace(/\s+/g," ").trim()})));
  const dbo=pop.find(o=>/^(Đối phó nhân chứng|Xử nhân chứng)/.test(o.t))||{t:"",title:""};const db=dbo.t.split(/ ⓘ| TỐN /)[0];
  ok(/^Đối phó nhân chứng/.test(db)&&(who.named?db.includes(who.name.split(" ").pop()):!db.includes(who.real)),`person card door «${db}» names the deed and ${who.name}`);
  ok(!pop.some(o=>/^Xử nhân chứng/.test(o.t)),"no «Xử nhân chứng» left on the card");
  /* RV-215 item 1 (law 3, MAIN 211 ruling): the FACE shows every tier's real price, gain and loss before the tap — Tốn one item per tier with the exact
     cost (2 khắc, Sức 10 · Bạc <n> khi thành), Ghi chú one whole item per tier «… : được …; mất …; hỏng thì …»; no Được row holding a cost */
  const F=await p.evaluate(()=>{const b=[...document.querySelectorAll('#popw button, .pcpop button')].find(x=>x.getClientRects().length&&/^Đối phó nhân chứng/.test(x.innerText.trim()));if(!b)return null;
   const R={};b.querySelectorAll('.kr').forEach(r=>{const l=((r.querySelector('.krl')||{}).textContent||"").trim();R[l]=[...(r.querySelector('.krv')||r).children].filter(e=>!e.classList.contains('ksep')).map(e=>e.textContent.replace(/\s+/g," ").trim())});
   /* D-WCW (MAIN 221 19:55Z): the SURE Đức of nhẹ (wthreat) / nặng (wkill) is paid before the roll → read from the game's own BAL reader (covDeedSee, law 4) */
   return {R,bac:covWitBac(S,covWitId(curPeople()[window.__W])),suc:covB().wit.nhe.suc,dN:Math.abs(covDeedSee("wthreat")),dK:Math.abs(covDeedSee("wkill")),k:talkK(talkOpts(curPeople()[window.__W]).find(d=>d&&d.door==="wit").m[0])}});
  ok(F,"face of the witness door read from the pop-up");
  if(F){const T=F.R["Tốn"]||[],N=F.R["Ghi chú"]||[];
   ok(F.dN>0&&T.some(x=>x===`Nhẹ Đe dọa bịt miệng: ${F.k} khắc, Sức ${F.suc}, Đức ${F.dN}`),`face Tốn nhẹ exact, sure Đức ${F.dN} in Tốn «${T[0]||""}»`);
   ok(T.some(x=>x===`Vừa Mua chuộc nhân chứng: ${F.k} khắc, Bạc ${F.bac} khi thành`),`face Tốn vừa exact «${T[1]||""}»`);
   ok(F.dK>0&&T.some(x=>x===`Nặng Thủ tiêu nhân chứng: ${F.k} khắc, Đức ${F.dK}`),`face Tốn nặng exact, sure Đức ${F.dK} in Tốn «${T[2]||""}»`);
   for(const [t,n] of [["Nhẹ","Đe dọa bịt miệng"],["Vừa","Mua chuộc nhân chứng"],["Nặng","Thủ tiêu nhân chứng"]]){const it=N.find(x=>x.startsWith(`${t} ${n}`))||"";
    /* D-WCW (MAIN 221): vừa (wbribe) = an OUTCOME loss → Ghi chú «mất … Đức»; nhẹ / nặng = a SURE loss → in Tốn only, never repeated as «mất … Đức» here */
    const odd=/\((Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)\)/.test(it);
    if(t==="Vừa")ok(/: được .+; mất .*Đức .+; hỏng thì .+/.test(it)&&odd,`face Ghi chú ${t}: one whole item with odds, được, mất (Đức), hỏng thì «${it.slice(0,140)}»`);
    else ok(/: được .+; hỏng thì .+/.test(it)&&!/mất[^;]*Đức/.test(it)&&odd,`face Ghi chú ${t}: one whole item with odds, được, hỏng thì; the sure Đức not repeated as «mất» «${it.slice(0,140)}»`)}
   ok(N.some(x=>/^Nặng Thủ tiêu nhân chứng.*hỏng thì Danh/.test(x)),"face: nặng failure names its Danh loss");
   ok(!F.R["Được"]||!F.R["Được"].some(x=>/bạc|Bạc|−|Sức/.test(x)),`no cost listed under Được (${(F.R["Được"]||[]).join(" | ")})`)}

  /* 2. the opened door: three tiers, each with Tốn · Được(Thành) · Mất(Bại/Kèm) · odds word, before any tap */
  /* REAL TAP on her button (the old ONE-mode face ran a picked tier on this tap): it must only OPEN the card — nothing done, nobody harmed */
  await p.evaluate(()=>{Q.length=0;const M=document.getElementById('modal');if(M)M.hidden=true});await WW.settle(p,8000);await p.evaluate(()=>{if(used){used=0;renderStage()}});/* D-WCW-36: a late boot card can spend khắc — the tap is on a fresh buổi *//* a late boot card (Thân phận kiếp này …) never counts as her tap */
  const before=await p.evaluate(()=>({log:(S.logs||[]).slice(0,8).map(x=>String(x).replace(/<[^>]+>/g,'')).filter(x=>/Đe dọa|Mua chuộc|Thủ tiêu|nhân chứng/.test(x)).length,suc:S.suc,bac:S.bac,n:curPeople().length}));
  const tapped=await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove());/* the Luân hồi roulette of a fresh boot sits on top */const b=[...document.querySelectorAll('#popw button, .pcpop button')].find(x=>x.getClientRects().length&&/^Đối phó nhân chứng|^Xử nhân chứng/.test(x.innerText.trim()));if(!b)return 0;b.scrollIntoView();return 1});
  if(tapped){const bx=await p.evaluateHandle(()=>[...document.querySelectorAll('#popw button, .pcpop button')].find(x=>x.getClientRects().length&&/^Đối phó nhân chứng|^Xử nhân chứng/.test(x.innerText.trim())));try{await bx.asElement().click({timeout:8000})}catch(e){ok(0,`real tap failed: ${String(e.message).split("\n")[0]}`)}await WW.doorCard(p,8000)}
  const after=await p.evaluate(()=>({log:(S.logs||[]).slice(0,8).map(x=>String(x).replace(/<[^>]+>/g,'')).filter(x=>/Đe dọa|Mua chuộc|Thủ tiêu|nhân chứng/.test(x)).length,suc:S.suc,bac:S.bac,n:curPeople().length}));if(process.env.DBG)console.log('Q',await p.evaluate(()=>JSON.stringify(Q.map(m=>[m.t,m.pid]))),'LOG',await p.evaluate(()=>JSON.stringify((S.log||[]).slice(-3)).slice(0,600)),await p.evaluate(()=>document.getElementById('modal').innerText.slice(0,300)));
  ok(tapped,"her button tapped (real click)");ok(JSON.stringify(before)===JSON.stringify(after),`the tap did nothing yet (Sức ${before.suc}→${after.suc}, bạc ${before.bac}→${after.bac}, people ${before.n}→${after.n}, deed log lines ${before.log}→${after.log}; another game log line in the same 2 s does not count)`);
  await p.evaluate(()=>{let n=0;while(Q.length>1&&!/nhân chứng/.test(String(Q[0].t||Q[0].h||""))&&n++<6)Q.shift();try{showModal()}catch(e){}});await WW.doorCard(p);/* a late boot story card queued before hers is dropped (test boot only) */
  const R=await p.evaluate(()=>{const M=document.getElementById('modal');const L={};const ttl=((M.querySelector('h2,h3,.kt,.ktit')||{}).textContent||"").trim();
   for(const btn of M.querySelectorAll('button')){const t=btn.innerText.replace(/\s+/g," ");const k=/Đe dọa bịt miệng/.test(t)?"nhe":/Mua chuộc nhân chứng/.test(t)?"vua":/Thủ tiêu nhân chứng/.test(t)?"nang":null;if(!k||L[k])continue;
    const rows=[...btn.querySelectorAll('.kr')].map(r=>((r.querySelector('.krl')||{}).textContent||"").trim());L[k]={rows,txt:t}}
   return {L,ttl,hidden:M.hidden,all:M.innerText.replace(/\s+/g," ").slice(0,600)}});
  ok(!R.hidden,`door card open, title «${R.ttl}»`);ok(!/Xử nhân chứng/.test(R.all),"no «Xử nhân chứng» on the door card");
  for(const k of ["nhe","vua","nang"]){const x=R.L[k];ok(x,`${k}: tier button present`);if(!x)continue;
   ok(x.rows.includes("Tốn"),`${k}: Tốn row (${x.rows.join(" · ")})`);ok(x.rows.includes("Thành")||x.rows.includes("Được"),`${k}: Được/Thành row`);
   ok(x.rows.includes("Bại")||x.rows.includes("Mất")||x.rows.includes("Kèm"),`${k}: Mất (Bại/Kèm) row`);ok(ODDS.test(x.txt),`${k}: odds word before the tap «${(x.txt.match(ODDS)||[""])[0]}»`)}
  if(SH){await p.evaluate(()=>document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove()));await p.screenshot({path:`${SH}/wit-door-${W}.png`})}
 }
 let f=0;for(const [c,m] of out){console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}if(errs.length){console.log('PAGE ERRORS',errs.slice(0,5));f++}
 console.log(`WORD-CLEAR WIT ${W}x${H}${MUT?" (MUTATE="+MUT+")":""}: ${out.length-f}/${out.length}${f?' FAIL':' PASS'}`);await b.close();process.exit(f?1:0)})();
