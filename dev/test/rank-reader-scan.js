/* rank-reader-scan (B-COOP-THING-8 r5, Foreman B law 11 after B-RV-11 REVIEW 9): EVERY rank-indexed reader in dev/build run on a rankless person.
   Discovery (source, no hand list): every global function whose body reads a rank by index — RANKS[ … ], rkOf( … )±n, SEATCAP[ …rank… ], .rank±n — and takes ≤ 2 args.
   Each is called (solo Fold page) with: (A) her person S with its rank taken off (the rebirth hand-off shape) after her person-build paths fill it
   (fromCanon0 RANK_FILL / CW.rankSure / host TH.rankIn — run here through COOPW.rankSure + TH.rankIn when present); (B) a rankless non-consort person
   (a court man / maid: no .rank). A reader that throws TypeError on a rank index counts. State is snapshotted and restored around each call.
   usage: python3 dev/build/assemble.py && node dev/test/rank-reader-scan.js [index.html]   env LIST=1 prints every reader */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');const PAGE=process.argv[2]||'index.html';
let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,1500):''));return c};
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
 const p=await ctx.newPage();p.setDefaultTimeout(600000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('http://localhost:8813/'+PAGE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof rkName==='function',null,{timeout:240000});
 await p.evaluate(a=>{window.__ARMAX=a},+(process.env.ARMAX||9));await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:60000});
 const r=await p.evaluate(({LIST})=>{const RX=/rkRow\(|rkWordN\(|rkWordP\(|RANKS\[|rkOf\([^)]*\)\s*[+-]\s*\d|SEATCAP\[[^\]]*rank|\.rank\s*[+-]\s*1\b|RIMG\[|RCOL\[/;
  const SKIP=/^(start|render|renderHUD|renderStage|endTurn|nextBuoi|save|load|act|doAct|showModal|kitFrameLive3|newGame|reset|log|alert|confirm|prompt|open|close|print|fetch|setTimeout|setInterval)$/;
  const names=Object.getOwnPropertyNames(window).filter(n=>{try{const f=window[n];return typeof f==='function'&&!SKIP.test(n)&&f.length<=(+(window.__ARMAX)||2)&&/^[a-z]/.test(n)&&RX.test(Function.prototype.toString.call(f))}catch(e){return false}});
  const court=(()=>{for(const k of Object.keys(S.court||{})){const v=S.court[k];if(v&&v.name&&typeof v.rank!=='number')return v}return S.maid||{name:'Thử'}})();
  const ctl=(rivals||[]).find(v=>v&&typeof v.rank==='number'&&!v.queen&&v.rank<6)||S;const R={readers:names.length,A:{},B:{},ctl:{},list:LIST?names:undefined};
  const isRk=e=>e instanceof TypeError&&/reading '(n|s|need|req|min|cap|seat)'/.test(String(e));
  const quiet=f=>{const lg=console.error,Q0=Q.slice(),mh=document.getElementById('modal').hidden;console.error=()=>{};try{return f()}finally{console.error=lg;Q.length=0;Q.push(...Q0);document.getElementById('modal').hidden=mh}};
  for(const n of names){
   /* A: her person, rank taken off, then her build path fills it (phone net + host store rule) */
   const r0=S.rank;try{delete S.rank;try{COOPW.on0=COOPW.on;COOPW.on=true;COOPW.rankSure&&COOPW.rankSure()}finally{COOPW.on=COOPW.on0}if(typeof S.rank!=='number'&&COOPW.thin&&COOPW.thin.rankIn)COOPW.thin.rankIn(S,null);
    quiet(()=>{try{window[n](S)}catch(e){if(isRk(e))R.A[n]=String(e).slice(0,70)}})}finally{S.rank=r0}
   /* B: a rankless non-consort person */
   quiet(()=>{try{window[n](court)}catch(e){if(isRk(e))R.B[n]=String(e).slice(0,70)}})
   /* control: the same call on a ranked consort (or her with her rank on); a reader that throws there too is not a rank read (it needs other args/state) */
   if(R.A[n]||R.B[n])quiet(()=>{let ct=0;for(const x of [ctl,S]){try{window[n](x)}catch(e){ct++}}if(ct){R.ctl[n]=1;delete R.A[n];delete R.B[n]}})}
  /* C: a reader that takes a rank NUMBER (first parameter r / to / rk / rank / lv) called with a missing rank (undefined, NaN): 0 throws */
  R.C={};R.nums=[];for(const n of names){const m=/^[^(]*\(\s*([A-Za-z_$][\w$]*)/.exec(Function.prototype.toString.call(window[n]));if(!m||!/^(r|to|rk|rank|lv|r0|nx)$/.test(m[1]))continue;R.nums.push(n);
   for(const x of [undefined,NaN])quiet(()=>{try{window[n](x)}catch(e){if(isRk(e))R.C[n]=String(e).slice(0,70)}})}
  R.court=court.name;return R},{LIST:!!process.env.LIST});
 console.log('readers found:',r.readers,'rankless person B =',r.court,'| not rank reads (throw on a ranked consort too, excluded):',Object.keys(r.ctl).join(' '));if(r.list)console.log(r.list.join(' '));
 ok(!Object.keys(r.A).length,'A: every rank reader on HER person after the rank is taken off and her build path refills it: 0 throws',r.A);
 ok(!Object.keys(r.B).length,'B: every rank reader on a rankless non-consort person (court man / maid): 0 rank throws',{n:Object.keys(r.B).length,f:r.B});
 ok(!Object.keys(r.C).length,'C: every reader that takes a rank number ('+r.nums.length+': '+r.nums.join(' ')+') given a missing rank (undefined / NaN): 0 throws',r.C);
 /* D: the consort list itself (the inline RANKS[v.rank] reads in list renderers / ticks): every person in rivals has a consort rank, at the start and after
    4 weeks of play (new girls, promotions, punishments, deaths, tuyển tú all push / move people in it) — no list entry ever reaches those reads rankless */
 const d=[];for(let w=0;w<=4;w++){if(w)await p.evaluate(()=>{try{Q.length=0}catch(e){}try{endTurn()}catch(e){}try{Q.length=0;document.getElementById('modal').hidden=true}catch(e){}});
  d.push(await p.evaluate(()=>{const L=(typeof rivals!=='undefined'?rivals:[]);return{n:L.length,bad:L.filter(v=>v&&!(v.queen||(typeof v.rank==='number'&&RANKS[v.rank]))).map(v=>v.name+':'+v.rank)}}))}
 ok(d.every(x=>!x.bad.length),'D: every person in the consort list (rivals) has a consort rank — start + 4 weeks',d);
 ok(!errs.length,'no page errors',errs.slice(0,4));
 await b.close();console.log(bad?'RANK-READER FAIL '+bad:'RANK-READER PASS');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
