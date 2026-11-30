/* RESULT-OUTCOME r3 scan (MAIN 205/206 29/11; RESULT-GON find): time passing is not the act's outcome.
   Every Hành sự deck / direct act runs (real act(0)) on a fresh copy of one save, then the clock crosses into the next tuần (nextBuoi, every
   modal answered: the night, the morning events, the stipend), then the act's result card is drawn with the act's own snapshot (a card drawn
   after time passed: deferred cards, an act that spills into the next buổi).
   Fault per act («leak»): a Được / Mất item that the act did not cause —
     a stat row whose stat did NOT move during the act itself (measured after act(0) and its own dialog, before the clock moved), or
     a time line of hers («sang buổi mới», «sang tuần mới», «ngủ một đêm», «ân thưởng sau đêm thị tẩm»; her stipend shows as the stat row «Bạc +N»),
     a piece «… vào Tư trang» that came in after the act. Other people's palace news (RESULT-GON's Tin row) is not counted here.
   Control: the time card «Trong cung vừa qua» drawn over the same turn must STILL show the turn's rows (keep > 0).
   usage: node dev/test/result-outcome-tick.js <url> [WxH] [N acts] */
const {chromium}=require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const [,,URL,SIZE,NA]=process.argv;
(async()=>{const [W,H]=(SIZE||"1180x820").split("x").map(Number);const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:W<1100,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(300000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)(\?|$)/,r=>r.abort().catch(()=>{}));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof runOpt==='function'&&typeof nextBuoi==='function');await p.waitForTimeout(2500);
 const R=await p.evaluate((NA)=>{let sd=7*9973;Math.random=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646};
  const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<200;i++){try{nlNew()}catch(e){}start();if(S&&!isSrv())break}
  const T=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  const drain=()=>{let g=0;while(Q.length&&g++<40){const m=Q[0];try{if(m&&m.opts&&m.opts.length){let i=m.opts.findIndex(c=>!c.off&&!(c.fx&&c.fx.bac&&S.bac+c.fx.bac<0));chooseM(i<0?0:i)}else closeModal()/* closed as she would: the night / dawn flow goes on */;if(Q[0]===m)Q.shift()}catch(e){Q.shift()}}Q.length=0;S.mg=0;const M=document.getElementById('modal');if(M)M.hidden=true};
  drain();const base=ser();const fresh=()=>{deser(base);Q.length=0;S.bac=Math.max(S.bac,900);S.suc=Math.max(S.suc,90);S.dead=false;S.buoi=0;used=0};
  fresh();deal();const names=[...new Set((deck||[]).map(a=>a.n).concat(directActs().map(a=>a.n)))].slice(0,+NA||40);
  const TIMERX=/(^|·\s*)(sang buổi mới|sang tuần mới|ngủ một đêm|ân thưởng sau đêm)/i;/* HER time lines; other people's palace news («Nội vụ phủ bớt xén bổng lộc của …») is RESULT-GON's Tin row */const STAT=RKEYS.map(([k,n])=>[k,n]);
  const out=[];
  for(const n of names){fresh();deal();let a=(deck||[]).find(x=>x.n===n)||directActs().find(x=>x.n===n);if(!a){out.push({n,skip:"gone"});continue}a=Object.assign({},a);delete a.b;a.done=0;a.lock=false;if(!canPay(a)){out.push({n,skip:"cannot pay"});continue}
   deck=[a];const bf=rsnap();window.__lastOk=null;try{window.__bot=1;act(0)}catch(e){}finally{window.__bot=0}try{render()}catch(e){}/* the render after a tap closes the act's Sổ ghi line (jlogsync), as in play */const ok=window.__lastOk;
   drain();/* the act's own dialog (a staged act, its choice) is part of the act: measured after it, before the clock moves */
   const mid={};STAT.forEach(([k])=>mid[k]=S[k]||0);const inv0=(typeof kitOwned==="function"?kitOwned():S.inv||[]).slice();const moved=new Set(STAT.filter(([k])=>mid[k]!==bf[k]).map(([k,nm])=>nm));
const t0=`${S.year}/${S.month}/${S.tuan}`,b0=`${t0}/${S.buoi||0}`;const bt=rsnap();for(let g=0;g<10&&`${S.year}/${S.month}/${S.tuan}`===t0&&!S.dead;g++){window.__bot=1;try{if((S.buoi||0)>=B4L)endTurn();else nextBuoi()}catch(e){}drain();window.__bot=0}
   if(S.dead){out.push({n,skip:"died"});continue}
   const came=(typeof kitOwned==="function"?kitOwned():S.inv||[]).filter(e=>!inv0.includes(e)).map(e=>{try{return T(kitInvName(e))}catch(x){return""}}).filter(Boolean);
   try{window.__kneHold=0;window.__kneMute=0;window.__aaPend=0;try{SELX_RES_HOLD=0}catch(x){}/* jselxday holds cards while a day-start pick is open */;if(S.tonight==="me")S.tonight=""/* jne nightOn: her night card is over */;document.querySelectorAll('#kneov').forEach(e=>e.remove())}catch(e){}/* the night overlay she has closed by now (jne holds cards while it is up) */
   window.kaLastResult=null;resultShow(a.n,bf,ok==null?null:ok);const K=window.kaLastResult;
   const items=K?[].concat(...K.rows.filter(r=>r.k==="duoc"||r.k==="mat").map(r=>r.items)).map(T):[];
   const leak=items.filter(x=>{const st=STAT.find(([k,nm])=>new RegExp("^"+nm+"\\s*[+−-]\\s*\\d").test(x));if(st)return !moved.has(st[1])/* a stat row: judged by its number (did the act move it?), not by its «why» words */;if(TIMERX.test(x))return true;const m=x.match(/^(.*) vào Tư trang$/);return !!(m&&came.includes(m[1]))});
   window.kaLastResult=null;resultShow("Trong cung vừa qua",bt,null);const KT=window.kaLastResult;const keep=KT?[].concat(...KT.rows.filter(r=>r.k==="duoc"||r.k==="mat").map(r=>r.items)).length:0;
   out.push({n,crossed:`${b0} → ${S.year}/${S.month}/${S.tuan}/${S.buoi||0}`,leak,items:items.slice(0,6),keep})}
  return out},NA);
 const run=R.filter(r=>!r.skip);const lk=run.filter(r=>r.leak.length);
 for(const r of R){if(r.skip){console.log(`SKIP «${r.n}» (${r.skip})`);continue}console.log(`${r.leak.length?"LEAK ":"ok   "} «${r.n}» ${r.crossed} items=[${r.items.join(" · ").slice(0,160)}]${r.leak.length?` LEAK[${r.leak.join(" · ").slice(0,160)}]`:""} timeCard=${r.keep}`)}
 const keep0=run.filter(r=>!r.keep).length;
 console.log(`\nacts run ${run.length} · acts with a time row on the act card ${lk.length} (items ${lk.reduce((s,r)=>s+r.leak.length,0)}) · time cards with no row ${keep0} · page errors ${errs.length}`);
 console.log(lk.length||errs.length?"RESULT-OUTCOME-TICK FAULTS "+(lk.length+errs.length):"RESULT-OUTCOME-TICK OK");await b.close();process.exit(lk.length||errs.length?1:0)})();
