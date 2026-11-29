/* KK89 Tư trang grid (owner OD 29/11 ~18:20Z «… chỉ cần liếc mắt mình nhìn thôi là mình thấy rồi … Cái vòng quay này chỉ dành cho những cái gì mà ít món thôi»):
   with a BIG bag (40+ items) and the ring kit live (kriOn() true), a real tap on a Tư trang tile shows the item's info RIGHT THERE (KIT §70.6 inline strip under
   the grid) with its act in place; NO item ring (kitRingItem.cur stays null, no .kri layer). Equip in ≤2 taps (tile → «Đeo»), unequip in ≤2 taps (tile → «Tháo»).
   Also: a «Bên mình» slot tap, a veil tile and a pet card never open the ring. The gift ring (jgpick) is untouched (not checked here: kk78-kri-ring.js).
   usage: node dev/test/kk89-tutrang-grid.js <outdir> [WxH,WxH…]   (serves the repo root: run dev/site/build_site.sh first). Exit 1 on any failed check. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const [,,DIR,SIZES]=process.argv;fs.mkdirSync(DIR,{recursive:true});
const VPS=(SIZES||'755x1000,1180x820').split(',').map(s=>s.split('x').map(Number));
const TY={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';const f=path.join(ROOT,p);
 if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}r.setHeader('Content-Type',TY[path.extname(f)]||'application/octet-stream');r.setHeader('Cache-Control','no-store');fs.createReadStream(f).pipe(r)});
const FAIL=[];const chk=(tag,n,ok,d)=>{console.log(`${tag} ${ok?'ok  ':'FAIL'} ${n}${d!==undefined?' '+JSON.stringify(d):''}`);if(!ok)FAIL.push(tag+' '+n)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const URL='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();
 for(const [W,H] of VPS){const tag=`${W}x${H}`;const errs=[];
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,serviceWorkers:'block'});
  await ctx.route(u=>/^https?:/.test(u.href)&&!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&!/workers\.dev|r2\.dev|cloudflare/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(60000);
  await p.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/'});
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(1200);
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;new MutationObserver(()=>document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul').forEach(e=>e.remove())).observe(document.body,{childList:true})});
  for(let i=0;i<20;i++){await p.evaluate(()=>{window.S0=typeof S!=='undefined'?S:null;try{store.set(NL_KEY,null)}catch(e){}start()});
   await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S!==window.S0&&S.origin,null,{timeout:90000});if(await p.evaluate(()=>S.origin.k!=='cnv'&&!isSrv()&&!S.out))break}
  await p.waitForTimeout(1200);
  /* a BIG bag: 44 real items of every kind (wearables first so tile 0 can be worn), a veil and a pet */
  const n=await p.evaluate(()=>{const k=document.getElementById('kroul');if(k)k.remove();Q.length=0;S.buoi=0;used=0;S.suc=90;S.bac=500;
   const K=Object.keys(IT).filter(k=>IT[k]&&IT[k].n&&!(typeof vlIs==='function'&&vlIs({k})));const wear=K.filter(k=>IT[k].sl&&!(IT[k].rk>S.rank));const rest=K.filter(k=>!wear.includes(k));
   const pick=wear.slice(0,14).concat(rest.slice(0,30));S.inv=S.inv.filter(e=>e&&!e.w);pick.forEach(k=>S.inv.push({k}));
   try{const vk=Object.keys(IT).find(k=>typeof vlIs==='function'&&vlIs({k}));if(vk)S.inv.push({k:vk})}catch(e){}
   try{if(typeof petAdd==='function'&&typeof PET!=='undefined')petAdd(S,Object.keys(PET)[0],'me')}catch(e){}
   try{deal()}catch(e){}Q.length=0;try{closeModal()}catch(e){}try{localStorage.setItem('hclh-inv-sub','tui')}catch(e){}try{KINV_SUB='tui'}catch(e){}try{KINV.cur.tutrang='all'}catch(e){}tab='inv';render();
   return S.inv.filter(e=>e&&!e.h&&IT[e.k]).length});
  for(let i=0;i<20;i++){await p.waitForTimeout(400);const m=await p.evaluate(()=>{try{KMQ.length=0;kmBusy=false}catch(e){}const L=document.querySelectorAll('.kmov');L.forEach(e=>e.remove());return L.length+(Q.length?1:0)});if(!m)break;await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}render()})}
  await p.evaluate(()=>{tab='inv';render()});await p.waitForTimeout(600);
  chk(tag,'big bag ≥40 items',n>=40,n);
  chk(tag,'ring kit is live (kriOn)',await p.evaluate(()=>typeof kriOn==='function'&&kriOn()));
  const ringOpen=()=>p.evaluate(()=>!!(window.kitRingItem&&kitRingItem.cur)||!!document.querySelector('.kri-pane,.kri-t'));
  /* a REAL tap (mouse at the element centre) */
  const COVERS='#kroul,#kroulw,#kload,#kboot,#klife,#kdaytc,.kroul,.kmov';
  const tapSel=async(sel,i)=>{await p.evaluate(c=>document.querySelectorAll(c).forEach(e=>e.remove()),COVERS);
   await p.evaluate(([sel,i])=>{const e=document.querySelectorAll(sel)[i];if(e)e.scrollIntoView({block:'center'})},[sel,i||0]);await p.waitForTimeout(400);
   /* the scene-change cover (#kveil, jscrv) waits for the scene pictures (CDN blocked here): wait until the tap point is the target itself */
   for(let k=0;k<40;k++){const ok=await p.evaluate(([sel,i])=>{const e=document.querySelectorAll(sel)[i];if(!e)return true;const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!(h&&(h===e||e.contains(h)))},[sel,i||0]);if(ok)break;await p.waitForTimeout(250)}
   const xy=await p.evaluate(([sel,i])=>{const e=document.querySelectorAll(sel)[i];if(!e)return null;const r=e.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;const h=document.elementFromPoint(x,y);
    return{x,y,ok:!!(h&&(h===e||e.contains(h))),hit:h?(h.id||h.className||h.tagName)+'':''}},[sel,i||0]);
   if(!xy)return false;if(!xy.ok)console.log('  (tap target',sel,'covered by',xy.hit,')');await p.mouse.click(xy.x,xy.y);await p.waitForTimeout(500);return true};
  const TILE='#panel [data-kinvkey="tutrang"][data-kinvi]';
  const wi=await p.evaluate(()=>{const o=KINV.reg.tutrang;return o.items.findIndex(x=>x.g&&IT[x.g.k]&&IT[x.g.k].sl&&!x.g.w&&!(IT[x.g.k].rk>S.rank))});
  chk(tag,'a wearable tile exists',wi>=0,wi);
  await p.screenshot({path:`${DIR}/${tag}-0-grid.jpg`,quality:70});
  /* tap 1: the tile → info in place */
  const t1=await tapSel(`${TILE}[data-kinvi="${wi}"]`);
  const s1=await p.evaluate(()=>{const d=document.querySelector('#panel .kinldet');const btn=d?[...d.querySelectorAll('button')].map(b=>(b.childNodes[0]&&b.childNodes[0].textContent||'').trim()):[];
   return{strip:!!d,name:d&&d.querySelector('.kinln')?d.querySelector('.kinln').textContent:'',btn,modal:!$('modal').hidden}});
  chk(tag,'tap 1 → info in place (strip, named)',t1&&s1.strip&&!!s1.name,s1);chk(tag,'tap 1 → no ring',!(await ringOpen()));chk(tag,'tap 1 → no pop-up',!s1.modal);
  await p.screenshot({path:`${DIR}/${tag}-1-info.jpg`,quality:70});
  /* tap 2: «Đeo» in the strip → worn */
  const t2=await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,#kdaytc,.kroul,.kmov').forEach(e=>e.remove());const d=document.querySelector('#panel .kinldet');const b=d&&[...d.querySelectorAll('button')].find(b=>/^(Đeo|Cài|Mặc|Tháo)/.test((b.childNodes[0]&&b.childNodes[0].textContent||'').trim()));if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,t:b.textContent.trim().slice(0,12)}});
  chk(tag,'«Đeo» in the strip',!!t2&&/^Đeo|^Cài|^Mặc/.test(t2.t),t2);
  if(t2){await p.mouse.click(t2.x,t2.y);await p.waitForTimeout(600)}
  const w1=await p.evaluate(wi=>{Q.length=0;try{closeModal()}catch(e){}const o=KINV.reg.tutrang;const x=o.items[wi];window.__kkK=x&&x.g&&x.g.k;return S.inv.some(e=>e&&e.k===window.__kkK&&e.w)},wi);
  chk(tag,'equipped in 2 taps',w1);chk(tag,'equip → no ring',!(await ringOpen()));
  await p.screenshot({path:`${DIR}/${tag}-2-worn.jpg`,quality:70});
  /* unequip: tap the (now worn) tile → «Tháo» */
  const ui=await p.evaluate(()=>{render();const o=KINV.reg.tutrang;return o.items.findIndex(x=>x.g&&x.g.k===window.__kkK&&x.g.w)});
  await tapSel(`${TILE}[data-kinvi="${ui}"]`);
  const t3=await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,#kdaytc,.kroul,.kmov').forEach(e=>e.remove());const d=document.querySelector('#panel .kinldet');const b=d&&[...d.querySelectorAll('button')].find(b=>/^(Đeo|Cài|Mặc|Tháo)/.test((b.childNodes[0]&&b.childNodes[0].textContent||'').trim()));if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,t:b.textContent.trim().slice(0,12)}});
  chk(tag,'«Tháo» in the strip',!!t3&&/^Tháo/.test(t3.t),{ui,t3,strip:await p.evaluate(()=>{const d=document.querySelector('#panel .kinldet');return d?d.textContent.slice(0,80):null})});
  if(t3){await p.mouse.click(t3.x,t3.y);await p.waitForTimeout(600)}
  const w2d=await p.evaluate(()=>({q:Q[0]&&(Q[0].t||Q[0].title||Q[0].pid)||null,m:!$('modal').hidden&&($('modal').textContent||'').slice(0,160),w:S.inv.filter(e=>e&&e.k===window.__kkK&&e.w).length,k:window.__kkK}));console.log('  after Tháo',JSON.stringify(w2d));await p.screenshot({path:`${DIR}/${tag}-3-off.jpg`,quality:70});
  const w2=await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}return !!window.__kkK&&!S.inv.some(e=>e&&e.k===window.__kkK&&e.w)});
  chk(tag,'unequipped in 2 taps',w2);chk(tag,'unequip → no ring',!(await ringOpen()));
  /* a «Bên mình» slot, a veil tile, a pet card: never the ring */
  await p.evaluate(()=>{render()});await p.waitForTimeout(300);
  if(await tapSel('#panel [data-keqk="tutrang"][data-keqi]',0)){chk(tag,'Bên mình slot → no ring',!(await ringOpen()));await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}render()})}
  if(await tapSel('#panel [data-vlpick]',0)){chk(tag,'veil tile → no ring',!(await ringOpen()));await p.evaluate(()=>{render()})}
  else console.log(tag,'(no veil tile drawn — skipped)');
  const pet=await p.evaluate(()=>{const h=document.createElement('div');h.id='kk89pet';h.innerHTML=typeof petPanelHTML==='function'?petPanelHTML():'';document.getElementById('panel').appendChild(h);return !!h.querySelector('.kpetcards > *')});
  if(pet&&await tapSel('#kk89pet .kpetcards > *',0)){chk(tag,'pet card → no ring',!(await ringOpen()))}
  await p.evaluate(()=>{const h=document.getElementById('kk89pet');if(h)h.remove()});
  chk(tag,'no page errors',!errs.length,errs.slice(0,3));
  await ctx.close()}
 await b.close();srv.close();console.log(FAIL.length?'kk89-tutrang-grid FAIL '+FAIL.join(' | '):'kk89-tutrang-grid PASS');process.exit(FAIL.length?1:0)})();
