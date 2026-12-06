/* scratch probe: every VISIBLE plaque (lifted or not) of the person focus view: any text line running past its own plaque box (law 10).
   usage: node plq-below.js <abs index.html> [N=6] [LONG=0|1] [shotdir] */
const {chromium}=require('playwright');const [,,F,N0,LG,SHOT]=process.argv;const N=+(N0||6),LONG=LG==='1';
const clear=p=>p.evaluate(()=>{for(const id of ['kroul','kload']){const x=document.getElementById(id);if(x)x.remove()}for(const x of document.querySelectorAll('#kpodov,[id^="kroul"],.kroul-ov,.kmov'))x.remove();try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}try{kmBusy=false}catch(e){}{const o=document.getElementById('ov');if(o)o.hidden=true}});
const MEAS=()=>{const out=[];const all=[...document.querySelectorAll('.kpk-n')].filter(n=>n.getBoundingClientRect().width>0&&getComputedStyle(n).visibility!=='hidden');
 for(const n of all){const R=(n.querySelector('.kfoc-b')||n).getBoundingClientRect();const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t,worst=0,txt='';
  while(t=w.nextNode()){if(!t.textContent.trim())continue;const el=t.parentElement;if(!el||!el.offsetParent)continue;const r=document.createRange();r.selectNodeContents(t);for(const q of r.getClientRects()){const o=q.right-R.right;if(o>worst){worst=o;txt=t.textContent.trim().slice(0,40)}}}
  let clip=[];n.querySelectorAll('*').forEach(e=>{const cs=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+1&&/hidden|clip/.test(cs.overflow+cs.overflowX)&&e.clientWidth>0&&e.textContent.trim())clip.push(String(e.className).slice(0,20))});
  if(worst>1||clip.length)out.push({up:n.classList.contains('kpk-up'),name:((n.querySelector('.kfoc-t>b')||{}).textContent||'').trim().slice(0,24),over:Math.round(worst),txt,clip:clip.slice(0,3),cls:String(n.className).slice(0,60)})}
 return {n:all.length,bad:out}};
(async()=>{const b=await chromium.launch();let tot=0,badc=0;const rows=[];
for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
 await p.goto('file://'+F+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 await p.evaluate(LONG=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);S.buoi=0;render();window.__kringOff=1;window.dfHasFig=()=>true;
  if(LONG){const o0=dfActs;window.dfActs=function(){const G=o0.apply(this,arguments);for(const g of G||[])for(const a of g.acts)a.ton="1 khắc · Bạc 0 đến 61 · Lấy của · nặng: Bạc 40 (chưa làm được: cần Tâm cơ 30, đang 12)";return G}}},LONG);
 const nv=await p.evaluate(()=>liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x)).length);let done=0;
 for(let vi=0;vi<nv&&done<N;vi++){
  const ok0=await p.evaluate(vi=>{Q.length=0;try{const C=kitFocus.current();if(C&&C.open)C.close()}catch(e){}const v=liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x))[vi];S.buoi=0;used=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};S.met=S.met||{};S.met[v.id]=1;
   const loc=(S.where||{})[v.id];if(!loc||loc==='home')return false;window.__j77etq=1;window.__accSilent=1;try{goTo(loc)}catch(e){}window.__j77etq=0;window.__accSilent=0;Q.length=0;const ix=curPeople().findIndex(q=>q.ref===v);if(ix<0)return false;dfOpen(ix);return true},vi);
  if(!ok0)continue;await p.waitForTimeout(900);await clear(p);await p.waitForTimeout(400);await clear(p);
  const tabs=await p.evaluate(()=>{const C=kitFocus.current();return C&&C.el?[...new Set([...C.el.querySelectorAll('.kfoc-tabs [data-k], .kpk-tabs [data-k]')].map(e=>e.dataset.k))]:[]});
  for(const tk of (tabs.length?tabs:[null])){if(done>=N)break;if(tk){await clear(p);await p.locator(`[data-k="${tk}"]`).first().click({timeout:5000}).catch(()=>{});await p.waitForTimeout(600)}
   const m0=await p.evaluate(MEAS);tot++;if(m0.bad.length){badc++;rows.push(`${dev} v${vi} ${tk} rest: `+JSON.stringify(m0.bad))}
   const ids=await p.evaluate(()=>[...document.querySelectorAll('.kpk-n .kfoc-b[data-id]')].filter(b=>b.getBoundingClientRect().width>0).map(b=>b.dataset.id).slice(0,3));
   for(const id of ids){await clear(p);const bb=await p.evaluate(id=>{const P=document.querySelector(`.kpk-n .kfoc-b[data-id="${CSS.escape(id)}"]`);if(!P)return null;const q=P.getBoundingClientRect();return {x:q.x+q.width/2,y:q.y+Math.min(q.height/2,24)}},id);if(!bb)continue;
    await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(1100);const m=await p.evaluate(MEAS);tot++;
    if(m.bad.length){badc++;rows.push(`${dev} v${vi} ${tk} lift ${id}: `+JSON.stringify(m.bad));if(SHOT&&badc<=2)await p.screenshot({path:`${SHOT}/below-${dev}-${badc}.png`})}
    await p.mouse.click(5,vp.height-5).catch(()=>{});await p.waitForTimeout(400)}done++}}
 if(errs.length)rows.push(dev+' pageerror '+errs.slice(0,2).join(' / '));await p.close()}
await b.close();console.log(rows.join('\n'));console.log(`states ${tot}, with a text line past its plaque: ${badc}`)})();
