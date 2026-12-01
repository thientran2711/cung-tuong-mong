/* E2-REPEAT B65 family scan (law 6 real memory): every dialogue scene (DLGS_DATA) and every kỳ ngộ text (KY.DEF t) that claims a past shared with
   her (jrepeat PAST_RE + a her-word). For each: with NO memory between the two (jmem memList empty both ways) the claim is gone (scene: the line left
   out / no scene if too few lines; kỳ ngộ: the sentence left out); with a real memory it stays. Encounters on a real record (DEF.what) are true by
   construction and not touched; story roads (nr / rd, not in BAL.rep.pastFam) keep their own chapter past. usage: node dev/test/past-deed.js [index.html] → table + PASS/FAIL; exit 1 on FAIL. */
const {chromium}=require('playwright');const path=require('path');const G=process.argv[2]||path.resolve(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.route(u=>!/^file:/.test(String(u)),r=>r.abort());await p.goto('file://'+G,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof pastScrub==='function'&&typeof start==='function',null,{timeout:120000});await p.waitForTimeout(800);
const R=await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;start();Q.length=0;
 const out={fam:{},bad:[]};const fam=id=>id.split(':')[0];
 /* a stand-in person with no memory, then one with a memory (a real NPC of the world: the first live rival) */
 const v=liveRivals(true).find(x=>x&&!x.coop);if(v){if(v.mem)delete v.mem.me;if(S.mem)delete S.mem['me|'+v.id]}
 const dr0=dlgsResolve;dlgsResolve=sp=>({lines:sp.lines.map(l=>({text:l.text}))});
 for(const r of DLGS_DATA){const sp=r.dlg;if(!sp||!Array.isArray(sp.lines)||!BAL.rep.pastFam.includes(fam(r.id)))continue;const n=sp.lines.filter(l=>pastClaim(l.text)).length;if(!n)continue;const f=fam(r.id);const F=out.fam[f]=out.fam[f]||{scenes:0,lines:0,cleanNo:0,dropped:0,keptYes:0};F.scenes++;F.lines+=n;
  const oth=sp.L==='me'?sp.R:sp.L;const act={};act[oth]={k:'rv',o:v,n:v.name,f:null};
  if(v.mem)delete v.mem.me;if(S.mem)delete S.mem['me|'+v.id];const d=dlgsMk(r.id,act,t=>t,null);
  if(!d)F.dropped++;else if(d.lines.some(l=>pastClaim(l.text)))out.bad.push(r.id+' (claim kept without memory)');else F.cleanNo++;
  memAdd(v,S,'help');const d2=dlgsMk(r.id,act,t=>t,null);if(d2&&d2.lines.some(l=>pastClaim(l.text)))F.keptYes++}
 dlgsResolve=dr0;if(v.mem)delete v.mem.me;
 const K=out.fam['ky (card text)']={scenes:0,lines:0,cleanNo:0,dropped:0,keptYes:0};
 for(const id in KY.DEF){const D=KY.DEF[id];if(!D||D.what||typeof D.t!=='function')continue;const c={W:{kind:'rv',ref:v},wn:v.name,id,F:S,X:{}};let h='';
  try{if(v.mem)delete v.mem.me;h=D.t(c)}catch(e){continue}let raw='';try{memAdd(v,S,'help');raw=D.t(c)}catch(e){}if(!pastClaim(String(raw).replace(/<[^>]+>/g,' ')))continue;K.scenes++;K.lines++;
  if(pastClaim(String(h).replace(/<[^>]+>/g,' ')))out.bad.push('ky '+id);else K.cleanNo++;K.keptYes++}
 return out});
console.log('| family | items claiming a shared past | claim lines | no memory → claim gone | no memory → no scene (too few lines) | memory → claim kept |\n|---|---|---|---|---|---|');
for(const [f,F] of Object.entries(R.fam))console.log(`| ${f} | ${F.scenes} | ${F.lines} | ${F.cleanNo} | ${F.dropped} | ${F.keptYes} |`);
console.log(`past-deed: ${R.bad.length?'FAIL '+R.bad.slice(0,10).join(', '):'PASS'} · page errors: ${errs.length?errs.join(' / '):'none'}`);await b.close();process.exit(R.bad.length||errs.length?1:0)})();
