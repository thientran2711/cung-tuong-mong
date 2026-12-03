/* kit-raw-id.js — K-RAW-ID (B-ACT-ART-1 LIVE fault: Mệnh truyện › Việc nhờ › Nợ ân «TA NỢ HỌ» showed the raw id «rv:6» as the person's name; law 6 real person + real name, law 11 whole family).
   Seeds q72 debts of EVERY key kind (rv: live / left / dead consort, sv: own servant, rsv: a consort's servant, off: officer house, ak: adult child, emp, th, fam) both ways (they owe her / she owes them),
   with the names stored at debt time WIPED (q.dn = {}: an old save / a per-life reset), then:
     R1 every main tab × every visible sub-tab (and the Việc nhờ sub-tabs) — any visible text matching /\b[a-z]+:\d+\b/ (a raw id) = FAIL
     R2 the debt renderers directly: ktQ72HTML «Nợ ân» rows, q72HTML, hookMirror texts — a raw key or «người ấy» for a person who exists = FAIL
     R3 a servant / officer row never shows a CONSORT (ktPerson read RV(a.id) for any kind: sv:3 → consort #3)
   usage: node dev/test/kit-raw-id.js <index.html>   (Fold 755x1000 + iPad 1180x820; SCAN_ONLY=1 exit 0) */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const [,,SRC]=process.argv;const SZ=[[755,1000],[1180,820]];
let window_last='';const RAW=/\b[a-z]+:\d+\b/;
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);let fails=0;const T={};
 for(const [W,H] of SZ){const dev=W<H?'fold':'ipad';const R=T[dev]={R1:0,R2:0,R3:0,views:0,keys:0};const bad=(k,s)=>{R[k]++;fails++;console.log(dev.padEnd(5),k,s)};
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',ignoreHTTPSErrors:true});
  await ctx.addInitScript(()=>{window.close=()=>{};window.__bot=1;let s=12345;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}});
  await ctx.route('http://ctm.test/**',r=>/\/index\.html(\?|$)/.test(r.request().url())?r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}):r.fulfill({status:404,body:''}));/* only the page is the page (a data file answered with the page threw «Unexpected token '<'» and closed the tab) */
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof q72==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){try{start()}catch(e){}if(S.ps&&S.reign)break}window.__nlInner=0;Q.length=0;
   const st=document.createElement('style');st.textContent='#kroul,#kroulw,#kboot,#kbootw,#kload,#klife,.kmov{display:none!important}';document.head.appendChild(st);document.getElementById('modal').hidden=true});
  await p.waitForTimeout(1500);
  /* seed: every key kind, both signs, stored names wiped */
  const seeded=await p.evaluate(()=>{const q=q72();q.d={};q.dn={};const K=[];const add=(k,n)=>{q.d[k]=n;K.push(k)};
   const L=rivals.filter(v=>v.alive&&!v.out);if(L[0])add('rv:'+L[0].id,-2);if(L[1])add('rv:'+L[1].id,1);
   if(L[2]){L[2].out=1;add('rv:'+L[2].id,-1)}/* a consort who left the palace */
   if(L[3]){L[3].alive=false;add('rv:'+L[3].id,-1)}/* a dead consort: still her own name */
   const sv=(S.staff||[]).find(s=>s&&s.sid!=null);if(sv){add('sv:'+sv.sid,-1)}
   for(const v of L.slice(4)){const s=(v.staff||[]).find(s=>s&&s.sid!=null);if(s){add('rsv:'+s.sid,-1);break}}
   try{const Tr=trS();const c=Object.keys(Tr.H||{}).find(c=>Tr.H[c]&&Tr.H[c].dadOf!=='me');if(c)add('off:'+c,-1)}catch(e){}
   add('emp',-1);add('th',1);
   const names={};for(const k of K){try{const a=typeof q72KeyA==='function'?q72KeyA(k):null;names[k]=a&&a.n||'';if(a&&a.o&&typeof kitKnownName==='function'&&rivals.includes(a.o)&&!kitKnownName(a.o))names[k]=''/* a consort she has not met reads «???» by the kit name rule (kitKnownName), as kit-face-r3 C4 */}catch(e){names[k]=''}}return {K,names,sv:sv?{sid:sv.sid,name:sv.name}:null,rvIds:rivals.map(v=>[v.id,v.name])}});
  R.keys=seeded.K.length;console.log(dev,'seeded',JSON.stringify(seeded.K));
  /* R2: the debt renderers directly */
  const r2=await p.evaluate(()=>{const out=[];const txt=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ')};
   try{KTSUB.q72='debt'}catch(e){}try{out.push(['ktQ72HTML debt',txt(ktQ72HTML())])}catch(e){out.push(['ktQ72HTML debt','ERR '+e.message])}
   try{if(typeof q72HTML==='function')out.push(['q72HTML',txt(q72HTML())])}catch(e){out.push(['q72HTML','ERR '+e.message])}
   try{if(typeof hookMirror==='function')out.push(['hookMirror',hookMirror().filter(h=>/^q72:/.test(h.id)).map(h=>h.t).join(' | ')])}catch(e){out.push(['hookMirror','ERR '+e.message])}
   return out});
  for(const [w,t] of r2){if(/^ERR/.test(t)){bad('R2',`${w} ${t}`);continue}const m=t.match(RAW);if(m)bad('R2',`${w} raw id «${m[0]}» · ${t.slice(Math.max(0,m.index-40),m.index+40)}`);
   for(const k of seeded.K){const nm=seeded.names[k];if(nm&&w!=='q72HTML'&&!t.includes(nm))bad('R2',`${w} key ${k}: name «${nm}» not shown`)}}
  /* R3: the servant debt row is the servant, not a consort with the same number */
  if(seeded.sv){const cons=(seeded.rvIds.find(([i])=>i===seeded.sv.sid)||[])[1];const t=r2[0][1];if(cons&&cons!==seeded.sv.name&&t.includes(cons)&&!t.includes(seeded.sv.name))bad('R3',`sv:${seeded.sv.sid} shown as consort «${cons}»`)}
  /* R1: every main tab × every visible sub-tab */
  const tabs=await p.evaluate(()=>[...document.querySelectorAll('#tabs [data-tab]')].map(e=>e.dataset.tab));
  const scan=async(where)=>{R.views++;const t=await p.evaluate(()=>{const roots=[...document.querySelectorAll('#panel,#modal:not([hidden]) .dlg,header.hud')];return roots.filter(e=>e.getClientRects().length).map(e=>e.innerText).join('\n')});
   const m=t.match(new RegExp(RAW.source,'g'));if(m)for(const x of new Set(m)){const i=t.indexOf(x);bad('R1',`${where} raw id «${x}» · «${t.slice(Math.max(0,i-40),i+30).replace(/\s+/g,' ')}»`)}};
  const clear=()=>p.evaluate(()=>{Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;try{if(typeof kitPick!=='undefined')kitPick.close()}catch(e){}});
  let done=false;p.on('close',()=>{if(!done)console.log(dev,'PAGE CLOSED at',window_last)});p.on('crash',()=>console.log(dev,'PAGE CRASH at',window_last));
  for(const t of tabs){window_last='tab:'+t;await clear();await p.evaluate(t=>{tab=t;render()},t);/* the tab by state + render (a click on the tab bar can close the page in this harness) */await p.waitForTimeout(700);await clear();await scan('tab:'+t);
   const seen=new Set();for(let round=0;round<3;round++){/* every visible sub-tab, opened through state exactly as the game's own click handlers do (j79 [data-ksub] → tab; kitSubTabs [data-ktsv] → KTSUB[bar]) */
    const subs=await p.evaluate(()=>[...document.querySelectorAll('[data-ksub],.ktsub [data-ktsv]')].filter(e=>e.getClientRects().length).map(e=>e.dataset.ksub!=null?{t:'ksub',v:e.dataset.ksub}:{t:'ktsv',bar:e.closest('.ktsub').dataset.ktsub,v:e.dataset.ktsv}));
    let any=false;for(const s of subs){const id=s.t+':'+(s.bar||'')+':'+s.v;if(seen.has(id))continue;seen.add(id);any=true;window_last=`tab:${t}›${s.bar?s.bar+'›':''}${s.v}`;
     await p.evaluate(s=>{if(s.t==='ksub')tab=s.v;else KTSUB[s.bar]=s.v;render()},s);await p.waitForTimeout(500);await clear();await scan(window_last)}if(!any)break}}
  if(errs.length)console.log(dev,'pageerrors',errs.length,errs.slice(0,3).join(' || '));
  done=true;await ctx.close()}
 await b.close();for(const [k,t] of Object.entries(T))console.log('SUMMARY',k,JSON.stringify(t));console.log(fails?'FAIL':'ALL PASS');process.exit(fails&&!process.env.SCAN_ONLY?1:0)})();
