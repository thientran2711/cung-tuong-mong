/* SRV-COUNT (owner 29/11 «lên Tần rồi mà cung nhân chỉ có 2 người»): every rank step brings the household up to BAL.promo.cap — her and NPCs,
   with holes left before the step (a servant died / rose / moved), after a cold-palace release, and on an old save (one-time catch-up).
   usage: node dev/test/srv-count.js <game url> → table rows "case | rank step | table | before | after | OK/SHORT"; exit 1 on any SHORT. */
const {chromium}=require('playwright');const URL=process.argv[2]||'file://'+require('path').resolve(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820},serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:120000});await p.waitForTimeout(1500);
const rows=await p.evaluate(async()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;
 for(let i=0;i<80;i++){start();if(!isSrv()&&S.rank===0)break}const W=ms=>new Promise(r=>setTimeout(r,ms));const out=[];
 const clr=()=>{try{document.querySelectorAll('.kmov').forEach(e=>e.remove());KMQ.length=0;kmBusy=false}catch(e){}Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true};
 const holes=(q,k)=>{for(let i=0;i<k;i++){const L=(q.staff||[]).filter(s=>!s.coop&&!s.eid);if(!L.length)break;q.staff.splice(q.staff.indexOf(L[L.length-1]),1)}};
 const rec=(cs,step,q,bef)=>{const c=capOf(q),h=hhHas(q);out.push([cs,step,c.join('+'),bef.join('+'),h.join('+'),h[0]>=c[0]&&h[1]>=c[1]?'OK':'SHORT'])};
 render();clr();
 for(const k of [1,2])for(let r=0;r<7;r++){S.rank=r;S.prSeen.r=r;S.prFix1=1;S.staff=(S.staff||[]).filter(s=>!s.eid)/* a queen-seat named woman (jstaff eid) leaves on the Hoàng hậu→Đáp ứng jump of this scan */;capTrim(S);Q.length=0;prStaff(S);holes(S,k);const bef=hhHas(S);S.rank=r+1;render();await W(150);clr();rec('her, '+k+' hole(s)',RANKS[r].n+'→'+prRankName(r+1),S,bef)}
 S.rank=3;S.prSeen.r=3;prStaff(S);S.out=1;render();await W(150);clr();capSweep();const b1=hhHas(S);S.out=0;render();await W(150);clr();rec('her, cold palace release','Lãnh cung→Tần',S,b1);
 holes(S,2);delete S.prFix1;const b2=hhHas(S);render();await W(150);clr();rec('her, old save short','load at Tần',S,b2);
 const v=rivals.find(x=>x.alive!==false&&!x.out&&!x.coop&&!x.queen&&rkOf(x)<6);
 for(const k of [1,2])for(let r=0;r<6;r++){v.rank=r;v.prSeen=r;capTrim(v);prStaff(v);holes(v,k);const bef=hhHas(v);v.rank=r+1;prNpcScan();rec('NPC, '+k+' hole(s)',RANKS[r].n+'→'+RANKS[r+1].n,v,bef)}
 v.rank=3;v.prSeen=3;prStaff(v);v.out=1;prNpcScan();v.staff=[];const b3=hhHas(v);v.out=0;prNpcScan();rec('NPC, cold palace release','Lãnh cung→Tần',v,b3);
 return out});
console.log('| case | step | table | before | after | |\n|---|---|---|---|---|---|');for(const r of rows)console.log('| '+r.join(' | ')+' |');
const bad=rows.filter(r=>r[5]!=='OK').length;console.log(`srv-count: ${rows.length} rows, ${bad} SHORT, page errors: ${errs.length?errs.join(' / '):'none'}`);await b.close();process.exit(bad||errs.length?1:0)})();
