/* STORY-SPINE-G real-touch test (RV-D-24 FAIL 1): Fold 755x1000 + iPad 1180x820, HOST mode (built root index.html), CDN stubbed.
   A settled new life (QUICK start, ORIGIN default tt) gets an open «xin cho gia tộc» mission on a hồi whose Vừa member costs; the night
   (j8 PEND.night2, E2-NIGHT-FLOW's ONE flat set Nhẹ «Tựa vai lắng nghe» · Vừa «Xin ân» · Nặng «Thì thầm bên gối») is put first in the queue.
   Checks: the night shows ≤3 tier buttons, one per tier (law 2: the mission rides INSIDE the Vừa slot, no 4th button); the «Xin ân · vừa»
   face names the mission (Việc tháng «…» (vừa), tốn:); a REAL touch tap (locator.tap, hasTouch) on it resolves the hồi in the Vừa tier
   (ss log done ti «vừa», ms.night); no page error, no horizontal overflow. Shots go to OUT (never git).
   usage: [DEVS=fold,ipadAir] node dev/test/story-spine-nighttap.js <outdir> */
const {chromium}=require('playwright');const D=require('./lib/device');const BL=require('./lib/botlook');const fs=require('fs');const path=require('path');
const OUT=process.argv[2]||'/tmp/ss-nighttap';fs.mkdirSync(OUT,{recursive:true});const ORIGIN=process.env.ORIGIN||'tt';
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/axn1W0AAAAASUVORK5CYII=','base64');
(async()=>{const srv=await D.serveRoot();const b=await chromium.launch();const res={};let bad=0;
 for(const dev of (process.env.DEVS||'fold,ipadAir').split(',')){const ctx=await D.newDeviceContext(b,dev);await ctx.route(/workers\.dev\//,r=>{const u=r.request().url();if(/\.json(\?|$)/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'{"files":[]}'});return r.fulfill({status:200,contentType:'image/png',body:PNG})});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  let g=await D.openHost(p,srv.url);await p.waitForTimeout(3000);
  await g.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(3000);g=D.gameFrame?await D.gameFrame(p):g;
  await g.evaluate(()=>{const n=document.querySelector('#slots button[data-new="1"]');if(n)n.click()});await p.waitForTimeout(1500);const settled=await BL.settleNew(g,p);
  const started=await g.evaluate(o=>{try{SLOT=3;document.getElementById('title').hidden=true;window.__forceOrigin=o;window.__nlInner=1;try{start()}finally{window.__nlInner=0}
   S.selx={done:1,tier:1,kept:true};S.selx2={v:1,done:1,days:0};['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return true}catch(e){return String(e).slice(0,120)}},ORIGIN);
  const r=res[dev]={settled,started};const shot=async n=>{await p.waitForTimeout(800);await p.screenshot({path:path.join(OUT,`${dev}-${n}.png`)})};
  const skip=()=>g.evaluate(()=>{for(let k=0;k<8;k++){const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Bỏ qua|Tạ ơn|Chơi luôn ở đây|Đóng)$/.test(x.textContent.trim())&&!x.closest("#modal .dlg"));if(!B[0])break;B[0].click()}});
  const uncover=()=>g.evaluate(()=>{['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});document.querySelectorAll('.kmov').forEach(e=>e.style.display='none')});
  for(let k=0;k<4;k++){await skip();await p.waitForTimeout(300)}await uncover();
  /* the mission: a hồi whose Vừa member costs (no Bạc), kind «gia»; then the night first in the queue */
  Object.assign(r,await g.evaluate(()=>{try{Q=[];const A=S.st.M;A.ms=null;A.cur=null;A.due=0;let found=null;
   const ids=Object.keys(ARC67).filter(id=>ARC67[id]&&ARC67[id].B&&/^(tt|td)/.test(ARC67[id].o||''));
   for(const id of ids){const a=ARC67[id];for(const bk in a.B){const X={a:id,act:A.act,f:A.f||{},sc:0,used:[],hist:[],seq:A.seq,i:A.i};let O=[];try{O=opts67(X,beatDef67(X,bk)||a.B[bk])}catch(e){continue}
    const base=O.map((o,i)=>o.alt67?-1:i).filter(i=>i>=0);const T0=ssTiers(X,a.B[bk],base.map(i=>O[i]));const P=(T0['vừa']||[]).map(x=>base[x]);if(P.length&&P.every(i=>O[i].c&&Object.keys(O[i].c).length&&!(O[i].c.bac<0))){found={id,bk};break}}if(found)break}
   if(!found)return{why:'no costly vừa'};A.a=found.id;A.nb=found.bk;S.bac=999;ssOpen(A);if(!A.ms)return{why:'no mission',found};A.ms.k='gia';Q=Q.filter(m=>m.pid!=='ss1'&&m.pid!=='j67');
   const b=beatDef67(A,A.ms.b);const O=opts67(A,b);const D0=ssDeal(A,b,O);const i=ssMember(A,O,'vừa');
   if(typeof pushFront==='function'&&typeof mkP==='function')pushFront(mkP('night2',{s:60}),'Đêm thị tẩm');else{const d=PEND.night2({s:60});Q.unshift({t:'Đêm thị tẩm',h:d.t,opts:d.o,pid:'night2',pp:{s:60}})}
   try{showModal();render()}catch(e){}return{found,member:O[i]&&fill67(O[i].n,A),q:Q.map(m=>m.pid||m.t).slice(0,4)}}catch(e){return{why:String(e).slice(0,160)}}}));
  await skip();await uncover();await p.waitForTimeout(800);await shot('1-night');
  /* every tier card on screen (smallest element holding exactly one «· tier») */
  r.hand=await g.evaluate(()=>{const re=/· (nhẹ|vừa|nặng)(?!\p{L})/u;const L=[...document.querySelectorAll('#modal *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>10&&q.height>10&&x.textContent.length<400&&re.test(x.textContent.replace(/\s+/g,' '))&&(x.textContent.match(/· (nhẹ|vừa|nặng)(?!\p{L})/gu)||[]).length===1});
   const leaf=L.filter(x=>!L.some(y=>y!==x&&x.contains(y)));const seen=new Set();return leaf.map(x=>x.textContent.replace(/\s+/g,' ').trim().slice(0,140)).filter(t=>!seen.has(t)&&seen.add(t))});
  r.tiers=r.hand.map(t=>(t.match(/· (nhẹ|vừa|nặng)/)||[])[1]);r.flat=r.hand.length>=1&&r.hand.length<=3&&new Set(r.tiers).size===r.tiers.length;
  /* the face (kit card: Tốn / Thành / Bại rows) of «Xin ân · vừa» = the mission member's real cost; the option data names the mission */
  r.face=await g.evaluate(()=>{const A=S.st.M,b=beatDef67(A,A.ms.b),O=opts67(A,b),o=O[ssMember(A,O,'vừa')];const q=Q[0]||{};const opt=(q.opts||q.o||[]).find(x=>/^Xin ân · vừa$/.test(x.n));
   const cards=[...document.querySelectorAll('#modal .kabody')].filter(x=>/^Xin ân · vừa/.test(x.textContent.trim()));const t=cards[0]?cards[0].textContent.replace(/\s+/g,' '):'';
   const cost=fmt(o.c||{}).replace(/<[^>]+>/g,'').replace(/[+-]/g,'').trim();return{mission:!!opt&&/Việc tháng «[^»]+» \(vừa\)/.test(String(opt.x||'')),xin:!!cards.length,ton:!!cost&&t.replace(/[−+-]/g,'').includes(cost),face:t.slice(0,160)}});
  r.ovf=await g.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);
  const L0=await g.evaluate(()=>(S.st.f14.ss.log||[]).length);
  /* RV-D-24: the night scene enters with a fade (iPad: still covered ~0.8 s after the push) — wait until the card can be hit (≤9 s), never tap a covered card */const FIND=()=>{document.querySelectorAll('[data-nt]').forEach(x=>x.removeAttribute('data-nt'));const re=/^Xin ân · vừa$/;
   const C=[...document.querySelectorAll('#modal *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>10&&q.height>10&&getComputedStyle(x).visibility!=='hidden'&&x.textContent.length<400&&re.test(x.textContent.replace(/\s+/g,' ').trim())&&document.elementFromPoint(q.x+q.width/2,q.y+q.height/2)&&x.contains(document.elementFromPoint(q.x+q.width/2,q.y+q.height/2))});
   C.sort((a,b)=>{const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();return A.width*A.height-B.width*B.height});const e=C[0];if(!e)return'';e.setAttribute('data-nt','1');const q=e.getBoundingClientRect();return e.tagName+'.'+e.className+' '+Math.round(q.x)+','+Math.round(q.y)+' '+Math.round(q.width)+'x'+Math.round(q.height)};r.target=await g.evaluate(FIND);for(let k=0;k<30&&!r.target;k++){await p.waitForTimeout(300);r.target=await g.evaluate(FIND)}
  const loc=g.locator('[data-nt="1"]').first();const isDone=()=>g.evaluate(L0=>(S.st.f14.ss.log||[]).slice(L0).some(x=>x.o==='done'),L0);
  try{await loc.tap({timeout:5000});r.tap1=1;await p.waitForTimeout(600);await shot('2-tapped');
   if(!await isDone()){/* the Bàn bài hand: first tap lifts the card, a second tap plays it; else its ✓ */try{await loc.tap({timeout:3000});r.tap2=1}catch(e){r.tap2err=e.message.slice(0,80)}await p.waitForTimeout(500);
    if(!await isDone()){try{await g.locator('#modal').getByText('✓').first().tap({timeout:3000});r.tap3=1}catch(e){r.tap3err=e.message.slice(0,80)}}}}catch(e){r.taperr=e.message.slice(0,120)}
  await p.waitForTimeout(800);const L=await g.evaluate(L0=>(S.st.f14.ss.log||[]).slice(L0),L0);const last=L.filter(x=>x.o==='done').pop();r.res=last?`${last.o}:${last.ti}`:'(none)';
  r.resOk=!!last&&last.ti==='vừa';await shot('3-result');
  r.errs=errs;r.ok=!!r.found&&r.flat&&r.hand.length===3&&r.face.mission&&r.face.xin&&r.face.ton&&r.resOk&&!r.ovf&&!errs.length;if(!r.ok)bad++;await ctx.close()}
 await b.close();srv.close();fs.writeFileSync(path.join(OUT,'res-nighttap.json'),JSON.stringify(res,null,1));for(const d in res)console.log(d,JSON.stringify(res[d]).slice(0,2000));console.log(`STORY-SPINE NIGHTTAP ${bad?'FAIL':'PASS'}`);process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
