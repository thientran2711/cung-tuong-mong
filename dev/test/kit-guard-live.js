/* kit-guard-live (K-GUARD-LIVE, B-KIT-D-5 JOB F, law 11 whole family; family scan dev/test/nested-fn-scan.js)
   A helper private to its module (declared inside the module's IIFE) was called from ANOTHER module behind `typeof X==="function"` — always false,
   so the call silently never ran. Each one is now exported (window.X) or the wrapper wraps the exported entry; dead duplicates are removed.
   usage: node dev/test/kit-guard-live.js [index.html] [WxH]     prints one line per helper: what now runs; exit 1 on any FAIL */
const {chromium}=require('playwright');const path=require('path');
const URL0=process.argv[2]||'index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+path.resolve(URL0);
const [VW,VH]=(process.argv[3]||'755x1000').split('x').map(Number);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:VW,height:VH}});await require('./lib/veil').guard(p);
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const r=await p.evaluate(async()=>{try{return await (async()=>{const sleep=t=>new Promise(r=>setTimeout(r,t));localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;
  const m=document.getElementById('modal');if(m)m.hidden=true;document.querySelectorAll('#kload,#klife,#kmrew,#kdaytc').forEach(e=>e.remove());try{render()}catch(e){}await sleep(1500);
  const o={};const T=n=>typeof window[n]==='function';
  o.exported=['j59title','j59known','j59unkSrc','ntTake','amRetitle','sendPos','cyKnows','staffOf','errOpen','placeOfId','nowW','ageOf','whoOf','goTab','k3ShowPlace','k3CatTabs','kyWName'].filter(n=>!T(n));
  const v=(typeof liveRivals==='function'?liveRivals(true):rivals||[])[0];
  try{o.title=[j59title(S),v?j59title(v):'',typeof kitNameTag==='function'&&v?kitNameTag(v).replace(/<[^>]+>/g,'').slice(0,60):'-']}catch(e){o.title='err '+e.message}
  try{ntTake(S);o.nt=!!(ntTaken()&&ntTaken().who==='me');delete S.ntk}catch(e){o.nt='err '+e.message}
  o.amr=amRetitle('<button class="x">Cũ<small>k</small></button>','Ghé cung');
  try{o.staff=Array.isArray(staffOf(S))}catch(e){o.staff='err '+e.message}
  o.nowW=nowW()===wk();o.age=ageOf(S)===S.age;
  try{o.who=v?[whoOf(v.id,v.name),v.name]:'no rival'}catch(e){o.who='err '+e.message}
  o.place=placeOfId('__none__','home')==='home';
  try{o.cy=v?typeof cyKnows(v,S)==='boolean':'no rival'}catch(e){o.cy='err '+e.message}
  o.kwn=kyWName({kind:'emp'})==='Hoàng thượng';
  /* wrappers now wrap the live entry */
  o.known=typeof kitKnownList==='function'&&/nsHerLine/.test(String(kitKnownList));
  o.kyArr=typeof KY!=='undefined'&&/evcOK/.test(String(KY.arrive));
  o.cat=/kitPane/.test(String(window.k3CatTabs));
  /* goTab really switches (amove: a person-card walk ends on Hành sự) */
  try{goTab('court');await sleep(300);o.tab0=typeof tab!=='undefined'?tab:'';goTab('act');await sleep(300);o.tab1=typeof tab!=='undefined'?tab:''}catch(e){o.tab1='err '+e.message}
  /* errand notice: its «Để ta xem» go exists (jnotice reads errOpen) */
  try{o.err=typeof errOpen==='function'}catch(e){o.err=false}
  return o})()}catch(e){return {crash:String(e.message||e)}}});
 if(r.crash){ok(false,'0 the helpers are not reachable (page threw)',r.crash);console.log(`${VW}x${VH}: FAIL`);await b.close();process.exit(1)}
 ok(!r.exported.length,'1 every guarded helper is reachable at the top level',r.exported);
 ok(Array.isArray(r.title)&&r.title[0],'2 j59title / j59known run for kitNameTag',r.title);
 ok(r.nt===true,'3 ntTake stamps the night (co-op path), ntTaken reads it',r.nt);
 ok(/Ghé cung<small>/.test(r.amr),'4 amRetitle relabels a visit button',r.amr);
 ok(r.staff===true&&r.nowW&&r.age&&r.place&&r.kwn,'5 staffOf / nowW / ageOf / placeOfId / kyWName answer',[r.staff,r.nowW,r.age,r.place,r.kwn]);
 ok(Array.isArray(r.who)||r.who==='no rival','6 whoOf (emoact names) answers',r.who);
 ok(r.cy===true||r.cy==='no rival','7 cyKnows (hidden pregnancy known-by check) answers',r.cy);
 ok(r.known&&r.kyArr&&r.cat,'8 the wrappers wrap the live entry: kitKnownList (jnsieve her-first order), KY.arrive (jevc gate), k3CatTabs (jpane kitPane)',[r.known,r.kyArr,r.cat]);
 ok(r.tab0!==r.tab1&&r.tab1==='act','9 goTab switches the tab (court → act)',[r.tab0,r.tab1]);
 /* r2 (B-RV-14 REVIEW 1 FAIL 1): a REAL tap on a person-card walk button («Ghé cung» data-visit on the rival card; else «Tìm gặp» data-scout) moves her AND ends on Hành sự.
    j21's walk handlers are document-capture listeners registered before jamove — on beb7eb72 / LIVE the walk happened but the tab stayed on the person tab */
 const w=await p.evaluate(async()=>{const sleep=t=>new Promise(r=>setTimeout(r,t));try{Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;goTab('rv');await sleep(900);
   const vis=x=>x.getClientRects().length&&!x.disabled;const b=[...document.querySelectorAll('.pc button[data-visit]')].find(vis)||[...document.querySelectorAll('.pc button[data-see],.pc button[data-go]')].find(vis);/* «Ghé cung» always walks her (a «Tìm gặp» scout may only learn where the person is) */if(!b)return{none:1,tab};
   document.querySelectorAll('#kdaytc,#kload,#klife,#kmrew').forEach(e=>e.remove());/* the day title (start-of-day stamp, takes the tap) as at the start of this test */b.scrollIntoView({block:'center'});const R=b.getBoundingClientRect();const hit=document.elementFromPoint(R.left+R.width/2,R.top+R.height/2);if(!hit||!(hit===b||b.contains(hit)))return{covered:hit?hit.outerHTML.slice(0,100):'none'};return{x:R.left+R.width/2,y:R.top+R.height/2,tab0:tab,p0:S.place,v0:S.visit||'',btn:b.textContent.trim().slice(0,30)}}catch(e){return{err:e.message}}});
 if(!w.none&&!w.err&&!w.covered){await p.mouse.click(w.x,w.y);/* a real tap at the button (the card re-renders, an element handle would be detached) */await p.waitForTimeout(1800);Object.assign(w,await p.evaluate(()=>({tab1:tab,p1:S.place,v1:S.visit||'',q:Q.map(m=>m.t).slice(0,3)})))}
 ok(!w.none&&!w.err&&!w.covered&&(w.p1!==w.p0||w.v1!==w.v0)&&w.tab1==='act','11 a REAL person-card walk tap (rival card «Ghé cung») moves her and ends on Hành sự',w);
 ok(!errs.length,'10 no page errors',errs.slice(0,3));
 console.log(`${VW}x${VH}: ${res.every(Boolean)?'PASS':'FAIL '+res.filter(x=>!x).length} ${res.filter(Boolean).length}/${res.length}`);
 await b.close();process.exit(res.every(Boolean)?0:1)})();
