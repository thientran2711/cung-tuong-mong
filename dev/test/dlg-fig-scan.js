/* review/dlg-fig-ph (D50) — scan: EVERY person kind that can stand in a dialog person column / stage figure / book page and
   whether it ends with a real figure picture, the kit silhouette (unknown-fig-f|m|k), or NOTHING (the empty frame bug).
   Per person: kitFigOf(p) src (what kitStageFig draws), whether the image really loads (Image onload), the rendered kitStageFig html,
   and a live dialog (kitEventStage) probe: after load, the figure column must hold >= 1 visible .kesf with a loaded image.
   usage: node dev/test/dlg-fig-scan.js <url> [json-out]     exit 1 when any person ends with an empty frame */
const {chromium}=require('./lib/dlgs-off').pw('off');/* cards / screens: side-line dialogue scenes off */const PO=require('./lib/pend-open');const fs=require('fs');
const [,,URL,OUT]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});
 const [VW,VH]=(process.env.VP||'1180x820').split('x').map(Number);/* VP=WxH: law 12 two devices (Fold 755x1000, iPad 1180x820 default) */const ctx=await b.newContext({viewport:{width:VW,height:VH},hasTouch:VW<1100,isMobile:VW<1100,serviceWorkers:'block',reducedMotion:'reduce',ignoreHTTPSErrors:true});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});
 const bt=await PO.boot(p,{timeout:240000});if(!bt||!bt.ok){console.log('BOOT FAIL '+JSON.stringify(bt));process.exit(1)}/* lib/pend-open: sync life, no Luân hồi card in the way */
 await p.evaluate(w=>{quiet=false;S.th=Math.max(S.th||0,40);render();if(w)window.__DFSW=w},+process.env.DFS_WAIT||0);/* DFS_WAIT=n: poll n x 250 ms per card instead of 48 (mutant runs) */
 if(process.env.PO_MUTANT)await p.evaluate(fs.readFileSync(process.env.PO_MUTANT,'utf8'));/* PO_MUTANT=<js>: a deliberate fault (mutant check) */
 const list=await p.evaluate(()=>{const L=[];const add=(grp,label,who)=>{if(who)L.push({grp,label,who})};
  const rv=(rivals||[]);
  add('player','S (her)',S);add('emperor','Hoàng thượng',S.emp);S.thO=S.thO||{};add('thai-hau','Thái hậu',S.thO);
  add('thai-hau','Thái hậu {kind:th}',{kind:'th'});add('emperor','{kind:emp}',{kind:'emp'});
  rv.forEach((v,i)=>add(v.queen?'queen':v.out?'consort-cold':v.alive?'consort':'consort-dead',(v.queen?'Hoàng hậu ':'phi ')+v.name+' r'+v.rank,v));
  rv.forEach(v=>(v.kids||[]).forEach(k=>add('child',(k.name||'kid')+' (kid of '+v.name+')',k)));(S.kids||[]).forEach(k=>add('child',(k.name||'kid')+' (hers)',k));
  try{allServ().forEach(s=>add(s.eid?'staff':s.role==='maid'?'maid':'eunuch',(s.name||'?')+' ['+(s.eid||s.role)+']',s))}catch(e){}
  const C=S.court||{};['tq','ksp','ped','ty'].forEach(k=>add('court-'+k,C[k]&&C[k].name,C[k]));add('maid-S.maid','S.maid',S.maid);
  (S.men||[]).forEach(m=>add('man',m.name+' ('+m.rw+')',m));
  add('npc','{kind:npc} Quản sự Tân Giả khố',{kind:'npc',name:'Quản sự Tân Giả khố',ini:'Quản',info:'Quản sự'});
  add('npc','{kind:npc} Phế phi họ Lý',{kind:'npc',name:'Phế phi họ Lý',ini:'Lý',info:'Phế phi'});
  add('npc','{kind:npc} Thầy dạy Thượng thư phòng',{kind:'npc',name:'Thầy dạy Thượng thư phòng',ini:'Thầy'});
  add('npc','{name only} Người lạ',{name:'Người lạ'});
  add('npc','{__cap,__role,sex:m,age:28}',{__cap:'Tiểu Lý Tử',__role:'Thái giám',age:28,sex:'m'});
  add('npc','{__cap,__role,sex:f}',{__cap:'Cung nữ',__role:'Cung nữ',age:20,sex:'f'});
  add('child','{age:7,sex:m} no ref',{name:'Tiểu hoàng tử',age:7,sex:'m',kind:'kid'});
  window.__SC=L;return L.map((x,i)=>({i,grp:x.grp,label:x.label}))});
 const res=[];
 for(const it of list){const r=await p.evaluate(async i=>{const x=window.__SC[i];const who=x.who;let src="",html="",err="";
   try{src=kitFigOf(who)||""}catch(e){err=e.message}
   try{html=kitStageFig(who,{cap:false})||""}catch(e){err=err||e.message}
   const ok=src?await new Promise(r=>{const im=new Image();im.onload=()=>r(1);im.onerror=()=>r(0);im.src=src;setTimeout(()=>r(0),20000)}):0;
   return{src:src.split('/').pop(),sil:/unknown-fig/.test(src),html:!!html,load:ok,err}},it.i).catch(e=>({err:e.message}));
  const state=!r.html||!r.src?'EMPTY':!r.load?'BROKEN':r.sil?'silhouette':'figure';res.push(Object.assign({},it,r,{state}))}
 /* live dialog probe: each person as the subject of a kit event dialog; LIVE draws a person three ways — figure column (.kesf img, kdper), v3 column (.kszfs img) or ON THE STAGE (§102 kitStage: her figure is the stage's own j59sz / figimg) —
    the card is OK when a VISIBLE, LOADED picture of THAT person (kitFigOf basename) is on screen by one of the three; lib/pend-open: the card must really show (held = in Q, #modal never shows it → counted, COVERAGE FAIL) */
 const COV=new PO.Cov('dlg-fig-scan');
 for(const it of list.slice(0,+process.env.MAXN||list.length)){await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});
  const o=await PO.openFn(p,i=>{const x=window.__SC[i];Q.push({t:'Có người đến',stage:[x.who],h:'<p>Đến thăm.</p>',opts:[{n:'Tiếp',fx:{suc:-3},x:'thân +3',go:()=>{}}],must:1})},it.i,{ms:12000});COV.add(o,it.label);
  let r;if(o.st!=='shown')r={dlg:o.st==='held'?'HELD(in Q, #modal never showed it)':o.st==='dropped'?'dropped':'ERR '+(o.why||'')};
  else r=await p.evaluate(async i=>{const W=t=>new Promise(r=>setTimeout(r,t));const x=window.__SC[i];const M=document.getElementById('modal');let want='';try{want=(kitFigOf(x.who)||'').split('/').pop()}catch(e){}
   const find=()=>{const L=[...document.querySelectorAll('#mb .kesf img,#mb .kszfs img,#modal .kstg-fig img,#stage img.j59sz,#stage img.figimg')].filter(im=>im.getClientRects().length&&im.getBoundingClientRect().height>20);
    const where=im=>im.closest('#mb .kesf')?'kdper':im.closest('.kszfs')?'v3':im.closest('.kstg-fig')?'kstage':'stage';
    const mine=L.filter(im=>want&&(im.getAttribute('src')||'').split('/').pop()===want);return{L,mine,where}};
   for(let t=0;t<(window.__DFSW||48);t++){const f=find();if(f.mine.length&&f.mine.every(im=>im.complete&&im.naturalWidth>0))return{dlg:'ok',via:f.where(f.mine[0])};if(M.hidden)return{dlg:'hidden'};await W(250)}
   const f=find();if(f.mine.length)return{dlg:'ok(slow CDN)',via:f.where(f.mine[0])};
   const d0=M.querySelector('.dlg');if(d0&&d0.dataset.pres==='one'){const pi=d0.querySelector('.k3mpor img.kpor');if(pi&&pi.complete&&pi.naturalWidth>0)return{dlg:'ok',via:'s-one portrait'}}/* KIT §84 size S = presentation «one»: the person is the rank-framed portrait pcPort, not a figure */
   const col=!!M.querySelector('#mb .kpsubj.kes,#mb .k3body > .kszfig');return{dlg:col?'EMPTY-FRAME(figure column without her picture) want '+want:'no-figure (none of column / v3 / stage shows her) want '+want}},it.i).catch(e=>({dlg:'ERR '+e.message.slice(0,80)}));
  Object.assign(res[it.i],r);await PO.reset(p)}
 const tab={};res.forEach(r=>{const k=r.grp+' | '+r.state+' | '+r.dlg;tab[k]=(tab[k]||0)+1});
 console.log('per person:');res.forEach(r=>console.log([r.grp,r.label,r.state,r.dlg,r.src].join(' | ')));
 console.log('\nsummary (group | figure state | dialog result : count)');Object.entries(tab).sort().forEach(([k,v])=>console.log(v+'  '+k));
 const bad=res.filter(r=>r.state==='EMPTY'||r.state==='BROKEN'||/EMPTY-FRAME|ERR|no-figure|HELD|hidden/.test(r.dlg||''));
 console.log('\nBAD:',bad.length,'of',res.length,'page errors:',errs.length,errs.slice(0,3));
 if(OUT)fs.writeFileSync(OUT,JSON.stringify(res,null,1));await b.close();const cx=COV.exit();process.exit(bad.length||cx?1:0)})();
