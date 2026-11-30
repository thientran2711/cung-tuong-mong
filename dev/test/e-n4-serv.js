/* E-N4-SERV test (Foreman E c4 seat; laws 2 / 3, owner 30/11 ~01:34Z / ~02:40Z): ONE matter = ONE flat set Nhẹ · Vừa · Nặng, merged ways = the tier's variants.
   A. Phận sự «Hầu việc»: a TIER card ≤3 rows in nhẹ→nặng order; «Theo hầu chủ» is NOT inside it (its own card); a row tap runs a way OF THAT TIER and
      the result line (Nhật ký / ONE.last) names it.
   B. Lãnh cung: ONE door «Ra khỏi lãnh cung» (no «Xin ân xá» / «Kêu oan» doors), a TIER card; nhẹ ∈ {Cầu xin, Nhờ <con> cầu xin}; the letter door untouched.
   C. «Thêm người hầu»: ONE button on the Cung nhân card + the house panel (no data-hire="maid|eunuch" left there); hireCard("any") = ONE candidate card with
      both kinds named; taking one adds exactly one servant of that kind and takes the card's bạc; full seats → the button says why.
   D. old save: a save written before the change (ser()) loads and renders; 0 page errors. Shots (Fold 755x1000 + iPad 1180x820) → $SHOTS (not git).
   usage: node dev/test/e-n4-serv.js [index.html]  (default dev/index.html — python3 dev/build/assemble.py first) → exit 1 on any failure */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');
const URL='file://'+path.resolve(process.argv[2]||path.join(ROOT,'dev/index.html'));const SHOTS=process.env.SHOTS||'';
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
let fails=0;const ok=(c,m,x)=>{if(!c){fails++;console.log('FAIL',m,x===undefined?'':JSON.stringify(x).slice(0,900))}else console.log('ok  ',m)};
const VP={fold:{width:755,height:1000},ipad:{width:1180,height:820}};
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const [dev,vp] of Object.entries(VP)){
 const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:true,isMobile:dev==='fold',reducedMotion:'reduce',serviceWorkers:'block'});
 const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2500);await p.evaluate(LIB);
 await p.evaluate(()=>{window.N4={T:h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),
  doors(){const out=[];for(const sf of AA.surfaces().filter(x=>x.id==="act")){try{AA.show(sf)}catch(e){continue}for(const d of DOOR.deckDoors())out.push(d)}return out},
  open(n){const d=this.doors().find(x=>x.n===n);if(!d)return{miss:1};const bt=[...document.querySelectorAll('#panel button[data-ddoor]')].find(x=>x.dataset.ddoor===n);Q.length=0;bt.click();
   const q=Q[Q.length-1];return{d,face:this.T(bt.textContent),q:q?{t:q.t,rows:(q.opts||[]).map(o=>this.T(o.n)+" | "+this.T(o.x||""))}:null}},
  tap(n,ti){const d=this.doors().find(x=>x.n===n);const bt=[...document.querySelectorAll('#panel button[data-ddoor]')].find(x=>x.dataset.ddoor===n);Q.length=0;bt.click();const q=Q[Q.length-1];
   const o=q&&(q.opts||[]).find(x=>this.T(x.n).includes("· "+ti)||this.T(x.n).startsWith(ti));if(!o||!o.go||o.off)return{none:1,rows:q&&(q.opts||[]).map(x=>this.T(x.n))};ONE.last=null;Q.length=0;o.go();return{last:ONE.last}}}});
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 /* ---- A. Phận sự ---- */
 const A=await p.evaluate(()=>{try{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;AA.reseed(11);let g=false;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(isSrv()){g=true;break}}if(!g)return{err:"no srv start"};AA.hide();
  BAL.errand.offer=100;const st=()=>{S.srv.err=null;S.srv.once={};S.buoi=0;used=0;S.suc=90;S.bac=400;S.tin=99;Q.length=0;deal();render()};st();
  const all=N4.doors().map(d=>({n:d.n,ways:d.ways}));const o=N4.open("Hầu việc");const out={all,o};out.taps={};
  for(const ti of ["nhẹ","vừa","nặng"]){st();const r=N4.tap("Hầu việc",ti);let c=null;try{c=r.last&&ONE.tierOf(DOOR.D.find(x=>x.k==="d_srv0"),{n:r.last.n,id:""})}catch(e){}out.taps[ti]={r,c}}
  st();out.plain=deck.filter(a=>a&&a.n==="Theo hầu chủ").length;out.plainDoor=N4.doors().some(d=>d.ways.includes("Theo hầu chủ"));/* RV-E2-5: «Việc chủ sai» (offer forced) = its own deck button, not inside «Hầu việc» */st();out.errIn=N4.doors().some(d=>d.ways.includes("Việc chủ sai"));out.errOwn=deck.some(a=>a&&a.n==="Việc chủ sai");out.errBtn=[...document.querySelectorAll('#panel button')].some(b=>!b.dataset.ddoor&&/Việc chủ sai/.test(b.textContent));return out}catch(e){return{err:e.message+" "+(e.stack||"").slice(0,300)}}});
 console.log(dev,'A',JSON.stringify(A).slice(0,1500));
 ok(!A.err,dev+' A srv start',A.err);
 if(!A.err){const hv=(A.all||[]).find(d=>d.n==="Hầu việc");ok(hv&&!hv.ways.includes("Theo hầu chủ"),dev+' A «Hầu việc» has no «Theo hầu chủ»',hv);ok(!A.errIn&&(!A.errOwn||A.errBtn),dev+' A «Việc chủ sai» is its own button, not in «Hầu việc» (RV-E2-5)',{errIn:A.errIn,errOwn:A.errOwn,errBtn:A.errBtn});
  ok(A.o.q&&A.o.q.rows.filter(r=>!/^Thôi/.test(r)).length<=3,dev+' A tier card ≤3 rows',A.o.q);
  const ord=(A.o.q?A.o.q.rows:[]).map(r=>/· (nhẹ|vừa|nặng)/.exec(r)).filter(Boolean).map(m=>["nhẹ","vừa","nặng"].indexOf(m[1]));ok(ord.length>=2&&ord.every((x,i)=>!i||x>ord[i-1]),dev+' A tiers distinct, nhẹ→nặng',A.o.q);
  for(const ti of ["nhẹ","vừa"]){const t=A.taps[ti];ok(t&&t.r&&t.r.last&&t.c===ti,dev+' A tap '+ti+' runs a way of that tier, named',t)}
  if(SHOTS){await p.evaluate(()=>{AA.show(AA.surfaces().find(x=>x.id==="act"));const bt=[...document.querySelectorAll('#panel button[data-ddoor]')].find(x=>x.dataset.ddoor==="Hầu việc");if(bt)bt.scrollIntoView({block:"center"})});await sleep(400);await p.screenshot({path:SHOTS+'/'+dev+'-srv-deck.png'});
   await p.evaluate(()=>{const bt=[...document.querySelectorAll('#panel button[data-ddoor]')].find(x=>x.dataset.ddoor==="Hầu việc");Q.length=0;if(bt)bt.click()});await sleep(600);await p.screenshot({path:SHOTS+'/'+dev+'-srv-tier.png'});await p.evaluate(()=>{Q.length=0;try{render()}catch(e){}})}}
 /* ---- B. Lãnh cung ---- */
 const B=await p.evaluate(()=>{try{const S0=t=>{AA.scen('cao');AA.reseed(7+t);S.out=1;S.dad=99;S.bac=500;S.suc=90;S.an=60;S.framedBy=null;Q.length=0;used=0;S.buoi=0;deal();render();render()};
  let o=null,t=0;for(;t<40;t++){S0(t);const D=N4.doors();if(D.some(d=>d.n==="Ra khỏi lãnh cung"))break}
  const D=N4.doors().map(d=>({n:d.n,ways:d.ways}));ONE.last=null;o=N4.open("Ra khỏi lãnh cung");const last0=ONE.last;let tn=(S0(t),ONE.last=null,N4.tap("Ra khỏi lãnh cung","nhẹ"));if(tn&&tn.none&&ONE.last)tn={last:ONE.last,one:1};/* world re-roll left one tier: the door tap itself ran the plea */if(tn&&tn.none&&last0){/* RV-E2-5: one tier only (no kêu oan letter) = mode ONE, the door tap itself runs the best plea */tn={last:last0,one:1}}
  const save=ser();return{t,D,o,tn,save,last0}}catch(e){return{err:e.message+" "+(e.stack||"").slice(0,300)}}});
 console.log(dev,'B',JSON.stringify(Object.assign({},B,{save:B.save?B.save.length:0})).slice(0,1500));
 ok(!B.err,dev+' B cold start',B.err);
 if(!B.err){const N=(B.D||[]).map(d=>d.n);ok(N.includes("Ra khỏi lãnh cung")&&!N.includes("Xin ân xá")&&!N.includes("Kêu oan"),dev+' B one door «Ra khỏi lãnh cung», old doors gone',N);
  ok(B.last0&&/^(Cầu xin|Nhờ .+ cầu xin|Gửi bài thơ cũ|Nhờ người bên ngoài)$/.test(B.last0.n)||B.o.q&&B.o.q.rows.filter(r=>!/^Thôi/.test(r)).length<=2&&B.o.q.rows.filter(r=>!/^Thôi/.test(r)).length>=1,dev+' B tier card 1–2 rows (RV-E2-5: the 4 pleas = one nhẹ row, nặng = kêu oan)',B.o.q);
  ok(B.tn&&B.tn.last&&/^(Cầu xin|Nhờ .+ cầu xin|Gửi bài thơ cũ|Nhờ người bên ngoài)$/.test(B.tn.last.n),dev+' B nhẹ runs a plea way, named',B.tn);
  if(SHOTS){await p.evaluate(()=>{AA.scen('cao');AA.reseed(7);S.out=1;S.dad=99;S.bac=500;S.suc=90;S.an=60;Q.length=0;used=0;S.buoi=0;deal();render();AA.show(AA.surfaces().find(x=>x.id==="act"));const bt=[...document.querySelectorAll('#panel button[data-ddoor]')].find(x=>x.dataset.ddoor==="Ra khỏi lãnh cung");if(bt)bt.scrollIntoView({block:"center"})});await sleep(400);await p.screenshot({path:SHOTS+'/'+dev+'-cold-deck.png'});
   await p.evaluate(()=>{const bt=[...document.querySelectorAll('#panel button[data-ddoor]')].find(x=>x.dataset.ddoor==="Ra khỏi lãnh cung");Q.length=0;if(bt)bt.click()});await sleep(600);await p.screenshot({path:SHOTS+'/'+dev+'-cold-tier.png'});await p.evaluate(()=>{Q.length=0;try{render()}catch(e){}})}}
 /* ---- C. Thêm người hầu ---- */
 const C=await p.evaluate(()=>{try{AA.scen('cao');S.bac=500;S.rank=Math.max(S.rank,3);S.staff=S.staff.filter(s=>s.role!=="eunuch").slice(0,1);Q.length=0;
  if(typeof refillPool==="function")refillPool();const P=npool();if(!P.maid.length)P.maid.push(mkServ("maid"));if(!P.eunuch.length)P.eunuch.push(mkServ("eunuch"));
  /* the Cung nhân buttons live on the maid's pop-up (jamove ACT-MOVE: staffTabHTML pbtns → the person's plaques) */
  S.staff=S.staff.filter(s=>s.role!=="eunuch").slice(0,1);render();let PP=curPeople(),mi=PP.findIndex(x=>x.kind==="maid");const TO=mi<0?[]:talkOpts(PP[mi]);
  const names=TO.map(a=>N4.T(a.n));const one=names.filter(n=>n==="Thêm người hầu").length,old=names.filter(n=>/^Thêm (cung nữ|thái giám)$/.test(n)).length;const h=names.join(" | ");
  const ta=TO.find(a=>N4.T(a.n)==="Thêm người hầu");let tapQ=null;if(ta&&!ta.lock&&(ta.open||ta.go)){Q.length=0;try{(ta.open||ta.go)()}catch(e){tapQ="err "+e.message}const q=Q[Q.length-1];tapQ=tapQ||(q?q.t:"none")}else tapQ=ta?"locked: "+N4.T(ta.t||""):"absent";Q.length=0;
  const house=typeof houseHTML==="function"?houseHTML():"";const kinds=hireKinds(),why=hireWhy();
  hireCard("any");const q=Q[Q.length-1];const rows=(q&&q.opts||[]).map(o=>N4.T(o.n)+" | "+N4.T(o.x));const eu=(q.opts||[]).find(o=>/^thái giám ·/.test(N4.T(o.x)));
  const n0=S.staff.filter(s=>s.role==="eunuch").length,b0=S.bac;if(eu){ap(S,eu.fx);eu.go()}const n1=S.staff.filter(s=>s.role==="eunuch").length;Q.length=0;
  const c=capOf(S);S.staff=[];for(let i=0;i<c[0];i++)S.staff.push(mkServ("maid"));for(let i=0;i<c[1];i++)S.staff.push(mkServ("eunuch"));const whyFull=hireWhy();
  return{one,old,kinds,why,rows,n0,n1,paid:b0-S.bac,whyFull,hasLabel:/Thêm người hầu/.test(h),tapQ,names,fx:-BAL.house.hireBac}}catch(e){return{err:e.message+" "+(e.stack||"").slice(0,300)}}});
 console.log(dev,'C',JSON.stringify(C).slice(0,1200));
 ok(!C.err,dev+' C hire',C.err);
 if(!C.err){ok(C.one===1&&C.old===0&&C.hasLabel,dev+' C ONE «Thêm người hầu» on the maid pop-up (no per-kind twins)',C);
  ok(C.tapQ==="Nội vụ phủ đưa người",dev+' C pop-up tap opens the ONE candidate card',C.tapQ);
  ok(C.rows.some(r=>/\| cung nữ ·/.test(r))&&C.rows.some(r=>/\| thái giám ·/.test(r)),dev+' C ONE candidate card names both kinds',C.rows);
  ok(C.n1===C.n0+1&&C.paid===-C.fx,dev+' C taking a thái giám adds one',C);ok(C.whyFull==="đủ số theo phẩm",dev+' C full seats → reason',C.whyFull)}
 /* ---- D. old save loads ---- */
 if(B.save){const D=await p.evaluate(s=>{try{deser(s);render();return{ok:1,out:S.out}}catch(e){return{err:e.message}}},B.save);ok(D.ok,dev+' D save loads + renders',D)}
 ok(perr.length===0,dev+' no page errors',perr);await ctx.close()}
 await b.close();console.log(fails?'FAILED '+fails:'ALL OK');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
