/* dev/test/scroll-keep.js — review/scroll-keep (owner 29/11 18:12Z iPad 1180x820: «Bên tab hành sự tôi đang kéo xuống xem mấy nút ở dưới thì cứ bị
   giựt ngược lên hàng đầu lại»). Hành sự tab scrolled to the bottom (every scroller she scrolled), then:
   A. 6 full render() calls → every scrolled scroller stays where she left it (±3 px, or the new bottom if the content is shorter).
   B. portraits fail (CDN line down), their 60 s re-ask comes due, the line comes back and they LAND → 0 full render() from the landings
      (swapped in place / idle), scroll unchanged.
   C. DUR ms (default 180 s) of flaky pictures (FLAKY share of fig-/por- requests abort) with the panel at the bottom: 0 scroll jumps; the j59 5 s
      watch re-lays at most once a minute per unchanged missing set (j59lay calls counted).
   D. her own scroll right after a render is never fought (wheel up → the panel moves up and stays).
   usage: [DUR=180000] node dev/test/scroll-keep.js <index.html> [WxH,...]   exit 1 on FAIL. MUTATE: LIVE be5d963e index.html → FAIL A. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const path=require('path');const SRC=path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));
const SIZES=(process.argv[3]||'1180x820,755x1000').split(',');const DUR=+(process.env.DUR||180000),FLAKY=+(process.env.FLAKY||0.5),SEED=+(process.env.SEED||3),ONLY=process.env.ONLY||'';
(async()=>{const b=await chromium.launch();let fails=0;const chk=(n,ok,v)=>{console.log((ok?'ok  ':'FAIL')+' '+n+' '+JSON.stringify(v).slice(0,700));if(!ok)fails++};
 for(const wh of SIZES){const [W,H]=wh.split('x').map(Number);const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
  /* one fixed life (seeded Math.random) so the short-deck case (bottom → top) is played every run */
  await p.addInitScript(sd=>{let a=sd>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},SEED);
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));let mode='ok';
  await p.route(/\/(fig|por)-[^/?]*\.webp/,r=>{if(mode==='porDown'&&/\/por-/.test(r.request().url()))return r.abort('failed');if(mode==='flaky'&&Math.random()<FLAKY)return r.abort('failed');return r.continue()});
  await p.goto('file://'+SRC,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1200);
  await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>setTimeout(r,2500));Q.length=0;document.getElementById('modal').hidden=true});
  await p.evaluate(()=>{['kdaytc','klife','kmrew','kxcatch','rtoast'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()})});
  await p.waitForFunction(()=>typeof FIGS!=='undefined'&&FIGS.length>100,null,{timeout:60000});
  await p.evaluate(()=>{const tb=document.querySelector('#tabs [data-tab="act"]');if(tb)tb.click();else{tab='act';render()}const C=window.__C={render:0,lay:0};const w=(n,k)=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){C[k]++;return f.apply(this,arguments)}};w('render','render');w('j59lay','lay');
   window.__sc=()=>{const out=[];for(const e of [document.scrollingElement,...document.querySelectorAll('#panel,#panel *,#stage *,#modal *')]){if(!e||e.clientHeight<20)continue;const cs=e===document.scrollingElement?null:getComputedStyle(e);if(e.scrollHeight>e.clientHeight+4&&(!cs||/(auto|scroll)/.test(cs.overflowY)))out.push(e)}return out};
   window.__id=e=>e===document.scrollingElement?'DOC':(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+String(e.className||'').trim().split(/\s+/)[0]);
   window.__bottom=()=>{const L=__sc();L.forEach(e=>{e.scrollTop=e.scrollHeight});return L.map(e=>[__id(e),Math.round(e.scrollTop)])};
   window.__snap=()=>__sc().map(e=>[__id(e),Math.round(e.scrollTop),e.scrollHeight-e.clientHeight])});
  await p.waitForTimeout(3000);
  /* A: every Hành sự category (Tất cả + each filter: short lists are the «lên hàng đầu» case), scrolled to the bottom, then 3 render() each;
     each render checked once the cards have settled (2 s): back where she left it (or the bottom if the list is now shorter) */
  const cats=await p.evaluate(()=>[...document.querySelectorAll('#panel .kcattabs [data-kcat]')].map(b=>b.dataset.kcat));
  const moved=[];let nsc=0,nlong=0;for(const c of (cats.length?cats:['all'])){await p.evaluate(c=>{const b=document.querySelector(`#panel .kcattabs [data-kcat="${c}"]`);if(b)b.click()},c);await p.waitForTimeout(700);
   await p.evaluate(()=>__bottom());await p.waitForTimeout(1200);const base=await p.evaluate(()=>__snap());nsc=Math.max(nsc,base.length);if(base.some(x=>x[1]>0))nlong++;
   for(let i=0;i<3;i++){await p.evaluate(()=>render());await p.waitForTimeout(2000);const s=await p.evaluate(()=>__snap());
    for(const [id,top] of base){const q=s.find(x=>x[0]===id);if(!q)continue;const want=Math.min(top,q[2]);if(Math.abs(q[1]-want)>3)moved.push([c,i,id,top,q[1],q[2]])}}}
  await p.evaluate(()=>{const b=document.querySelector('#panel .kcattabs [data-kcat="all"]');if(b)b.click()});await p.waitForTimeout(700);
  chk(`${wh} A: ${cats.length} Hành sự lists (${nlong} scrollable) × 3 render(): every scrolled scroller stays in place`,nlong>0&&!moved.length,{moved:moved.slice(0,8)});
  if(ONLY==='A'){await p.close();continue}
  /* B */
  mode='porDown';await p.evaluate(()=>{for(const k in PORK)delete PORK[k];render()});await p.waitForTimeout(12000);
  const failed=await p.evaluate(()=>Object.keys(PORK).filter(k=>PORK[k]===0).length);
  await p.evaluate(()=>{for(const k in PORKT)PORKT[k]=0;__bottom()});await p.waitForTimeout(1200);mode='ok';
  const b0=await p.evaluate(()=>__snap());await p.evaluate(()=>{render();__C.render=0;window.__RS=[];const k0=kitRenderSoon;kitRenderSoon=function(){__RS.push(new Error().stack.split('\n').slice(2,4).join(' | ').replace(/file:[^ )]*\//g,''));return k0.apply(this,arguments)}});const t0=Date.now();let landed=0;
  while(Date.now()-t0<25000){landed=await p.evaluate(()=>Object.keys(PORK).filter(k=>PORK[k]===1).length);await p.waitForTimeout(1000);if(Date.now()-t0>12000)break}
  await p.waitForTimeout(2000);const C=await p.evaluate(()=>window.__C);const b1=await p.evaluate(()=>__snap());
  const mv=b0.filter(([id,top])=>{const q=b1.find(x=>x[0]===id);return q&&Math.abs(q[1]-Math.min(top,q[2]))>3});
  /* a stand-in face SHARED by several portraits (a generated data: face) cannot be swapped in place without knowing whose <img> it is: that one
     landing keeps the old idle redraw (waits for a still moment, scroll kept); every portrait with its own stand-in lands with 0 renders */
  const shared=await p.evaluate(()=>typeof PORFB==='undefined'?0:Object.values(PORFB).filter(v=>v.size>1).length);
  chk(`${wh} B: ${failed} portraits failed then ${landed} landed → full render() only for the ${shared} shared stand-in(s) (${C.render}), scroll unchanged`,failed>0&&landed>0&&C.render<=shared&&!mv.length,{failed,landed,renders:C.render,mv,soon:await p.evaluate(()=>__RS.slice(0,4)),shared:await p.evaluate(()=>typeof PORFB==='undefined'?[]:Object.entries(PORFB).filter(([k,v])=>v.size>1).map(([k,v])=>[k.slice(-50),[...v].map(x=>x.slice(-40))]).slice(0,4))});
  /* C */
  mode='flaky';await p.evaluate(()=>{__bottom();__C.render=0;__C.lay=0});await p.waitForTimeout(800);let prev=await p.evaluate(()=>__snap());const jumps=[];const t1=Date.now();
  while(Date.now()-t1<DUR){await p.waitForTimeout(500);const s=await p.evaluate(()=>__snap());for(const [id,top,max] of s){const q=prev.find(x=>x[0]===id);if(q&&top<Math.min(q[1],max)-3)jumps.push([((Date.now()-t1)/1000).toFixed(1),id,q[1],top])}prev=s}
  const C2=await p.evaluate(()=>window.__C);
  chk(`${wh} C: ${DUR/1000} s flaky pictures at the bottom: 0 scroll jumps; j59 watch ≤ 1 re-lay a minute (lay ${C2.lay}, render ${C2.render})`,!jumps.length&&C2.lay<=Math.ceil(DUR/60000)+2,{jumps:jumps.slice(0,6),C2});
  /* D */
  mode='ok';const pn=await p.evaluate(()=>{const P=document.getElementById('panel');P.scrollTop=P.scrollHeight;return Math.round(P.scrollTop)});await p.waitForTimeout(900);
  /* a scene that opened during the long run (a .km moment box) may cover the panel: close it as the boot does for the day cards */
  await p.evaluate(()=>{const P=document.getElementById('panel'),r=P.getBoundingClientRect();for(let i=0;i<4;i++){const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!e||P.contains(e))break;let t=e;while(t.parentElement&&t.parentElement!==document.body&&!t.parentElement.contains(P))t=t.parentElement;if(t.contains(P))break;t.remove()}});
  /* a point of the panel nothing covers (the stage's floating boxes can sit over its middle) */
  const box=await p.evaluate(()=>{const P=document.getElementById('panel'),r=P.getBoundingClientRect();for(let fy=.5;fy<.95;fy+=.05)for(let fx=.2;fx<.9;fx+=.1){const x=r.left+r.width*fx,y=r.top+r.height*fy,e=document.elementFromPoint(x,y);if(e&&P.contains(e))return [x,y]}return [r.left+r.width/2,r.top+r.height/2]});
  const hit=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e?__id(e)+' in panel:'+!!(e.closest&&e.closest('#panel')):'none'},box);
  await p.evaluate(()=>render());await p.mouse.move(box[0],box[1]);for(let i=0;i<6;i++){await p.mouse.wheel(0,-100);await p.waitForTimeout(30)}await p.waitForTimeout(1200);
  const after=await p.evaluate(()=>Math.round(document.getElementById('panel').scrollTop));
  chk(`${wh} D: her wheel up right after a render is not fought (${pn} → ${after})`,pn<20||after<pn-300,{pn,after,hit});
  chk(`${wh} no page errors`,!errs.length,errs.slice(0,3));await p.close()}
 await b.close();console.log(fails?'SCROLL-KEEP FAIL '+fails:'SCROLL-KEEP PASS');process.exit(fails?1:0)})();
