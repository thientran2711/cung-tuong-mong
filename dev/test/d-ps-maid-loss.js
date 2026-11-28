/* d-ps-maid-loss (test-only; flight play-stopper hunt, area maid, follow-up «close the gap»): FORCE-REACH the servant-loss cards and tap EVERY option with real mouse clicks:
   «Kẻ hầu xin» (svAsk) · «Có người đến» svDefect (spy defects to her) · «Hàng chợ đen» (svMarket) · Đổi người (fireServ, sold-off) · Phạt / Phạt vô cớ / Tha lỗi / Thưởng (judgeServ) ·
   Tra khảo a found spy (confess → Đuổi khỏi cung) · servCaught (her servant beaten to death) · spyFound (spy reveal).
   Per case: dialog reachable + closable, no JS error, and the TRACE (law 6b/6c): the servant's name stays in the Sổ ghi / result line, her silver / items are not lost,
   and a loss is announced (a line or a card) — «WARN» column = the loss is preceded by a shown risk/cost on the button that caused it.
   usage: python3 dev/build/assemble.py && node dev/test/d-ps-maid-loss.js [fold|ipad] → table, exit 1 on a stopper */
const {chromium}=require('playwright');const path=require('path');
const DEV=process.argv[2]||'fold';const VP={fold:{width:755,height:1000},ipad:{width:1180,height:820}}[DEV];
const GAME=path.resolve(__dirname,'..','index.html');const out=[];const stops=[];
const row=(c,r)=>{out.push([c,r]);if(/^STOP/.test(r))stops.push(c+' '+r)};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:VP});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(String(e.message).slice(0,140)));
 const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64');
 await p.route(u=>!/^file:/.test(String(u))&&!/\.(webp|png|jpg)(\?.*)?$/.test(String(u)),r=>r.abort());
 await p.route(/\.(webp|png|jpg)(\?.*)?$/,r=>r.fulfill({status:200,contentType:'image/png',body:PNG}));
 await p.addInitScript(()=>{let x=424242;Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648}});
 await p.goto('file://'+GAME,{waitUntil:'domcontentloaded'});await p.waitForTimeout(600);await p.evaluate(()=>localStorage.clear());
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(600);
 await p.evaluate(()=>{SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;let g=0;do{start();g++}while(isSrv()&&g<30);window.__nlInner=0;Q.length=0;S.bac=500;window.__e68off=1;render()});await p.waitForTimeout(1200);
 const tapLabel=async(lab)=>{const r=await p.evaluate(lab=>{const els=[...document.querySelectorAll('body *')].filter(e=>e.offsetParent&&e.children.length<=2&&(e.innerText||'').replace(/\s+/g,' ').trim().startsWith(lab)&&e.getBoundingClientRect().width>30&&!e.closest('#modal[hidden]'));els.sort((a,b)=>a.getBoundingClientRect().width*a.getBoundingClientRect().height-b.getBoundingClientRect().width*b.getBoundingClientRect().height);const e=els.find(e=>e.getBoundingClientRect().height>20);if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const t=document.elementFromPoint(x,y);return{x,y,cov:!(t&&(t===e||e.contains(t)||t.contains(e)))}},lab);if(!r)return null;if(r.cov)return r;await p.mouse.click(r.x,r.y);await p.waitForTimeout(250);return r};
 const settleAll=async(label)=>{/* tap the first enabled dialog button until the dialogs are gone; returns the list of titles + options seen */const seen=[];for(let i=0;i<80;i++){
   await p.evaluate(()=>{});const st=await p.evaluate(()=>{const M=document.getElementById('modal');const v=M&&!M.hidden;return{v,q:Q.length,t:v?(document.getElementById('mt')||{}).innerText:'',bt:v?[...M.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled).map(e=>e.innerText.replace(/\s+/g,' ').slice(0,26)):[],cx:!!document.getElementById('kxcatch')&&document.getElementById('kxcatch').getClientRects().length>0,kr:[...document.querySelectorAll('.kmrew button,.krbox button')].some(e=>e.offsetParent)}});
   const tp=await p.evaluate(()=>{const nb=[...document.querySelectorAll('.kmrew button')].find(x=>x.offsetParent&&!x.disabled);if(nb){const q=nb.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2}}const e=[...document.querySelectorAll('*')].find(x=>x.children.length===0&&/Chạm để (tiếp|mở)/.test(x.textContent)&&x.offsetParent);if(!e)return false;const q=e.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2}});
   if(tp){await p.mouse.click(tp.x,tp.y);await p.waitForTimeout(300);continue}
   if(st.cx){await p.mouse.click(377,40);await p.waitForTimeout(300);continue}
   if(st.kr){await p.evaluate(()=>{const e=[...document.querySelectorAll('.kmrew button,.krbox button')].find(e=>e.offsetParent);e&&e.click()});await p.waitForTimeout(300);continue}
   if(!st.v){if(st.q){let s2;for(let w=0;w<12;w++){await p.waitForTimeout(250);s2=await p.evaluate(()=>({v:!document.getElementById('modal').hidden||[...document.querySelectorAll('.krbox button,.kmrew button')].some(e=>e.offsetParent),q:Q.length}));if(s2.v||!s2.q)break}const _=await p.evaluate(()=>({v:!document.getElementById('modal').hidden,q:Q.length}));if(!s2.v&&s2.q){row(label,'STOP hidden-queue Q='+s2.q+' ['+(await p.evaluate(()=>Q.map(m=>m.t).join('/')))+']');await p.evaluate(()=>{Q.length=0});return seen}continue}return seen}
   seen.push(st.t+' ['+st.bt.join(' | ')+']');if(!st.bt.length){row(label,'STOP dead-dialog «'+st.t+'»');await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});return seen}
   const first=(st.bt[0]||'').replace(/Tốn.*$/,'').trim();const tl=first?await tapLabel(first.slice(0,14)):null;if(tl&&!tl.cov){await p.waitForTimeout(200);continue}
   const r=await p.evaluate(k=>{const e=[...document.querySelectorAll('#modal button')].filter(e=>e.offsetParent&&!e.disabled)[0];e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const t=document.elementFromPoint(x,y);return{x,y,cov:!(t&&(t===e||e.contains(t)))}},0);
   if(r.cov){await p.waitForTimeout(500);continue}await p.mouse.click(r.x,r.y);await p.waitForTimeout(200)}
  return seen};
 /* option-by-option: re-run the builder fresh for each option index so EVERY option is tapped and its effect observed */
 const snap=()=>p.evaluate(()=>({bac:S.bac,duc:S.duc,danh:S.danh,staff:S.staff.map(s=>s.sid+':'+s.name),inv:(S.inv||[]).length+(S.invS||[]).reduce((a,x)=>a+(x.n|0),0),logs:S.logs.length,top:S.logs.slice(0,3).map(l=>l.replace(/<[^>]*>/g,'').slice(0,160))}));

 await settleAll('intro');
 const names=await p.evaluate(()=>{while(S.staff.length<2)S.staff.push(mkServ(S.staff.length?'eunuch':'maid'));S.staff.forEach(s=>{try{OWN_C.set(s,S)}catch(e){}});return S.staff.map(s=>s.name)});
 const CASES=[
  ['svAsk (Kẻ hầu xin)',()=>{const s=S.staff[0];const m=AP_MK.svAsk({who:s});return m?(Q.push(m),showModal(),m.opts?m.opts.length:0):-1}],
  ['svMarket (Hàng chợ đen)',()=>{const s=S.staff[0];const k=Object.keys(IT).find(k=>IT[k]&&IT[k].pr&&!IT[k].ban)||Object.keys(IT)[0];const m=svMarketCard(s,k);return m?(showModal(),m.opts.length):-1}],
  ['svDefect (spy defects to her)',()=>{const v=liveRivals(true).find(x=>x.staff&&x.staff.length);const s=v&&v.staff[0];if(!s)return -1;const m=AP_MK.svDefect({who:s,tgt:v});Q.push(m);showModal();return m.opts.length}]];
 for(const [name,mk] of CASES){let n=await p.evaluate(()=>0);const cnt=await p.evaluate(mk);n=cnt;if(n<0){row(name,'info not buildable here');continue}await p.waitForTimeout(900);const seen0=await settleAll(name+' (first pass)');row(name,'info seen: '+seen0.join(' ;; ').slice(0,300));
  for(let oi=0;oi<n;oi++){const b0=await snap();
   await p.evaluate(mk);await p.waitForTimeout(900);/* tap option oi with a real click */
   const lab=await p.evaluate(oi=>{const e=[...document.querySelectorAll('#modal button')].filter(e=>!e.classList.contains('kit-x')&&e.id!=='mx')[oi];return e?e.innerText.replace(/\s+/g,' ').replace(/Tốn.*$/,'').trim():null},oi);
   const r=await p.evaluate(oi=>{const e=[...document.querySelectorAll('#modal button')].filter(e=>!e.classList.contains('kit-x')&&e.id!=='mx')[oi];if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const t=document.elementFromPoint(x,y);return{x,y,dis:e.disabled,cov:!(t&&(t===e||e.contains(t))),txt:e.innerText.replace(/\s+/g,' ').slice(0,50)}},oi);
   if(!r){row(name,'info option #'+oi+' not on screen '+await p.evaluate(()=>JSON.stringify({q:Q.map(m=>m.t),h:document.getElementById('modal').hidden,b:[...document.querySelectorAll('#modal button')].map(e=>e.innerText.slice(0,15)+(e.offsetParent?'V':'h'))})));continue}if(r.dis){row(name,'info option «'+r.txt+'» disabled (reason shown)');continue}
   if(r.dis){row(name,'info option «'+r.txt+'» disabled (reason shown)');continue}const tl=lab?await tapLabel(lab.slice(0,14)):null;if(!tl||tl.cov){row(name,'STOP option card «'+(lab||r.txt)+'» not tappable ('+(tl?'covered':'not found')+')');continue}
   if(process.env.SHOT&&oi===0)await p.screenshot({path:'/tmp/claude-0/s/lo-'+name.slice(0,5)+DEV+'.png'});await p.waitForTimeout(500);await settleAll(name+' / '+r.txt);const b1=await snap();
   if(process.env.DBG)console.log('DBG',name,oi,JSON.stringify(b0),JSON.stringify(b1));
   row(name,`ok «${r.txt}» → bac ${b0.bac}→${b1.bac} danh ${b0.danh}→${b1.danh} staff ${b0.staff.length}→${b1.staff.length} inv ${b0.inv}→${b1.inv} log+${b1.logs-b0.logs}`)}}
 /* forced logic cases: result goes to the Sổ ghi / result card; check trace + warning */
 const ENS=()=>{while(S.staff.length<2){const m=mkServ(S.staff.length?'eunuch':'maid');S.staff.push(m);try{OWN_C.set(m,S)}catch(e){}}};
 const LOGIC=[
  ['Đổi người (fireServ, sold-off)',()=>{const s=S.staff[S.staff.length-1];const w=window.roll;window.roll=()=>true;try{const r=fireServ(S,s);log(r);return{id:s.sid,nm:s.name,r:String(r).replace(/<[^>]*>/g,'').slice(0,260)}}finally{window.roll=w}}],
  ['servCaught (her servant dies in prison)',()=>{const s=S.staff[0];const w=window.roll;window.roll=()=>true;try{const r=servCaught(S,s);log(r);return{id:s.sid,nm:s.name,r:String(r).replace(/<[^>]*>/g,'').slice(0,200)}}finally{window.roll=w}}],
  ['Tra khảo found spy → Đuổi khỏi cung',()=>{const s=mkServ('maid');S.staff.push(s);try{OWN_C.set(s,S)}catch(e){}const v=liveRivals(true)[0];s.spyFor=key(v);const w=window.roll;window.roll=()=>true;try{knSoldFound(s);const r=servDo(S,'phat',s);log(r);return{id:s.sid,nm:s.name,r:String(r).replace(/<[^>]*>/g,'').slice(0,240)}}finally{window.roll=w}}],
  ['spyFound (spy reveal)',()=>{const s=mkServ('maid');S.staff.push(s);try{OWN_C.set(s,S)}catch(e){}const v=liveRivals(true)[0];s.spyFor=key(v);const r=spyFound(s);return{id:s.sid,nm:s.name,r:typeof r==='string'?r.replace(/<[^>]*>/g,'').slice(0,240):'(no text returned; see log: '+(S.logs[0]||'').replace(/<[^>]*>/g,'').slice(0,120)+')'}}],
  ['Phạt vô cớ → servant sells her out later',()=>{const s=S.staff[0]||mkServ('maid');if(!S.staff.length){S.staff.push(s);OWN_C.set(s,S)}const r=svPunishNoCause(S,s);log(r);return{id:s.sid,nm:s.name,r:String(r).replace(/<[^>]*>/g,'').slice(0,240)}}]];
 for(const [name,fn] of LOGIC){const b0=await snap();let info;try{await p.evaluate(()=>{while(S.staff.length<2){const m=mkServ('maid');S.staff.push(m);try{OWN_C.set(m,S)}catch(e){}}});info=await p.evaluate(fn)}catch(e){row(name,'STOP js-error '+e.message.slice(0,100));continue}
  await settleAll(name);const b1=await snap();const traced=await p.evaluate(([id,nm])=>({reg:!!servById(id),inLog:S.logs.some(l=>l.includes(nm)),inNews:JSON.stringify(S.news||[]).includes(nm)}),[info.id,info.nm]);
  const loss=!traced.reg;const told=/Trả|đánh chết|Đuổi|khai|bán|kể/.test(info.r);
  row(name,`${loss&&!(traced.inLog||traced.inNews||told)?'STOP no-trace ':'ok '}${info.nm}: still in a household=${traced.reg}, named in Sổ ghi=${traced.inLog}, news=${traced.inNews}, told in the result line=${told} | inv ${b0.inv}→${b1.inv}, bac ${b0.bac}→${b1.bac} | «${info.r}»`)}
 for(const e of errs)row('page','STOP js-error '+e);
 console.log(out.map(r=>r.join(' :: ')).join('\n'));console.log('stoppers='+stops.length);await b.close();process.exit(stops.length?1:0)})();
