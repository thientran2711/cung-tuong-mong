/* night-strip (KIT §105 kitNightStrip, K-NIGHT-STRIP, KK92): the tuần's nights as one row of day boxes in the night result (.kmres).
   1 kit page §105 on Fold 755x1000 + iPad 1180x820: 3 strips render, each 10 boxes in ONE row, box = KIT_SIZE.nstrip.box, no box clips its text,
     the .kmres card stays on screen (no horizontal overflow), 0 page errors
   2 live ledger (fresh game, ldRoll): kitNightStripNow() = BAL.nt.days boxes; ✓ exactly on her days (w "me"); the gold ring on L.p only;
     «kỳ» exactly on her cycle days that are not hers (ldCyDay); her false report (S.cyb.lie = wk()) → no «kỳ» box; no ledger → ""
   usage: node dev/test/night-strip.js <url> [outdir]   (exit 0 = all pass) */
const {chromium}=require('./lib/dlgs-off').pw('tap');const [,,URL,OUT]=process.argv;
(async()=>{const b=await chromium.launch();const R={};const errs=[];const ok=(k,c,info)=>{R[k]={pass:!!c,info}};
 for(const [W,H] of [[755,1000],[1180,820]]){const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,reducedMotion:'reduce',serviceWorkers:'block'});const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push(W+' '+e.message.slice(0,200)));p.setDefaultTimeout(0);
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof ldRoll==='function'&&typeof kitNightStrip==='function',null,{timeout:0});await p.waitForTimeout(1500);
  const L=await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc()))break}Q.length=0;
   const out={on:ldOn()};if(!out.on)return out;const box=document.createElement('div');document.body.appendChild(box);let got=0,tries=0,cy=null;
   for(;tries<200&&!got;tries++){S.tuan=tries%3;S.ledger=null;const L=ldRoll();const me=L.days.filter(e=>e.w==="me").length;const ky=L.days.filter(e=>e.w!=="me"&&ldCyDay(S,e.d)).length;if(me&&(ky||tries>150))got=1}
   const Lg=S.ledger;box.innerHTML=kitNightStripNow();const D=[...box.querySelectorAll('.knst-d')];
   out.n=D.length;out.days=Lg.days.length;out.bal=BAL.nt.days;
   out.yOk=D.every((d,i)=>d.classList.contains('y')===(Lg.days[i].w==="me"));out.onOk=D.every((d,i)=>d.classList.contains('on')===(i===Lg.p));
   out.kOk=D.every((d,i)=>d.classList.contains('k')===(Lg.days[i].w!=="me"&&ldCyDay(S,Lg.days[i].d)));out.k=D.filter(d=>d.classList.contains('k')).length;out.y=D.filter(d=>d.classList.contains('y')).length;
   out.kDrop=D.filter(d=>d.classList.contains('k')).map(d=>({svg:!!d.querySelector('.kky svg'),bg:getComputedStyle(d).backgroundColor,fill:getComputedStyle(d.querySelector('.kky path')||d).fill}));
   out.kDrop=out.kDrop.length>0&&out.kDrop.every(x=>x.svg&&x.bg==='rgb(251, 227, 225)'&&x.fill==='rgb(179, 38, 46)')?true:out.kDrop;
   S.cyb=S.cyb||{};const lie0=S.cyb.lie;S.cyb.lie=wk();box.innerHTML=kitNightStripNow();out.kLie=box.querySelectorAll('.knst-d.k').length;S.cyb.lie=lie0;
   const keep=S.ledger;S.ledger=null;out.none=kitNightStripNow();S.ledger=keep;box.remove();return out});
  ok(`${W} 2 live ledger`,L.on&&L.n===L.bal&&L.n===L.days&&L.yOk&&L.onOk&&L.kOk&&L.y>0&&L.kLie===0&&L.none===""&&L.kDrop===true,L);
  /* 3 family (KIT §105.1): the one kỳ mark kitKyMark in §58 kitMonthCal (cycle cell + day box) and Sổ nguyệt sự — no old pink dot */
  const F=await p.evaluate(()=>{const o={};try{const box=document.createElement('div');document.body.appendChild(box);let off=0,ds=[];for(;off<3;off++){ds=cycleDaysOf(S,null,off)||[];if(ds.length)break}
   box.innerHTML=kitMonthCal({o:off,sel:ds[0]});const c=[...box.querySelectorAll('.kmc-d.cy')];o.cal={cells:c.length,days:ds.length,drop:c.filter(x=>x.querySelector('.kky')).length,dot:c.filter(x=>getComputedStyle(x,'::after').content!=='none'&&getComputedStyle(x,'::after').content!=='normal').length,dayBox:!!box.querySelector('.kmc-day .kky')};box.remove();
   cyBook("thử");const M=document.getElementById('modal');o.book=!!(M&&M.querySelector('.kky'));try{closeModal()}catch(e){}}catch(e){o.err=String(e)}return o});
  ok(`${W} 3 kỳ family mark`,F.cal&&F.cal.cells>0&&F.cal.drop===F.cal.cells&&F.cal.dot===0&&F.cal.dayBox&&F.book,F);
  const m=await p.evaluate(()=>{kitSamplePage();const s=[...document.querySelectorAll('.kitpg-s')].find(x=>/§105/.test(x.textContent));if(!s)return{none:1};s.scrollIntoView({block:'start'});
   return [...s.querySelectorAll('.knst')].map(k=>{const d=[...k.querySelectorAll('.knst-d')],kr=k.closest('.kmres').getBoundingClientRect();return{n:d.length,rows:new Set(d.map(x=>Math.round(x.getBoundingClientRect().top))).size,
    box:Math.round(d[0].getBoundingClientRect().width),want:KIT_SIZE.nstrip.box,clip:d.filter(x=>x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1).length,inV:kr.left>=0&&kr.right<=innerWidth}})});
  ok(`${W} 1 kit page §105`,Array.isArray(m)&&m.length===3&&m.every(x=>x.n===10&&x.rows===1&&x.box===x.want&&!x.clip&&x.inV),m);
  if(OUT){await p.waitForTimeout(2500);await p.evaluate(()=>{const s=[...document.querySelectorAll('.kitpg-s')].find(x=>/§105/.test(x.textContent));s&&s.scrollIntoView({block:'start'})});await p.waitForTimeout(400);await p.screenshot({path:`${OUT}/night-strip-${W}x${H}.png`})}await ctx.close()}
 const bad=Object.values(R).filter(x=>!x.pass).length;console.log(JSON.stringify({bad,R,errs},null,1));await b.close();process.exit(bad||errs.length?1:0)})();
