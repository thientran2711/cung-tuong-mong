/* d-n6-tabscan (D-N6-ROWS law 11 scan): walks EVERY bottom tab and EVERY sub-tab (.ksub) of a fresh life and lists every tab row on the page
   (.ksub sub-tabs, .pctabs/.kcattabs filter rows, .kinvtabs item rows, .ktsub content rows) with each tab's count; flags (a) a tab whose count
   is 0 (should not be drawn: kit kitTab0) and (b) a Hành sự-type act filter tab (data-kcat) with fewer than BAL.pane.catMin cards.
   usage: node dev/test/d-n6-tabscan.js <url> [WxH] → prints JSON lines + a summary; exit 0 always (it is a scan, the gate is d-n6-rows.js) */
const {chromium}=require('playwright');const [,,URL,SZ]=process.argv;const [W,H]=(SZ||'755x1000').split('x').map(Number);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});
 await ctx.route(u=>!/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());const p=await ctx.newPage();
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1200);
 await p.evaluate(()=>{for(const id of ['kload','kroul','kroulw','dawn']){const x=document.getElementById(id);if(x)x.remove()}localStorage.clear();kitRoulette=o=>{try{o&&o.done&&o.done()}catch(e){}};SLOT=3;document.getElementById('title').hidden=true;window.__forceOrigin='tt';start();Q.length=0;document.getElementById('modal').hidden=true;tab='act';render();try{renderPanel()}catch(e){}});
 await p.waitForTimeout(800);
 const out=await p.evaluate(()=>{  const rows=[];const seen=new Set();const min=(BAL.pane&&BAL.pane.catMin)||2;/* LIVE has no BAL.pane: the MAIN 220 value */
  const grab=where=>{try{k3CatTabs()}catch(e){}const P=document.getElementById('panel');
   P.querySelectorAll('.ksub,.pctabs.kcattabs,.kinvtabs,.ktsub').forEach(r=>{if(r.closest('[hidden]'))return;const cls=[...r.classList].filter(c=>/^k|pct/.test(c)).join('.');
    const tabs=[...r.querySelectorAll(':scope > button, :scope > .pct, :scope > .ksubb')].map(x=>{const i=x.querySelector('i');return{l:x.textContent.replace(/\s+/g,' ').trim(),n:i?i.textContent.trim():null,kcat:x.dataset.kcat||null}});
    if(!tabs.length)return;const key=where+'|'+cls+'|'+tabs.map(t=>t.l).join(',');if(seen.has(key))return;seen.add(key);
    let cnt={};if(tabs.some(t=>t.kcat)){const G=r.dataset.g!=null?P.querySelectorAll('.cards')[+r.dataset.g]:null;if(G)[...G.querySelectorAll(':scope > button.ka')].forEach(c=>{const k=c.dataset.kart||'khac';cnt[k]=(cnt[k]||0)+1})}
    rows.push({where,row:cls,tabs:tabs.map(t=>t.l),zero:tabs.slice(1).filter(t=>t.n!=null&&/^0(\/0)?$/.test(t.n)).map(t=>t.l),underMin:tabs.filter(t=>t.kcat&&t.kcat!=='all'&&+(String(t.n||'').split('/')[1]||99)<min).map(t=>t.l)})})};
  grab('act');const heads=[...document.querySelectorAll('#tabs [data-tab]')].filter(x=>x.getClientRects().length).map(x=>x.dataset.tab).filter(x=>x!=='act');
  for(const h of heads){Q.length=0;const hb=document.querySelector(`#tabs [data-tab="${h}"]`);if(hb)hb.click();const subs=[...document.querySelectorAll('#panel .ksub:not(.kinvsub) .ksubb')].map(x=>x.dataset.ksub);
   if(!subs.length){tab=h;render();try{renderPanel()}catch(e){}grab(h);continue}for(const k of subs){Q.length=0;tab=k;render();grab(h+'>'+k);
    /* inner rows: every .ktsub / .kinvsub tab too */
    [...document.querySelectorAll('#panel [data-ktsub] [data-ktsv]')].map(x=>[x.closest('[data-ktsub]').dataset.ktsub,x.dataset.ktsv]).forEach(([key,v])=>{KTSUB[key]=v;renderPanel();grab(h+'>'+k+'>'+v)});
    [...document.querySelectorAll('#panel [data-kinvsub]')].map(x=>x.dataset.kinvsub).forEach(v=>{KINV_SUB=v;renderPanel();grab(h+'>'+k+'>'+v)})}}
  return rows});
 for(const r of out)console.log(JSON.stringify(r));
 console.log(`SUMMARY rows ${out.length} · rows with a 0-count tab ${out.filter(r=>r.zero.length).length} (${out.flatMap(r=>r.zero).join(', ')}) · filter tabs under catMin ${out.flatMap(r=>r.underMin).join(', ')||0}`);await b.close()})();
