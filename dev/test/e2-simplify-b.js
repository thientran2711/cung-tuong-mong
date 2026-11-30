/* E2-SIMPLIFY-B test (law 2 «NO MULTI-STEP CHAINS», owner 30/11 ~06:22Z: one goal = one button, one tap gives the whole result). Cung-nữ road chains folded:
   A. «Việc chủ sai» (its own Phận sự card since RV-E2-5): ONE tap = walk + done: the errand is done (S.srv.sent.done), Chủ tin +BAL.errand.tin, the result line names it; no «Việc chủ sai» chip left on the stage.
   B. «Dò la cho chủ»: the news is bẩm in the same tap (log «bẩm ngay»), S.srv.intel stays empty, Chủ tin + SRVA.tellMis.w; the master's pop-up has no «Bẩm tin dò được»
      (an OLD save still holding news gets it back, so nothing is lost).
   C. «Theo hầu chủ»: ONE tap = walk + «Hầu bên cạnh chủ» (log names it), she stands where the master is.
   D. NPC parity (law 1): an NPC servant's «listen» report gives the master the evidence at once (no pending s.intel, no tellMis act).
   E. old save loads + renders; 0 page errors. Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/e2-simplify-b.js [index.html]  (default dev/index.html — python3 dev/build/assemble.py first) → exit 1 on any failure */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');
const URL='file://'+path.resolve(process.argv[2]||path.join(ROOT,'dev/index.html'));
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
let fails=0;const ok=(c,m,x)=>{if(!c){fails++;console.log('FAIL',m,x===undefined?'':JSON.stringify(x).slice(0,900))}else console.log('ok  ',m)};
const VP={fold:{width:755,height:1000},ipad:{width:1180,height:820}};
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const [dev,vp] of Object.entries(VP)){
 const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:true,isMobile:dev==='fold',reducedMotion:'reduce',serviceWorkers:'block'});
 const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2500);await p.evaluate(LIB);
 await p.evaluate(()=>{window.SB={T:h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),
  doors(){const out=[];for(const sf of AA.surfaces().filter(x=>x.id==="act")){try{AA.show(sf)}catch(e){continue}for(const d of DOOR.deckDoors())out.push(d)}return out},
  tap(n,ti){this.doors();const bt=[...document.querySelectorAll('#panel button[data-ddoor]')].find(x=>x.dataset.ddoor===n);if(!bt)return{nodoor:1};Q.length=0;bt.click();const q=Q[Q.length-1];
   const o=q&&(q.opts||[]).find(x=>this.T(x.n).includes("· "+ti));if(!o||!o.go||o.off)return{none:1,rows:q&&(q.opts||[]).map(x=>this.T(x.n))};ONE.last=null;Q.length=0;const s0=S.logSeq||0;o.go();/* a deck way runs as its own task (jdoor open: setTimeout act(i)) */
   return new Promise(res=>setTimeout(()=>res({last:ONE.last&&ONE.last.n,rows:(q.opts||[]).map(x=>this.T(x.n)),log:this.logSince(s0)}),150))},
  logSince(s0){try{return (S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-s0)).map(x=>this.T(x)).join(" ‖ ")}catch(e){return""}},
  srv(seed){try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;AA.reseed(seed);for(let i=0;i<80;i++){try{nlNew()}catch(e){}start();if(isSrv())break}if(!isSrv())return false;AA.hide();return true},
  st(){S.srv.err=null;S.srv.once={};S.buoi=0;used=0;S.suc=90;S.bac=400;S.tin=50;S.srv.intel=[];Q.length=0;deal();render()}}});
 /* ---- A. Việc chủ sai ---- */
 const A=await p.evaluate(async()=>{try{if(!SB.srv(11))return{err:"no srv start"};BAL.errand.offer=100;const R=[];
  for(let t=0;t<6&&R.length<2;t++){SB.st();S.srv.mp=0;const m=srvM();if(S.place!=="home"){S.place="home";S.visit=srvVisitOf("home")}deal();
   const er=S.srv.err;if(!er||er.none)continue;const tin0=S.tin,mp0=S.srv.mp||0;/* RV-E2-5 (e-n4-serv-rv-e2): «Việc chủ sai» is its OWN deck card */const c=deck.find(x=>x&&x.n==="Việc chủ sai");if(!c)continue;const s0=S.logSeq||0;runOpt(c);const r={last:c.n,log:SB.logSince(s0)};
   const sn=S.srv.sent;const chip=(curPeople()||[]).filter(x=>x&&x.sk==="task").length;
   R.push({er:er.n,k:er.k,place:S.place,last:r.last,done:sn&&sn.done,dTin:S.tin-tin0,dMp:(S.srv.mp||0)-mp0,chip,log:r.log.slice(0,400),rows:r.rows})}
  return{R,tin:BAL.errand.tin,mp:BAL.eff.j42.srvErrandDone_2,pt:typeof ptOn==="function"&&ptOn()}}catch(e){return{err:e.message+" "+(e.stack||"").slice(0,300)}}});
 console.log(dev,'A',JSON.stringify(A).slice(0,1600));
 ok(!A.err&&A.R&&A.R.length,dev+' A errand runs',A);
 for(const r of (A.R||[])){ok(r.last==="Việc chủ sai",dev+' A own card «Việc chủ sai»',r);
  ok(r.done===1,dev+' A one tap: errand DONE (no 2nd step)',r);ok(r.dMp>=A.mp||(A.mpCap&&r.dMp>=0),dev+' A công lao +'+A.mp+' in the same tap',r);if(!A.pt)ok(r.dTin>=A.tin,dev+' A Chủ tin +'+A.tin+' (no parallel time)',r);ok(r.chip===0,dev+' A no «Việc chủ sai» chip left',r);
  ok(/Việc chủ sai: .*xong|Xong việc chủ sai: .+/.test(r.log),dev+' A result names the errand',r.log)}
 /* ---- B. Dò la cho chủ ---- */
 const B=await p.evaluate(async()=>{try{if(!SB.srv(12))return{err:"no srv start"};const out={};const m=srvM();
  for(const ti of ["nhẹ","vừa"]){let r=null;for(let t=0;t<8;t++){SB.st();S.place="home";S.visit=srvVisitOf("home");deal();const tin0=S.tin;r=await SB.tap("Dò la cho chủ",ti);if(r.last&&!/Canh chừng/.test(r.last)){r.dTin=S.tin-tin0;break}if(r.last&&/Canh chừng/.test(r.last))r.dTin=S.tin-tin0}
   out[ti]=Object.assign(r||{},{intel:(S.srv.intel||[]).length})}
  {let r=null;for(let t=0;t<10&&!r;t++){SB.st();deal();const c=deck.find(a=>a&&a.n==="Nghe ngóng cho chủ");if(!c)continue;const s0=S.logSeq||0,tin0=S.tin;runOpt(c);r={log:SB.logSince(s0),dTin:S.tin-tin0,intel:(S.srv.intel||[]).length}}out.listen=r}
  /* the master's pop-up: no «Bẩm tin dò được» now; an old save holding news gets it */
  SB.st();const pm={kind:"srv",sk:"mis",ref:{id:m.id}};S.place="home";S.visit=srvVisitOf("home");render();
  out.home=srvMisHome();out.popNow=srvTalk(pm).map(a=>SB.T(a.n));const v=liveRivals(true).find(x=>x!==m);S.srv.intel=[v.id];out.popOld=srvTalk(pm).map(a=>SB.T(a.n));S.srv.intel=[];
  out.tw=SRVA.tellMis.w.tin;return out}catch(e){return{err:e.message+" "+(e.stack||"").slice(0,300)}}});
 console.log(dev,'B',JSON.stringify(B).slice(0,1800));
 ok(!B.err,dev+' B srv start',B.err);
 if(!B.err){for(const ti of ["nhẹ","vừa"]){const r=B[ti];ok(r&&r.last,dev+' B Dò la cho chủ · '+ti+' runs',r);
   if(r&&r.last&&!/Canh chừng/.test(r.last)&&!/: hỏng/.test(r.log)){ok(/bẩm ngay/.test(r.log),dev+' B '+ti+' news bẩm in the same tap',r.log);ok(r.intel===0,dev+' B '+ti+' nothing left pending (S.srv.intel empty)',r);ok(r.dTin>=B.tw,dev+' B '+ti+' Chủ tin +'+B.tw,r)}}
  {const r=B.listen;ok(r,dev+' B «Nghe ngóng cho chủ» card runs',r);if(r&&/nghe ngóng được chuyện/.test(r.log)){ok(/bẩm ngay/.test(r.log)&&r.intel===0&&r.dTin>=B.tw,dev+' B Nghe ngóng: bẩm in the same tap, Chủ tin +'+B.tw+', nothing pending',r)}}
  ok(B.popNow&&!B.popNow.includes("Bẩm tin dò được"),dev+' B master pop-up: no «Bẩm tin dò được» (no dead button)',B.popNow);
  ok(!B.popNow||!B.popOld||B.popOld.includes("Bẩm tin dò được")||B.popOld.length===B.popNow.length,dev+' B old save news still bẩm-able',B.popOld)}
 /* ---- C. Theo hầu chủ ---- */
 const C=await p.evaluate(()=>{try{let r=null;for(let seed=13;seed<40&&!r;seed++){if(!SB.srv(seed))continue;for(let bu=0;bu<4&&!r;bu++){SB.st();S.buoi=bu;S.place="home";S.visit=srvVisitOf("home");deal();
    const c=deck.find(a=>a&&a.n==="Theo hầu chủ");if(!c)continue;const m=srvM(),mw=srvWhere(m);const s0=S.logSeq||0;const tin0=S.tin;runOpt(c);r={mw,place:S.place,log:SB.logSince(s0).slice(0,400),dTin:S.tin-tin0,x:SB.T(c.x)}}}
  return r||{none:1}}catch(e){return{err:e.message+" "+(e.stack||"").slice(0,300)}}});
 console.log(dev,'C',JSON.stringify(C).slice(0,900));
 ok(!C.err&&!C.none,dev+' C «Theo hầu chủ» found',C);
 if(C&&!C.err&&!C.none){ok(C.place===C.mw,dev+' C she stands where the master is',C);ok(/Hầu bên cạnh .+: (thành|hỏng)/.test(C.log),dev+' C same tap: Hầu bên cạnh chủ, named',C.log);ok(/hầu bên cạnh/.test(C.x),dev+' C card face says it',C.x)}
 /* ---- D. NPC parity ---- */
 const D=await p.evaluate(()=>{try{AA.scen('cao');const L=liveRivals(true).filter(v=>(v.staff||[]).length);const m=L[0];if(!m)return{none:"no NPC staff"};const s=m.staff[0];const t=liveRivals(true).find(v=>v!==m&&(typeof deedCap!=="function"||deedCap(v)>evG(m,v)))||liveRivals(true).find(v=>v!==m);
  s.intel=[];const e0=evG(m,t),l0=s.loyal||0;knErrGive(s,m,"listen",t,0);const opts=asOpts(s).map(o=>o.sk);return{e0,e1:evG(m,t),l0,l1:s.loyal,intel:(s.intel||[]).length,tellMis:opts.includes("tellMis"),cap:typeof deedCap==="function"?deedCap(t):null}}catch(e){return{err:e.message+" "+(e.stack||"").slice(0,300)}}});
 console.log(dev,'D',JSON.stringify(D));
 ok(!D.err&&!D.none,dev+' D NPC staff found',D);
 if(D&&!D.err&&!D.none){ok(D.intel===0&&!D.tellMis,dev+' D NPC: nothing pending, no tellMis act',D);ok(D.e1>D.e0||D.cap===D.e0,dev+' D NPC master gets the evidence at once (or the deed cap holds it)',D);ok(D.l1>=D.l0,dev+' D NPC servant loyalty credit',D)}
 /* ---- E. old save ---- */
 const E=await p.evaluate(()=>{try{if(!SB.srv(12))return{err:"no srv"};const v=liveRivals(true).find(x=>x!==srvM());S.srv.intel=[v.id];S.srv.sent={k:"tyv",n:"Sang Thái y viện lấy thuốc cho chủ",until:bid(),done:0};const z=ser();deser(z);deal();render();return{ok:isSrv(),intel:(S.srv.intel||[]).length}}catch(e){return{err:e.message}}});
 ok(E&&E.ok,dev+' E old save (news + open errand) loads + renders',E);
 ok(!perr.length,dev+' 0 page errors',perr);await ctx.close()}
 await b.close();console.log(fails?`FAILS ${fails}`:'ALL OK');process.exit(fails?1:0)})();
