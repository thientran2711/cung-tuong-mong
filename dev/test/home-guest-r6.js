/* E2-HOME-GUEST-6 (RV-E2-57 O1 + law 1): a guest's deed never lands on her without a choice. usage: node dev/test/home-guest-r6.js <index.html> [fold|ipad|both]
   Built from the game's own roads (jagent pend + record row «home, ag_talk, me» → agWatch → agScene → agSeekCard; her taps on the painted .opt buttons).
   F1  hg card answered (Vừa: received), then the SAME visitor's deed card in the same buổi → the deed card IS drawn (her choice), never beside
       an open visit card of hers; she taps «Không tiếp» → the deed never lands (khắc passes, agWatch runs)
   F1b the same, she taps «Tiếp chuyện» → the deed lands through HER tap (once)
   F2  hg card answered «Nhẹ · Cáo bệnh» (turned away), then her deed → no card, the deed does not happen, one log line names it
   F3  hg card OPEN (drawn, not answered), then her deed → still ONE visit card; the deed does not happen (never lands unseen)
   N   law 1: an NPC host who turned a comer away this buổi turns her later deed away too; another comer is decided on his own
   PASS = every case ok on every device, 0 page errors. */
const {chromium}=require('playwright');const path=require('path');const [,,U0,DV]=process.argv;
const DEVS=(DV&&DV!=='both')?[DV]:['fold','ipad'];
(async()=>{const b=await chromium.launch();let bad=0;const out=[];
 for(const dev of DEVS){const p=await b.newPage({viewport:dev==='ipad'?{width:1180,height:820}:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.route(process.env.SHOT?/\.(mp3|ogg|mp4|webm)$/:/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto('file://'+path.resolve(U0),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
  await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
  for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
  await p.evaluate(()=>{try{BAL.df.faceWaitMs=150}catch(e){}window.__e68off=1;try{BAL.evc.on=0}catch(e){}
   const C=window.__G={v:null,open:0,drawn:[]};
   const isV=m=>{try{if(!m||C.v==null)return false;if(m.__hg===C.v)return true;const w=m.who;return !!(w&&Array.isArray(w.w)&&w.w[0]==='r'&&w.w[1]===C.v)}catch(e){return false}};
   /* the open visit cards of the visitor at every draw: in the queue / a hold, not answered, not withdrawn */
   const sm=showModal;showModal=function(){const r=sm.apply(this,arguments);try{const L=Q.filter(m=>isV(m)&&!m.__hgAns&&!m.__hgDrop);if(L.length>C.open)C.open=L.length;const M=document.getElementById('modal');const g=M&&!M.hidden?M.__m:null;if(g&&isV(g)&&!C.drawn.includes(g))C.drawn.push(g)}catch(e){}return r};window.showModal=showModal;
   window.__clr=()=>{for(let k=0;k<20&&Q.length;k++){try{closeModal()}catch(e){Q.shift()}}Q.length=0;try{closeModal()}catch(e){}};
   window.__fresh=n=>{window.__agOff=1;__clr();if(S.place!=='home')try{goTo('home')}catch(e){}S.place='home';S.hg=null;used=0;try{j95sync()}catch(e){}__clr();S.hg=null;
    const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&!v.confined);const v=L[n%L.length];
    for(const x of L)for(let q=0;q<4;q++)S.roster.P['v'+x.id][q]=[palaceOf(x),'rest',null,'ở cung mình'];try{S.ag.pend=(S.ag.pend||[]).filter(p=>p&&p.vid!==v.id)}catch(e){}
    C.v=v.id;C.open=0;C.drawn=[];window.__L=new Set();return v}/* the NPC planner stays off until her deed is set (the C2 race: it rewrote the visitor's row) */;
   window.__home=(v,act,t,from)=>{const R=S.roster;for(let q=from==null?j95kh():from;q<4;q++)R.P['v'+v.id][q]=['home',act||'visit',t===undefined?'me':t,'sang thăm cung ngươi']};
   /* her deed this khắc: the jagent pend + its record row (agPlan's own shape) */
   window.__deed=v=>{const R=S.roster,kh=j95kh();(S.ag=S.ag||{}).pend=S.ag.pend||[];const pd={key:R.key,id:'v'+v.id,vid:v.id,k:'talk',kd:'',t:'me',kh,k1:kh,pl:'home',act:'trò chuyện với',why:'muốn trò chuyện'};
    S.ag.pend.push(pd);R.P['v'+v.id][kh]=['home','ag_talk','me','muốn trò chuyện'];return pd};
   /* a deed of the visitor that really happens: agLand reached with the deed still live (agLand0 drops a gone / dropped one) */
   window.__L=new Set();Object.defineProperty(window,'__lands',{get:()=>window.__L.size,configurable:true});const al=agLand;agLand=function(p){try{if(p&&p.vid===C.v&&!p.drop&&!p.gone)window.__L.add(p)/* one deed counted once */}catch(e){}return al.apply(this,arguments)};
   window.__logHas=re=>{try{return (S.logs||[]).slice(0,12).some(x=>re.test(typeof x==='string'?x:JSON.stringify(x)))}catch(e){return false}}});
  /* a REAL tap (Playwright mouse) on the painted option whose text matches */
  const tap=async re=>{for(let w=0;w<30;w++){const ok=await p.evaluate(()=>{showModal();const M=document.getElementById('modal');return !M.hidden});if(ok)break;await p.waitForTimeout(100)}
   const B=p.locator('#modal .opt[data-m]');const n=await B.count();for(let i=0;i<n;i++){const t=await B.nth(i).innerText().catch(()=>'');if(re.test(t)&&await B.nth(i).isVisible()){await B.nth(i).click();await p.waitForTimeout(150);/* the kit hand lifts the card first; ✓ (.kpk-gob) plays it */const ok=p.locator('#modal .kpk-gob');if(await ok.count()&&await ok.first().isVisible())await ok.first().click();await p.waitForTimeout(700);return t.split('\n')[0]}}return null};
  const drawnDeed=()=>p.evaluate(()=>{const M=document.getElementById('modal');const g=M&&!M.hidden?M.__m:null;return !!(g&&g.__hgDeed)});
  const run=async(nm,fn)=>{let r;try{r=await fn()}catch(e){r={ok:false,x:'threw '+e.message.slice(0,120)}}if(!r.ok)bad++;out.push(`${r.ok?'ok  ':'FAIL'} ${dev} ${nm}: ${r.x||''}`)};
  for(let n=0;n<3;n++){
   for(const how of ['Không tiếp','Tiếp chuyện'])await run(`F1${how==='Tiếp chuyện'?'b':''} hg received, then her deed (she taps «${how}»)`,async()=>{
    const v=await p.evaluate(n=>{const v=__fresh(n);__home(v);j95sync();return v.name},n);const t1=await tap(/Vừa/);
    const st=await p.evaluate(()=>S.hg&&S.hg.st[__G.v]);
    const pd=await p.evaluate(()=>{window.__agOff=0;used=1;const v=RV(__G.v);__deed(v);agWatch();showModal();return 1});
    const shown=await drawnDeed();if(process.env.SHOT&&n===0&&how==='Không tiếp'){await p.waitForTimeout(1500);await p.screenshot({path:`${process.env.SHOT}/${dev}-deed-card.png`})}/* SHOT=<dir>: the deed card she now answers (UI tour of the frame) */const t2=await tap(new RegExp(how));
    const after=await p.evaluate(()=>{used=2;try{agWatch()}catch(e){}used=3;try{agWatch()}catch(e){}return{lands:__lands,open:__G.open,drawn:__G.drawn.length,deed:HG.stat.deed}});
    const want=how==='Tiếp chuyện'?1:0;const ok=st==='in'&&shown&&!!t2&&after.lands===want&&after.open<=1;
    return{ok,x:`${v} · hg tap «${t1}» st ${st} · deed card drawn ${shown} · tap «${t2}» · deed landed ${after.lands} (want ${want}) · max open visit cards ${after.open} · cards drawn ${after.drawn}`}});
   await run('F2 hg «Cáo bệnh» (turned away), then her deed',async()=>{
    const v=await p.evaluate(n=>{const v=__fresh(n);__home(v);j95sync();return v.name},n);const t1=await tap(/Nhẹ/);
    const r=await p.evaluate(()=>{const st=S.hg&&S.hg.st[__G.v];window.__agOff=0;used=1;const v=RV(__G.v);const pd=__deed(v);agWatch();showModal();const M=document.getElementById('modal');const g=M&&!M.hidden?M.__m:null;
     const drawn=!!(g&&g.__hgDeed);used=2;try{agWatch()}catch(e){}used=3;try{agWatch()}catch(e){}return{st,drawn,drop:!!pd.drop,lands:__lands,said:__logHas(/toan quay lại/)}});
    const ok=r.st==='out'&&!r.drawn&&r.drop&&r.lands===0&&r.said;return{ok,x:`${v} · hg tap «${t1}» st ${r.st} · deed card drawn ${r.drawn} · deed dropped ${r.drop} · landed ${r.lands} · log «toan quay lại» ${r.said}`}});
   await run('F3 hg card OPEN, then her deed',async()=>{
    const v=await p.evaluate(n=>{const v=__fresh(n);__home(v);j95sync();showModal();return v.name},n);
    const r=await p.evaluate(()=>{window.__agOff=0;const v=RV(__G.v);__home(v,'ag_talk','me');const pd=__deed(v);agWatch();showModal();showModal();
     const M=document.getElementById('modal');const g=M&&!M.hidden?M.__m:null;return{hgUp:!!(g&&g.__hg===__G.v),drop:!!pd.drop,open:__G.open}});
    const t1=await tap(/Vừa/);const r2=await p.evaluate(()=>{used=2;try{agWatch()}catch(e){}used=3;try{agWatch()}catch(e){}return{lands:__lands,open:__G.open,drawn:__G.drawn.length}});
    const ok=r.hgUp&&r.drop&&r2.lands===0&&r2.open<=1&&r2.drawn===1;return{ok,x:`${v} · hg card up ${r.hgUp} · deed dropped ${r.drop} · tap «${t1}» · landed ${r2.lands} · max open ${r2.open} · visit cards drawn ${r2.drawn}`}});
  }
  await run('N law 1: NPC host who turned a comer away turns her later deed away too',async()=>{const r=await p.evaluate(()=>{window.__agOff=0;const R=S.roster,kh=j95kh();
    const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&!v.confined&&(S.rank|0)<7);const [d,t,d2]=L;
    for(const x of [d,t,d2])for(let q=0;q<4;q++)R.P['v'+x.id][q]=[palaceOf(x),'rest',null,'ở cung mình'];
    const mk=c=>({key:R.key,id:'v'+c.id,vid:c.id,k:'cx2:flat'/* a meeting deed (AGTALK): declined = it does not happen */,kd:'',t:'v'+t.id,kh,k1:kh,pl:palaceOf(t),act:'trò chuyện với',why:'muốn trò chuyện'});
    const mp=mindPick;mindPick=()=> 'dec';const r1=agShNpc(mk(d),d);mindPick=()=> 'rec';
    for(let q=0;q<4;q++)R.P['v'+t.id][q]=[palaceOf(t),'rest',null,'ở cung mình'];const r2=agShNpc(mk(d),d);
    for(let q=0;q<4;q++)R.P['v'+t.id][q]=[palaceOf(t),'rest',null,'ở cung mình'];const r3=agShNpc(mk(d2),d2);mindPick=mp;
    return{r1,r2,r3,npc:HG.stat.npcDec,nm:`${d.name} → ${t.name}, ${d2.name} → ${t.name}`}});
   const ok=r.r1===0&&r.r2===0&&r.r3===1&&r.npc>=1;return{ok,x:`${r.nm} · 1st deed (host declines) ${r.r1} · 2nd deed same comer ${r.r2} (want 0) · other comer ${r.r3} (want 1) · remembered ${r.npc}`}});
  if(errs.length){bad++;out.push(`FAIL ${dev} page errors: ${errs.slice(0,3).join(' / ')}`)}
  await p.close()}
 console.log(out.join('\n'));console.log(bad?'FAIL '+bad:'PASS');await b.close();process.exit(bad?1:0)})();
