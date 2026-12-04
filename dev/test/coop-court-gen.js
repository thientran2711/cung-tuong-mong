/* coop-court-gen (B-COOP-N14-4; MAIN 224 10:47Z, F-RV20 G4 seed-3 drift; laws 6 one world + 11 whole family):
   when a court official dies the game REUSES his object for the successor (jmort kill: S.court[k], af = {}, .gen + 1, new name).
   A guest's row / number on the dead man must never land on the successor — on BOTH co-op merge roads:
     1. the week merge (server coop/worker/src/merge.js merge3: base = week start, A = host after the death, B = guest with her row on the old man);
     2. the host applying her live op (jcoopthinc m3 = COOPW.thin.C.m3: b = the world she acted on, h = the host's now after the death, a = after her act).
   Control: an official NOT replaced still takes her row and her number (her real act lands).
   The death is the game's own (window.mortKill → jmort kill), on a real life. FAILS on LIVE 8424b65f (merge3 puts af[902] on the new man).
   usage: node dev/test/coop-court-gen.js   (env QC_WT = worktree to test; ~20 s) */
const {chromium}=require('playwright');const path=require('path');
const ROOT=path.resolve(process.env.QC_WT||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
(async()=>{const {merge3}=await import(path.join(ROOT,'coop/worker/src/merge.js'));
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await serve(ctx,ROOT);
await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9';});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(BASE+'index.html',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>typeof start==='function'&&typeof mortKill==='function'&&window.COOPW,null,{timeout:120000});
const r=await p.evaluate(()=>{window.__nlInner=1;document.getElementById('title').hidden=true;for(let i=0;i<20&&!(typeof S!=='undefined'&&S&&S.name);i++)start();Q.length=0;
 const J=x=>JSON.parse(JSON.stringify(x));const C=S.court;if(!C||!C.tq||!C.ty)return{err:'no court'};
 C.tq.af=C.tq.af||{};C.ty.af=C.ty.af||{};C.tq.kh=5;C.ty.kh=5;
 const base=J(C);                                   // week start (both seats)
 const guest=J(C);guest.tq.af[902]=-8;guest.tq.kh=7;guest.ty.af[902]=-3;guest.ty.kh=7; // her acts this week on both men
 const old=C.tq.name;mortKill(C.tq,'');C.ty.kh=6;  // the host's world: the Tổng quản dies (same object reused), Thái y moves by +1
 const host=J(C);
 /* road 2: the host applies her op (jcoopthinc m3) on his world now */
 const m3op=COOPW.thin&&COOPW.thin.C&&COOPW.thin.C.m3;const live=m3op?m3op(J(base),J(host),J(guest)):null;
 return{old,nw:host.tq.name,gen:host.tq.gen,base,host,guest,live,hasOp:!!m3op}});
let pass=0,fail=0;const ok=(c,m,x)=>{c?pass++:fail++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined&&!c?' '+JSON.stringify(x).slice(0,400):''))};
if(r.err){console.log('FAIL setup '+r.err);process.exit(1)}
ok(r.nw!==r.old&&r.gen>=1,'jmort replaced the Tổng quản in place (new name, .gen + 1)',{old:r.old,nw:r.nw,gen:r.gen});
const W=x=>({W:{S:{court:x}}});const M=merge3(W(r.base),W(r.host),W(r.guest)).W.S.court;
ok(JSON.stringify(M.tq)===JSON.stringify(r.host.tq),'week merge: the successor is the host\'s man whole (no af[902] / +2 kh from the dead man)',{merged:{af:M.tq.af,kh:M.tq.kh,name:M.tq.name},host:{af:r.host.tq.af,kh:r.host.tq.kh}});
ok(M.ty.af&&M.ty.af[902]===-3&&M.ty.kh===8,'week merge control: Thái y (not replaced) takes her row and her +2',{af:M.ty.af,kh:M.ty.kh});
ok(r.hasOp,'host apply road reachable (COOPW.thin.C.m3)');
if(r.live){ok(JSON.stringify(r.live.tq)===JSON.stringify(r.host.tq),'live op apply: the successor is the host\'s man whole',{live:{af:r.live.tq.af,kh:r.live.tq.kh},host:{af:r.host.tq.af,kh:r.host.tq.kh}});
 ok(r.live.ty.af&&r.live.ty.af[902]===-3&&r.live.ty.kh===8,'live op apply control: Thái y takes her row and her +2',{af:r.live.ty.af,kh:r.live.ty.kh})}
ok(!errs.length,'no page errors',errs.slice(0,3));
console.log((fail?'FAIL':'PASS')+' coop-court-gen '+pass+'/'+(pass+fail));await b.close();process.exit(fail?1:0)})().catch(e=>{console.log('FAIL '+e.message);process.exit(1)});
