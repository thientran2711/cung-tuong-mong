/* dev/test/kit-wear-plaque.js — FAMILY SCAN (law 11) for the MAIN 217 ticket «pop-card plaques hang over the WEAR ROW / outside the card floor»
   (found by kit-set-rows FAIL 6 on LIVE; bisect → j15 E-N4-SERV). Every person on stage (rival / emperor / maid / eunuch / staff …) × the hosts that
   hang plaques on a person card: POP (#popw .pc, j6 renderStage ← j15 popCard) and PANEL (a single card in #panel, jkpcard scan), plus the
   BOARD probe (kitPick.open on the card's plaque host with the kit-set-rows boards B1/B3/B6) × Fold 755x1000 + iPad 1180x820.
   Per case: every plaque (.kpk-n) inside the card's host floor (host bottom, card bottom, never past the screen), no plaque overlapping the wear row (.kwear),
   no two plaques overlapping. usage: node dev/test/kit-wear-plaque.js <url> <outdir> [WxH,...]  Exit 1 on a FAIL. Shots outside the repo. */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('off'));const fs=require('fs');
const [,,URL,OUT,SIZES]=process.argv;fs.mkdirSync(OUT,{recursive:true});
const T=(n,t)=>`${n} · ${t}`;
const BOARDS={real:null,lift:'lift',B1:[T('Trò chuyện','nhẹ'),T('Giúp đỡ nàng ta','vừa'),T('Tặng quà','nặng'),T('Mượn son phấn','nhẹ'),T('Nhờ giúp đỡ','vừa'),T('Xin Hoàng hậu che chở','nặng'),T('Cùng chơi','nhẹ'),T('Thách đấu','vừa'),'Khiêu khích','Nhờ dò la tin tức'],
 B3:[T('Trò chuyện','nhẹ'),T('Giúp đỡ nàng ta','vừa'),T('Tặng quà','nặng')],B6:['Trò chuyện','Tặng quà','Khiêu khích','Nhờ dò la tin tức']};
(async()=>{const b=await chromium.launch();let bad=0;const tab=[];
 for(const wh of (SIZES||'755x1000,1180x820').split(',')){const [W,H]=wh.split('x').map(Number);const dev=W<H?'fold':'ipad';
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.addInitScript(()=>{window.__kpcard=1;setInterval(()=>{document.querySelectorAll('.krskip').forEach(b=>b.click())},300)});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof kitPick==='object',null,{timeout:240000});await p.waitForTimeout(6000);
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(typeof isSrv==='function'&&isSrv()))break}
   Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;for(let i=0;i<5;i++){try{nextBuoi()}catch(e){}Q.length=0}
   kn();for(const v of rivals)S.met[v.id]=1;Q.length=0;m.hidden=true;const w=document.getElementById('dawn');if(w){w.hidden=true;w.innerHTML='';w.classList.remove('on')}document.body.classList.remove('kbk-open');tab='act';S.out=0;S.confined=0;try{BAL.df.on=false}catch(e){}render()});
  await p.addStyleTag({content:'.kmov,#curtain,#buoitr,#kroulw,.kroul,#kboot,#kbootw,#title,#klife,#dawn{display:none!important}'});await p.waitForTimeout(1500);
  /* the people (law 11 = every person card with or without a wear row): home (maids / eunuchs / servants), the garden with the Emperor + rivals sent there,
     Đức Thọ (Thái hậu), Càn Ninh (Hoàng hậu); MAX people per place (env MAX, default 4) */
  const MAX=+(process.env.MAX||4);const places=(process.env.PLACES||'home,vuon,tn,kn').split(',');const seen=new Set();
  const measure=async(who,host,shotKey)=>{const bk2=[];const run=async E=>{for(const [bk,names] of E){
     const m=await p.evaluate(async({names,host})=>{const pc=host==='pop'?document.querySelector('#popw .pc'):[...document.querySelectorAll('#panel .pc')].filter(x=>x.getClientRects().length)[0];if(!pc)return {none:'no card'};
      let hs=pc.querySelector('.kpc-host');if(names==='lift'){/* the LOWEST plaque of the card's real board lifted (KK54 lift: grows by one line, rises near the floor) */const P=kitPick.current();const L=[...document.querySelectorAll('.kpk-n')].filter(x=>x.getClientRects().length);if(!P||!L.length)return {none:'no board to lift'};const low=L.reduce((a,c)=>c.getBoundingClientRect().bottom>a.getBoundingClientRect().bottom?c:a);P.lift(low.dataset.id);await new Promise(r=>setTimeout(r,450));if(!P.host.isConnected)return {none:'redrawn'}}else if(names){if(!hs)return {none:'no host'};try{kitPick.destroy()}catch(e){}kitPick.open({host:hs,acts:names.map((n,i)=>({id:'s'+i,n,pic:'',word:'Vững',ton:'1 khắc'})),onPick:()=>{},dismiss:false})}
      const R=e=>{const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}};
      /* the card's visible box: the card itself, cut by a scrolling / clipping parent (the panel) */let cr=R(pc);for(let e=pc.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(/(hidden|auto|scroll|clip)/.test(cs.overflowY)){const r=e.getBoundingClientRect();cr={...cr,t:Math.max(cr.t,r.top),b:Math.min(cr.b,r.bottom)};break}}
      let scr=pc.scrollHeight>pc.clientHeight+1;for(let e=pc.parentElement;!scr&&e&&e!==document.body;e=e.parentElement){if(e.scrollHeight>e.clientHeight+1&&/(auto|scroll)/.test(getComputedStyle(e).overflowY))scr=true}
      const hr=hs?R(hs):null;const wear=[...pc.querySelectorAll('.kwear')].filter(x=>x.getClientRects().length).map(R);
      const N=[...document.querySelectorAll('.kpk-n')].filter(x=>x.getClientRects().length).map(n=>{const r=R(n);r.up=n.classList.contains('kpk-up');return r});
      return {cr,hr,wear,N,vw:innerWidth,scr}},{names,host});
     if(m.none==='redrawn'&&!BOARDS.__again){/* the game redraws #popw on its own timer (~1.5 s): wait for the re-hung board and lift again */await p.waitForTimeout(2500);const m2=await p.evaluate(async()=>{const P=kitPick.current();if(!P)return 0;const L=[...document.querySelectorAll('.kpk-n')].filter(x=>x.getClientRects().length);if(!L.length)return 0;return 1});if(m2){bk2.push(bk);continue}}
     if(!m.none&&m.hr&&!m.hr.h&&m.N.length)m.none='card redrawn while the board was up (stale board)';if(m.none){if(bk==='real'||bk==='lift')tab.push([dev,host,who,bk,m.none,'-']);continue}
     if(!m.N.length&&m.hr&&!m.hr.w){tab.push([dev,host,who,bk,'plaque host not on screen (card shows no act plaques)'+(m.wear.length?' · wear':''),'-']);continue}
     if(!m.N.length){tab.push([dev,host,who,bk,'no plaques (card has no acts)'+(m.wear.length?' · wear':''),'-']);continue}
     const fl=m.hr?m.hr.b:m.cr.b;/* the card floor = the plaque host's floor (where the act rows were), inside the card */
     const isOut=q=>q.b>fl+1||q.t<(m.hr?m.hr.t:m.cr.t)-1||q.r>m.vw+1||q.l<-1||(q.b>m.cr.b+1&&!m.scr);const OUTS=m.N.filter(isOut),out=OUTS.length;/* below the card's visible bottom only if the card scrolls to it */
     const ov=(a,c)=>Math.min(a.r,c.r)-Math.max(a.l,c.l)>1&&Math.min(a.b,c.b)-Math.max(a.t,c.t)>1;
     const onWear=m.N.filter(q=>m.wear.some(w=>ov(q,w))).length;let lap=0;for(let x=0;x<m.N.length;x++)for(let y=x+1;y<m.N.length;y++)if(!m.N[x].up&&!m.N[y].up&&ov(m.N[x],m.N[y]))lap++;/* the lifted plaque is in front of its neighbours by design (KK51) */
     const ok=!out&&!onWear&&!lap;if(!ok)bad++;
     tab.push([dev,host,who,bk,`plaques ${m.N.length} · wear ${m.wear.length} · outside floor ${out} · on wear ${onWear} · overlap ${lap} · host ${m.hr?Math.round(m.hr.t)+'–'+Math.round(m.hr.b):'-'} · card ${Math.round(m.cr.t)}–${Math.round(m.cr.b)}${m.scr?' (scrolls)':''} · low plaque ${Math.round(Math.max(...m.N.map(q=>q.b)))}${out?' · out '+OUTS.map(q=>[q.l,q.t,q.r,q.b].map(Math.round).join(',')).join(' '):''}`,ok?'PASS':'FAIL']);
     if(!ok||bk==='real'||bk==='B1'||bk==='lift')await p.screenshot({path:`${OUT}/${dev}-${host}-${shotKey}-${bk}.png`});}};
   await run(Object.entries(BOARDS));if(bk2.length){bk2.forEach(()=>{});await p.evaluate(()=>{});const E=[['real',null],['lift','lift']];const keep=bk2.slice();bk2.length=0;BOARDS.__again=1;await run(E.filter(e=>keep.includes(e[0])||e[0]==='real'));delete BOARDS.__again;if(bk2.length)tab.push([dev,host,who,'lift','card redrawn twice while lifted (game timer)','-'])}};
  for(const pl of places){
   const n=await p.evaluate(pl=>{try{kitPick.destroy()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;window.__walkFree=1;S.out=0;S.confined=0;
    if(pl==='vuon'){S.where=S.where||{};S.where.emp='vuon';liveRivals(true).slice(0,3).forEach(v=>S.where[v.id]='vuon')}
    S.place=pl==='home'?'vuon':'home';used=0;try{goTo(pl)}catch(e){}
    /* a place the walk refuses (time, rank): the same visit goTo builds (j2: emp object, rp(rival), Thái hậu) */
    if((S.place!==pl||!curPeople().length)&&pl!=='home'){const L=[];if(pl==='vuon'){L.push({kind:"emp",name:"Hoàng thượng",ini:"Đế",col:"#f0d070",info:""});liveRivals(true).slice(0,3).forEach(v=>L.push(rp(v)))}
     if(pl==='tn')L.push({kind:"th",name:"Thái hậu",ini:"Từ",col:"#c9a0e0",info:"Thái hậu"});if(pl==='kn'){const h=liveRivals(true).find(v=>v.rank>=(BAL.rk&&BAL.rk.hh||99))||liveRivals(true)[3];if(h)L.push(rp(h))}
     S.place=pl;S.visit={k:pl,people:L,talked:false,tk:{}}}Q.length=0;document.getElementById('modal').hidden=true;tab='act';render();return S.place===pl?curPeople().length:-1},pl);
   if(n<1){tab.push([dev,'pop',pl,'-','place not reached / nobody ('+n+')','-']);continue}
   for(let i=0,k=0;i<n&&k<MAX;i++){
    const who=await p.evaluate(i=>{try{kitPick.destroy()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;popIdx=i;popMsg='';renderStage();const q=curPeople()[i];return q?((q.ref&&q.ref.name)||q.name||'?')+' ['+(q.kind||'')+']':null},i);
    if(!who||seen.has(who))continue;seen.add(who);k++;await p.waitForTimeout(1600);await measure(who,'pop',pl+i)}}
  await p.evaluate(()=>{try{kitPick.destroy()}catch(e){}popIdx=null;renderStage()});
  /* PANEL host: the single person card of a Hậu cung pane (jkpcard scan) */
  for(const t of ['rv','staff','court','kin','hon']){const ok=await p.evaluate(t=>{try{kitPick.destroy()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;tab=t;render();return [...document.querySelectorAll('#panel .pc')].filter(x=>x.getClientRects().length).length},t);
   if(ok!==1){tab.push([dev,'panel',t,'-',ok+' cards (plaques hang on a single card only)','-']);continue}await p.waitForTimeout(1600);
   const who=await p.evaluate(()=>{const pc=[...document.querySelectorAll('#panel .pc')].filter(x=>x.getClientRects().length)[0];return (pc.querySelector('.pcname')||{}).textContent||'?'});await measure(t+' '+who.trim(),'panel',t)}
  try{await p.evaluate(()=>{try{kitPick.destroy()}catch(e){}popIdx=null;renderStage()})}catch(e){}
  if(errs.length){bad++;tab.push([dev,'-','-','-','page errors '+errs.length+': '+errs[0],'FAIL'])}
  await ctx.close()}
 console.log('| device | host | person | board | measure | verdict |\n|---|---|---|---|---|---|');for(const r of tab)console.log('| '+r.join(' | ')+' |');
 console.log(bad?`FAIL ${bad}`:'ALL PASS');await b.close();process.exit(bad?1:0)})();
