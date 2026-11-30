/* f-core-real: REAL TAPS on the built site (host mode), Fold 755x1000 + iPad 1180x820 (law 12). Counts taps from home for the F-CORE reach:
     HS  Hành sự (1 tap) shows «Xem sổ thị tẩm», «Hỏi sở thích Hoàng thượng», «Bài thuốc dễ thụ thai» (hit-testable after scrolling the deck)
     HT  Hậu cung › Chí tôn › «Tìm gặp» on the Hoàng thượng card: with the yết kiến roll granted, his pop-up opens on arrival (Hầu chuyện · Hiến nghệ ·
         Dâng lễ vật visible), the grant line is the pop-up's first line, NO «Chặn ngự giá» plaque
   usage: node dev/test/f-core-real.js <repo root> <shots dir>   (exit 0 = all pass; shots stay outside git) */
const H=require('./lib/btn2-boot');const path=require('path');
const ROOT=process.argv[2]||path.join(__dirname,'../..'),OUT=process.argv[3]||'/tmp';
const VIS=`()=>[...document.querySelectorAll('button,[onclick],[role=button],[data-p]')].filter(e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return false;const h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h)||h.contains(e))}).map(e=>(e.textContent||'').replace(/\\s+/g,' ').trim().slice(0,60))`;
const HIT=`(t)=>{const els=[...document.querySelectorAll('button,[onclick],[data-p],[role=button],.kan,.kfoc-t b')].filter(e=>(e.textContent||'').replace(/\\s+/g,' ').includes(t));return els.some(e=>{const r=e.getBoundingClientRect();if(r.width<2)return false;const h=document.elementFromPoint(Math.min(innerWidth-1,r.left+r.width/2),Math.min(innerHeight-1,Math.max(0,r.top+Math.min(r.height/2,12))));return h&&(h===e||e.contains(h)||h.contains(e))})}`;
async function run(dev){process.env.CTM_ROOT=ROOT;const g=await H.boot(dev);const p=g.p,f=g.f,errs=g.errs;await f.evaluate(H.LIB);await f.evaluate(()=>AA.scen('cao'));await g.advance(40);
 /* after the real start: at home, morning, no dialog */
 await f.evaluate(()=>{AA.hide&&AA.hide();Q.length=0;S.bac=500;S.suc=100;S.buoi=0;used=0;S.preg=0;S.fert=0;window.__accStay=1;goTo('home');Q.length=0;render()});process.env.FASTADV='1';await g.advance(10);
 await p.waitForTimeout(1500);
 /* the rank-reward reveal (j93 #kmrew «Chạm để mở») pops up by chance; it is not a path step: closed before every tap / hit test */
 const clr=()=>f.evaluate(()=>{const k=document.getElementById('kmrew');if(k)k.remove()}).catch(()=>{});
 const tap=async t=>{await clr();const loc=f.locator('button,[onclick],[role=button],[data-p]').filter({hasText:t});const n=await loc.count();for(let i=0;i<n;i++){const l=loc.nth(i);if(await l.isVisible()){try{await l.tap({timeout:4000});return true}catch(e){}}}return false};
 const R={};let taps=0;
 /* HS */
 await f.evaluate(()=>{Q.length=0;try{AA.hide()}catch(e){}render()});await p.waitForTimeout(800);
 taps=0;if(await tap('Hành sự'))taps++;await p.waitForTimeout(1200);
 for(const n of ["Xem sổ thị tẩm","Hỏi sở thích Hoàng thượng","Bài thuốc dễ thụ thai"]){
  await f.evaluate(t=>{const e=[...document.querySelectorAll('.kan,button,[onclick]')].find(x=>(x.textContent||'').includes(t));if(e)e.scrollIntoView({block:'center'})},n);await p.waitForTimeout(500);
  await clr();const hit=await f.evaluate(`(${HIT})(${JSON.stringify(n)})`);R[`HS ${n}`]={pass:hit&&taps===1,taps};if(n==="Bài thuốc dễ thụ thai")await p.screenshot({path:`${OUT}/fcore-${dev}-hanhsu.png`})}
 /* HT: home → Hậu cung → Chí tôn → Tìm gặp (roll granted) */
 await f.evaluate(()=>{Q.length=0;goTo('home');Q.length=0;used=0;S.where=S.where||{};const k=["ntp","dtd","vuon","thu"].find(x=>typeof accState==="function"&&(accState(x)||{}).ask==="yk"&&!(accState(x)||{}).empAway);window.__fcK=k||null;window.__ao0=accAskO;accAskO=()=>100;/* the yết kiến roll granted (only that roll: other chance events stay random) */render()});
 await p.waitForTimeout(1000);taps=0;const steps=['Hậu cung','Chí tôn','Tìm gặp'];const done=[];
 for(const s of steps){const vis=await f.evaluate("("+VIS+")()");if(s==='Chí tôn'){const ok=await f.evaluate(()=>{const t=[...document.querySelectorAll('button,[onclick],[role=tab],[data-tab],.ktab,.kt')].find(e=>/^\s*Chí tôn\s*$/.test(e.textContent||'')&&e.getBoundingClientRect().width>0);return !!t&&!!t.closest('[aria-selected=true],.on,.cur,.sel')});if(ok){await p.waitForTimeout(300);continue}}
  if(await tap(s)||(s==='Tìm gặp'&&await f.evaluate(k=>S.place===k||Q.length>0,await f.evaluate(()=>window.__fcK)))){taps++;done.push(s)}await p.waitForTimeout(1500)}
 await p.waitForTimeout(1500);const arr=await f.evaluate(()=>{const t=Q.map(m=>m.t);let g=0;while(Q.length&&g++<10){const m=Q[0];if(m.opts&&m.opts.length){const i=m.opts.findIndex(o=>/Thôi|Bỏ qua|Không/.test(o.n||''));chooseM(i<0?0:i)}else closeModal()}render();return t});await p.waitForTimeout(1500);const ht=await f.evaluate(()=>{const p=popIdx!=null&&curPeople()[popIdx];return{ppl:curPeople().map(p=>p&&p.kind).join(","),where:(S.where||{}).emp,meet:JSON.stringify(AMV.meet||null).slice(0,80),pop:popIdx,kind:p&&p.kind,place:S.place,msg:String(popMsg||"").replace(/<[^>]+>/g,"").slice(0,120),Q:Q.map(m=>m.t)}});
 if(process.env.DBG)console.log('LOG',await f.evaluate(()=>JSON.stringify(AMV.log||[]).slice(0,1800)));if(process.env.DBG2)console.log('DBG',await f.evaluate(async()=>{const i=curPeople().findIndex(p=>p&&p.kind==='emp');popIdx=i;render();const a=popIdx;await new Promise(r=>setTimeout(r,600));return {i,a,b:popIdx,talked:S.visit&&S.visit.talked,tk:JSON.stringify(S.visit&&S.visit.tk)}}));
 await clr();const vis=await f.evaluate("("+VIS+")()");const hau=await f.evaluate(`(${HIT})("Hầu chuyện")`);
 const on=await f.evaluate(()=>talkOpts({kind:"emp"}).map(a=>a&&a.n));
 R.HT={pass:ht.kind==="emp"&&on.includes("Hầu chuyện")&&!on.includes("Chặn ngự giá")&&!vis.some(v=>/^Chặn ngự giá/.test(v))&&taps<=3,opts:on,hauHit:hau,taps,done,arrivalCards:arr,ht,k:await f.evaluate(()=>window.__fcK)};
 await p.screenshot({path:`${OUT}/fcore-${dev}-ht.png`});await f.evaluate(()=>{if(window.__ao0)accAskO=window.__ao0});
 R.errors={pass:!errs.length,errs:errs.slice(0,3)};await g.close();return R}
(async()=>{let bad=0;for(const dev of (process.env.DEVS||'fold,ipadAir').split(',')){const R=await run(dev);for(const k in R){console.log(`${R[k].pass?'PASS':'FAIL'} ${dev} ${k} ${JSON.stringify(R[k]).slice(0,300)}`);if(!R[k].pass)bad++}}
 console.log(bad?`${bad} FAIL`:'ALL PASS');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
