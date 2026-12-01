/* RV-E2-49 own probe (not the author's robot). usage: node probe.js <index.html> <mode> <dev fold|ipad> <seed> [steps]
   modes: e68  — every consort E95B «at home» event, real rendered taps, cards per visitor
          tea2 — two guests in one khắc (A: 1 QS + 1 LT, B: 1 LT, C: chest changed between queue and draw), rendered face of card 2 vs spent
          nat  — natural run (no forcing), seeded; own double counter
          busy — busy palace: a new visitor every 5 steps (queen sometimes), tea added, an E95B home event every 17 steps; own double counter
   Counter (independent of hgCardOf/hgRoads): per buổi + consort, the cards that bring her: an «Có khách tới thăm» card (__hg), a card DURING whose draw
   J95B.bind got a new «home» entry for her (bind delta, any src), a portrait card of hers with a visit title; soft = any other portrait card of hers while
   her row says home (listed, judged by hand).
   r5 (E2-HOME-GUEST-5): «drawn» = PAINTED — the probe reads the hidden ATTRIBUTE of #modal, not the M.hidden property: during a buổi change jspread
   makes M.hidden read false while nothing is painted (SP13.vo, «a JS-only view of M.hidden: no DOM change»; computed display none), so the old
   reading counted the card already answered in the last buổi as drawn again in the new one. Pictures are off here: the jdfv face wait is shortened. */
const {chromium}=require('playwright');const path=require('path');
const [,,U0,MODE,DEV,SEED,STEPS]=process.argv;const URL=U0.startsWith('http')?U0:'file://'+path.resolve(U0);
const VP=DEV==='ipad'?{width:1180,height:820}:{width:755,height:1000};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:VP});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.addInitScript(s=>{let a=s>>>0;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},+SEED||1);
 if(process.env.RMTRACE)await p.addInitScript(()=>{window.__RMT=1});await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
 for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
 /* the counter + helpers, installed OUTERMOST on showModal (after every game wrapper) */
 await p.evaluate(()=>{try{BAL.df.faceWaitMs=150}catch(e){}/* r5: pictures are off in this probe — the jdfv face wait (≤ 4 s per visitor card) is shortened, nothing else */const C=window.__C={draws:0,hgDraw:0,cards:{},dbl:[],soft:[],un:[],face:[],tea:[],queen:[],ownSeen:0,bindCards:0};const seenObj=new WeakSet();
  const key=()=>{try{return j95key()}catch(e){return'?'}};
  const homeRow=v=>{try{const r=S.roster.P['v'+v.id][j95kh()];return r&&r[0]==='home'}catch(e){return false}};
  const add=(v,m,why)=>{const k=key()+'|'+v.id;const L=C.cards[k]=C.cards[k]||[];if(L.some(x=>x.m===m||(m.__tid!=null&&x.m.__tid===m.__tid)))return;L.push({m,t:String(m.t||''),why});try{window.__tr&&__tr(v,'DRAW '+why+' «'+m.t+'» pid '+m.pid+' hg#'+m.__tid+' st '+(S.hg&&S.hg.st[v.id])+' row '+String(S.roster.P['v'+v.id][j95kh()]).slice(0,40))}catch(e){}if(L.length===2&&C.dbl.length<40)C.dbl.push(k+' '+v.name+' ['+k+']: '+L.map(x=>x.t+'('+x.why+')').join(' + '))};
  window.__teaNames=()=>{const o={};for(const k of ['trahop','tragoi'])try{o[k]=stipNm(k,1).replace(/^1 \S+ /,'')}catch(e){}return o};
  /* bind attribution: every new J95B.bind «home» entry since the cursor goes to the card that was in front when it was written (null = no card) */
  let cur=null;window.__attrib=m=>{let nb=[];try{const B=J95B.bind;const i=cur?B.lastIndexOf(cur):-1;nb=B.slice(i+1);if(B.length)cur=B[B.length-1]}catch(e){}
   if(!m)return;for(const x of nb){if(x&&x.k==='home'&&/^v\d+$/.test(x.id)&&!x.past){const v=RV(+x.id.slice(1));if(v&&v!==S&&!sameHouse(S,v)){C.bindCards++;add(v,m,'bound')}}}};
  const sm=showModal;showModal=function(){const m0=Q[0];__attrib(null);const r=sm.apply(this,arguments);
   try{__attrib(m0||Q[0]);const M=document.getElementById('modal');const m=M.__m;if(!m||M.hasAttribute('hidden'))return r;if(m!==Q[0]){C.misN=(C.misN||0)+1;if((C.mis=C.mis||[]).length<12)C.mis.push('rendered «'+m.t+'» hg '+m.__hg+' / Q[0] «'+(Q[0]&&Q[0].t)+'» hg '+(Q[0]&&Q[0].__hg))}const first=!seenObj.has(m);seenObj.add(m);if(first)C.draws++;
    if(m.__hg!=null){const v=RV(m.__hg);if(first&&!m.__tid){(C.stale=C.stale||[]).push('NO-TID hg card '+(v&&v.name)+' drawn '+key()+'@kh'+j95kh()+' keys '+Object.keys(m).join(','))}
     if(first&&m.__tid&&C.mk&&C.mk[m.__tid]&&C.mk[m.__tid].split('@')[0]!==key()){(C.stale=C.stale||[]).push('hg#'+m.__tid+' '+(v&&v.name)+' made '+C.mk[m.__tid]+' drawn '+key()+'@kh'+j95kh()+' last held in '+((C.loc||{})[m.__tid]||'?')+' her row now '+String(S.roster.P['v'+m.__hg][j95kh()]).slice(0,40))}
     if(v){if(first)C.hgDraw++;add(v,m,'hg');
      /* face at the draw = her chest now */const Bt=[...M.querySelectorAll('.opt[data-m]')].map(b=>b.innerText.replace(/\s+/g,' '));const vb=Bt.find(t=>/Vừa · /.test(t))||'';const tk=hgTeaK(S);const N=__teaNames();
      const ok=tk?(/Mời trà/.test(vb)&&vb.toLowerCase().includes(N[tk].toLowerCase())):(/Vừa · Tiếp chuyện/.test(vb)&&!/Mời trà/.test(vb));if(!ok&&C.face.length<20)C.face.push(v.name+': chest '+tk+' face «'+vb.slice(0,90)+'» buttons '+Bt.map(t=>t.slice(0,20)).join(' | '));C.faceN=(C.faceN||0)+1}}
    const w=m.who;if(first&&w&&Array.isArray(w.w)&&w.w[0]==='r'){try{const v=RV(w.w[1]);if(v&&window.__tr)__tr(v,'SEEN «'+m.t+'» pid '+m.pid+' W '+(m.__hgW?Object.keys(m.__hgW):'-')+' row '+String(S.roster.P['v'+v.id][j95kh()]).slice(0,30))}catch(e){}}
    if(w&&Array.isArray(w.w)&&w.w[0]==='r'){const v=RV(w.w[1]);if(v&&v!==S&&!sameHouse(S,v)&&m.__hg==null){const vis=/^(Có người đến|Có người tìm đến|Người bên cạnh)/.test(String(m.t||''));
      if(vis&&homeRow(v)){add(v,m,'visit-portrait');if(first)C.ownSeen++}else if(homeRow(v)&&first&&C.soft.length<30)C.soft.push(v.name+': «'+m.t+'» pid '+m.pid)}}
    /* must-visit: a refusal still open on a card about the queen at her palace */
    const qv=(()=>{try{const id=m.__hg!=null?m.__hg:(w&&Array.isArray(w.w)&&w.w[0]==='r'?w.w[1]:null);const v=id!=null?RV(id):null;return v&&v.queen&&homeRow(v)?v:null}catch(e){return null}})();
    if(qv&&first){const Bt=[...M.querySelectorAll('.opt[data-m]')].filter(b=>b.offsetParent&&!b.disabled).map(b=>b.innerText.replace(/\s+/g,' '));C.qCards=(C.qCards||0)+1;
     for(const t of Bt)if(/Cáo bệnh|Không tiếp|Đuổi về/.test(t)&&!/Danh/.test(t))C.queen.push(qv.name+': «'+m.t+'» '+t.slice(0,80))}
   }catch(e){C.err=String(e)}return r};window.showModal=showModal;
  /* TRACE: every hg card made / answered / lost, per buổi + visitor */
  const T=C.tr={};const tr=(v,x)=>{try{const k=j95key()+'|'+(v&&v.id);(T[k]=T[k]||[]).push('kh'+j95kh()+' '+x)}catch(e){}};window.__tr=tr;
  if(typeof hgCard==='function'){const hc=hgCard;hgCard=function(v){const m=hc.apply(this,arguments);try{m.__tid=(C.tid=(C.tid||0)+1);(C.mk=C.mk||{})[m.__tid]=j95key()+'@kh'+j95kh();tr(v,'MAKE hg#'+m.__tid+' st '+(S.hg&&S.hg.st[v.id])+' row '+String(S.roster.P['v'+v.id].map(r=>r&&r[0]+':'+r[1]+':'+(r[3]||'').slice(0,18)).join('/')))}catch(e){}return m}}
  if(typeof hgTakeWaiting==='function'){const tw=hgTakeWaiting;hgTakeWaiting=function(v){const m=tw.apply(this,arguments);if(m)tr(v,'TAKE back hg#'+m.__tid);return m}}
  if(typeof hgOwnWrap==='function'){const ow=hgOwnWrap;hgOwnWrap=function(m,v){const f=!(m&&m.__hgW&&m.__hgW[v&&v.id]);const r=ow.apply(this,arguments);if(f)tr(v,'WRAP own «'+(m&&m.t)+'» pid '+(m&&m.pid));return r}}
  {const ch=chooseM;chooseM=function(i){const m=Q[0];const r=ch.apply(this,arguments);try{if(m&&m.__hg!=null)tr(RV(m.__hg),'ANSWER hg#'+m.__tid+' «'+String(m.opts&&m.opts[i]&&m.opts[i].n)+'» → st '+S.hg.st[m.__hg])}catch(e){}return r};window.chooseM=chooseM}
  {const cl=closeModal;closeModal=function(){const m=Q[0];const r=cl.apply(this,arguments);try{if(m&&m.__hg!=null)tr(RV(m.__hg),'CLOSE hg#'+m.__tid+' (no answer) inQ '+Q.includes(m))}catch(e){}return r};window.closeModal=closeModal}
  if(typeof hgOwnDone==='function'){const od=hgOwnDone;hgOwnDone=function(v,how,kh){tr(v,'OWNDONE '+how+' k0 '+kh+' Q0 «'+(Q[0]&&Q[0].t)+'»');return od.apply(this,arguments)}}
  if(window.__RMT){const wrapQ=()=>{if(Q.__rw)return;Q.__rw=1;const sp=Q.splice,sh=Q.shift;const note=(L,how)=>{for(const m of L)if(m&&m.__hg!=null&&!m.__ans){const st=String(new Error().stack).split('\n').slice(2,7).map(x=>x.trim().replace(/\(.*\//,'(').slice(0,60)).join(' < ');tr(RV(m.__hg),'RM hg#'+m.__tid+' by '+how+' '+st)}};
    Q.splice=function(){const r=sp.apply(this,arguments);note(r,'splice');return r};Q.shift=function(){const r=sh.apply(this,arguments);note([r],'shift');return r}};wrapQ();setInterval(wrapQ,200);
    const ch2=chooseM;chooseM=function(i){if(Q[0])Q[0].__ans=1;return ch2.apply(this,arguments)};window.chooseM=chooseM}
  window.__unann=()=>{try{if(S.place!=='home'||!hgOn())return;for(const x of homePeople()){const v=x&&x.ref;if(!v||v===S||!rivals.includes(v)||sameHouse(S,v))continue;const k=j95key()+'|'+v.id;if(!(C.cards[k]&&C.cards[k].length)){if(C.un.length<20)C.un.push(k+' '+v.name+' st '+(S.hg&&S.hg.st[v.id])+' row '+String(S.roster.P['v'+v.id][j95kh()]));C.unN=(C.unN||0)+1}}}catch(e){}};
 });
 /* one draw + one real tap on a rendered button (random, seeded); tea shown vs spent on «Mời trà» */
 const drawTap=async(pick)=>p.evaluate(async(pick)=>{const C=__C;const M=document.getElementById('modal');if(M.hasAttribute('hidden')||!window.__noRedraw)showModal();
  for(let w=0;w<20&&M.hasAttribute('hidden')&&window.DLGS&&DLGS.playing;w++){try{if(kitScene.cur)kitScene.cur.L.remove()}catch(e){}await new Promise(r=>setTimeout(r,150));showModal()}
  if(M.hasAttribute('hidden')){if(Q.length){try{closeModal()}catch(e){Q.shift()}}return 'hidden'}
  const m=Q[0];if(M.__m!==m){C.tapMis=(C.tapMis||0)+1;if((C.tapMisX=C.tapMisX||[]).length<8)C.tapMisX.push('rendered «'+(M.__m&&M.__m.t)+'» Q0 «'+(m&&m.t)+'»')}const B=[...M.querySelectorAll('.opt[data-m]')].filter(b=>b.offsetParent&&!b.disabled);if(!B.length){try{closeModal()}catch(e){Q.shift()}return 'none'}
  let b=null;if(pick){const R=new RegExp(pick);b=B.find(x=>R.test(x.innerText.replace(/\s+/g,' ')))}if(!b)b=B[Math.floor(Math.random()*B.length)];
  const t=b.innerText.replace(/\s+/g,' ');let tb=null;const N=__teaNames();const cnt=()=>{const o={};for(const k in N)o[k]=invCount(S,e=>e.k===k&&!e.h);return o};
  if(/Mời trà/.test(t))tb={t,c:cnt(),named:Object.keys(N).find(k=>t.toLowerCase().includes(N[k].toLowerCase()))};
  __attrib(null);b.click();await new Promise(r=>setTimeout(r,60));__attrib(m);
  if(tb){const c=cnt();const sp=Object.keys(N).filter(k=>c[k]<tb.c[k]);C.teaTaps=(C.teaTaps||0)+1;if(!(sp.length===1&&sp[0]===tb.named&&tb.c[tb.named]-c[tb.named]===1)&&C.tea.length<20)C.tea.push('face names '+tb.named+' spent '+JSON.stringify(sp)+' «'+t.slice(0,70)+'»')}
  return 'ok:'+String(m&&m.t||'')},pick||null);
 const out={mode:MODE,dev:DEV,seed:SEED};if(process.env.NOREDRAW)await p.evaluate(()=>{window.__noRedraw=1});
 if(MODE==='nat'||MODE==='busy'){const N=+STEPS||320;let steps=0;
  for(let i=0;i<N;i++){steps++;const dead=await p.evaluate(({i,busy})=>{if(S.dead)return true;S.mg=null;try{const ov=document.getElementById('ov');if(ov&&!ov.hidden)ov.hidden=true}catch(e){}
    if(S.place!=='home'&&!S.confined&&!S.out){try{goTo('home')}catch(e){}}
    if(busy&&S.place==='home'&&(typeof hgOn!=='function'||hgOn())){const R=S.roster,kh=j95kh();
     if(i%5===2){/* a new visitor (queen every 4th), all khắc from now */const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&v.alive&&!v.out&&!v.confined&&!(S.hg&&S.hg.key===j95key()&&S.hg.st[v.id]!=null)&&R.P['v'+v.id]&&R.P['v'+v.id][kh]&&R.P['v'+v.id][kh][0]!=='home');
      const q=L.find(v=>v.queen);const v=(i%20===2&&q)?q:L[Math.floor(Math.random()*L.length)];if(v){for(let k=kh;k<4;k++)R.P['v'+v.id][k]=['home',Math.random()<.3?'provoke':'visit','me','sang thăm cung ngươi'];try{j95sync()}catch(e){}}}
     if(i%7===3){for(let n=0;n<(Math.random()<.5?1:2);n++)S.inv.push({k:Math.random()<.4?'trahop':'tragoi',from:'noivu'})}
     if(i%17===8){const E=['gossipTea','embroidery','proudVisit','kindVisit','slyVisit','newGirlAdvice','autumnMoon','clanFather','borrowDress','doubtVisit','lotusSeason'];try{e68Test(E[(i/17|0)%E.length])}catch(e){}}}
    return false},{i,busy:MODE==='busy'});if(dead)break;
   for(let k=0;k<(process.env.PLAYER?40:8);k++){const n=await p.evaluate(()=>Q.length);if(!n)break;await drawTap(null)}
   await p.evaluate(()=>{const C=__C;C.loc=C.loc||{};const H={Q:()=>Q,PARK:()=>(DQ.park||[]),EVHOLD:()=>EVHOLD.map(h=>h.m),EVCW:()=>EVCW.map(h=>h.m),SP13:()=>SP13.L.map(h=>h.m)};for(const n in H){let L=[];try{L=H[n]()}catch(e){}for(const m of L)if(m&&m.__hg!=null&&m.__tid)C.loc[m.__tid]=n+' at '+j95key()+'@kh'+j95kh()}});
   const carry=await p.evaluate(()=>{const L=Q.filter(m=>m&&m.__hg!=null);for(const m of L)try{__tr(RV(m.__hg),'CARRY hg#'+m.__tid+' Q '+Q.length)}catch(e){}__C.carry=(__C.carry||0)+(Q.length?1:0);return Q.length});
   if(process.env.PLAYER&&carry){continue}
   await p.evaluate(()=>{__unann();if(used<3&&Math.random()<.7){try{if(can(1))spend(1);j95sync()}catch(e){}}else{try{nextBuoi()}catch(e){}}});
   await p.evaluate(()=>__unann());}
  out.steps=steps;}
 if(MODE==='e68'){const E=['gossipTea','embroidery','proudVisit','kindVisit','slyVisit','newGirlAdvice','autumnMoon','clanFather','borrowDress','doubtVisit','lotusSeason'];const res=[];
  for(let rep=0;rep<(+STEPS||3);rep++)for(const id of E){const r=await p.evaluate(id=>{Q.length=0;try{closeModal()}catch(e){}S.place='home';S.hg=null;window.__e68off=1;try{BAL.evc.on=0}catch(e){}used=Math.min(used,2);try{j95sync()}catch(e){}Q.length=0;try{closeModal()}catch(e){}
     const b0=J95B.bind.length;const ok=e68Test(id);return{ok,b0}},id);
   if(!r.ok){res.push(id+': no card');continue}
   const L=[];for(let k=0;k<6;k++){const n=await p.evaluate(()=>Q.length);if(!n)break;L.push(await drawTap(null))}
   const s=await p.evaluate(()=>{j95sync();const kh=j95kh();const vs=[];for(const x of J95B.bind.slice(-6))if(x.k==='home'&&x.key===j95key()&&/^v/.test(x.id)){const v=RV(+x.id.slice(1));if(v&&!vs.includes(v))vs.push(v)}
     return vs.map(v=>({n:v.name,st:S.hg&&S.hg.st[v.id],row:String(S.roster.P['v'+v.id][kh]),stage:homePeople().some(x=>x.ref===v),chip:(HG.chip||'').includes(v.name)}))});
   res.push(id+': taps '+L.join(' / ')+' → '+JSON.stringify(s))}
  out.e68=res}
 if(MODE==='tea2'){const R=[];
  const setup=async(qs,lt)=>p.evaluate(([qs,lt])=>{Q.length=0;try{closeModal()}catch(e){}S.place='home';S.hg=null;used=Math.min(used,2);try{j95sync()}catch(e){}Q.length=0;try{closeModal()}catch(e){}
   S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));S.invS=(S.invS||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));for(let i=0;i<qs;i++)S.inv.push({k:'trahop',from:'noivu'});for(let i=0;i<lt;i++)S.inv.push({k:'tragoi',from:'noivu'});
   const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&!v.confined);const R=S.roster,kh=j95kh();const two=L.slice(0,2);for(const v of two)for(let i=kh;i<4;i++)R.P['v'+v.id][i]=['home','visit','me','sang thăm cung ngươi'];
   j95sync();return two.map(v=>v.id)},[qs,lt]);
  const face=async()=>p.evaluate(()=>{showModal();const M=document.getElementById('modal');return M.hasAttribute('hidden')?'hidden':[...M.querySelectorAll('.opt[data-m]')].map(b=>b.innerText.replace(/\s+/g,' ')).find(t=>/Vừa · /.test(t))});
  const chest=async()=>p.evaluate(()=>({QS:invCount(S,e=>e.k==='trahop'),LT:invCount(S,e=>e.k==='tragoi')}));
  for(const [nm,qs,lt] of [['A 1QS+1LT',1,1],['B 1LT',0,1],['D 2LT',0,2]]){await setup(qs,lt);const f1=await face();const c0=await chest();await drawTap('^Vừa');const c1=await chest();const f2=await face();await drawTap('^Vừa');const c2=await chest();
   const lg=await p.evaluate(()=>(S.logs||[]).slice(0,3).map(x=>String(x).replace(/<[^>]+>/g,'').slice(0,110)));R.push({case:nm,face1:f1&&f1.slice(0,80),c0,c1,face2:f2&&f2.slice(0,80),c2,log:lg})}
  /* C: chest empty when both cards are queued; 1 LT added before card 1 is drawn; card 2 must then read «Tiếp chuyện» */
  {await setup(0,0);await p.evaluate(()=>{S.inv.push({k:'tragoi',from:'noivu'})});const f1=await face();await drawTap('^Vừa');const f2=await face();const c2=await chest();await drawTap('^Vừa');R.push({case:'C empty at queue, +1 LT before draw',face1:f1&&f1.slice(0,80),face2:f2&&f2.slice(0,80),c2})}
  /* E: face drawn with tea, the tea is taken out while the card is open (another road), then the tap → honest plain line, nothing phantom */
  {await setup(0,1);const f1=await face();await p.evaluate(()=>{S.inv=S.inv.filter(e=>e.k!=='tragoi')});const a0=await p.evaluate(()=>{const v=RV(Q[0].__hg);return[v.id,aff(v,S)]});await drawTap('^Vừa');
   const lg=await p.evaluate(()=>(S.logs||[]).slice(0,2).map(x=>String(x).replace(/<[^>]+>/g,'').slice(0,140)));R.push({case:'E tea gone between draw and tap',face1:f1&&f1.slice(0,80),log:lg})}
  out.tea2=R}
 out.C=await p.evaluate(()=>{const C=__C;C.mis=C.mis||[];const per={};for(const k in C.cards)for(const x of C.cards[k])per[x.why]=(per[x.why]||0)+1;return{draws:C.draws,hgDraw:C.hgDraw,bindCards:C.bindCards,ownSeen:C.ownSeen,byRoad:per,dbl:C.dbl.length,dblX:C.dbl.slice(0,12),faceChecked:C.faceN||0,faceBad:C.face,teaTaps:C.teaTaps||0,teaBad:C.tea,queenCards:C.qCards||0,queenFree:C.queen,unN:C.unN||0,un:C.un.slice(0,8),soft:C.soft.slice(0,10),err:C.err||null,misN:C.misN||0,stale:C.stale||[],carry:C.carry||0,mis:C.mis.slice(0,8),tapMis:C.tapMis||0,tapMisX:C.tapMisX||[],week:wk(),dead:!!S.dead,rank:S.rank}});
 if(process.env.TRACE)out.trace=await p.evaluate(()=>{const C=__C,o={};const ks=new Set(C.dbl.map(x=>x.split(' ')[0]).concat(C.un.map(x=>x.split(' ')[0])));for(const k of ks)o[k]=C.tr[k]||[];return o});out.errs=errs.slice(0,5);console.log(JSON.stringify(out,null,1));await b.close()})();
