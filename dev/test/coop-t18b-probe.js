/* T18b probe (E2-COOP-3): guest life ends in a co-op room → rebirth; log every start / nlBegin / nlRun / attach with deep stacks.
   MODE=real: real taps (page.mouse) through the end card and the identity card; MODE=bot: the shared lib clear() (harness). */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');
const OUT=path.resolve(process.argv[2]||'/home/user/wt/probe');fs.mkdirSync(OUT,{recursive:true});
const WURL=process.argv[3]||'http://127.0.0.1:8789';const MODE=process.env.MODE||'real';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const DCL={waitUntil:'domcontentloaded'};
const PROBE=()=>{Error.stackTraceLimit=60;window.__pl=[];const st=()=>(new Error().stack||'').split('\n').slice(2).map(x=>x.trim().replace(/^at /,'').replace(/\(http[^)]*:(\d+):\d+\)/,':$1').replace(/http:\/\/ctm\.local\/:(\d+):\d+/,':$1').slice(0,40)).join('<');
 const L=(k)=>{try{window.__pl.push([Date.now()%1e6,k,typeof S!=='undefined'&&S?S.name:null,typeof S!=='undefined'&&S?!!S.dead:null,window.COOPW?COOPW.life:null,st()])}catch(e){}};
 const iv=setInterval(()=>{if(typeof nlRun!=='function'||!window.COOPW||!COOPW.tr)return;clearInterval(iv);
  for(const n of ['start','nlBegin','nlRun','nlAccept','over']){const f=window[n];if(typeof f!=='function')continue;window[n]=function(){L(n);return f.apply(this,arguments)};try{eval(n+'=window[n]')}catch(e){}}
  const t=COOPW.tr,p0=t.push;t.push=function(...a){for(const x of a)if(/^(attach|endmark|date life|begin|restored)/.test(String(x)))L('tr '+x);return p0.apply(this,a)}},50)};
async function mk(b,name,vp){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:vp[2],hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});
 await serve(ctx);await ctx.addInitScript(u=>{window.COOP_URL=u},WURL);if(name==='guest')await ctx.addInitScript(PROBE);
 const o={ctx,name,errs:[]};o.page=async()=>{const p=await ctx.newPage();p.setDefaultTimeout(30000);p.setDefaultNavigationTimeout(120000);p.on('pageerror',e=>o.errs.push(e.message));o.p=p;return p};return o}
async function until(o,fn,arg,ms=30000){try{await o.p.waitForFunction(fn,arg,{timeout:ms,polling:250});return true}catch(e){return false}}
async function tapText(o,re,ms=8000){const t0=Date.now();while(Date.now()-t0<ms){const h=await o.p.evaluateHandle(src=>{const R=new RegExp(src);return [...document.querySelectorAll('button,a,[role=button]')].find(b=>b.offsetParent!==null&&!b.disabled&&R.test(b.textContent.trim()))||null},re.source);const el=h.asElement();if(el){try{await el.click({timeout:5000});return true}catch(e){}}await sleep(250)}return false}
/* a REAL tap: page.mouse at the centre of a visible, on-top button whose text matches */
async function realTap(o,re,ms=15000){const t0=Date.now();while(Date.now()-t0<ms){const r=await o.p.evaluate(src=>{const R=new RegExp(src);for(const b of document.querySelectorAll('button,[role=button]')){if(b.offsetParent===null||b.disabled||!R.test(b.textContent.trim()))continue;b.scrollIntoView({block:'center'});const q=b.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+q.height/2;const h=document.elementFromPoint(x,y);if(h&&(h===b||b.contains(h)))return [x,y,b.textContent.trim().slice(0,30)]}return null},re.source);
  if(r){await o.p.mouse.click(r[0],r[1]);return r[2]}await sleep(300)}return null}
async function clear(o,n=25){for(let i=0;i<n;i++){const st=await require('./lib/coop-clear.js').first(o,()=>{const m=document.getElementById('modal');if(!m||m.hidden)return'';const all=[...m.querySelectorAll('button:not([disabled])')].filter(x=>x.offsetParent!==null);const b=all.find(x=>/^Nhận thân phận/.test(x.textContent.trim()))||all[0];if(b){b.click();return'x'}return''});if(st!=='x')return st;await sleep(200)}return'many'}
async function join(B,code){await B.page();await B.p.goto(BASE+'?room='+code,DCL);await B.p.waitForTimeout(3000);await tapText(B,/^Vào phòng|^Tiếp tục/,4000)}
(async()=>{const b=await chromium.launch({args:['--disable-features=BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights,LocalNetworkAccessChecks']});
 const A=await mk(b,'host',[755,1000,1]),B=await mk(b,'guest',[1180,820,1]);
 await A.page();await A.p.goto(BASE,DCL);await A.p.waitForTimeout(3000);await tapText(A,/^(Chơi cùng bạn|Cùng hảo hữu)/);await A.p.waitForTimeout(600);await tapText(A,/^(Mời bạn|Mời hảo hữu)/);
 await until(A,()=>COOP.code&&COOP.seat==='a');const code=await A.p.evaluate(()=>COOP.code);console.log('room',code);await join(B,code);await until(B,()=>COOP.seat==='b'&&!COOP.frozen,null,60000);
 const inGame=o=>o.p.evaluate(()=>!!(COOPW.on&&typeof S!=='undefined'&&S&&!S.dead&&!COOPW.inLife&&document.getElementById('title').hidden&&!document.getElementById('kroul')&&document.getElementById('next').offsetParent)).catch(()=>false);
 {const t0=Date.now();while(Date.now()-t0<150000){await clear(A);await clear(B);if(await inGame(A)&&await inGame(B))break;await sleep(700)}}
 console.log('both in game',await inGame(A),await inGame(B));for(let i=0;i<3;i++){await clear(A);await clear(B);await sleep(300)}
 await B.p.screenshot({path:OUT+'/pre-die.png'});const mark=await B.p.evaluate(()=>{window.__pl.push(['--- DIE ---']);die('Thử: trúng gió');return S.name});await sleep(4000);await B.p.screenshot({path:OUT+'/endcard.png'});console.log('died',mark);console.log('Q at end',await B.p.evaluate(()=>JSON.stringify(Q.map(m=>[m.t,m.btn,m.onClose&&(m.onClose.name||String(m.onClose).slice(0,40))]))));
 if(MODE==='real'){
  for(let i=0;i<40;i++){const t=await realTap(B,/^(Chuyển kiếp|Nhận thân phận)/,1500);if(t){console.log('real tap',t);if(/^Nhận/.test(t))break}else{const s=await B.p.evaluate(()=>({mt:(document.getElementById('mt')||{}).textContent,bt:[...document.querySelectorAll('#modal button')].filter(x=>x.offsetParent).map(x=>x.textContent.trim().slice(0,24))}));console.log('screen',JSON.stringify(s));console.log('cover',await B.p.evaluate(()=>{const b=[...document.querySelectorAll('#modal button')].find(x=>x.offsetParent);if(!b)return null;const q=b.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return [q.left|0,q.top|0,q.width|0,q.height|0,innerWidth,innerHeight,h&&(h.id+'.'+h.className+'<'+(h.parentElement&&h.parentElement.id+'.'+h.parentElement.className))]}));const t2=await realTap(B,/./,1000);console.log(' tap first',t2)}}
 }else{for(let i=0;i<20;i++){await clear(B);await clear(A);await sleep(500)}}
 await B.p.evaluate(()=>{window.__pl.push(['--- ALIVE '+(S&&S.name)+' ---']);S.__t18=1});
 for(let i=0;i<30;i++){if(MODE!=='real')await clear(B);await clear(A);await sleep(1000)}
 const end=await B.p.evaluate(()=>({n:S.name,mark:!!S.__t18,dead:S.dead,life:COOPW.life,inLife:COOPW.inLife}));console.log('END',JSON.stringify(end));
 for(const x of await B.p.evaluate(()=>window.__pl))console.log('PL',JSON.stringify(x));
 console.log('errs',B.errs.slice(0,4));await b.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(2)});
