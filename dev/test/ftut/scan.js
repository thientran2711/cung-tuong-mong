/* F-TUT family scan: every jtq14 goal line (18) × {elsewhere, already-here} → «Cách làm» button words; every act-tab goal (kitGoalGo) × {list scrolled away, a read-only card on top} → coach hole / hit / words.
   usage: node scan.js <base> <fold|ipad> → JSON lines */
const {chromium}=require('playwright');const fs=require('fs');const [,,BASE,VP]=process.argv;
const D=JSON.parse(fs.readFileSync(''+(process.env.DUMP||'ktut-loop-dump-full.json')+'','utf8'));const QS=JSON.parse(fs.readFileSync(__dirname+'/quests.json','utf8'));
const V={fold:[755,1000],ipad:[1180,820]}[VP];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:V[0],height:V[1]},serviceWorkers:'block',reducedMotion:'reduce'});const p=await ctx.newPage();p.setDefaultTimeout(0);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.goto(BASE+'/',{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof deser==='function',null,{timeout:0});
 await p.evaluate(ls=>{localStorage.clear();for(const k in ls)localStorage.setItem(k,ls[k]);localStorage.setItem('hclh-tut-test','1')},D.ls);await p.reload({waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>typeof deser==='function'&&document.querySelector('#slots button[data-load="1"]'),null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}document.querySelector('#slots button[data-load="1"]').click()});await p.waitForTimeout(4000);
 await p.evaluate(()=>{Q.length=0;showModal();S.buoi=0;used=0;render()});await p.waitForTimeout(800);
 for(const q of QS){const r=await p.evaluate(q=>{const o={id:q.id};const Qo=Object.assign({},q,{act:q.act?new RegExp(q.act.slice(1,-1)):null});
   const words=T=>{const m=glHow(T);const op=(Q[0]&&Q[0].opts||[])[0];const w=op?op.n+' | '+String(op.x||'').replace(/<[^>]+>/g,''):'(no button)';const row=(document.querySelector('#modal')||{}).textContent||'';Q.shift();showModal();return w+(/đã ở đây/.test(row)?' | row: (đã ở đây)':'')};
   const P0=S.place;try{const T=glTarget(q.t,Qo);if(!T){o.target='none';return o}o.k=T.k||'';o.tab=T.tab;
    if(T.k){S.place=T.k==='home'?'tn':'home';o.away=words(glTarget(q.t,Qo));S.place=T.k;o.here=words(glTarget(q.t,Qo))}else{o.here=o.away=words(T)}}catch(e){o.err=String(e).slice(0,80)}S.place=P0;return o},q);
  console.log(JSON.stringify({kind:'words',...r}))}
 /* coach family: act-tab goals; (a) the list scrolled to the top (card far down), (b) a read-only result card on top, closed by ✕ after 1.2 s like a player */
 const acts=QS.filter(q=>q.tab==='act'&&q.act);
 for(const mode of ['offscreen','covered'])for(const q of acts){
  await p.evaluate(()=>{try{kitCoachOff()}catch(e){}Q.length=0;showModal();const pn=document.querySelector('#panel');if(pn)pn.scrollTop=0});
  await p.evaluate(([q,mode])=>{const act=new RegExp(q.act.slice(1,-1));if(mode==='covered'){Q.unshift({t:'Xong việc: thử',h:'<p>thử</p>',kit:{kind:'result',title:'Xong việc: thử'}});showModal()}
   tab='go';render();kitGoalGo({tab:'act',act,t:q.t})},[q,mode]);
  let pre=null;if(mode==='covered'){await p.waitForTimeout(1300);pre=await p.evaluate(q=>{const act=new RegExp(q.act.slice(1,-1));const kc=document.querySelector('#ktut:not([hidden]) .ktut-card');const L=[...document.querySelectorAll('#panel button.ka')].filter(e=>e.offsetParent&&act.test(((e.querySelector('.kan')||e).textContent||'').trim()));const c=L[0];let hit=null;if(c){const cr=c.getBoundingClientRect();const e=document.elementFromPoint(cr.left+cr.width/2,Math.min(innerHeight-2,Math.max(1,cr.top+cr.height/2)));hit=!!e&&c.contains(e)}return {coachUnderCard:!!kc&&Q.length>0,hit}},q);await p.evaluate(()=>{try{kitCoachOff()}catch(e){}if(Q.length&&Q[0].t==='Xong việc: thử')closeModal()})}
  await p.waitForTimeout(2200);
  const r=await p.evaluate(q=>{const act=new RegExp(q.act.slice(1,-1));const kc=document.querySelector('#ktut:not([hidden]) .ktut-card');const h=document.querySelector('#ktut .ktut-hole');const hr=h&&!h.hidden?h.getBoundingClientRect():null;
   const L=[...document.querySelectorAll('#panel button.ka')].filter(e=>e.offsetParent&&act.test(((e.querySelector('.kan')||e).textContent||'').trim()));const c=L.find(e=>!e.disabled&&!e.classList.contains('kdis'))||L[0];const cr=c&&c.getBoundingClientRect();
   let hit=null;if(cr){const e=document.elementFromPoint(cr.left+cr.width/2,Math.min(innerHeight-2,Math.max(1,cr.top+cr.height/2)));hit=!!e&&c.contains(e)}
   return {coach:!!kc,say:kc?(kc.querySelector('.ktut-say')||kc).textContent.trim().slice(0,90):'',hole:hr?Math.round(hr.height):null,cardOn:!!cr&&cr.bottom>0&&cr.top<innerHeight,hit,dis:c?!!(c.disabled||c.classList.contains('kdis')):null,found:!!c}},q);
  console.log(JSON.stringify({kind:'coach',mode,id:q.id,pre,...r}))}
 console.log(JSON.stringify({errs}));await b.close()})();
