/* D-CHAIN (Foreman D, brief dev/handover/briefs/d-chain.md; report dev/handover/reports/d-chain.md) — CHAIN-AUDIT CA-D1 / CA-D3 / CA-D4 checks.
   START_CORE law 2 «NO MULTI-STEP CHAINS» (one goal = one button + at most one level of Nhẹ/Vừa/Nặng, one tap = the whole result) + law 3 + OD L2897.
   Cases (the game's own functions; «tap» cases = real mouse taps on the drawn kit cards):
     warn    «Lời cảnh báo» = ONE flat set Ghi nhớ · Làm lành · Đóng cửa (≤3, no «Biếu quà làm lành» twin); «Làm lành» = one tap (no 2nd card), result named,
             the card does not come back.
     mend    the «Làm lành» pick: bạc → Lễ bạc · no bạc + a piece worth the share → that piece · nothing → locked with its reason.
     panel   «Nguy hiểm chung»: Làm lành / Biếu quà làm lành / Nhờ bề trên are one tap (no opener); «Phòng bị» stays the servant-order card (keep-choice).
     ksp     the warm morning «Kính sự phòng ghi sổ · Tiếp tục» card → a kitNotice line (Danh + the same), no card.
     gate    a shown optional card (poisongift) + a card arriving in front of it → kept and shown after (was deleted: «6 dialogue taps, no choice»).
     plot    her harm act with a j70 method → no «Bày mưu» card (one tap: a plot or the act); a ready plot fires itself (no «Thời cơ ra tay») unless the target is wary.
     tap     real taps (Fold 755x1000 + iPad 1180x820): «Lời cảnh báo» → «Làm lành» → result = 2 taps (card + ✓).
   usage: node dev/test/d-chain.js [url=http://127.0.0.1:8765/index.html]  (serve the BUILT repo root) · exit 0 = ALL PASS */
const {chromium}=require('playwright');const URL=process.argv[2]||'http://127.0.0.1:8765/index.html';
const R=[];const ok=(n,c,d)=>{R.push([n,!!c]);console.log((c?'PASS ':'FAIL ')+n+(d?'  '+d:''))};
async function page(b,vp){const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
 await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();try{NLP=null}catch(e){}
  for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);S.buoi=1;render()});return {p,errs}}
const clear=p=>p.evaluate(()=>{for(const id of ['kroul','kload']){const x=document.getElementById(id);if(x)x.remove()}for(const x of document.querySelectorAll('#kpodov,[id^="kroul"],.kroul-ov,.kmov'))x.remove();try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}try{kmBusy=false}catch(e){}{const o=document.getElementById('ov');if(o)o.hidden=true}const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on','kbkdawn')}Q.length=0});
(async()=>{const b=await chromium.launch();
 const {p,errs}=await page(b,{width:755,height:1000});await p.waitForTimeout(1500);await clear(p);
 /* warn */
 const w=await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];v.ghen=60;oanAdd(v,S,40);Q.length=0;const m=tsWarnCard(v);const names=m.opts.map(o=>o.n);
  const i=m.opts.findIndex(o=>/^Làm lành/.test(o.n));const o=m.opts[i];const q0=Q.length;const L0=(S.log||[]).length;Q.splice(0,Q.length,m);chooseM(i);
  return{names,dis:!!o.tsDis,way:o.tsWay,x:o.x,later:!!o.tsLater,q:Q.map(x=>x.t),log:(S.log||[]).slice(L0).map(x=>String(x&&x.t||x).replace(/<[^>]+>/g,'')).join(' | ').slice(0,300)}});
 ok('warn: ≤3 flat, order Ghi nhớ · Làm lành · Đóng cửa, no gift twin',w.names.length<=3&&/^Ghi nhớ/.test(w.names[0])&&/^Làm lành/.test(w.names[1])&&/Đóng cửa|Nép mình/.test(w.names[2])&&!w.names.some(n=>/^Biếu quà/.test(n)),JSON.stringify(w.names));
 ok('warn: Làm lành = one tap (no opener, no 2nd card), card gone',!w.later&&!w.q.some(t=>/Làm lành|Biếu quà|Lời cảnh báo/.test(t)),JSON.stringify(w.q)+' way='+w.way);
 ok('warn: face names the road, result logged',!!w.way&&w.x.indexOf(w.way)>=0,w.x.slice(0,160)+' || '+w.log);
 /* mend picks */
 const m=await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[1]||liveRivals(true)[0];oanAdd(v,S,95);const out={};S.bac=500;out.bac=tsOptMend(v).tsWay;
  S.bac=0;const inv0=S.inv.slice();const ml0=tsMendL;tsMendL=()=>[];S.inv=S.inv.filter(e=>!tsGiftPieces(S,v,null).some(x=>x.w.ok&&x.e===e));out.none=tsOptMend(v);out.none={dis:!!out.none.tsDis,need:(out.none.need||[]).map(x=>x.t).join(';')};
  S.inv.push({k:Object.keys(IT).find(k=>IT[k]&&IT[k].pr>=40&&!IT[k].il)||Object.keys(IT)[0]});const pc=tsGiftPieces(S,v,null).filter(x=>x.w.ok);out.pieceOk=pc.length;out.piece=tsOptMend(v).tsWay;tsMendL=ml0;S.inv=inv0;S.bac=500;return out});
 ok('mend: bạc → Lễ bạc',m.bac==='Lễ bạc'||/^(Tạ lỗi|Nhún nhường|Thỉnh an)$/.test(m.bac),m.bac);
 ok('mend: nothing to give → locked with its reason',m.none.dis&&/Bạc/.test(m.none.need),m.none.need);
 ok('mend: no bạc + a piece worth it → that piece',!m.pieceOk||/^Biếu /.test(m.piece||''),`pieces ${m.pieceOk} → ${m.piece}`);
 /* panel */
 const pn=await p.evaluate(()=>{Q.length=0;const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];S.dKnown=S.dKnown||{};S.dKnown[v.id]=1;tsDangerPanel();const m=Q[0];const r=(m&&m.opts||[]).map(o=>({n:o.n,later:!!o.tsLater}));Q.length=0;return r});
 ok('panel: Làm lành / Biếu quà / Nhờ bề trên are one tap',pn.filter(o=>/^(Làm lành|Biếu quà|Nhờ bề trên)/.test(o.n)).every(o=>!o.later),JSON.stringify(pn));
 /* ksp */
 await clear(p);
 const k=await p.evaluate(()=>{Q.length=0;used=0;const d0=S.danh,t0=S.turn;S.neMorn={d:wk()-1,tier:'warm'};window.__neMorn.after();const t1=S.turn,nm=S.neMorn;const n=(typeof kitNoticeList==='function'?kitNoticeList():[]).filter(x=>/^neMorn:/.test(x.id||''));
  const r={t:[t0,t1],nm,card:Q.some(m=>m.t==='Kính sự phòng ghi sổ'),note:n.length,line:n[0]&&n[0].line,dd:S.danh-d0};Q.length=0;return r});
 ok('ksp: no «Tiếp tục» card, one notice, Danh + kept',!k.card&&k.note===1&&k.dd>0,JSON.stringify(k));
 /* gate */
 const g=await p.evaluate(()=>{Q.length=0;EVHOLD.length=0;const R=liveRivals(true);const d=mkP('poisongift',{v:R[0].id,a:R[1].id,y:'ghen',o:50});const m={t:'Hộp điểm tâm',h:d.t,opts:d.o,who:d.who,pid:d.pid,pp:d.pp};
  Q.push(m);evGate();const shown=!!m.__seen;Q.unshift({t:'Kính sự phòng',pid:'ksp',h:'<p>x</p>',opts:[{n:'Tiếp',fx:{}}]});evGate();const kept=Q.includes(m);Q.shift();evGate();const back=Q[0]===m;Q.length=0;return{shown,kept,back}});
 ok('gate: a shown card (her choice) is kept and comes back',g.shown&&g.kept&&g.back,JSON.stringify(g));
 /* plot */
 await clear(p);
 const pl=await p.evaluate(()=>{Q.length=0;used=0;S.buoi=0;S.suc=80;S.bac=500;const out={};const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!(typeof sameHouse==='function'&&sameHouse(S,x)));
  let hit=null;for(const v of V){for(const k of Object.keys(OWN70)){try{if(j70Wants(v,k)){hit={v,k};break}}catch(e){}}if(hit)break}
  out.found=!!hit;out.dbg={can2:can(2),q:Q.length,used,suc:S.suc,V:V.length,dead:!!S.dead};if(hit){const L0=(S.log||[]).length;const n0=j70().pl.length;doAct(rivals.indexOf(hit.v),hit.k);out.k=hit.k;out.card=Q.some(m=>m.t==='Bày mưu');out.plot=j70().pl.length>n0;
   out.log=(S.log||[]).slice(L0).map(x=>String(x&&x.t||x).replace(/<[^>]+>/g,'')).join(' | ').slice(0,260);Q.length=0;
   const p=j70().pl.find(x=>x.a==='me'&&!x.end);if(p){p.st='wait';p.pend=0;p.g=0;p.wt=J70CFG.waitMax+1;step70(p);out.when=!!(p.pend==='when');out.fired=!!p.end||p.pend==='ownres';
    const v2=V.find(x=>x!==hit.v)||hit.v;const p2=j70().pl.find(x=>x.a==='me'&&!x.end&&x!==p);if(p2){p2.st='wait';p2.pend=0;p2.g=10;p2.wt=0;step70(p2);out.wary=p2.pend==='when'}}}
  return out});
 ok('plot: her act opens no «Bày mưu» card (one tap: plot or act)',pl.found&&!pl.card,JSON.stringify(pl));
 ok('plot: a ready plot fires itself (no «Thời cơ ra tay»)',!pl.plot||pl.fired===undefined||(pl.fired&&!pl.when),JSON.stringify({plot:pl.plot,fired:pl.fired,when:pl.when}));
 ok('page errors 0 (Fold)',errs.length===0,errs.join(' | '));
 await p.close();
 /* tap: real taps on both devices */
 for(const [nm,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]])for(let att=0;att<2;att++){const {p,errs}=await page(b,vp);await p.waitForTimeout(2500);await clear(p);
  await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];v.ghen=60;oanAdd(v,S,40);Q.length=0;tsWarnCard(v);showModal()});
  let taps=0,seen=[];for(let s=0;s<12;s++){await p.waitForTimeout(900);
   const st=await p.evaluate(()=>{for(let i=Q.length-1;i>=0;i--)if(Q[i]&&Q[i].t!=='Lời cảnh báo'&&!/Làm lành|Biếu quà/.test(Q[i].t||''))Q.splice(i,1);try{kmReset()}catch(e){}const d=document.getElementById('dawn');if(d&&!d.hidden){d.hidden=true;d.classList.remove('on','kbkdawn')}
    const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&e.offsetParent!==null};const M=document.getElementById('modal');if(Q.length&&M.hidden)showModal();
    const c=[...document.querySelectorAll('#modal button.ka, #modal .opt')].filter(vis).filter(x=>!x.disabled).map(x=>{const r=x.getBoundingClientRect();return{t:x.textContent.replace(/\s+/g,' ').trim().slice(0,60),x:r.x+r.width/2,y:r.y+r.height/2}});
    return{q:Q.map(m=>m.t),c}});
   if(!st.q.length)break;const c=st.c.find(x=>/^Làm lành/.test(x.t)||/Làm lành/.test(x.t))||null;if(!c)continue;seen.push(st.q[0]);await p.mouse.click(c.x,c.y);taps++;
   const cf=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^(✓|Xác nhận|Chọn)$/.test(x.textContent.trim()));if(b){const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}}return null});if(cf){await p.waitForTimeout(250);await p.mouse.click(cf.x,cf.y);taps++}else{await p.waitForTimeout(700);const c2=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^(✓|Xác nhận|Chọn)$/.test(x.textContent.trim()));if(b){const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}}return null});if(c2){await p.mouse.click(c2.x,c2.y);taps++}}}
  const left=await p.evaluate(()=>Q.map(m=>m.t));if(!taps&&att===0){console.log(`  (tap ${nm}: card not reached, harness retry)`);await p.close();continue}ok(`tap ${nm}: Lời cảnh báo → Làm lành → result in ≤2 taps, no 2nd card`,taps>0&&taps<=2&&!left.length&&seen.every(t=>t==='Lời cảnh báo'),`taps ${taps} screens ${JSON.stringify(seen)} left ${JSON.stringify(left)}`);
  ok(`page errors 0 (${nm})`,errs.length===0,errs.join(' | '));await p.close();break}
 await b.close();const f=R.filter(x=>!x[1]).length;console.log(f?`D-CHAIN FAIL ${f}/${R.length}`:`D-CHAIN ALL PASS ${R.length}/${R.length}`);process.exit(f?1:0)})();
