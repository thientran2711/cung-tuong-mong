/* ACT-MERGE J4 test: tab doors (Học · Thêm người · Thưởng phạt · Dạy con · Mua đồ). usage: node dev/test/act-merge-j4.test.js [index.html] [WxH]
   Real taps on the real page: the tab shows ONE button per merged family, its option dialog lists every old way with its own reason,
   and choosing a way runs the old engine (cost taken / state changed). 0 page errors. */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const src=fs.readFileSync(path.join(__dirname,'act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:true,reducedMotion:'reduce',serviceWorkers:'block'});
const p=await ctx.newPage();const perr=[];p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2500);await p.evaluate(LIB);
const names=`(sel)=>[...document.querySelectorAll('#panel '+sel)].map(x=>{const k=x.querySelector('.kan');return (k?k.textContent:x.firstChild.textContent).replace(/\\s+/g,' ').trim()})`;
const E=(f,...a)=>p.evaluate(f,...a);
/* 1. Tài nghệ / Tứ đức: one «Học» per skill */
/* R11 (owner 27/11 ~06:33Z, OD): there is no «Học» door button any more — the môn CELL opens the môn frame (ktTnPop) that lists every way as its own act card (Tốn / Được) */
let r=await E(()=>{AA.scen('cao');AA.restore(1);AA.show(AA.surfaces().find(s=>s.id==='art'));
 const cells=document.querySelectorAll('#panel [data-tnmon]').length;const doors=document.querySelectorAll('#panel button[data-learndoor]').length;
 const old=[...document.querySelectorAll('#panel button[data-learn],#panel button[data-vlearn]')].length;
 const c=document.querySelector('#panel [data-tnmon]');if(c)c.click();return {cells,doors,old}});
await p.waitForTimeout(600);
const fr=await E(()=>{const m=document.querySelector('[data-tnpop]');const bs=m?[...m.querySelectorAll('button[data-learn],button[data-vlearn]')]:[];
 return {n:bs.length,o:bs.map(x=>(x.querySelector('.kan')||x).textContent.replace(/\s+/g,' ').trim().slice(0,40)),modes:bs.map(x=>x.dataset.mode)}});
ok(r.cells>=1,'môn cells shown on this sub-tab: '+r.cells);ok(r.doors===0,'no «Học» door button in the tab (R11: the frame is the door) ('+r.doors+')');ok(r.old===0,'no old Tự học/Học với thầy/… button left loose in the tab ('+r.old+')');
ok(fr.modes.includes('self')&&/Tự học/.test(fr.o.join()),'môn frame lists Tự học · '+fr.o.join(' / '));ok(fr.modes.some(x=>/teacher|th|master/.test(x)),'môn frame lists Học với thầy / ma ma / Thái hậu');
r=await E(()=>{const b=document.querySelector('[data-tnpop] button[data-mode="self"]');if(b)b.click();return {opened:!!(S.mg||document.querySelector('.kgdefer,#kg,.kgame')||Q.length||document.querySelector('#modal:not([hidden])'))}});
ok(r.opened,'choosing Tự học runs the old lesson flow');
/* 2. Cung nhân. LIVE: the tab card is info only + «Tìm gặp» (ACT-MOVE batch 2, OD 27/11 ~00:32Z), every act is on the person's STAGE pop-up (talkOpts → J1 DOOR engine).
   Her own servants' «Thưởng phạt» became the two tier doors «Nâng đỡ» (Nhẹ Ban thưởng · Vừa · Nặng) and «Xử trí» (review/serv-road, owner 30/11 ~02:25Z, dev/handover/briefs/serv-road.md) */
r=await E(()=>{AA.scen('cao');AA.restore(1);AA.show(AA.surfaces().find(s=>s.id==='staff:1'));const bs=[...document.querySelectorAll('#panel button')].filter(x=>x.querySelector('small,.kan')).map(x=>(x.querySelector('.kan')||x.firstChild).textContent.replace(/\s+/g,' ').trim());
 const s=S.staff[0];const L=talkOpts({kind:'serv',ref:s,sid:s.sid});const nd=L.find(a=>a.n==='Nâng đỡ');const xt=L.find(a=>a.n==='Xử trí');
 const b0=S.bac;const mem=nd&&nd.m.find(z=>/^Ban thưởng/.test(z.n));if(mem)mem.open();
 return {bs,A:L.map(a=>a.n),nd:nd&&nd.m.map(z=>z.n),xt:xt&&xt.m.map(z=>z.n),b0,b1:S.bac}});
ok(!r.bs.some(x=>/Thưởng|Phạt|Đổi người|Thêm/.test(x)),'Cung nhân tab card holds no act button (acts are on the stage): '+r.bs.join(' | '));
ok(r.A.includes('Nâng đỡ')&&r.A.includes('Xử trí')&&!r.A.some(x=>/^(Thưởng vô|Phạt vô|Đổi người|Thưởng phạt)/.test(x)),'servant stage pop-up: the two tier doors, no loose Thưởng/Phạt/Đổi người: '+r.A.join(' | '));
ok(r.nd&&r.nd.length>=2&&r.xt&&r.xt.length>=2,'doors list their ways — Nâng đỡ: '+(r.nd||[]).join(' / ')+' · Xử trí: '+(r.xt||[]).join(' / '));
ok(r.b1<r.b0,'Ban thưởng runs the old engine (Bạc '+r.b0+' → '+r.b1+')');
/* E-N4-SERV (LIVE, owner 30/11 ~02:40Z): «Thêm người hầu» is ONE row on her maid's stage (j15/j10 data-hire="any" → j29 hireCard, the kind = the person picked), no J4 door; no loose Thêm cung nữ / Thêm thái giám anywhere */
r=await E(()=>{AA.scen('cao');AA.restore(1);const L=talkOpts({kind:'maid',ref:S.maid});AA.show(AA.surfaces().find(s=>s.id==='staff:0'));const tab=[...document.querySelectorAll('#panel button')].map(x=>(x.querySelector('.kan')||x.firstChild).textContent.replace(/\s+/g,' ').trim()).filter(x=>/^Thêm/.test(x));return {A:L.map(a=>a.n),tab}});
ok(!r.A.some(x=>/^Thêm (cung nữ|thái giám)$/.test(x))&&!r.tab.some(x=>/^Thêm (cung nữ|thái giám)$/.test(x)),'no loose Thêm cung nữ / Thêm thái giám on her maid stage or tab: '+r.A.join(' | '));
ok(r.A.filter(x=>x==='Thêm người hầu').length===1,'one «Thêm người hầu» on her maid stage (E-N4-SERV): '+r.A.filter(x=>/^Thêm/.test(x)).join());
r=await E(()=>{const row=DOOR.byK('sj');return {sj:!!row&&row.n}});
ok(r.sj==='Thưởng phạt','doors are rows of J1\'s engine (DOOR.byK sj)');
/* 3. Hoàng tự */
r=await E(()=>{AA.scen('con');AA.restore(1);AA.show(AA.surfaces().find(s=>/^kid/.test(s.id)));const bs=[...document.querySelectorAll('#panel button')].filter(x=>x.querySelector('small')).map(x=>(x.querySelector('.kan')||x.firstChild).textContent.trim());return bs});
ok(r.length<=5&&r.includes('Dạy con'),'Hoàng tự ≤5 buttons: '+r.join(' | '));
/* 4. Tư trang */
r=await E(()=>{AA.scen('cao');AA.restore(1);AA.show(AA.surfaces().find(s=>s.id==='inv'));const bs=[...document.querySelectorAll('#panel button')].filter(x=>x.querySelector('small')).map(x=>(x.querySelector('.kan')||x.firstChild).textContent.trim());
 const d=document.querySelector('[data-ill="door"]');d.click();const o=Q[0].opts.map(x=>x.n+(x.off?'|off':''));const i=Q[0].opts.findIndex(x=>/Thái y viện/.test(x.n)&&!x.off);if(i>=0)chooseM(i);return {bs,o,next:Q[0]&&Q[0].t}});
ok(r.bs.filter(x=>/Mua đồ/.test(x)).length===1&&!r.bs.some(x=>/Sai cung nữ|Hối lộ|Chợ đen/.test(x)),'Tư trang: one «Mua đồ»: '+r.bs.join(' | '));
ok(/Thái y viện/.test(r.next||''),'way «Hối lộ người ở Thái y viện» opens the old item dialog: '+r.next);
r=await E(()=>({priv:typeof j4Door,door:typeof DOOR==='object'&&typeof DOOR.card==='function'}));ok(r.priv==='undefined'&&r.door,'ONE DOOR ENGINE: no private runner j4Door, cards come from DOOR.card');
r=await E(()=>{AA.scen('cao');AA.restore(1);AA.show(AA.surfaces().find(s=>s.id==='inv'));Q.length=0;document.querySelector('[data-ill="door"]').click();return {act:Q[0]&&Q[0].act,last:Q[0]&&Q[0].opts[Q[0].opts.length-1].n}});ok(r.act===1&&r.last==='Thôi','door card = act picker (act flag) with ✕ Thôi row');
ok(perr.length===0,'0 page errors '+JSON.stringify(perr));
await b.close();console.log(fail?'FAILED '+fail:'ALL PASS');process.exit(fail?1:0)})();
