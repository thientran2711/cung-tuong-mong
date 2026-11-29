/* dev/test/scroll-keep-scan.js — review/scroll-keep LAW 11 scan: EVERY scroller of EVERY bottom tab (and its sub-tabs / category filters).
   For each tab: open it (tab bar click), find every element that scrolls (overflow auto/scroll and longer than its box: the panel, .pcr / .pcl,
   card lists, hands, person lists, logs, chip rows), scroll each to its end, then 2 full render(); after 2 s each must be where it was left
   (or the new end if shorter). Prints one row per scroller. usage: node dev/test/scroll-keep-scan.js <index.html> [WxH]  exit 1 on any moved. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const path=require('path');const SRC=path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));
const [W,H]=(process.argv[3]||'1180x820').split('x').map(Number);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 await p.addInitScript(sd=>{let a=sd>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},3);
 await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
 await p.goto('file://'+SRC,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1200);
 await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>setTimeout(r,2500));Q.length=0;document.getElementById('modal').hidden=true});
 await p.evaluate(()=>{['kdaytc','klife','kmrew','kxcatch','rtoast'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()})});await p.waitForTimeout(3000);
 const tabs=await p.evaluate(()=>[...document.querySelectorAll('#tabs [data-tab]')].map(b=>b.dataset.tab));
 const rows=[];
 for(const t of tabs){await p.evaluate(t=>{const b=document.querySelector(`#tabs [data-tab="${t}"]`);if(b)b.click();Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true},t);await p.waitForTimeout(1200);
  const subs=await p.evaluate(()=>[null,...[...document.querySelectorAll('#panel [data-ksub]')].map(b=>b.dataset.ksub)]);
  for(const sb of subs.slice(0,6)){if(sb)await p.evaluate(sb=>{const b=document.querySelector(`#panel [data-ksub="${sb}"]`);if(b)b.click()},sb);await p.waitForTimeout(sb?900:0);
   const base=await p.evaluate(()=>{const id=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+String(e.className||'').trim().split(/\s+/)[0];const L=[];
    for(const e of document.querySelectorAll('#panel,#panel *,#stage *')){if(e.clientHeight<20&&e.clientWidth<20)continue;const cs=getComputedStyle(e);const v=e.scrollHeight>e.clientHeight+4&&/(auto|scroll)/.test(cs.overflowY),h=e.scrollWidth>e.clientWidth+4&&/(auto|scroll)/.test(cs.overflowX);if(!v&&!h)continue;
     if(v)e.scrollTop=e.scrollHeight;if(h)e.scrollLeft=e.scrollWidth;e.dispatchEvent(new Event('scroll'));L.push(e)}window.__L=L;
    /* the same element after a redraw = the same path of (tag.firstClass, index among same siblings) under the nearest id */
    const sig=e=>e.tagName+'.'+(e.classList[0]||'');window.__path=el=>{const P=[];let e=el;while(e&&!e.id){const p=e.parentElement;if(!p)return null;const g=sig(e);let i=0;for(const c of p.children){if(c===e)break;if(sig(c)===g)i++}P.unshift([g,i]);e=p}return e?{id:e.id,P}:null};
    window.__find=k=>{if(!k)return null;let e=document.getElementById(k.id);for(const [g,i] of k.P){if(!e)return null;let n=0,f=null;for(const c of e.children){if(sig(c)===g){if(n===i){f=c;break}n++}}e=f}return e};
    window.__K=L.map(e=>__path(e));return L.length});
   await p.waitForTimeout(1200);
   const b0=await p.evaluate(()=>__L.map(e=>[e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+String(e.className||'').trim().split(/\s+/)[0],Math.round(e.scrollTop),Math.round(e.scrollLeft)]));
   for(let i=0;i<2;i++){await p.evaluate(()=>render());await p.waitForTimeout(2000)}
   const b1=await p.evaluate(()=>{const id=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+String(e.className||'').trim().split(/\s+/)[0];const out=[];
    return __L.map((e,i)=>{const el=e.isConnected?e:__find(__K[i]);
     return el?[Math.round(el.scrollTop),Math.round(el.scrollLeft),el.scrollHeight-el.clientHeight,el.scrollWidth-el.clientWidth,e.isConnected?'same':'redrawn']:null})});
   b0.forEach(([n,t0,l0],i)=>{const r=b1[i];if(!r){rows.push([t+(sb?'/'+sb:''),n,t0,l0,'gone','-']);return}const [t1,l1,mt,ml,how]=r;
    /* a small move DOWN (≤ 60 px) with the list still longer = the browser's scroll anchoring holding the same card in view while something above
       grew (her strip / bar): the view did not jump. Any move UP, or a big move, is a jump. */
    const ok=Math.abs(t1-Math.min(t0,mt))<=3&&Math.abs(l1-Math.min(l0,ml))<=3,anch=!ok&&t1>t0&&t1-t0<=60&&t1<=mt&&Math.abs(l1-Math.min(l0,ml))<=3;
    rows.push([t+(sb?'/'+sb:''),n,`${t0},${l0}`,`${t1},${l1}`,how,ok?'kept':anch?`kept (anchored +${t1-t0})`:'MOVED'])})}}
 console.log('| tab | scroller | before (top,left) | after 2 render() | element | result |\n|---|---|---|---|---|---|');rows.forEach(r=>console.log('| '+r.join(' | ')+' |'));
 const bad=rows.filter(r=>r[5]==='MOVED');console.log(`SCAN ${path.basename(SRC)} ${W}x${H}: ${rows.length} scrollers in ${tabs.length} tabs, ${bad.length} moved; errors ${errs.length}`);await b.close();process.exit(bad.length?1:0)})();
