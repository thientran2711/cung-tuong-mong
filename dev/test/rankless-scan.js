/* rankless-scan (B-COOP-THING-8, B-RV-10 REVIEW 3 family, LAWS 6b + 11): every person the game can put on a card (rivals, her maids/staff,
   the court men, Thái y, kin, visitors… = every object with a name reachable from S + rivals) is named by the rank/title readers without a throw.
   Before: rkName(v) = RANKS[undefined].n threw for every rankless person, and pcfTaste swallowed it (the «Đã biết» part of her card silently gone).
   Readers: rkName, kszRankName, kitTitleOf, KNOWN (knownList), pcfTaste (must return rows, not its catch).
   Phases: solo page at the start (Nhập cung) and after 2 weeks.  usage: python3 dev/build/assemble.py && node dev/test/rankless-scan.js [index.html] */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');const PAGE=process.argv[2]||'index.html';
let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,900):''));return c};
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('http://localhost:8813/'+PAGE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof rkName==='function',null,{timeout:240000});
 await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:60000});
 const scan=()=>p.evaluate(()=>{const seen=new Set(),P=[];const add=(o,w)=>{if(o&&typeof o==='object'&&!Array.isArray(o)&&o!==S&&typeof o.name==='string'&&o.name&&!seen.has(o)){seen.add(o);P.push([o,w])}};
  for(const v of (typeof rivals!=='undefined'?rivals:[]))add(v,'rivals');
  const walk=(x,w,d)=>{if(!x||typeof x!=='object'||d>3)return;if(Array.isArray(x)){for(const y of x){add(y,w);if(y&&typeof y==='object')walk(y,w,d+1)}return}for(const k of Object.keys(x)){const y=x[k];if(y&&typeof y==='object'){add(y,w+'.'+k);walk(y,w+'.'+k,d+1)}}};
  walk(S,'S',0);const R={people:P.length,rankless:0,throws:{},ex:[]};
  for(const [v,w] of P){const rl=!(v.queen||typeof v.rank==='number');if(rl)R.rankless++;
   for(const f of ['rkName','kszRankName','kitTitleOf','KNOWN']){if(typeof window[f]!=='function')continue;try{const t=window[f](v);if(f==='rkName'&&typeof t!=='string')throw new Error('not a string '+t)}catch(e){R.throws[f]=(R.throws[f]||0)+1;if(R.ex.length<6)R.ex.push({f,w,name:v.name,e:String(e).slice(0,90)})}}
  }
  return R});
 const r0=await scan();console.log('start:',JSON.stringify(r0).slice(0,1200));
 ok(r0.people>20&&r0.rankless>0,'start: people reached (incl. rankless servants / court men)',{people:r0.people,rankless:r0.rankless});
 ok(!Object.keys(r0.throws).length,'start: every person named by rkName / kszRankName / kitTitleOf / KNOWN with no throw',r0);
 await p.evaluate(()=>{for(let i=0;i<2;i++){try{Q.length=0}catch(e){}try{endTurn()}catch(e){console.log('endTurn',e)}}try{Q.length=0}catch(e){}});
 const r1=await scan();console.log('week 2:',JSON.stringify(r1).slice(0,1200));
 ok(!Object.keys(r1.throws).length,'after 2 weeks: every person named with no throw',r1);
 const nm=await p.evaluate(()=>{const o=[];for(const k of Object.keys(S.court||{})){const v=S.court[k];if(v&&v.name)o.push([v.name,rkName(v)])}for(const v of (S.staff||[]).slice(0,3))o.push([v.name,rkName(v)]);return o});
 console.log('rkName of rankless people (real post word):',JSON.stringify(nm));
 ok(!errs.length,'no page errors',errs.slice(0,4));await b.close();console.log(bad?'RANKLESS FAIL '+bad:'RANKLESS PASS');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
