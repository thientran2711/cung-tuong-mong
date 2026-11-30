/* EVENT-CULL runtime audit (owner 30/11 ~02:50Z «mấy cái sự kiện vô dụng chả được gì, đưa vào game làm gì»; law 3).
   Robot play (same harness + bots as dev/measure/evbudget-measure.js on review/event-budget: inpage6 + inbal) of N lives x WEEKS game days.
   Wraps chooseM (the ONE option handler of every queue card, j3.js) and records, for every tap on a card with choices:
     card title / pid / kind, every option's name + the line she READS on the button before the tap (dilLine / button text),
     the REAL change of the tap (state snapshot before → after: her stats, her chest, every rival's feeling / standing, staff, kids, Thái hậu,
     Hoàng thượng, clues / evidence, flags), and the RESULT she reads after (new cards in the queue, toast, kit result, log lines).
   Also counts every card shown per day (cards/day before → after the cut).
   usage: node dev/measure/eventcull-run.js <lives> <out.json> [weeks=36]   env GAME=<index.html> VP=755x1000 MODE=sens CAP=<s>
   Read-only on the game (wraps chooseM + showModal to log). Table: node dev/measure/eventcull-table.js <out.json>… */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const LIVES=+process.argv[2]||2,OUT=process.argv[3]||'/dev/stdout',WEEKS=+process.argv[4]||36,mode=process.env.MODE||'sens',SH=+process.env.SH||0;
const M=__dirname,GAME=process.env.GAME||path.join(__dirname,'..','..','index.html');
const PRE=`(function(){const O=['tt','dtq','muoi','cn','nc','td','ch','thd','cnv'];window.__hOi=${SH};const s0=start;start=function(){window.__forceOrigin=O[(window.__hOi++)%O.length];return s0.apply(this,arguments)}})();`;
const HOOK=`(function(){
 const H=window.__EC={lives:[],cur:null,errs:[]};
 const HD=Object.getOwnPropertyDescriptor(HTMLElement.prototype,"hidden");const realHid=()=>HD.get.call($("modal"));
 const strip=x=>String(x||"").replace(/<[^>]+>/g," ").replace(/\\s+/g," ").trim();
 const T=e=>(e&&e.innerText||"").replace(/\\s+/g," ").trim();
 /* every number a card may promise (act-audit AA.snap, + items / clues / flags) */
 const SK=["sung","danh","suc","bac","duc","sac","tai","tamco","mat","an","th","hh","tin","rank","preg","confined","out","ev"];
 const snap=()=>{const o={};for(const k of SK)if(typeof S[k]==="number")o["S."+k]=S[k];if(S.maid)o["maid.loyal"]=S.maid.loyal;
  o["S.inv"]=(S.inv||[]).length;try{o["S.invk"]=(S.inv||[]).map(x=>x&&(x.k||x.n||x.id)).join("|").slice(0,400)}catch(e){}
  o["S.dead"]=S.dead?1:0;o["S.lot"]=S.lot?S.lot.lv:0;
  for(const k of ["clues","ev68","proofs","evid","deeds","flags","know"]){try{const v=S[k];if(v)o["S."+k]=Array.isArray(v)?v.length:Object.keys(v).length}catch(e){}}
  (S.staff||[]).forEach(s=>{o["staff."+s.name+".loyal"]=s.loyal;if(typeof s.tin==="number")o["staff."+s.name+".tin"]=s.tin});
  (S.kids||[]).forEach(k=>{for(const f of ["hp","tal","fond","alive"])if(k[f]!=null)o["kid."+k.name+"."+f]=+k[f]});
  for(const k in (S.arts||{}))if(typeof S.arts[k]==="number")o["art."+k]=S.arts[k];
  try{for(const v of rivals){const n=(v.queen?"HH ":"")+v.name;o["rv."+n+".aff"]=aff(v,S);o["rv."+n+".myaff"]=aff(S,v);o["rv."+n+".oan"]=oan(v,S);o["rv."+n+".ghen"]=v.ghen||0;
   o["rv."+n+".sung"]=v.sung;o["rv."+n+".danh"]=v.danh;o["rv."+n+".alive"]=v.alive?1:0;o["rv."+n+".out"]=v.out?1:0;o["rv."+n+".rank"]=v.rank}}catch(e){}
  try{for(const m of (S.men||[]))if(m&&m.name)o["man."+m.name+".aff"]=typeof aff==="function"?aff(m,S):0}catch(e){}
  o["emp.mood"]=S.emp?S.emp.mood:0;o["T.used"]=typeof used!=="undefined"?used:0;return o};
 const diff=(a,b)=>{const d={};for(const k of new Set(Object.keys(a).concat(Object.keys(b))))if(a[k]!==b[k]&&!(a[k]==null&&b[k]===0))d[k]=[a[k],b[k]];return d};
 function begin(){H.cur={o:S.origin&&S.origin.k,d0:wk(),d1:wk(),cards:0,taps:[],shown:[]}}
 function flush(){const c=H.cur;if(!c)return;H.lives.push(c);H.cur=null}
 const sm0=showModal;showModal=function(){const r=sm0.apply(this,arguments);try{if(S&&!S.dead&&H.cur){const m=Q[0];if(m&&typeof m==="object"&&!m.__ecS&&!realHid()){m.__ecS=1;H.cur.cards++;
   H.cur.d1=Math.max(H.cur.d1,wk());H.cur.shown.push([wk(),strip(m.t).slice(0,60),String(m.pid||""),m.opts&&m.opts.length?m.opts.length:0,strip(m.h).slice(0,90)]);
   /* what she reads on each button, from the painted card */
   if(m.opts){m.__ecB=[...document.querySelectorAll("#modal .opt")].map(b=>[+b.dataset.m,T(b).slice(0,260),b.disabled?1:0])}}}}catch(e){if(H.errs.length<20)H.errs.push("sm "+String(e).slice(0,120))}return r};
 const cm0=chooseM;chooseM=function(i){const m=Q[0];if(!H.cur||!m||!m.opts||!m.opts[i]||S.dead)return cm0.apply(this,arguments);
  let rec=null;try{rec={d:wk(),t:strip(m.t).slice(0,70),pid:String(m.pid||""),kind:String(m.kind||""),h:strip(m.h).slice(0,160),i,
   opts:m.opts.map((o,j)=>{let dl="";try{dl=strip(dilLine(o))}catch(e){}const bt=(m.__ecB||[]).find(x=>x[0]===j);return[strip(o.n).slice(0,70),dl.slice(0,200),bt?bt[1]:"",o.nav?1:0,o.off?1:0,o.fx?Object.keys(o.fx).join(","):"",o.go?1:0]})}}catch(e){}
  const a=snap(),q0=new Set(Q),l0=S.logSeq||0;let r;r=cm0.apply(this,arguments);
  try{if(rec){const b=snap();rec.diff=diff(a,b);rec.res=Q.filter(x=>x&&!q0.has(x)).slice(0,3).map(x=>strip(x.t).slice(0,60)+" | "+strip(x.h).slice(0,260)+(x.opts?" [opts "+x.opts.length+"]":""));
   const t=document.getElementById("rtoast");rec.toast=t&&t.classList.contains("on")?T(t).slice(0,300):"";rec.kres=window.kaLastResult?JSON.stringify(window.kaLastResult).slice(0,300):"";
   const n=Math.max(0,Math.min((S.logSeq||0)-l0,(S.logs||[]).length));rec.logs=(S.logs||[]).slice(0,n).map(strip).slice(0,4).map(x=>x.slice(0,200));H.cur.taps.push(rec)}}catch(e){if(H.errs.length<20)H.errs.push("cm "+String(e).slice(0,120))}
  return r};
 const st0=start;start=function(){flush();const r=st0.apply(this,arguments);try{begin()}catch(e){}return r};
 const ov0=over;over=function(){try{if(H.cur)H.cur.d1=Math.max(H.cur.d1,wk());H.cur.end="over"}catch(e){}flush();return ov0.apply(this,arguments)};
 window.__ECend=function(){if(S&&!S.dead&&H.cur&&wk()-H.cur.d0>=${WEEKS}){H.cur.d1=wk();H.cur.end="cap";flush();Q=[];try{if(typeof SP13!=="undefined")SP13.reset()}catch(e){}start()}};
})();`;
(async()=>{const b=await chromium.launch({args:['--disable-dev-shm-usage','--disable-gpu']});const VPX=(process.env.VP||'755x1000').split('x').map(Number);const ctx=await b.newContext({viewport:{width:VPX[0],height:VPX[1]}});const page=await ctx.newPage();
 await page.route(u=>!/^file:/.test(String(u)),r=>r.abort());await page.route(/\.(webp|png|jpg|mp3|ogg|webm|mp4)$/,r=>r.abort());
 const errs=[];page.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await page.goto('file://'+GAME,{waitUntil:'domcontentloaded'});await page.waitForTimeout(500);
 await page.evaluate(()=>localStorage.clear());await page.reload({waitUntil:'domcontentloaded'});await page.waitForTimeout(500);
 await page.evaluate(PRE);await page.evaluate(()=>document.querySelector('#slots button[data-new="1"]').click());await page.waitForTimeout(800);
 /* same bot settings as evbudget-measure, EXCEPT Việc nhờ (j72) stays ON: it is the «chọn trâm / màu» family under audit */
 await page.evaluate(`window.__servPolicy='';window.__aff=0;window.__balO=null;window.__fairO=null;window.__q72O=null;window.__xO=null;window.__q72off=${process.env.Q72OFF?1:0}`);
 for(const f of ['inpage6.js','inbal.js'])await page.evaluate(fs.readFileSync(path.join(M,f),'utf8'));
 await page.evaluate(HOOK);await page.evaluate(()=>start());
 const t0=Date.now();
 while(true){const n=await page.evaluate(([m])=>{for(let i=0;i<10;i++){window.__bot.step(m,20);window.__ECend()}return window.__EC.lives.length},[mode]);if(n>=LIVES)break;if(Date.now()-t0>(+process.env.CAP||2400)*1e3){console.log('time cap');break}}
 const out=await page.evaluate(()=>{try{if(window.__EC.cur){window.__EC.cur.end="open";window.__EC.lives.push(window.__EC.cur);window.__EC.cur=null}}catch(e){}return{lives:window.__EC.lives,errs:window.__EC.errs}});
 out.pageErrors=errs.slice(0,20);out.pageErrorN=errs.length;out.vp=process.env.VP||'755x1000';out.weeks=WEEKS;
 fs.writeFileSync(OUT,JSON.stringify(out));
 console.log('lives',out.lives.length,'days',out.lives.map(l=>l.d1-l.d0).join(','),'cards',out.lives.map(l=>l.cards).join(','),'taps',out.lives.map(l=>l.taps.length).join(','),'pageErr',errs.length,'hookErr',out.errs.length,'s',Math.round((Date.now()-t0)/1000));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
