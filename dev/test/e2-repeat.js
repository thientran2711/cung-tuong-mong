/* E2-REPEAT unit + flow test (play-test B59 / B61 / B65 + illness note). A fresh cung nữ life (origin cnv) in the built game:
   1 «Bị vu oan»: 6 frames in a row (cooldown reset between) → no two consecutive texts the same, every named item is a REAL item of her
     mistress's chest (m.inv), a cooldown blocks a 2nd card at once, a saved card (same pp) reloads the same text; the same colleague's earlier frame is named.
   2 «… quở mắng» + «Chủ thưởng»: 6 in a row → no repeat of the last BAL.rep.vMem reasons while another fits; cooldown blocks; same pp → same text.
   3 past-deed (B65): kỳ ngộ kyc-sv-016 card + scene with a servant she has NO memory with → no line/sentence claims a past; after a real memory
     (memAdd help) → the claim stays.
   4 illness: her illness on the fx road (jface fxIllMonth) catches / worsens → S.illAlarm → her illness card opens by itself (kit door card
     «Bắt mạch, chữa bệnh», tiers with Tốn / Thành / Bại); the danger line prints the true odds («trở nặng: <word>»), never «không tự nặng thêm».
   5 «Hoàng thượng dạo vườn» / «Đêm thị tẩm» openings: 4 in a row never the same twice running.
   usage: node dev/test/e2-repeat.js [index.html] [WxH] → PASS/FAIL lines; exit 1 on any FAIL. */
const {chromium}=require('playwright');const path=require('path');
const G=process.argv[2]||path.resolve(__dirname,'../index.html');const [W,H]=(process.argv[3]||'1180x820').split('x').map(Number);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
await p.route(u=>!/^file:/.test(String(u)),r=>r.abort());
await p.goto('file://'+G,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof repTake==='function',null,{timeout:120000});await p.waitForTimeout(1000);
const R=await p.evaluate(async()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
 const out=[];const ok=(n,c,x)=>out.push([c?'PASS':'FAIL',n,x||'']);const clr=()=>{Q.length=0;$('modal').hidden=true};
 for(let i=0;i<30;i++){window.__forceOrigin='cnv';start();if(typeof isSrv==='function'&&isSrv()&&srvM())break}
 ok('maid life started',isSrv()&&!!srvM(),S.name);clr();const m=srvM();
 /* make sure the mistress owns real items and there is an ill-wisher */
 const L=srvColleagues();const s=L[0];S.srv.af[s.sid]=-40;
 if(!(m.inv||[]).length)ok('mistress has a chest',false,'m.inv empty');
 /* 1 frame */
 const F=[];let pp0=null;for(let i=0;i<6;i++){if(S.evRep&&S.evRep.cnvFrame)S.evRep.cnvFrame.w=-99;const pp={sid:s.sid};const d=mkP('cnvFrame',pp);if(!d){F.push(null);continue}repCommit(pp);/* shown */F.push(d.t.replace(/<[^>]+>/g,''));if(i===0)pp0={pp:JSON.parse(JSON.stringify(pp)),t:d.t};if(pp.it!=null)ok('frame item is real ('+(i+1)+')',(m.inv||[]).some(e=>e.iu===pp.it),String(pp.it))}
 let rep=0;for(let i=1;i<F.length;i++)if(F[i]&&F[i]===F[i-1])rep++;ok('frame: 6 in a row, no text twice running',rep===0&&F.every(Boolean),F.map(x=>x&&x.slice(0,70)).join(' / '));
 ok('frame: same colleague earlier frame is named',/Lần trước cũng chính/.test(F[1]||''),F[1]);
 ok('frame: cooldown blocks a 2nd card at once',!mkP('cnvFrame',{sid:s.sid}));
 ok('frame: saved card reloads the same text',mkP('cnvFrame',pp0.pp)&&mkP('cnvFrame',pp0.pp).t===pp0.t);
 /* FIX r2 item 3: a frame that evGate drops unseen stamps nothing and is never named later */
 {clr();const s2=L[1]||s;S.evRep.cnvFrame={};const sc=evS();const now=wk();
  const pp1={sid:s2.sid};pushDil(mkP('cnvFrame',pp1),'Bị vu oan');const K=evKeys(Q[Q.length-1]);sc.tpl[K.tpl]=now;/* template on cooldown → evGate drops it */
  const shownBefore=REPC.n;showModal();const dropped=!Q.some(x=>x&&x.pp===pp1);const R0=S.evRep.cnvFrame||{};
  ok('orphan: dropped frame left Q unseen',dropped,'Q '+Q.length);
  ok('orphan: dropped frame stamped nothing (no cd, no person time)',R0.w==null&&!(R0.p&&R0.p[s2.sid]!=null)&&REPC.n===shownBefore,JSON.stringify(R0));
  delete sc.tpl[K.tpl];clr();const pp2={sid:s2.sid};const d2=mkP('cnvFrame',pp2);ok('orphan: next frame does not name the unseen one',d2&&!/Lần trước/.test(d2.t),d2&&d2.t.replace(/<[^>]+>/g,'').slice(0,160));
  Q.length=0;sc.bk=-1;sc.dn=0;sc.last='';const b0=S.buoi;S.buoi=1;pushDil(d2,'Bị vu oan');showModal();S.buoi=b0;const R1=S.evRep.cnvFrame||{};ok('orphan: a SHOWN frame stamps cd + person',R1.w===wk()&&R1.p&&R1.p[s2.sid]===wk(),JSON.stringify(R1));clr();
  R1.w=-99;const d3=mkP('cnvFrame',{sid:s2.sid});ok('orphan: the frame after a shown one names it',d3&&/Lần trước cũng chính/.test(d3.t),d3&&d3.t.replace(/<[^>]+>/g,'').slice(0,160));S.evRep.cnvFrame.w=-99}
 /* 2 scold + reward */
 const Sc=[];for(let i=0;i<6;i++){if(S.evRep&&S.evRep.cnvScold)S.evRep.cnvScold.w=-99;const pp={};const d=mkP('cnvScold',pp);repCommit(pp);Sc.push(d?d.t.replace(/<[^>]+>/g,''):null)}
 rep=0;for(let i=1;i<Sc.length;i++)if(Sc[i]===Sc[i-1])rep++;const nS=new Set(Sc).size;ok('scold: 6 in a row, ≥3 real reasons, none twice running',rep===0&&Sc.every(Boolean)&&nS>=3,nS+' kinds: '+[...new Set(Sc)].map(x=>x.slice(0,60)).join(' / '));
 ok('scold: cooldown blocks a 2nd card at once',!mkP('cnvScold',{}));
 {S.evRep.cnvScold.w=-99;const pp={};const a=mkP('cnvScold',pp);const c=mkP('cnvScold',pp);ok('scold: saved card reloads the same text',a&&c&&a.t===c.t)}
 const Rw=[];for(let i=0;i<6;i++){const r=repTake('srvRew',[]);Rw.push(srvRewWhy(m))}rep=0;for(let i=1;i<Rw.length;i++)if(Rw[i]===Rw[i-1])rep++;ok('reward: reasons vary when more than one fits',rep===0||new Set(Rw).size===1,[...new Set(Rw)].join(' / '));
 /* reward cooldown through the real srvMoodEvent */
 {S.tin=95;let n=0;const q0=Q.length;if(S.evRep&&S.evRep.srvRew)S.evRep.srvRew.w=-99;for(let i=0;i<8;i++){const q=Q.length;srvMoodEvent();if(Q.length>q&&Q[Q.length-1].t==='Chủ thưởng'){n++;repCommit(Q[Q.length-1])}}ok('reward: cooldown → one «Chủ thưởng» in 8 calls the same tuần',n<=1,'n='+n);clr()}
 /* 3 past-deed */
 const sv=(()=>{for(const v of liveRivals(true))if(v!==m)for(const x of v.staff||[])if(x.role==='maid')return x;return null})();
 if(sv&&KY.DEF['kyc-sv-016']){if(sv.mem)delete sv.mem['me'];if(S.mem)delete S.mem['me|s'+sv.sid];const c={W:{kind:'sv',ref:sv},wn:sv.name,id:'kyc-sv-016',F:S};
  const t1=KY.DEF['kyc-sv-016'].t(c);ok('past: card claims no past without a memory',!/từng bị người ta quở trách oan/.test(t1),t1.replace(/<[^>]+>/g,'').slice(0,160));
  const dr0=dlgsResolve;dlgsResolve=(sp)=>({lines:sp.lines.map(l=>({text:l.text}))});/* the scene's spec as resolved (figures need art, not loaded here) */
  const d1=dlgsMk('ky:kyc-sv-016',{W:{k:'sv',o:sv,n:sv.name,f:null}},t=>t,null);
  ok('past: scene has no «hôm trước» claim without a memory',!d1||!d1.lines.some(l=>/hôm trước/.test(l.text)),d1?d1.lines.length+' lines':'no scene (too few lines left)');
  memAdd(sv,S,'humiliate');memAdd(sv,S,'vent');const dh=dlgsMk('ky:kyc-sv-016',{W:{k:'sv',o:sv,n:sv.name,f:null}},t=>t,null);
  ok('past: hostile memory only (she humiliated the maid) → no thank-you scene',!dh||!dh.lines.some(l=>/không bỏ mặc/.test(l.text)),dh?dh.lines.length+' lines':'no scene');
  /* RV-E2-64: the card sentence (same claim as scene line 2, kind help) is not backed by a hostile memory either */const th=KY.DEF['kyc-sv-016'].t(c);ok('past: hostile memory only → the card names no past either',!/quở trách oan/.test(th),th.replace(/<[^>]+>/g,'').slice(0,160));
  if(sv.mem)delete sv.mem['me'];
  memAdd(sv,S,'help');const t2=KY.DEF['kyc-sv-016'].t(c);ok('past: with a real memory the line stays',/quở trách oan/.test(t2));
  const d2=dlgsMk('ky:kyc-sv-016',{W:{k:'sv',o:sv,n:sv.name,f:null}},t=>t,null);dlgsResolve=dr0;ok('past: scene keeps it with a memory',d2&&d2.lines.some(l=>/hôm trước/.test(l.text)),d2?d2.lines.length+' lines':'no scene');}
 else ok('past: a servant of another house + seed exist',false);
 /* 4 illness on the fx road */
 clr();S.ill=null;S.dead=false;const r0=Math.random;Math.random=()=>0;try{fxIllMonth(S)}finally{Math.random=r0}
 ok('ill: fell ill on the fx road → alarm',!!illOf(S)&&!!S.illAlarm,JSON.stringify(S.ill));
 delete S.illAlarm;S.ill={k:'kietly',st:1,known:true};const rr=Math.random;let k=0;Math.random=()=>(k++===0?0.99:0);try{fxIllMonth(S)}finally{Math.random=rr}
 ok('ill: worsened on the fx road → alarm',illOf(S)&&illOf(S).st===2&&!!S.illAlarm,JSON.stringify(S.ill));
 const op0=IC.opened;render();for(let t=0;t<30&&$('modal').hidden;t++){await new Promise(r=>setTimeout(r,200));if(t===10&&Q.length)try{showModal()}catch(e){}}const q0=Q[0]||{};const mt=$('modal').hidden?String(q0.t||'')+' '+String(q0.h||'').replace(/<[^>]+>/g,' ')+' '+JSON.stringify(q0.opts||q0.kit||'').replace(/<[^>]+>/g,' '):$('modal').innerText;ok('ill: card opened by itself once',IC.opened-op0===1,'Q='+Q.map(x=>x.t).join(','));
 ok('ill: her illness card opened by itself (tiers)',/Bắt mạch, chữa bệnh/.test(mt)&&/Tốn/i.test(mt)&&/Thành/i.test(mt)&&/Bại/i.test(mt),mt.slice(0,240).replace(/\n/g,' | '));
 ok('ill: true odds, no «không tự nặng thêm», death odds named',!/không tự nặng thêm/.test(mt)&&/trở nguy kịch: /.test(mt)&&/Đến lúc nguy kịch, mỗi tháng không qua khỏi: /.test(mt),(mt.match(/Thân cung nữ[^\n]*/)||[''])[0]);
 clr();
 /* FIX r2 item 4: the fx road death roll — her and an NPC maid, the same illness at nguy kịch, the same forced roll (cure fails, death roll hits) */
 {const sr=IC.staffRoad;IC.staffRoad=null;const force=f=>{const rr=Math.random;let k=0;Math.random=()=>(k++===0?0.99:0);try{f()}finally{Math.random=rr}};
  S.ill={k:'kietly',st:3,known:true};const dl=illDanger(S);ok('ill: nguy kịch line + monthly death odds word',/Nguy kịch thì có thể không qua khỏi; mỗi tháng không qua khỏi: (khả năng|không có)/.test(dl),dl);
  const rows=illCards().filter(c=>IC.srvWays.test(c.n));ok('ill: every cure row of hers names the death risk with odds (nguy kịch)',rows.length>0&&rows.every(c=>/hỏng: [^·]*còn nguy kịch thì mỗi tháng không qua khỏi: /.test(c.x||'')),rows.map(c=>c.n+': '+c.x).join(' / '));
  const nm=(()=>{for(const v of liveRivals(true))for(const x of v.staff||[])if(x.role==='maid'&&x!==S.maid)return[v,x];return null})();
  if(nm){nm[1].ill={k:'kietly',st:3,known:true};const n0=nm[0].staff.length;force(()=>fxIllMonth(nm[1]));ok('ill: NPC maid at nguy kịch, forced roll → dies (removed)',nm[0].staff.length===n0-1&&!nm[0].staff.includes(nm[1]),n0+'→'+nm[0].staff.length)}else ok('ill: an NPC maid exists',false);
  const o0=window.over;let why=null;window.over=function(t,w){why=w;S.dead=true};try{force(()=>fxIllMonth(S))}finally{window.over=o0}
  ok('ill: SHE at nguy kịch, same forced roll → dies (first months of the life, no mercy)',S.dead===true&&/Kiết lỵ nguy kịch, không qua khỏi/.test(String(why)),String(why));
  S.dead=false;S.ill={k:'kietly',st:3,known:true};const rr=Math.random;Math.random=()=>0.99;try{fxIllMonth(S)}finally{Math.random=rr}ok('ill: roll misses → she lives',!S.dead);
  S.ill=null;IC.staffRoad=sr}
 /* FIX r2 item 5: the guest greeting — whole lệ once, then short real openings never twice running; a bow is remembered */
 {let v=liveRivals(true).find(x=>x.alive&&!x.out);if(v&&typeof etqTxt==='function'){S.evRep.etq={};const T=[];for(let i=0;i<6;i++)T.push(etqTxt(v,'Cung X','Phi '+v.name,v.name,false));
   ok('greet: first time the whole lệ (null → j77 line), then short openings',T[0]===null&&T.slice(1).every(Boolean),T.slice(1).map(x=>String(x).slice(0,50)).join(' / '));
   let r=0;for(let i=2;i<T.length;i++)if(T[i]===T[i-1])r++;ok('greet: never the same words twice running',r===0);
   S.evRep.etq.bow={};const place0=S.place;S.place='home';const hv=liveRivals(true).find(x=>accEtq(S,'r'+x.id))||v;const k='r'+hv.id;v=hv;const need0=!!accEtq(S,k);S.evRep.etq.bow[v.id]=wk();const need1=!!accEtq(S,k);S.place=place0;
   ok('greet: after a bow the host does not ask again within BAL.rep.cd.etq',need0?!need1:true,need0?('asks before bow: yes · after: '+(need1?'yes':'no')):'n/a (this host needs no greeting from her)');delete S.evRep.etq.bow[v.id]}
  else ok('greet: a consort + etqTxt',false)}
 /* 5 openings */
 const A=[],N=[];for(let i=0;i<4;i++){A.push(strollTxt());N.push(nightTxt(S.emp))}let ra=0,rn=0;for(let i=1;i<4;i++){if(A[i]===A[i-1])ra++;if(N[i]===N[i-1])rn++}
 ok('stroll opening never twice running',ra===0,new Set(A).size+' kinds');ok('night opening never twice running',rn===0,new Set(N).size+' kinds');
 return out});
for(const r of R)console.log(r.join(' | '));const bad=R.filter(r=>r[0]!=='PASS').length;console.log(`e2-repeat ${W}x${H}: ${R.length} checks, ${bad} FAIL, page errors: ${errs.length?errs.join(' / '):'none'}`);await b.close();process.exit(bad||errs.length?1:0)})();
