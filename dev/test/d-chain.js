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
let STAGE='boot',CUR=null;const WD=setTimeout(async()=>{console.log('FAIL watchdog: stuck at «'+STAGE+'» (2400 s total)');
 /* where the page is stuck: pause its script and print the top frames (a game loop vs the harness) */
 try{if(CUR){const c=await CUR.context().newCDPSession(CUR);await c.send('Debugger.enable');const P=new Promise(z=>c.once('Debugger.paused',e=>z(e)));await c.send('Debugger.pause');const e=await Promise.race([P,new Promise(z=>setTimeout(()=>z(null),10000))]);
  console.log('  stack:',e?e.callFrames.slice(0,30).map(f=>(f.functionName||'?')+':'+f.location.lineNumber+':'+f.location.columnNumber).join(' < '):'(no pause: page busy outside JS?)')}}catch(x){console.log('  stack: n/a',x.message)}process.exit(2)},2400000);
const R=[];const ok=(n,c,d)=>{STAGE='after '+n;R.push([n,!!c]);console.log((c?'PASS ':'FAIL ')+n+(d?'  '+d:''))};
/* RV-D-3 #4 harness: a page load that stalls (server / browser, seen once in 8 runs before the game even starts) is retried on a fresh page, never waited on for ever */
async function page(b,vp){for(let a=0;a<3;a++){const P=page1(b,vp);const r=await Promise.race([P,new Promise(z=>setTimeout(()=>z(null),150000))]);if(r)return r;console.log('  (page load stalled, harness retry)');P.then(x=>x&&x.p.close().catch(()=>{})).catch(()=>{})}throw new Error('page load stalled 3x')}
async function page1(b,vp){STAGE='page '+vp.width;const p=await b.newPage({viewport:vp});CUR=p;const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
 await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}/* a consort life (start() may keep the maid road of the last life): her harm acts + «Làm lành» exist */try{NLP=null}catch(e){}
  for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);S.buoi=1;render()});return {p,errs}}
const clear=p=>(STAGE+=' > clear',p).evaluate(()=>{for(const id of ['kroul','kload']){const x=document.getElementById(id);if(x)x.remove()}for(const x of document.querySelectorAll('#kpodov,[id^="kroul"],.kroul-ov,.kmov'))x.remove();try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}try{kmBusy=false}catch(e){}{const o=document.getElementById('ov');if(o)o.hidden=true}const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on','kbkdawn')}Q.length=0});
(async()=>{const b=await chromium.launch();
 if(!process.env.DC_ONLY){
 const {p,errs}=await page(b,{width:755,height:1000});await p.waitForTimeout(1500);await clear(p);
 STAGE='warn';
 /* warn */
 const w=await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];v.ghen=60;oanAdd(v,S,40);Q.length=0;const m=tsWarnCard(v);const names=m.opts.map(o=>o.n);
  const i=m.opts.findIndex(o=>/^Làm lành/.test(o.n));const o=m.opts[i];const q0=Q.length;const L0=S.logSeq||0;Q.splice(0,Q.length,m);chooseM(i);
  return{names,dis:!!o.tsDis,way:o.tsWay,n:o.n,x:o.x,later:!!o.tsLater,q:Q.map(x=>x.t),log:S.logs.slice(0,Math.max(0,(S.logSeq||0)-L0)).map(x=>String(x).replace(/<[^>]+>/g,'')).join(' | ').slice(0,300)}});
 ok('warn: ≤3 flat, order Ghi nhớ · Làm lành · Đóng cửa, no gift twin',w.names.length<=3&&/^Ghi nhớ/.test(w.names[0])&&/^Làm lành/.test(w.names[1])&&/Đóng cửa|Nép mình/.test(w.names[2])&&!w.names.some(n=>/^Biếu quà/.test(n)),JSON.stringify(w.names));
 /* E2-DCHAIN-1 restack on LIVE d0edf060: LIVE folded «Làm lành» its own way (F-LAW2-GIFT / F-LAW2-CHAIN, tests f-law2-gift.js + f-law2-chain.js): ONE button
    + ONE level (law 2 «one goal = one button + at most one level of Nhẹ/Vừa/Nặng») = PEND.tsmend Nhẹ Tạ lỗi/Nhún nhường · Vừa Thỉnh an · Nặng Biếu quà làm lành,
    each row one tap. The stack's own one-tap «Làm lành» (D-CHAIN CA-D1) is not kept (brief: reuse LIVE's fold pattern). Checked here: one level, ≤3 rows,
    one tier word each, no row opens another choice card. */
 const wl=await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];Q.length=0;const d=mkP("tsmend",{v:v.id});const O=(d&&d.o||[]).filter(o=>!/^Thôi$/.test(o.n));
  const tw=O.map(o=>(/ · (nhẹ|vừa|nặng)$/.exec(String(o.n).replace(/<[^>]+>/g,""))||[])[1]||"");const deep=[];
  for(const o of O){if(o.off||o.tsDis||typeof o.go!=="function")continue;const s0=JSON.stringify({b:S.bac,i:(S.inv||[]).length});Q.length=0;try{o.go()}catch(e){}if(Q.some(x=>x&&Array.isArray(x.opts)&&x.opts.filter(y=>y&&!/^(Thôi|Để sau)$/.test(y.n)).length>=2))deep.push(o.n);Q.length=0}
  return{n:O.map(o=>o.n),tw,deep,later:w0later()};function w0later(){try{return !!tsOptMend(v).tsLater||!!tsOptMend(v).later}catch(e){return null}}});
 ok('warn: Làm lành = ONE level (LIVE F-LAW2 fold): ≤3 rows, one tier word each, distinct tiers, no row opens a 2nd choice card',wl.n.length>0&&wl.n.length<=3&&wl.tw.every(Boolean)&&new Set(wl.tw).size===wl.tw.length&&!wl.deep.length,JSON.stringify(wl));
 /* mend picks (LIVE F-LAW2-CHAIN: the Nặng «Biếu quà làm lành» row = tsGiftOne, the road tsGiftPick names, the SAME pick as the NPC's) */
 const m=await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[1]||liveRivals(true)[0];oanAdd(v,S,95);const out={};const inv0=S.inv.slice();
  S.bac=500;out.bac=(tsGiftOne([v])||{}).tsg;S.bac=0;S.inv=S.inv.filter(e=>e&&e.h);const n=tsGiftOne([v]);out.none={dis:!!(n&&(n.tsDis||(n.need||[]).some(x=>x&&x.ok===false))),need:(n&&n.need||[]).map(x=>x.t).join(';')};
  S.inv.push({k:Object.keys(IT).find(k=>IT[k]&&IT[k].pr>=40&&!IT[k].il&&!IT[k].vl&&!IT[k].keep)||Object.keys(IT)[0]});out.pieceOk=tsGiftPieces(S,v,null).filter(x=>x.w.ok).length;out.piece=(tsGiftOne([v])||{}).tsg;S.inv=inv0;S.bac=500;return out});
 ok('mend: bạc → Lễ bạc (or a piece cheaper than the share)',m.bac==='bac'||m.bac==='piece',m.bac);
 ok('mend: nothing to give → locked with its reason',m.none.dis&&/Bạc/.test(m.none.need),m.none.need);
 ok('mend: no bạc + a piece worth it → that piece',!m.pieceOk||m.piece==='piece',`pieces ${m.pieceOk} → ${m.piece}`);
 /* panel */
 const pn=await p.evaluate(()=>{Q.length=0;const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];S.dKnown=S.dKnown||{};S.dKnown[v.id]=1;tsDangerPanel();const m=Q[0];const r=(m&&m.opts||[]).map(o=>({n:o.n,later:!!o.tsLater}));Q.length=0;return r});
 ok('panel: Biếu quà / Nhờ bề trên are one tap (Làm lành = one button + one tier level, LIVE F-LAW2 fold)',pn.filter(o=>/^(Biếu quà|Nhờ bề trên)/.test(o.n)).every(o=>!o.later),JSON.stringify(pn));
 /* ksp */
 await clear(p);
 const k=await p.evaluate(()=>{Q.length=0;used=0;const d0=S.danh,t0=S.turn;S.neMorn={d:wk()-1,tier:'warm'};window.__neMorn.after();const t1=S.turn,nm=S.neMorn;const n=(typeof kitNoticeList==='function'?kitNoticeList():[]).filter(x=>/^neMorn:/.test(x.id||''));
  const r={t:[t0,t1],nm,card:Q.some(m=>m.t==='Kính sự phòng ghi sổ'),note:n.length,line:n[0]&&n[0].line,dd:S.danh-d0};Q.length=0;return r});
 ok('ksp: no «Tiếp tục» card, one notice, Danh + kept',!k.card&&k.note===1&&k.dd>0,JSON.stringify(k));
 /* gate */
 const g=await p.evaluate(()=>{Q.length=0;EVHOLD.length=0;const R=liveRivals(true);const d=mkP('poisongift',{v:R[0].id,a:R[1].id,y:'ghen',o:50});const m={t:'Hộp điểm tâm',h:d.t,opts:d.o,who:d.who,pid:d.pid,pp:d.pp};
  Q.push(m);evGate();const shown=!!m.__seen;Q.unshift({t:'Kính sự phòng',pid:'ksp',h:'<p>x</p>',opts:[{n:'Tiếp',fx:{}}]});evGate();const kept=Q.includes(m);Q.shift();evGate();const back=Q[0]===m;Q.length=0;return{shown,kept,back}});
 ok('gate: a shown card (her choice) is kept and comes back',g.shown&&g.kept&&g.back,JSON.stringify(g));
 STAGE='plot';
 /* plot (RV-D-3 #1 + #2): the face = the road that runs; one tap = that road + a named result card; the wary target is an outcome, never a card */
 await clear(p);
 const pl=await p.evaluate(()=>{Q.length=0;used=0;S.buoi=0;S.suc=80;S.bac=500;const out={};const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!(typeof sameHouse==='function'&&sameHouse(S,x)));
  const face=(v,k)=>{const h=rvGroups(v,rivals.indexOf(v)).flatMap(g=>g[1]).find(x=>String(x).indexOf('data-a="'+k+'"')>=0)||'';const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim()};
  const raw=(v,k)=>{const pv=J70F.v;J70F.v=v;try{return actLineRaw(k,'',fmt(ACT[k].c||{}))}finally{J70F.v=pv}};
  let hit=null,pick=null,now=null;for(const v of V){for(const k of Object.keys(OWN70)){try{const P=j70Pick(v,k);if(P&&P.plot&&!hit){hit={v,k};pick=P}if(P&&!P.plot&&!now)now={v,k}}catch(e){}}}
  out.found=!!hit;if(now){out.nowFace=raw(now.v,now.k).slice(0,140);out.nowOk=out.nowFace.indexOf('Bày mưu')<0}
  if(hit){out.k=hit.k;pick=j70Pick(hit.v,hit.k)||pick;out.raw=raw(hit.v,hit.k);out.face=face(hit.v,hit.k).slice(0,260);/* the line she really sees: the door row member read back from her card (jdf doorCardAll → rvGroups), drawn last before the tap */try{const mb=doorCardAll(rivals.indexOf(hit.v)).find(b=>b.id==='a:'+hit.k);out.door=mb?mb.x:''}catch(e){out.door=''}out.w1=word(oddsCl(pick.o1));out.faceParts=[/kèm: Bày mưu /.test(out.raw),KIT_ODDS.includes(out.raw.split(' · ')[0]),/ra tay ngay chỉ /.test(out.raw),/sinh nghi/.test(out.raw)];out.faceOk=out.faceParts.every(Boolean);
   const L0=S.logSeq||0;const n0=j70().pl.length;doAct(rivals.indexOf(hit.v),hit.k);out.card=Q.some(m=>m.t==='Bày mưu');out.plot=j70().pl.length>n0;
   out.qt=Q.map(m=>m.t);const rc=Q.find(m=>m.t==='Bắt đầu bày mưu');out.lost=Q.some(m=>m.t==='Mưu bị lộ');out.result=rc?String(rc.h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,300):null;out.resultKit=!!(rc&&rc.kit&&rc.kit.kind==='result');out.cardW=(String(rc&&rc.h||'').replace(/<[^>]+>/g,'').match(/Lúc ra tay: ([^·.]+?) ·/)||[])[1]||'';out.faceW=String(out.door||out.raw||'').replace(/<[^>]+>/g,'').split(' · ').find(x=>KIT_ODDS.includes(x.trim()))||'';
   out.log=S.logs.slice(0,Math.max(0,(S.logSeq||0)-L0)).map(x=>String(x).replace(/<[^>]+>/g,'')).join(' | ').slice(0,260);Q.length=0;
   const s0=npcSee70;npcSee70=()=>0;/* seed the weekly «they saw it» roll: the case sets p.g itself */
   try{const m0=OWN70[hit.k][0];let p=j70().pl.find(x=>x.a==='me'&&!x.end);/* her plot may have ended at its start (a bribe refused → «Mưu bị lộ», a real outcome): test the moment on a fresh one */for(const r of (M70[m0].R||[]).concat([null])){if(p)break;const q=newPlot70(S,hit.v,m0,r?r.id:null,'own');if(q&&!q.end)p=q}if(p){p.st='wait';p.pend=0;p.g=0;p.wt=J70CFG.waitMax+1;step70(p);out.when=p.pend==='when';out.fired=!!p.end&&(p.pend==='ownres'||!!p.res)}
    const m=OWN70[hit.k][0];const mk=g=>{let q=null;for(const r of (M70[m].R||[]).concat([null])){j70().pl.forEach(x=>{if(x.a==='me'&&!x.end&&x.st!=='wait')x.end='test'});q=newPlot70(S,hit.v,m,r?r.id:null,'own');if(q&&!q.end)break}if(!q||q.end)return null;q.st='wait';q.pend=0;q.g=g;q.wt=J70CFG.waitMax+1;step70(q);return q};
    const d=mk(1e4);if(d){out.dropWhen=d.pend==='when';out.drop=d.pend==='owndrop'&&/đành bỏ/.test(d.res||'');out.dropRes=(d.res||'').slice(0,160);
     const dc=d.pend==='owndrop'&&mkP('j70',{id:d.id,s:'owndrop'});out.dropCard=!!(dc&&dc.kit&&dc.kit.kind==='result');d.pend=0}
    const w=mk(5);if(w){out.waryWhen=w.pend==='when';out.waryOut=w.pend||'';out.waryNamed=/sinh nghi/.test(w.res||'');out.waryRes=(w.res||'').slice(-160);w.pend=0}}finally{npcSee70=s0}}
  return out});
 ok('plot: the face names the road that will run (Bày mưu + its odds word at the deed + act-now word + wary risk); an act-now face is unchanged',pl.found&&pl.faceOk&&pl.nowOk!==false,JSON.stringify({parts:pl.faceParts,w1:pl.w1,nowOk:pl.nowOk,now:pl.nowFace,raw:(pl.raw||'').slice(0,120)}));
 ok('plot: one tap = that road (no «Bày mưu» choice card) + a named kit result card whose odds word = the face\'s',pl.found&&!pl.card&&pl.plot&&(pl.lost||pl.resultKit&&/bày mưu/.test(pl.result||'')&&pl.cardW===pl.faceW),JSON.stringify({card:pl.card,plot:pl.plot,qt:pl.qt,lost:pl.lost,faceW:pl.faceW,cardW:pl.cardW,result:pl.result,log:pl.log}));
 ok('plot: a ready plot fires itself (no «Thời cơ ra tay»)',pl.fired&&!pl.when,JSON.stringify({fired:pl.fired,when:pl.when}));
 ok('plot: a wary target is an outcome, never a card (sunk → «Bỏ mưu» result card; else it runs, the result names the guard)',pl.drop&&pl.dropCard&&!pl.dropWhen&&!pl.waryWhen&&(pl.waryOut==='ownres'||pl.waryOut==='owndrop'||pl.waryNamed),JSON.stringify({drop:pl.dropRes,dropOk:pl.drop,card:pl.dropCard,dw:pl.dropWhen,ww:pl.waryWhen,wary:pl.waryOut,res:pl.waryRes}));
 ok('page errors 0 (Fold)',errs.length===0,errs.join(' | '));
 await p.close();
 }
 /* plottap (D-CHAIN-4, RV-D-5 #1 «before = after», law 3): REAL taps on the door «Hãm hại» card (Fold 755x1000 + iPad 1180x820) — the drawn «Hạ độc» row of a
    target whose pick is a prepared plot: its VISIBLE Tốn (khắc · Bạc · Sức · Đức) = what the tap really takes (S before → after, khắc via `used`), the plot that
    starts = the road the row's own line names (and, where the drawn row shows a «Bày mưu …» piece, that road), no sent-servant piece on a plot face.
    FAILS on 5ac8c29f (face «Tốn: Bạc 20» / «không», the tap takes Đức too) */
 if(!process.env.DC_ONLY||process.env.DC_ONLY==='plottap')for(const DK of (process.env.DC_DOOR||'person,card').split(','))for(const [nm0,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){const nm=nm0+(DK==='card'?' CARD door':' in-person door');let done=false;for(let att=0;att<3&&!done;att++){const {p,errs}=await page(b,vp);await p.waitForTimeout(2500);await clear(p);
  STAGE=`plottap ${nm} drain`;for(let d=0;d<8;d++){const n=await p.evaluate(()=>{S.buoi=0;const n=Q.length;Q.length=0;const M=document.getElementById('modal');if(M&&!M.hidden){try{closeModal()}catch(e){M.hidden=true}}return n});if(!n&&d>=2)break;await p.waitForTimeout(700)}
  await clear(p);
  const su=await p.evaluate((DK)=>{S.bac=500;S.suc=80;S.duc=40;S.buoi=0;used=0;S.met=S.met||{};try{j70().pl.forEach(q=>{if(q.a==='me'&&!q.end)q.end='test'})}catch(e){}
   const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!(typeof sameHouse==='function'&&sameHouse(S,x)));let v=null;
   for(const x of V){try{k61Know(x,'test',false,3)}catch(e){}if(typeof together==='function'&&together(S,x))continue;const P=typeof j70Pick==='function'?j70Pick(x,'poison'):null;if(P&&P.plot){v=x;break}}
   if(!v)return{none:true};S.visit={k:S.place,people:[{kind:'rival',ref:v,name:v.name}]};popIdx=0;Q.length=0;
   /* D-CHAIN-5 (RV-D-9 #1): DK «card» = the Hậu cung consort CARD door button (jdf capture click: mkP("door",{r,k}) → pushDil, rows DOOR.rowsJ2 → doorCardBtn); «person» = the in-person door (doorOpen) */
   if(DK==='card'){const d=mkP('door',{r:rivals.indexOf(v),k:'P7'});if(!d)return{none:true};pushDil(d,(DOOR.byK('P7')||{}).n)}else doorOpen(curPeople()[0],'P7');const M=document.getElementById('modal');M.hidden=true;showModal();
   return{v:v.id,name:v.name,q:Q.map(m=>m.t)}},DK);
  if(su.none){console.log(`  (plottap ${nm}: no plot target in this world, harness retry)`);await p.close();continue}
  for(let k=0;k<4;k++){await p.waitForTimeout(900);/* a card that arrives over the door card (night «Kính sự phòng», morning notices) is drained; the door card is drawn again */
   const okd=await p.evaluate(()=>{const n0=Q.length;for(let i=Q.length-1;i>=0;i--)if(Q[i]&&Q[i].t!=='Hãm hại')Q.splice(i,1);try{kmReset()}catch(e){}const M=document.getElementById('modal');if(Q.length!==n0||M.hidden||![...M.querySelectorAll('button')].some(x=>x.offsetParent&&/Hạ độc/.test(x.textContent))){M.hidden=true;showModal();return false}return true});if(okd)break}
  STAGE=`plottap ${nm} read`;let f=null;
  for(let k=0;k<6;k++){await p.evaluate(()=>{const n0=Q.length;for(let i=Q.length-1;i>=0;i--)if(Q[i]&&Q[i].t!=='Hãm hại')Q.splice(i,1);try{kmReset()}catch(e){}const M=document.getElementById('modal');if(Q.length!==n0||M.hidden){M.hidden=true;showModal()}
    const b=[...document.querySelectorAll('#modal button.ka, #modal .opt')].find(x=>x.offsetParent&&/^Hạ độc(?! dần)/.test(((x.querySelector('.kan')||x).textContent||'').trim()));if(b)b.scrollIntoView({block:'center'})});
   await p.waitForTimeout(900);
   f=await p.evaluate((vid)=>{/* the world may redraw the visit (morning / place people): the door card's person is put back in it, as when she stands with her */const v=rivals.find(x=>x.id===vid);if(v&&!curPeople().some(x=>x&&x.ref===v)){S.visit={k:S.place,people:[{kind:'rival',ref:v,name:v.name}]};popIdx=0}const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&e.offsetParent!==null};
    const b=[...document.querySelectorAll('#modal button.ka, #modal .opt')].filter(vis).find(x=>/^Hạ độc(?! dần)/.test(((x.querySelector('.kan')||x).textContent||'').trim()));if(!b)return null;
    const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';const r=b.getBoundingClientRect();const X=r.x+r.width/2,Y=r.y+Math.min(r.height/2,40);const top=document.elementFromPoint(X,Y);
    const o=(Q[0]&&Q[0].opts||[]).find(z=>String(z.n).replace(/<[^>]+>/g,'').trim()==='Hạ độc')/* D-CHAIN-5: exact name (the card door also holds «Hạ độc dần»; its title carries an icon <img>) */;
    const P70=(()=>{try{const P=j70Pick(v,'poison');return P&&P.plot&&j70PayK(P)==='take'?P.x.r.bac:0}catch(e){return 0}})();
    return{take:P70,ton:[...b.querySelectorAll('.kr-ton .krv .ef')].map(T),all:T(b).slice(0,700),line:o?String(o.x).replace(/<[^>]+>/g,' ').replace(/\s+/g,' '):'',dis:b.disabled,x:X,y:Y,cover:top&&!b.contains(top)?String(top.id||top.className).slice(0,40):'',q:Q.map(m=>m.t)}},su.v);
   if(f&&!f.cover&&f.q.length===1)break}
  if(!f&&process.env.DCDBG)console.log('  dbg nof',JSON.stringify(await p.evaluate(()=>({q:Q.map(m=>m.t),o:(Q[0]&&Q[0].opts||[]).map(o=>o.n),mh:document.getElementById('modal').hidden,b:[...document.querySelectorAll('#modal button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim().slice(0,25)).slice(0,12)}))));
  if(!f||f.dis||f.cover){console.log(`  (plottap ${nm}: row not drawn/enabled ${JSON.stringify(f&&{dis:f.dis,all:f.all.slice(0,200)})}, harness retry)`);await p.close();continue}
  if(process.env.DCDBG)console.log('  dbg pre',JSON.stringify(await p.evaluate((id)=>{const v=rivals.find(x=>x.id===id);const i=rivals.indexOf(v);const P=j70Pick(v,'poison');const L=Q.splice(0,Q.length);let c;try{c=sgCan(i,'poison')}finally{Q.unshift(...L)}return{plot:P&&P.plot,sg:c,src:String(sgCan).slice(0,160)}},su.v)));
  const s0=await p.evaluate(()=>({used,bac:S.bac,suc:S.suc||0,duc:S.duc||0,n:j70().pl.length}));
  if(process.env.DCDBG)await p.evaluate(()=>{window.__tn=[];const da0=doAct;doAct=function(i,k){window.__tn.push('doAct '+k+' Q='+Q.length+' used='+used);return da0.apply(this,arguments)};if(typeof doorFireAct==='function'){const df0=doorFireAct;window.doorFireAct=doorFireAct=function(i,k){window.__tn.push('fire '+k);return df0.apply(this,arguments)}}if(typeof chooseM==='function'){const cm0=chooseM;chooseM=function(){window.__tn.push('chooseM '+JSON.stringify([...arguments]).slice(0,80));return cm0.apply(this,arguments)}}const n0=talkNo;talkNo=function(){window.__tn.push(String(new Error().stack).split('\n').slice(1,6).join(' < ')+' | vis='+!!S.visit+' pop='+popIdx+' Q='+Q.length+' talked='+(S.visit&&S.visit.talked)+' tk='+JSON.stringify(S.visit&&S.visit.tk));return n0.apply(this,arguments)};const t9=talk;talk=function(oi){const p=curPeople()[popIdx];const a=p&&talkOpts(p)[oi];window.__tn.push('talk '+oi+' a='+(a&&a.n)+' act='+(a&&a.act)+' k='+(a&&a.k)+' lock='+(a&&a.lock)+' door='+(a&&a.door)+' kind='+(p&&p.kind)+' pick='+JSON.stringify((()=>{try{const P=j70Pick(p.ref,a.k);return P&&{plot:P.plot,kh:P.c&&P.c.kh}}catch(e){return e.message}})())+' used='+used);const r=t9.apply(this,arguments);window.__tn.push('after used='+used+' pop='+popMsg);return r};if(typeof doorFocus==='function'){const f0=doorFocus;doorFocus=function(){const r=f0.apply(this,arguments);window.__tn.push('focus '+r);return r}}const d0=doorPick;doorPick=function(){window.__tn.push('doorPick '+JSON.stringify([...arguments])+' idx='+doorIdx(arguments[0])+' visit='+JSON.stringify(S.visit&&S.visit.people&&S.visit.people.map(x=>x.name))+' cp='+curPeople().map(x=>x.name).join(','));return d0.apply(this,arguments)}});
  STAGE=`plottap ${nm} tap`;/* D-CHAIN-5 harness: a tap that lands while the card still slides in is lost (nothing chosen, the card stays): find the row again and tap once more (≤3) */
  for(let t=0;t<3;t++){await p.mouse.click(f.x,f.y);await p.waitForTimeout(700);const st=await p.evaluate((u0)=>({same:used===u0&&Q.length===1&&Q[0].t==='Hãm hại'&&!document.getElementById('modal').hidden,pos:(()=>{const b=[...document.querySelectorAll('#modal button.ka, #modal .opt')].find(x=>x.offsetParent&&((x.querySelector('.kan')||x).textContent||'').trim()==='Hạ độc');if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+Math.min(r.height/2,40)}})()}),s0.used);if(!st.same||!st.pos)break;await p.waitForTimeout(500);Object.assign(f,st.pos)}
  if(process.env.DCDBG){await p.waitForTimeout(900);console.log('  dbg after tap',JSON.stringify(await p.evaluate(()=>({q:Q.map(m=>m.t),mh:document.getElementById('modal').hidden,b:[...document.querySelectorAll('#modal button')].filter(x=>x.offsetParent).map(x=>x.className.slice(0,40)+':'+x.textContent.trim().slice(0,25)).slice(0,30),tn:window.__tn,pl:j70().pl.filter(x=>x.a==='me').length,used,log:S.logs.slice(0,3).map(x=>String(x).replace(/<[^>]+>/g,'').slice(0,120))}))))}
  for(let k=0;k<3;k++){await p.waitForTimeout(900);const cf=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^(✓|Xác nhận|Chọn)$/.test(x.textContent.trim()));if(b){const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}}return null});if(cf){await p.mouse.click(cf.x,cf.y);break}}
  await p.waitForTimeout(1200);
  const s1=await p.evaluate((n0)=>{const q=j70().pl.slice(n0).find(x=>x&&x.a==='me');const rt=q&&M70[q.m]?((M70[q.m].R||[]).find(r=>r.id===q.r)||{}).n||'':'';return{used,bac:S.bac,suc:S.suc||0,duc:S.duc||0,plot:!!q,end:q&&q.end||'',route:q?(q.nb?twinN(rt.toLowerCase()):rt.toLowerCase()):'',card:(Q.find(m=>m.t==='Bắt đầu bày mưu')||{}).h||''}},s0.n);
  /* the visible Tốn → numbers (the kit prints a price without its minus) */
  const vt={kh:0,bac:0,suc:0,duc:0,nkh:0,cbac:0};for(const t of f.ton){let m=t.match(/^(\d+)\s*khắc$/);if(m){vt.kh+=+m[1];vt.nkh++;continue}m=t.match(/^Bạc\s*[-−]?\s*(\d+)\s+khi người ấy nhận$/);if(m){vt.cbac-=+m[1];continue}/* D-CHAIN-5: the take route's conditional Bạc */m=t.match(/^(Bạc|Sức|Đức)\s*[-−]?\s*(\d+)$/);if(m)vt[{Bạc:'bac',Sức:'suc',Đức:'duc'}[m[1]]]-=+m[2]}
  const d={kh:s1.used-s0.used,bac:s1.bac-s0.bac,suc:s1.suc-s0.suc,duc:s1.duc-s0.duc};const norm=x=>String(x||'').replace(/[,;–-]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
  const refused=/^refused$|không nhận|từ chối/.test(s1.end)/* a «take» route the servant refuses: «người ấy chịu nhận mới phải trả» → no Bạc */;const tonOk=vt.nkh===1/* D-CHAIN-5 (RV-D-9 #1): ONE khắc piece on the face («2 khắc · 1 khắc» = FAIL) */&&(refused?(d.kh===vt.kh&&d.duc===vt.duc&&(d.bac===0||d.bac===vt.bac)&&d.suc===vt.suc):(d.kh===vt.kh&&(d.bac===vt.bac||d.bac===vt.bac+vt.cbac)&&d.suc===vt.suc&&d.duc===vt.duc));
  /* D-CHAIN-5 (RV-D-9 #1 take route): a Bạc the tap pays only when the servant takes it is said WITH its condition in Tốn (never a flat «Bạc N») */
  if(f.take)ok(`plottap ${nm}: take route — Tốn says «Bạc N khi người ấy nhận», no flat Bạc`,vt.cbac===-f.take&&!f.ton.some(t=>/^Bạc\s*[-−]?\s*\d+$/.test(t)),JSON.stringify({ton:f.ton,take:f.take}));
  const rowRoad=true/* D-CHAIN-5 (K-HINT-ROAD merged, RV-D-9 #2): STRICT — the drawn row must name the road that runs */;const routeOk=s1.plot&&norm(f.line).indexOf(norm('Bày mưu '+s1.route))>=0&&norm(f.all).indexOf(norm('Bày mưu '+s1.route))>=0;
  ok(`plottap ${nm}: drawn row shows no false «Thân thể −» / «Bạc −» for the plot road (K-HINT-ROAD)`,!/Thân thể\s*[−-]|Kèm\s*Bạc\s*[−-]/.test(f.all),f.all.slice(0,300));
  ok(`plottap ${nm}: tap → S deltas == the drawn row's visible Tốn (khắc · Bạc · Sức · Đức)`,s1.plot&&tonOk,JSON.stringify({ton:f.ton,vt,d,refused,end:s1.end,cover:f.cover}));
  ok(`plottap ${nm}: started plot route == the face road (row line${rowRoad?' + drawn row':''}); no sent-servant / act-now «Được ngay» piece on the plot face`,routeOk&&!/được sai|Chủ tin với|tin cậy .* \+|Được ngay/.test(f.line+' '+f.all),JSON.stringify({route:s1.route,line:f.line.slice(0,400),drawn:f.all.slice(0,300)}));
  ok(`page errors 0 (plottap ${nm})`,errs.length===0,errs.join(' | '));done=true;await p.close()}
  if(!done)ok(`plottap ${nm}: reached a plot-target door row`,false,'3 attempts')}
 /* tap: real taps on both devices */
 if(!process.env.DC_ONLY||process.env.DC_ONLY==='tap')for(const [nm,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]])for(let att=0;att<2;att++){const {p,errs}=await page(b,vp);await p.waitForTimeout(2500);await clear(p);
  /* RV-D-3 #4 harness: let the opening cards (night «Kính sự phòng» nfch, morning notices) arrive and drain first, in the morning, so nothing stacks over the warning */
  STAGE=`tap ${nm} drain`;for(let d=0;d<8;d++){const n=await p.evaluate(()=>{S.buoi=0;const n=Q.length;Q.length=0;const M=document.getElementById('modal');if(M&&!M.hidden){try{closeModal()}catch(e){M.hidden=true}}return n});if(!n&&d>=2)break;await p.waitForTimeout(700)}
  await p.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];v.ghen=60;oanAdd(v,S,40);Q.length=0;tsWarnCard(v);const M=document.getElementById('modal');if(M)M.hidden=true;showModal()});
  let taps=0,seen=[],covers=[];for(let s=0;s<12;s++){STAGE=`tap ${nm} att ${att} step ${s}`;await p.waitForTimeout(900);
   const st=await p.evaluate(()=>{for(let i=Q.length-1;i>=0;i--)if(Q[i]&&Q[i].t!=='Lời cảnh báo'&&!/Làm lành|Biếu quà/.test(Q[i].t||''))Q.splice(i,1);try{kmReset()}catch(e){}const d=document.getElementById('dawn');if(d&&!d.hidden){d.hidden=true;d.classList.remove('on','kbkdawn')}
    const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&e.offsetParent!==null};const M=document.getElementById('modal');if(Q.length&&M.hidden)showModal();
    const c=[...document.querySelectorAll('#modal button.ka, #modal .opt')].filter(vis).filter(x=>!x.disabled).map(x=>{const r=x.getBoundingClientRect();return{t:x.textContent.replace(/\s+/g,' ').trim().slice(0,60),x:r.x+r.width/2,y:r.y+r.height/2}});
    /* RV-D-3 #4 harness: the modal can still show another layer (the night hand deal, a stale card) while Q[0] is the warning — draw Q[0] again */if(Q.length&&!c.some(x=>/Làm lành/.test(x.t))){try{M.hidden=true;showModal()}catch(e){}}return{q:Q.map(m=>m.t),c}});
   if(process.env.DCDBG)console.log('  dbg',nm,att,s,JSON.stringify(st).slice(0,300));if(!st.q.length)break;const c=st.c.find(x=>/^Làm lành/.test(x.t)||/Làm lành/.test(x.t))||null;if(!c)continue;
   /* RV-D-3 #4 harness: tap only a card that has stopped moving (the dialog opens with a slide; a tap mid-slide lands beside the card) */
   await p.waitForTimeout(400);const c1=await p.evaluate(t=>{const x=[...document.querySelectorAll('#modal button.ka, #modal .opt')].find(e=>e.offsetParent&&e.textContent.replace(/\s+/g,' ').trim().slice(0,60)===t);if(!x)return null;const r=x.getBoundingClientRect();const X=r.x+r.width/2,Y=r.y+r.height/2;const top=document.elementFromPoint(X,Y);/* a layer over the card (a stale overlay) would eat the tap: name it and clear it */if(top&&!x.contains(top)){const nm=(top.id?'#'+top.id:'')+'.'+String(top.className||'').slice(0,40);top.closest('#modal')||top.remove();return{cover:nm}}return{x:X,y:Y}},c.t);if(c1&&c1.cover){covers.push(c1.cover);continue}
   if(!c1||Math.abs(c1.x-c.x)>1||Math.abs(c1.y-c.y)>1)continue;seen.push(st.q[0]);await p.mouse.click(c1.x,c1.y);taps++;
   if(process.env.DCDBG){const st2=await p.evaluate(()=>[...document.querySelectorAll('#modal button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim().slice(0,30)));console.log('  after tap',JSON.stringify(st2))}const cf=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^(✓|Xác nhận|Chọn)$/.test(x.textContent.trim()));if(b){const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}}return null});if(cf){await p.waitForTimeout(250);await p.mouse.click(cf.x,cf.y);taps++}else{await p.waitForTimeout(1500);const c2=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^(✓|Xác nhận|Chọn)$/.test(x.textContent.trim()));if(b){const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}}return null});if(c2){await p.mouse.click(c2.x,c2.y);taps++}}}
  const left=await p.evaluate(()=>Q.map(m=>m.t));if(!taps&&att===0){console.log(`  (tap ${nm}: card not reached, harness retry)`);await p.close();continue}ok(`tap ${nm}: Lời cảnh báo → Làm lành → result in ≤2 taps, no 2nd card`,taps>0&&taps<=2&&!left.length&&seen.every(t=>t==='Lời cảnh báo'),`taps ${taps} screens ${JSON.stringify(seen)} left ${JSON.stringify(left)} covers ${JSON.stringify(covers.slice(0,4))}`);
  ok(`page errors 0 (${nm})`,errs.length===0,errs.join(' | '));await p.close();break}
 clearTimeout(WD);STAGE='close';await b.close();const f=R.filter(x=>!x[1]).length;console.log(f?`D-CHAIN FAIL ${f}/${R.length}`:`D-CHAIN ALL PASS ${R.length}/${R.length}`);process.exit(f?1:0)})();
