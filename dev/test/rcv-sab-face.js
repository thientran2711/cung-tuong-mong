/* RCV-SAB-FACE (EV-FACE-RESCAN-3, law 3 «the face = what the tap gives» + law 4 + LUẬT SỬA CẢ NHÓM): two hidden costs, whole family each, forced.
   (A) every act where SHE is the asker of a jrcv receiver-choice ask (rcvAsk / helpAsk with p === S, an NPC receiver): the receiver may pick the 4th answer
       «đem chuyện đi kể» (jrcv rcvSabO) → her Danh − BAL.rcv.help.danh. Discovery: every option of topicOpts(v) and every ACT[k] is tapped once with rcvPick
       forced to «sab»; an option that reached rcvAsk / helpAsk as the asker is a family member → its face must print «Danh -n» with n = the real change.
       + lxBorrowCard (Mượn son phấn). (j10 / j14 faction buttons and j83 «Xin đồng minh» use the same rcvSabAdd: checked by the source grep at the end.)
   (B) «Giao cho người làm» (jsgame PEND.sgpick) of every scheme act: tapped as a sent act with every roll lost → every Đức the tap takes must be in Tốn
       (the jcover deed hook takes cover.duc[tier] from acts with no own Đức; LIVE printed «không tốn bạc» / «Bạc -40» only).
   node dev/test/rcv-sab-face.js [index.html]  → LIVE 269f21d2 must FAIL, the branch PASS. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:{width:755,height:1000}});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof rcvAsk==='function'&&typeof sgJob==='function',null,{timeout:120000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;
  for(let i=0;i<12;i++){try{nlNew()}catch(e){}start();if(!isSrv()&&S.rank>=1&&liveRivals(true).length>=3)break}
  window.quiet=1;const plain=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  const A=[],B=[];
  /* ---- (A) ---- */
  const pk0=rcvPick,ra0=rcvAsk,ha0=helpAsk;let hit=0;
  rcvPick=(t,a,O)=>(O||[]).find(o=>o&&o.id==="sab")||(O||[])[0];
  rcvAsk=function(k,p,t){if(p===S&&t&&t!==S)hit=k;return ra0.apply(this,arguments)};helpAsk=function(p,t){if(p===S&&t&&t!==S)hit="help";return ha0.apply(this,arguments)};
  const tap=(name,face,run)=>{const d0=S.danh;hit=0;try{run()}catch(e){}const d=S.danh-d0;if(hit)A.push({name,k:hit,face:plain(face),d});S.danh=60;S.bac=999;S.suc=80;S.k=99};
  try{
   const L=liveRivals(true).filter(v=>v.alive&&!v.out&&!(typeof sameHouse==="function"&&sameHouse(S,v)));
   for(const v of L.slice(0,5)){
    /* a foe holding oán so «Hòa giải» is offered */try{const x=L.find(y=>y!==v);if(x&&typeof oanAdd==="function")oanAdd(v,x,40)}catch(e){}
    S.danh=60;S.bac=999;S.suc=80;
    let O=[];try{O=topicOpts(v)||[]}catch(e){}
    for(const o of O){if(!o||typeof o.run!=="function")continue;tap(`topic «${o.n}» → ${v.name}`,[o.x||"",o.kem||""].join(" · ")/* EV-FACE-C-FIX: the face = x + the kit Kèm value o.kem */,()=>o.run())}
    for(const k in ACT){const a=ACT[k];let okk=false;try{okk=a.ok(S,v)}catch(e){}if(!okk)continue;let x="";try{x=[a.xw?a.xw(S,v):"",a.x||"",a.kem||""].join(" · ")}catch(e){}
     if(!/đem chuyện đi mách|đi kể/.test(x)&&!["ally","blockf"].includes(k))continue;/* only acts that route to an ask (keeps the harm acts untouched) */
     tap(`ACT ${k} «${a.n}» → ${v.name}`,x,()=>runAct(S,v,k))}
    if(typeof lxBorrowCard==="function"){try{const c=lxBorrowCard(S,v);if(c&&!c.lock)tap(`«${c.n}» → ${v.name}`,[c.x||"",c.kem||""].join(" · "),()=>c.run())}catch(e){}}}
  }finally{rcvPick=pk0;rcvAsk=ra0;helpAsk=ha0}
  /* ---- (B) ---- */
  const v=liveRivals(true).find(x=>x.alive&&!x.out);const r0=window.roll;
  for(const k of Object.keys(SG.K)){if(!ACT[k])continue;let okk=false;try{okk=ACT[k].ok(S,v)}catch(e){}if(!okk)continue;/* an act the target cannot take (no grown son …) does nothing */const d=PEND.sgpick({j:"act",v:v.id,k});if(!d)continue;const o=d.o.find(x=>x.n==="Giao cho người làm");if(!o)continue;
   S.duc=60;S.bac=999;S.confined=0;const f=plain(o.x);const ton=(f.match(/tốn:([^·]*(?:·\s*(?:Bạc|Đức)[^·]*)*)/)||["",""])[1];const dm=ton.match(/Đức\s*[-−](\d+)/);const shown=dm?-dm[1]:0;
   const b0=S.duc;window.roll=()=>false;try{const J=sgJob({j:"act",v:v.id,k});const inv0=(S.inv||[]).slice();fzRun(0,k,()=>sgSendRun(J,()=>runAct(S,v,k,k==="plant"?(S.inv||[]).findIndex(e=>!e.h):undefined)))/* EV-FACE-SVT-FIX: plant runs with a chest item index (RV-D-35 N2) */;if(k==="plant")S.inv=inv0}catch(e){}finally{window.roll=r0}
   B.push({k,ton:ton.trim(),shown,real:S.duc-b0})}
  /* ---- (C) EV-FACE-C-FIX (RV-D-26 F1): the ROW, not only the text. Every family face drawn through the kit: the card rows (kitParse / optLine) put the piece on
     its own Kèm row (.kr-kem); the plaque (kitFaceOf, Tốn · Được · Mất only — KIT §98.20b) puts it under Mất, never Được. ---- */
  const C=[];const rowOf=(html,name)=>{const d=document.createElement("div");d.innerHTML=html;document.body.appendChild(d);let row="absent";
    const w=document.createTreeWalker(d,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/có thể đem chuyện đi kể/.test(n.textContent)){const kr=n.parentElement.closest(".kr");row=kr?(/kr-kem/.test(kr.className)?"Kèm":(kr.querySelector(".krl")||{}).textContent||kr.className):"NO-ROW";break}}
    let pl="";try{const F=kitFaceOf(d);pl=F.duoc.some(x=>/đem chuyện đi kể/.test(x))?"Được":F.mat.some(x=>/đem chuyện đi kể/.test(x))?"Mất":"absent"}catch(e){pl="err"}d.remove();C.push({name,row,pl})};
  {const L=liveRivals(true).filter(v=>v.alive&&!v.out&&!(typeof sameHouse==="function"&&sameHouse(S,v)));
   for(const v of L.slice(0,3)){try{const x=L.find(y=>y!==v);if(x)oanAdd(v,x,40)}catch(e){}let O=[];try{O=topicOpts(v)||[]}catch(e){}
    for(const o of O)if(/Nhờ giúp đỡ|Ghé chơi|Hòa giải|Mượn son phấn/.test(o.n))rowOf(optLine(o),`topic «${o.n}» → ${v.name}`);
    const i=rivals.indexOf(v);
    /* EV-FACE-C-FIX-2 (RV-D-30 F2): the REAL printers, never a text the gate builds itself — j6 rvButtons (drawn by kitFix as renderStage does) and j15 rvGroups
       (pbtn → kitParse); every Kết giao / blockf button of an ok target must carry the piece on the Kèm row; a missing button or piece = FAIL («absent») */
    let h6="",h15="";try{const d=document.createElement("div");d.innerHTML=rvButtons(v,i);kitFix(d);h6=d.innerHTML}catch(e){h6="ERR "+e.message}
    try{h15=rvGroups(v,i).map(g=>[].concat(g[1]).join("")).join("")}catch(e){h15="ERR "+e.message}
    for(const k of ["ally","blockf"]){const a=ACT[k];let okk=false;try{okk=a.ok(S,v)}catch(e){}if(!okk)continue;
     for(const [pn,h,need] of [["j6 rvButtons",h6,k==="ally"&&/data-a="/.test(h6)/* j6 lists ally, not blockf; a person she has not met yet (j61 k61Named) gets no act buttons at all */],["j15 rvGroups",h15,true]]){if(!need)continue;
      const d=document.createElement("div");d.innerHTML=h;const bt=d.querySelector(`button[data-a="${k}"]`);
      if(!bt){C.push({name:`${pn} ACT ${k} → ${v.name}`,row:"absent (no button)",pl:"-"});continue}rowOf(bt.outerHTML,`${pn} ACT ${k} → ${v.name}`)}}}}
  /* ---- (D) EV-FACE-C-FIX (RV-D-26 F2 / F3): every deed act (DEEDW + cover.ownDuc) — the SURE Đức of a tap (forced win = forced lose) must be the Đức in Tốn
     of every printer: actCSee (j6 / j15 / j9 / j25 / jsgame), j70 «… ngay, không đợi thời cơ» + its twin + every «Bày mưu: …» plan card, jdf Dư đồ tile. ---- */
  /* EV-FACE-SVT-FIX (RV-D-35 N2): «Cài đồ vào rương» (plant) runs only with the index of a non-hidden chest item (runAct 4th arg, as every real tap passes it); RA = runAct with it, her chest put back after the tap */
  const RA=(v,k)=>{const inv0=(S.inv||[]).slice();try{return runAct(S,v,k,k==="plant"?(S.inv||[]).findIndex(e=>!e.h):undefined)}finally{if(k==="plant")S.inv=inv0}};
  const D=[],RP=[],TY=[];{const L=liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x));const r0=window.roll,a0=window.aRoll;const dOf=t=>{const m=plain(t).match(/Đức\s*[-−](\d+)/);return m?-m[1]:0};
   for(const k of Object.keys(ACT).filter(k=>DEEDW[k]||covB().ownDuc.includes(k))){const a=ACT[k];let v=null;for(const x of L){S.bac=999;S.suc=90;S.k=99;S.confined=0;let ok=false;try{ok=a.ok(S,x)}catch(e){}if(ok){v=x;break}}if(!v)continue;
    const real={};for(const m of ["win","lose"]){S.duc=60;S.bac=999;S.suc=90;S.k=99;S.confined=0;window.roll=()=>m==="win";window.aRoll=()=>m==="win";try{RA(v,k)}catch(e){}finally{window.roll=r0;window.aRoll=a0}real[m]=S.duc-60}
    if(real.win!==real.lose){D.push({k,n:a.n,printer:"(win-only Đức → THÀNH)",shown:dOf((AOUT[k]||[""])[0]),real:real.win});continue}
    S.bac=999;S.suc=90;const P=[["ACT face (actCSee)",fmt(typeof actCSee==="function"?actCSee(k,a.c):a.c)/* LIVE: the plain a.c every printer used */]];
    try{const d=PEND.j70start({v:v.id,k});for(const o of (d&&d.o)||[]){const t=plain(o.n||"");if(/ngay, không|Bày mưu:/.test(t)){const xp=plain(o.x||"");const tm=xp.match(/tốn:(.*?)(?:·\s*(?:thành|hỏng|kèm|được|bại|mất)\s*:|$)/);const ton=(o.fx?plain(fmt(o.fx)):"")+" "+(o.ton?plain(fmt(o.ton)):"")+" "+(tm?tm[1]:"");/* Tốn = the card's cost (fx, ch70 c) + its display-only ton + its «tốn:» piece */
      if(/Bày mưu:/.test(t)){const pd=typeof covDeedN==="function"?covDeedN("plot"):0;let pick=null;try{const d2=d,i2=d.o.indexOf(o)/* the same card (its routes are rolled per call) */;const dd0=S.dead,cf0=S.confined;S.dead=0;S.confined=0;S.duc=60;S.bac=999;S.suc=90;S.k=99;S.khac=99;Q.length=0;Q.push({act:1,t:"x",opts:d2.o});const z=typeof j70==="function"?j70():null,pl0=z?z.pl:null;if(z)z.pl=pl0.filter(q=>q.a!=="me")/* her own plan cap (canNew70) free for this pick; put back after */;const b1=S.duc;window.roll=()=>false;try{chooseM(i2)}finally{window.roll=r0;Q.length=0;if(z)z.pl=pl0;S.dead=dd0;S.confined=cf0}pick=S.duc-b1}catch(e){}
       D.push({k,n:a.n,printer:`j70 «${t.slice(0,40)}» PICK (plot deed only)`,shown:pd,real:pick});D.push({k,n:a.n,printer:`j70 «${t.slice(0,40)}»`,shown:dOf(ton),real:real.win+pd,raw:1})}else P.push([`j70 «${t.slice(0,40)}»`,ton])}}}catch(e){}
    /* EV-FACE-C-FIX-2 (RV-D-30 F1): the jtamco road card (PEND.roadpick) is the paying face of every PRICED deed act (a.__c0): each of its 3 roads' Tốn
       must carry the sure Đức, and each road's REAL tap (runAct with her road ECON_HER, as econRoadGo sets it; win = lose) must take exactly that */
    if(a.__c0&&PEND.roadpick){let d=null;S.bac=999;S.tamco=99;try{d=PEND.roadpick({v:v.id,k})}catch(e){}
     for(const o of ((d&&d.o)||[]).filter(o=>o.n!=="Thôi")){const road=/Hao tâm cơ/.test(o.n)?"tc":/Thuê người/.test(o.n)?"hire":"";const rr={};
      for(const m of ["win","lose"]){S.duc=60;S.bac=999;S.suc=90;S.k=99;S.tamco=99;S.confined=0;window.roll=()=>m==="win";window.aRoll=()=>m==="win";
       try{window.ECON_HER={k,t:v.id,road,fz:null,c:econRoadCost(k,S,v)};RA(v,k)}catch(e){}finally{window.ECON_HER=null;window.roll=r0;window.aRoll=a0}rr[m]=S.duc-60}
      RP.push({k,road:o.n,ton:o.ton?plain(fmt(o.ton)):"",shown:o.ton&&o.ton.duc||0,win:rr.win,lose:rr.lose})}}
    if(k==="tyrob"||k==="tyrobl")TY.push({k,win:real.win,lose:real.lose,bal:BAL.ty.act.duc});
    for(const [pn,t] of P)D.push({k,n:a.n,printer:pn,shown:dOf(t),real:real.win})}}
  return {A,B,C,D,RP,TY}});
 const seen=new Set(R.A.map(x=>x.k));
 for(const x of R.A){if(!x.d){ok(true,`A ${x.name} [${x.k}]: no Danh change (receiver had no «kể» answer)`);continue}
  const m=x.face.match(/Danh\s*[-−](\d+)/g)||[];const has=m.some(s=>+s.replace(/\D/g,"")===-x.d);ok(has,`A ${x.name} [${x.k}]: real Danh ${x.d} · face ${has?"names it":"MISSING"} · «${x.face.slice(0,140)}»`)}
 ok(R.A.length>=3,`A family members reached: ${R.A.length} (${[...seen].join(", ")})`);
 for(const x of R.B)ok(x.shown===x.real,`B «Giao cho người làm» ${x.k}: Tốn «${x.ton}» Đức ${x.shown} · real Đức ${x.real}`);
 ok(R.B.length>=6,`B scheme acts checked: ${R.B.length}`);
 for(const x of R.C)ok(x.row==="Kèm"&&x.pl!=="Được",`C ${x.name}: card row «${x.row}» · plaque «${x.pl}»`);
 ok(R.C.length>=4,`C family faces checked: ${R.C.length}`);
 for(const pn of ["j6 rvButtons","j15 rvGroups"])ok(R.C.some(x=>x.name.startsWith(pn)),`C real printer ${pn} read: ${R.C.filter(x=>x.name.startsWith(pn)).length} faces`);
 for(const x of R.D){if(x.k==="tat"&&x.shown!==x.real){console.log(`INFO D tat «${x.n}» ${x.printer}: face Đức ${x.shown} · real ${x.real} — KNOWN OPEN, not this unit: Tát's Đức = BAL.slap.duc[tier picked in the slap game], face «Đức ngươi giảm theo độ nặng» (EV-FACE-C-FIX «tier faces of Tát» → next unit); reached in some seeds only`);continue}
  ok(x.shown===x.real,`D ${x.k} «${x.n}» ${x.printer}: face Đức ${x.shown} · real sure Đức ${x.real}`)}
 ok(R.D.length>=20,`D deed faces checked: ${R.D.length}`);
 for(const x of R.RP)ok(x.win===x.lose&&x.shown===x.win,`D roadpick ${x.k} «${x.road}»: Tốn «${x.ton}» Đức ${x.shown} · real tap Đức win ${x.win} / lose ${x.lose}`);
 {const ks=[...new Set(R.RP.map(x=>x.k))];ok(R.RP.length>=9&&ks.length>=3,`D roadpick rows: ${R.RP.length} (${ks.join(", ")})`)}
 for(const x of R.TY)ok(x.win===x.bal&&x.lose===x.bal,`D ${x.k} real Đức = BAL.ty.act.duc ${x.bal}: win ${x.win} / lose ${x.lose}`);
 ok(R.TY.some(x=>x.k==="tyrob"),`D tyrob reached for the BAL.ty.act.duc check (${R.TY.map(x=>x.k).join(", ")||"none"})`);
 /* the button / card surfaces not tapped above use the same helper (source check, branch only) */
 const src=f=>{try{return fs.readFileSync(path.join(ROOT,'dev/build',f),'utf8')}catch(e){return""}};
 for(const [f,n] of [["j10.js",3],["j14.js",1],["j83.js",1],["jration.js",1],["jshelf.js",1],["jtwoway.js",1],["j9.js",1],["j8.js",1],["jecon.js",1]])ok((src(f).match(/rcvSab(Add|Kem)\(/g)||[]).length>=n,`source ${f}: rcvSabAdd / rcvSabKem ×${n}`);/* EV-FACE-C-FIX: option cards carry it as o.kem (rcvSabKem) */
 ok(!perr.length,`page errors ${perr.length}${perr.length?": "+perr.slice(0,3).join(" | "):""}`);
 console.log(fail?`RESULT FAIL ${fail}`:'RESULT PASS');await b.close();srv.close();process.exit(fail?1:0)})();
