/* FEST-FAVOR robot (owner OD 30/11 ~02:10Z). Robot play (inpage6 + inbal bots, same boot as evbudget-measure.js) of N lives x WEEKS days.
   Records: every favour-festival day (card shown to her? which tier she took, who won the night, the odds word of her tier), every
   ctnWin call per day (nights never doubled), contest cards on favour days, page errors.
   usage: node dev/measure/ffav-robot.js <lives> <out.json> [weeks=72]   env GAME=<index.html> VP=755x1000 */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const LIVES=+process.argv[2]||3,OUT=process.argv[3]||'/dev/stdout',WEEKS=+process.argv[4]||72,mode=process.env.MODE||'sens';
const M=__dirname,GAME=process.env.GAME||path.join(__dirname,'..','..','index.html');
const HOOK=`(function(){
 const H=window.__FF={lives:[],cur:null};window.__ffavRec=[];
 function begin(){H.cur={d0:wk(),days:{},rec:[],ctn:{},shown:[],ctDay:[]};window.__ffavRec=H.cur.rec}
 const s0=start;start=function(){const r=s0.apply(this,arguments);try{begin()}catch(e){}return r};
 const c0=window.ctnWin;window.ctnWin=function(p,t){const r=c0.apply(this,arguments);try{if(r&&H.cur){const d=wk();(H.cur.ctn[d]=H.cur.ctn[d]||[]).push(t)}}catch(e){}return r};
 const sm0=showModal;showModal=function(){const r=sm0.apply(this,arguments);try{const m=Q[0];if(H.cur&&m&&typeof m==="object"&&!m.__ffS){m.__ffS=1;
   const f=festToday();const isF=f&&ffavIs(f.k);if(isF&&(m.rk==="ffav"||(typeof evcFestCard==="function"&&evcFestCard(m)))&&m.opts&&m.opts.some(o=>o.n==="Không dự")&&!H.cur.shown.some(x=>x.d===wk()&&x.k===f.k))H.cur.shown.push({d:wk(),k:f.k,n:m.opts.map(o=>o.n),x:m.opts.map(o=>o.x)});
   if(isF&&(m.pid==="j71i"||/Lời mời|Hội thi|· Thi /.test(m.t||"")))H.cur.ctDay.push({d:wk(),k:f.k,t:m.t})}}catch(e){}return r};
 const e0=endTurn;endTurn=function(){const w0=S&&!S.dead?wk():null;const r=e0.apply(this,arguments);try{if(H.cur&&S&&wk()!==w0){const f=festToday();if(f&&ffavIs(f.k))H.cur.days[wk()]=Object.assign(H.cur.days[wk()]||{},{k:f.k,y:S.year,conf:!!(S.confined||S.out||S.dead)})}}catch(e){}return r};
 const fd0=fDay7;fDay7=function(k){const m=fd0.apply(this,arguments);try{if(H.cur&&ffavIs(k)){const D=H.cur.days[wk()]||(H.cur.days[wk()]={k});D.y=S.year;D.made=!!m;D.cf=!!S.confined;
   /* E2-FEST-BUDGET: the card counts as shown when she ANSWERS it (any button), whatever path showed it (the showModal hook missed cards
      that came up behind another card); the day entry carries its year (unresolvedFest matched k:undefined before) */
   const d0=wk();if(m&&m.opts)m.opts.forEach(o=>{const g=o.go;o.go=function(){try{if(H.cur&&!H.cur.shown.some(x=>x.d===d0&&x.k===k))H.cur.shown.push({d:d0,k,n:m.opts.map(q=>q.n),x:m.opts.map(q=>q.x),via:"go"})}catch(e){}return g.apply(this,arguments)}})}}catch(e){}return m};
 const et1=endTurn;endTurn=function(){let left=null;try{left=H.cur?Q.filter(m=>m&&m.rk==="ffav").length:null}catch(e){}const w0=S&&wk();const r=et1.apply(this,arguments);try{if(H.cur&&left&&H.cur.days[w0])H.cur.days[w0].left=left}catch(e){}return r};
 const qs0=Q;let lastQ="";window.__FFtrack=function(){try{if(!H.cur||!S||!S.ffav||!S.ffav.pend)return;const P=S.ffav.pend;if(S.ffav.y[P.k]===P.y){return}
   const inQ=Q.some(m=>m&&m.rk==="ffav");if(inQ){lastQ=Q.slice(0,4).map(m=>m&&(m.t||m.pid)).join(" / ");H.cur.lastLog=null;return}
   const v=(H.cur.van=H.cur.van||{});const q=P.k+":"+P.y;if(!v[q])v[q]={d:wk(),madeD:P.d,lastQ,Qnow:Q.slice(0,3).map(m=>m&&(m.t||m.pid)).join(" / "),log:S.logs.slice(0,3).join(" || ").replace(/<[^>]+>/g,"").slice(0,300),mg:!!S.mg,modal:!$("modal").hidden}}catch(e){}};
 window.__FFend=function(){if(S&&!S.dead&&H.cur&&wk()-H.cur.d0>=${WEEKS}){H.lives.push(H.cur);H.cur=null;Q=[];start()}else if(S&&S.dead&&H.cur){H.lives.push(H.cur);H.cur=null}};
})();`;
(async()=>{const b=await chromium.launch({args:['--disable-dev-shm-usage','--disable-gpu']});const VPX=(process.env.VP||'755x1000').split('x').map(Number);const ctx=await b.newContext({viewport:{width:VPX[0],height:VPX[1]}});const page=await ctx.newPage();
 await page.route(u=>!/^file:/.test(String(u)),r=>r.abort());await page.route(/\.(webp|png|jpg|mp3|ogg|webm|mp4)$/,r=>r.abort());
 const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await page.goto('file://'+GAME,{waitUntil:'domcontentloaded'});await page.waitForTimeout(500);
 await page.evaluate(()=>localStorage.clear());await page.reload({waitUntil:'domcontentloaded'});await page.waitForTimeout(500);
 await page.evaluate(()=>document.querySelector('#slots button[data-new="1"]').click());await page.waitForTimeout(800);
 await page.evaluate(`window.__servPolicy='';window.__aff=0;window.__balO=null;window.__fairO=null;window.__q72O=null;window.__xO=null;window.__q72off=1`);
 for(const f of ['inpage6.js','inbal.js'])await page.evaluate(fs.readFileSync(path.join(M,f),'utf8'));
 await page.evaluate(HOOK);await page.evaluate(()=>start());
 const t0=Date.now();
 while(true){const n=await page.evaluate(([m])=>{for(let i=0;i<10;i++){window.__bot.step(m,20);window.__FFtrack();window.__FFend()}return window.__FF.lives.length},[mode]);if(n>=LIVES)break;if(Date.now()-t0>(+process.env.CAP||1800)*1e3){console.log('time cap');break}}
 const out=await page.evaluate(()=>{if(window.__FF.cur){window.__FF.lives.push(window.__FF.cur);window.__FF.cur=null}return{lives:window.__FF.lives}});
 out.pageErrors=errs.slice(0,20);out.pageErrorN=errs.length;out.vp=process.env.VP||'755x1000';
 fs.writeFileSync(OUT,JSON.stringify(out));
 /* table */
 let fd=0,conf=0,shown=0,miss=[],rec=0,me=0,npc=0,dbl=0,ct=0;const byK={},byT={nhe:[0,0],vua:[0,0],nang:[0,0],none:[0,0]},od={};
 let unres=0,dup=0;for(const L of out.lives){const sh=new Set(L.shown.map(x=>x.d));const ry={};for(const r of L.rec){const q=r.k+':'+r.y;ry[q]=(ry[q]||0)+1}for(const q in ry)if(ry[q]>1)dup++;for(const d in L.days){fd++;const D=L.days[d];if(!ry[D.k+':'+D.y])unres++;if(D.conf){conf++;continue}if(sh.has(+d)||sh.has(+d+1))shown++;else miss.push(D.k+"@"+d)}
  for(const r of L.rec){rec++;(byK[r.k]=byK[r.k]||{me:0,npc:0})[r.w]++;r.w==="me"?me++:npc++;const T=byT[r.t||"none"];T[0]++;if(r.w==="me")T[1]++;if(r.od!=null){const w=Math.floor(r.od/14.3);(od[w]=od[w]||[0,0])[0]++;if(r.w==="me")od[w][1]++}}
  for(const d in L.ctn)if(L.ctn[d].length>1)dbl++;ct+=L.ctDay.length}
 console.log(JSON.stringify({vp:out.vp,lives:out.lives.length,favDays:fd,confined:conf,cardShown:shown,missing:miss.slice(0,10),resolved:rec,herWins:me,npcWins:npc,byFest:byK,byTier:byT,oddsBand:od,doubleNightDays:dbl,unresolvedFest:unres,doubleResolved:dup,contestCardsOnFavDays:ct,pageErr:errs.length,sample:out.lives[0]&&out.lives[0].shown[0],s:Math.round((Date.now()-t0)/1000)}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
