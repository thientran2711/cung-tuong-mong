/* rank-fill-scan (B-COOP-THING-7, B-RV-10 REVIEW 3, LAW 11): a person is never put on screen without a rank. Her phone right after G10 «Chuyển kiếp»
   drew the HUD + kit frame with S.rank undefined (rkName / kszRankName → TypeError). Every reader reads S.rank (RANKS[S.rank] direct: see the count
   below), so the fix is at the source + one net, not 40 guards:
   static: fromCanon0 (the ONE place S is built from the room) fills a missing rank (RANK_FILL); jcoopthing wraps render / renderHUD / kitFrameLive3 with CW.rankSure.
   page (solo page, co-op flag on for the net): S.rank deleted → renderHUD / kitFrameLive3 / render run without a page error and S.rank is a number again.
   usage: python3 dev/build/assemble.py && node dev/test/rank-fill-scan.js [index.html] */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');const PAGE=process.argv[2]||'index.html';
let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,600):''));return c};
{const B=path.join(ROOT,'build');const rd=f=>fs.readFileSync(path.join(B,f),'utf8');let n=0;const per={};
 for(const f of fs.readdirSync(B).filter(x=>/^j.*\.js$/.test(x))){const c=(rd(f).match(/RANKS\[(S\.rank|rkOf\(S\)|r)\]/g)||[]).length;if(c){n+=c;per[f]=c}}
 console.log('rank readers RANKS[S.rank|rkOf(S)|r] in dev/build:',n,JSON.stringify(per));
 const W=rd('jcoopworld.js'),G=rd('jcoopthing.js');
 ok(/S\.rank=typeof S\.rank==="number"\?ci\(S\.rank,0,7\):RANK_FILL\(Pm\)/.test(W)&&/function RANK_FILL\(Pm\)/.test(W),'static: the room rebuild (fromCanon0) fills a missing rank');
 {const TN=rd('jcoopthin.js');ok(/function rankIn\(s,P\)/.test(TN)&&/const s=J\(P\.S\);rankIn\(s,P\)/.test(TN)&&/const sb=B\.S;rankIn\(sb,/.test(TN),'static: the HOST store of her person fills a missing rank (TH.seatOf at store + withSeat at context entry; r5 RANK-AT-STORE, B-RV-11 REVIEW 9)')}
 ok(/CW\.rankSure=function/.test(W)&&/\["render","renderHUD","kitFrameLive3"\]/.test(G)&&/C\.rankSure\(\)/.test(G),'static: render / renderHUD / kitFrameLive3 check her rank first (co-op net)');}
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('http://localhost:8813/'+PAGE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof renderHUD==='function'&&window.COOPW,null,{timeout:240000});
 await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:60000});
 const r=await p.evaluate(()=>{const out={};const C=window.COOPW,on0=C.on;C.on=true;try{for(const f of ['renderHUD','kitFrameLive3','render']){delete S.rank;let e='';try{window[f]()}catch(x){e=String(x).slice(0,120)}out[f]={e,rank:S.rank}}}finally{C.on=on0;if(typeof S.rank!=='number')S.rank=0}return out});
 for(const f of ['renderHUD','kitFrameLive3','render'])ok(!r[f].e&&typeof r[f].rank==='number','page: '+f+' with no rank on her person → no error, rank filled',r[f]);
 ok(!errs.length,'no page errors',errs.slice(0,4));await b.close();console.log(bad?'RANK-FILL FAIL '+bad:'RANK-FILL PASS');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
