/* scroll-keep probe (owner 29/11 18:12Z iPad: «Bên tab hành sự tôi đang kéo xuống xem mấy nút ở dưới thì cứ bị giựt ngược lên hàng đầu lại»).
   Hành sự tab scrolled to the bottom; fig-/por- pictures flaky (FLAKY share of requests abort) for DUR ms; counts render() / j59sched / j59lay
   and every scroll jump of every scroller.  usage: [DUR=180000] [FLAKY=0.5] node dev/test/scroll-keep-probe.js <index.html> [WxH] */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const path=require('path');const SRC=path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));
const [W,H]=(process.argv[3]||'1180x820').split('x').map(Number);const DUR=+(process.env.DUR||180000),FLAKY=+(process.env.FLAKY||0.5);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];if(process.env.STK)p.on('console',m=>{if(/^SET|scrollTop/.test(m.text()))console.log('C:',m.text().slice(0,900))});p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));let flaky=true;
 await p.route(/\/(fig|por)-[^/?]*\.webp/,r=>{if(flaky&&Math.random()<FLAKY)return r.abort('failed');return r.continue()});
 await p.goto('file://'+SRC,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1200);
 await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>setTimeout(r,2500));Q.length=0;document.getElementById('modal').hidden=true});
 await p.evaluate(()=>{['kdaytc','klife','kmrew','kxcatch','rtoast'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()})});
 await p.waitForFunction(()=>typeof FIGS!=='undefined'&&FIGS.length>100,null,{timeout:60000});
 await p.evaluate(()=>{tab='act';render();const C=window.__C={render:0,sched:0,lay:0,panel:0,stage:0};
  const w=(n,k)=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){C[k]++;return f.apply(this,arguments)}};
  w('render','render');w('renderPanel','panel');w('renderStage','stage');w('j59sched','sched');w('j59lay','lay');
  window.__scrollers=()=>{const out=[];const all=[document.scrollingElement,...document.querySelectorAll('*')];for(const e of all){if(!e)continue;const cs=e===document.scrollingElement?null:getComputedStyle(e);
    if(e.scrollHeight>e.clientHeight+4&&(e===document.scrollingElement||/(auto|scroll)/.test(cs.overflowY))&&e.clientHeight>20)out.push(e)}return out};
  window.__id=e=>e===document.scrollingElement?'DOC':(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):''));});
 await p.waitForTimeout(3000);
 const snap=()=>p.evaluate(()=>window.__scrollers().map(e=>[__id(e),Math.round(e.scrollTop),e.scrollHeight-e.clientHeight]));
 const toBottom=()=>p.evaluate(()=>{window.__scrollers().forEach(e=>{e.scrollTop=e.scrollHeight})});
 await toBottom();await p.waitForTimeout(300);const s0=await snap();console.log('scrollers at bottom:',JSON.stringify(s0));
 /* direct: one render() and one kitRenderSoon */
 if(process.env.STK)await p.evaluate(()=>{const el=document.getElementById('panel');const d=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop');Object.defineProperty(el,'scrollTop',{get(){return d.get.call(this)},set(v){console.log('SET',v,new Error().stack.split('\n').slice(2,6).join(' | '));d.set.call(this,v)},configurable:true})});
 await p.evaluate(()=>render());await p.waitForTimeout(400);const s1=await snap();console.log('after render():',JSON.stringify(s1));
 await toBottom();await p.evaluate(()=>kitRenderSoon(0));await p.waitForTimeout(600);console.log('after kitRenderSoon:',JSON.stringify(await snap()));
 await toBottom();await p.evaluate(()=>{for(const k in __C)__C[k]=0});
 const t0=Date.now();let jumps=[];let prev=await snap();
 while(Date.now()-t0<DUR){await p.waitForTimeout(500);const s=await snap();for(const [id,top,max] of s){const q=prev.find(x=>x[0]===id);if(q&&top<q[1]-20){jumps.push([((Date.now()-t0)/1000).toFixed(1),id,q[1],top]);}}
  prev=s;if(jumps.length&&jumps[jumps.length-1][0]===((Date.now()-t0)/1000).toFixed(1)){}
  await p.evaluate(()=>{window.__scrollers().forEach(e=>{if(e.scrollTop<e.scrollHeight-e.clientHeight-20)e.scrollTop=e.scrollHeight})});prev=await snap()}
 const C=await p.evaluate(()=>window.__C);
 console.log(`RESULT ${path.basename(SRC)} ${W}x${H} ${DUR/1000}s flaky=${FLAKY}: counts ${JSON.stringify(C)} jumps ${jumps.length}`,JSON.stringify(jumps.slice(0,12)));
 console.log('errors',errs.slice(0,3));await b.close()})();
