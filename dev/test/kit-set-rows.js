/* kit-set-rows.js — KIT §98.1h SET ROWS (N11b, MAIN 211 order 30/11 ~03:17Z (2): «iPad kit grid re-flows cards by size so one flat set (≤3 tier buttons) is not always one row
   → one row per set on Fold 755x1000 + iPad 1180x820»; START_CORE law 2 ONE FLAT SET). Whole group (law 11): every kitPick board host the game uses —
   the stage (#stage, kitRing / kitStage answers), the person focus view (kitFocus host, jfocus/jdfv dfOpen) and the pop-up person card (kitPcard .kpc-host) —
   × 6 boards built from the REAL talk-set titles (jtalkset TS.SETS on review/talk-merge, kit title form «<việc> · nhẹ|vừa|nặng»):
     B1 rival: noi 3 + xin 3 + choi 2 + 2 plain · B2 emperor: hau 3 + 3 plain · B3 one set of 3 · B4 noi with its vừa closed (off) + 4 plain · B5 two sets of 2 + 1 plain · B6 4 plain (no set, layout unchanged).
   Per board: SET ONE ROW = every member of a set on the same row (top ±1), nhẹ → vừa → nặng left→right, no other plaque on that row; inside the host (left ≥ 0, right ≤ width,
   bottom ≤ host floor); no two plaques overlap; no name cut (scrollHeight ≤ clientHeight+1); B6 = the §98.1 count rule (1–4 → 1 col).
   usage: node dev/test/kit-set-rows.js <url> <outdir> [WxH,...]   Exit 1 on a FAIL. Shots never go in git (outdir outside the repo). */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('off'));const fs=require('fs');
const [,,URL,OUT,SIZES]=process.argv;fs.mkdirSync(OUT,{recursive:true});
const T=(n,t)=>t?`${n} · ${t}`:n;
const BOARDS={
 B1:[T('Trò chuyện','nhẹ'),T('Giúp đỡ nàng ta','vừa'),T('Tặng quà','nặng'),T('Mượn son phấn','nhẹ'),T('Nhờ giúp đỡ','vừa'),T('Xin Hoàng hậu che chở','nặng'),T('Cùng chơi','nhẹ'),T('Thách đấu','vừa'),'Khiêu khích','Nhờ dò la tin tức'],
 B2:[T('Hầu chuyện','nhẹ'),T('Hiến nghệ trước ngự tiền','vừa'),T('Hầu ngài tiêu khiển','nặng'),'Dâng trà','Xin ân điển','Hỏi han chuyện nhà'],
 B3:[T('Trò chuyện','nhẹ'),T('Giúp đỡ nàng ta','vừa'),T('Tặng quà','nặng')],
 B4:[T('Trò chuyện','nhẹ'),T('Giúp đỡ nàng ta','vừa',1),T('Tặng quà','nặng'),'Khiêu khích','Nhờ dò la tin tức','Hỏi han chuyện nhà','Cùng ngắm hoa'],
 B5:[T('Chào hỏi','nhẹ'),T('Hỏi người hầu: đó là ai?','vừa'),T('Cùng chơi','nhẹ'),T('Thách đấu','vừa'),'Khiêu khích'],
 B6:['Trò chuyện','Tặng quà','Khiêu khích','Nhờ dò la tin tức']};
const OFF={B4:[1]};
(async()=>{const b=await chromium.launch();let bad=0;const tab=[];
 for(const wh of (SIZES||'755x1000,1180x820').split(',')){const [W,H]=wh.split('x').map(Number);const dev=W<H?'fold':'ipad';
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.addInitScript(()=>{setInterval(()=>{document.querySelectorAll('.krskip').forEach(b=>b.click())},300)});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof kitPick==='object',null,{timeout:240000});await p.waitForTimeout(6000);
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(typeof isSrv==='function'&&isSrv()))break}
   Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;for(let i=0;i<5;i++){try{nextBuoi()}catch(e){}Q.length=0}
   kn();for(const v of rivals)S.met[v.id]=1;Q.length=0;m.hidden=true;const w=document.getElementById('dawn');if(w){w.hidden=true;w.innerHTML='';w.classList.remove('on')}document.body.classList.remove('kbk-open');tab='act';S.out=0;S.confined=0;render()});
  await p.addStyleTag({content:'.kmov,#curtain,#buoitr,#kroulw,.kroul,#kboot,#kbootw,#title,#klife,#dawn{display:none!important}'});await p.waitForTimeout(1500);
  /* the three hosts: stage · focus view (dfOpen on the first person with a figure) · pop-up card (kitPcard host) */
  const HOSTS={stage:()=>{try{kitPick.destroy()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;tab='act';render();return document.getElementById('stage')?'ok':'none'},
   focus:()=>{try{kitPick.destroy()}catch(e){}tab='act';render();renderStage();const ps=curPeople();for(let i=0;i<ps.length;i++){try{if(dfOpen(i)!==false)return 'ok'}catch(e){}}return 'none'},
   pop:()=>{try{kitPick.destroy()}catch(e){}try{if(typeof DF!=='undefined'&&DF.F){DF.F.destroy();DF.F=null}}catch(e){}try{BAL.df.on=false}catch(e){}tab='act';render();const ps=curPeople();if(!ps.length)return 'none';popIdx=0;popMsg='';renderStage();return 'ok'}};
  for(const [hk,hf] of Object.entries(HOSTS)){const ok=await p.evaluate(`(${hf.toString()})()`);await p.waitForTimeout(2200);
   const hostSel=await p.evaluate(hk=>{if(hk==='stage')return '#stage';if(hk==='pop'){const h=document.querySelector('#popw .kpc-host');if(!h)return null;h.setAttribute('data-ksr','1');return '[data-ksr="1"]'}const k=document.querySelector('.kpk');if(!k)return null;const h=k.parentElement;h.setAttribute('data-ksr','1');return '[data-ksr="1"]'},hk);
   if(ok!=='ok'||!hostSel){console.log(dev,hk,'host not reached',ok);tab.push([dev,hk,'-','host not reached']);bad++;continue}
   for(const [bk,names] of Object.entries(BOARDS)){
    const m=await p.evaluate(({sel,names,off,hk})=>{try{kitPick.destroy()}catch(e){}let host=document.querySelector(sel);/* LC51-B-2 (harness only): a host re-rendered between boards (the pop card host after r6, also on review/kit-tier-rows-rvb3b) lost its mark → found again by the same rule */if(!host){if(hk==='stage')host=document.querySelector('#stage');else if(hk==='pop')host=document.querySelector('#popw .kpc-host');else{const k=document.querySelector('.kpk');host=k&&k.parentElement}if(host)host.setAttribute('data-ksr','1')}if(!host)return {nohost:1};
     const P=kitPick.open({host,acts:names.map((n,i)=>({id:'s'+i,n,pic:'',word:'Vững',ton:'1 khắc',off:off.includes(i),why:off.includes(i)?'Chưa làm được':''})),onPick:()=>{},dismiss:false});
     const hr=host.getBoundingClientRect();const N=[...P.el.querySelectorAll('.kpk-n')].map(n=>{const r=n.getBoundingClientRect(),bb=n.querySelector('.kfoc-t b');return {n:bb?bb.textContent.trim():'',l:r.left-hr.left,t:r.top-hr.top,r:r.right-hr.left,b:r.bottom-hr.top,cut:bb?bb.scrollHeight>bb.clientHeight+1:false}});
     return {W:hr.width,H:hr.height,cols:P.G.cols,cw:P.G.cw,rows:P.G.rows,N}},{sel:hostSel,names,off:OFF[bk]||[],hk});
    if(m.nohost){console.log(dev,hk,bk,'host not reached');tab.push([dev,hk,bk,'host not reached']);bad++;continue}
    await p.waitForTimeout(400);
    /* sets of this board (the kit title form) */
    const S=[];let cur=null,last=-1;const ord={'nhẹ':0,'vừa':1,'nặng':2};names.forEach(n=>{const t=(n.match(/ · (nhẹ|vừa|nặng)$/)||[])[1];if(!t){cur=null;return}/* same run rule as the kit (§98.1h) */const o=ord[t];if(!(cur&&o>last)){cur=[];S.push(cur)}cur.push(n);last=o});
    const row=n=>{const x=m.N.find(q=>q.n===n);return x};let setOk=0;const fails=[];
    for(const s of S){if(s.length<2)continue;const R=s.map(row);if(R.some(x=>!x)){fails.push('missing '+s[0]);continue}
     const same=R.every(x=>Math.abs(x.t-R[0].t)<=1),lr=R.every((x,i)=>!i||x.l>R[i-1].l),alone=m.N.filter(q=>Math.abs(q.t-R[0].t)<=1).length===s.length;
     if(same&&lr&&alone)setOk++;else fails.push(`set «${s[0]}» ${same?'':'split '}${lr?'':'order '}${alone?'':'shared-row'}`)}
    const nSets=S.filter(s=>s.length>=2).length;
    const outside=m.N.filter(q=>q.l<-1||q.r>m.W+1||q.b>m.H+1).length,cut=m.N.filter(q=>q.cut).length;
    let lap=0;for(let i=0;i<m.N.length;i++)for(let j=i+1;j<m.N.length;j++){const a=m.N[i],c=m.N[j];if(Math.min(a.r,c.r)-Math.max(a.l,c.l)>1&&Math.min(a.b,c.b)-Math.max(a.t,c.t)>1)lap++}
    const b6=bk==='B6'?(m.cols===1?'':'count rule broken '):'';
    const ok2=setOk===nSets&&!outside&&!cut&&!lap&&!b6&&m.N.length===names.length;if(!ok2)bad++;
    tab.push([dev,hk,bk,`sets ${setOk}/${nSets} · cols ${m.cols} · cw ${m.cw} · rows ${m.rows} · outside ${outside} · cut ${cut} · overlap ${lap}${fails.length?' · '+fails.join(', '):''}${b6}`,ok2?'PASS':'FAIL']);
    await p.screenshot({path:`${OUT}/${dev}-${hk}-${bk}.jpg`,type:'jpeg',quality:55})}}
  if(errs.length){bad++;tab.push([dev,'-','-','page errors '+errs.length+': '+errs[0],'FAIL'])}
  await ctx.close()}
 console.log('| device | host | board | measure | verdict |\n|---|---|---|---|---|');tab.forEach(r=>console.log('| '+r.join(' | ')+' |'));
 console.log(bad?`FAIL ${bad}`:'ALL PASS');await b.close();process.exit(bad?1:0)})();
