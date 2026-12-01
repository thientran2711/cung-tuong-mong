/* CONC-UP4 (owner OD 30/11 ~13:25Z): palace population robot — per game-year table of the Emperor's LIVING children (hers + all), births,
   losses by cause (sảy thai / bệnh / yểu / HẠI by whom), and the consort count (intake vs exits). Real day walk = conc-bot.js (same floors, same
   dialog answering, seeded Math.random per life: SEED0 + l*7919). Cause hooks (read-only wrappers, the game rules are untouched):
   - sảy: pregMonthP / ACT.musk / any other road that ends a real (not fake) pregnancy with no birth and the mother alive → «say» (natural) or «hai» when
     it happened inside runAct of a harm act (actor = her / NPC).
   - child death: kidDie(k,why) → «hai» inside a harm act (runAct), else «yeu» (newborn nb, or jmort young-age natural: đậu mùa/sốt/dịch/yểu), else «benh».
   usage: node dev/measure/pop-bot.js <index.html> <lives> <months> <out.json>   env SEED0 (7000), SUNG (25), RANK (2), BALJS (any BAL statement) */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [,,PAGE,LS,MS,OUT]=process.argv;const LIVES=+LS||4,MONTHS=+MS||24;
const SEEDRNG=`(function(){let s=(window.__seed||1)>>>0;Math.random=function(){s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}})();`;
(async()=>{const b=await chromium.launch({args:['--disable-gpu']});const lives=[];const errs=[];const t0=Date.now();
 const L0=+process.env.L0||0;
 for(let l=L0;l<L0+LIVES;l++){
  const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});
  await ctx.addInitScript(`window.__seed=${(+process.env.SEED0||7000)+l*7919};`+SEEDRNG+`window.MutationObserver=class{observe(){}disconnect(){}takeRecords(){return[]}};`);
  const p=await ctx.newPage();p.setDefaultTimeout(0);await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto('file://'+path.resolve(PAGE),{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof nfOn==='function',null,{timeout:0});await p.waitForTimeout(1500);
  if(process.env.BALJS)await p.evaluate(process.env.BALJS);
  const r=await p.evaluate(([M,SUNG,RANK,IMM,WALKD])=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}
   SLOT=3;window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;window.render=function(){};
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc()))break}Q.length=0;
   const Y=[];const yr=()=>{const i=Math.floor(m/12);if(!Y[i])Y[i]={birthMe:0,birthNpc:0,say:{me:0,npc:0},sayHai:{byMe:0,byNpc:0},benh:0,yeu:0,hai:{byMe:0,byNpc:0},haiOnMe:0,haiSon:0,haiDau:0,
     tries:{byMe:0,byNpc:0},consIn:0,consDead:0,consOut:0,consGone:0,birthDeath:0};return Y[i]};
   let m=0;const cur=[];const ends=[];
   /* IMMORTAL=1: her own endings (death, death sentence, leaving the palace) are logged, not played, so the palace runs the whole span (the table is about the palace) */
   if(IMM){const o0=over;over=function(h,t,fate){ends.push({m,fate:String(fate||h).slice(0,60)});S.dead=false;return ""}}/* runAct stack of harm acts */
   const HARM=new Set(["kpoison","pond","kframe","ksab","musk","catswap","pushp","poison","kidharm"]);
   const ra0=runAct;runAct=function(a,t,k){const h=HARM.has(k)||/^kh/.test(String(k));if(h){cur.push({a,k});if(["kpoison","pond","kframe","musk","catswap","pushp"].includes(k))yr().tries[a===S?"byMe":"byNpc"]++}
     try{return ra0.apply(this,arguments)}finally{if(h)cur.pop()}};
   const kd0=kidDie;kidDie=function(k,why){if(k&&k.alive!==false){const y=yr();const c=cur[cur.length-1];
     if(c){y.hai[c.a===S?"byMe":"byNpc"]++;if((S.kids||[]).includes(k))y.haiOnMe++;if(k.sex==="m")y.haiSon++;else y.haiDau++}
     else if(k.nb||/yểu|đậu mùa|sốt cao|nhiễm dịch|lâm bệnh mà mất|mất sớm/.test(String(why||"")))y.yeu++;else y.benh++}
     return kd0.apply(this,arguments)};
   const drain=(max=80)=>{for(let n=0;n<max&&Q.length;n++){const q=Q[0];const o=q.opts||q.o;
     if(o&&o.length){let i=q.pid==="nfch"?o.findIndex(x=>x.n==="Thôi"):o.findIndex(x=>!/Cáo bệnh|Tiến cử|Thôi/.test(x.n||""));if(i<0)i=o.findIndex(x=>x.n==="Thôi");if(i<0)i=0;
      try{chooseM(i)}catch(e){Q.shift()}if(Q[0]===q)Q.shift()}else Q.shift();S.mg=0}};
   const floor=()=>{S.sung=Math.max(S.sung,SUNG);S.danh=Math.max(S.danh,15);S.suc=Math.max(S.suc,60);S.duc=Math.max(S.duc,55);S.bac=Math.max(S.bac,80);S.rank=Math.max(S.rank,RANK)};
   /* pregnancy watch: per buổi step (same granularity as the game's own month roll), real pregnancies only */
   const pv=new Map();const seen=new Set(allKids().map(([k])=>k));const consSeen=new Set(rivals);const kidN0=allKids().filter(([k])=>k.alive).length;
   const watch=()=>{const nb=new Set();allKids().forEach(([k,v])=>{if(!seen.has(k)){seen.add(k);nb.add(v||S);const y=yr();if(v)y.birthNpc++;else y.birthMe++}});
     [S].concat(rivals||[]).forEach(q=>{const was=pv.get(q);const alive=q===S?!S.dead:q.alive!==false;
       if(was&&!q.preg&&!nb.has(q)){if(alive){const y=yr();const c=cur[cur.length-1];if(q.__musk){y.sayHai[q.__musk]++;q.__musk=0}else y.say[q===S?"me":"npc"]++}else yr().birthDeath++}
       pv.set(q,q.preg&&!q.fake?1:0)});
     rivals.forEach(v=>{if(!consSeen.has(v)&&v&&v.name&&!v.__ph){consSeen.add(v);yr().consIn++}})};
   if(ACT.musk){const f0=ACT.musk.f;ACT.musk.f=function(a,t){const w=t&&t.preg&&!t.fake;const r=f0.apply(this,arguments);if(w&&t&&!t.preg)t.__musk=a===S?"byMe":"byNpc";return r}}
   const nbs0=nextBuoi;nextBuoi=function(){const r=nbs0.apply(this,arguments);try{watch()}catch(e){}return r};
   /* WALK: every buổi of the day passes through nextBuoi (rivalsBuoi = the NPCs' per-buổi deeds and falling-due schemes, agent day ticks); the old conc-bot walk set
      S.buoi = B4L and jumped the whole day (no NPC buổi ever ran: no scheme ever landed) — kept as WALK=day for comparison */
   const DAYJUMP=WALKD;
   const endDay=()=>{const d=wk();for(let g=0;g<14&&wk()===d&&!S.dead;g++){drain();floor();S.toMorning=0;used=4;if(DAYJUMP)S.buoi=B4L;try{nextBuoi()}catch(e){}}drain()};
   const prevC=new Map();rivals.forEach(v=>prevC.set(v,v.alive===false?"dead":v.out?"out":"in"));
   const snap=[];
   while(m<M&&!S.dead){const mo=S.turn;let g=0;while(S.turn===mo&&!S.dead&&g++<12)endDay();
    /* consort exits this month */
    const y=yr();const now=new Set(rivals);for(const [v,st] of prevC){if(st!=="in")continue;if(!now.has(v)){y.consGone++;prevC.set(v,"gone");continue}if(v.alive===false){y.consDead++;prevC.set(v,"dead")}else if(v.out){y.consOut++;prevC.set(v,"out")}}
    rivals.forEach(v=>{if(!prevC.has(v))prevC.set(v,v.alive===false?"dead":v.out?"out":"in");else if(prevC.get(v)==="out"&&!v.out&&v.alive!==false)prevC.set(v,"in")});
    m++;
    if(m%12===0){const K=allKids();const al=K.filter(([k])=>k.alive);snap.push({kidsAll:al.length,kidsHer:al.filter(([k,v])=>!v).length,sons:al.filter(([k])=>k.sex==="m").length,
      cons:liveRivals(true).length,consAll:rivals.filter(v=>v.alive!==false).length,herRank:S.rank})}}
   return{months:m,dead:!!S.dead,ends,kidN0,cons0:10,Y,snap}},[MONTHS,+process.env.SUNG||25,+process.env.RANK||2,!!process.env.IMMORTAL,process.env.WALK==='day']);
  lives.push(r);await ctx.close();process.stderr.write(`life ${l+1} months ${r.months} kids/yr ${r.snap.map(x=>x.kidsAll).join(',')} cons ${r.snap.map(x=>x.cons).join(',')}\n`)}
 await b.close();
 /* per-year table: mean over the lives that reached that year */
 const T=[];for(let y=0;;y++){const v=lives.filter(x=>x.snap[y]);if(!v.length)break;const n=v.length;const a=f=>+(v.reduce((t,x)=>t+f(x),0)/n).toFixed(1);
  const YY=x=>x.Y[y]||{say:{},sayHai:{},hai:{},tries:{}};
  T.push({year:y+1,lives:n,kidsAlive:a(x=>x.snap[y].kidsAll),kidsHer:a(x=>x.snap[y].kidsHer),sons:a(x=>x.snap[y].sons),births:a(x=>YY(x).birthMe+YY(x).birthNpc),birthsHer:a(x=>YY(x).birthMe),
   say:a(x=>(YY(x).say.me||0)+(YY(x).say.npc||0)),sayHai:a(x=>(YY(x).sayHai.byMe||0)+(YY(x).sayHai.byNpc||0)),benh:a(x=>YY(x).benh||0),yeu:a(x=>YY(x).yeu||0),
   haiByNpc:a(x=>YY(x).hai.byNpc||0),haiByMe:a(x=>YY(x).hai.byMe||0),haiOnHer:a(x=>YY(x).haiOnMe||0),haiSon:a(x=>YY(x).haiSon||0),haiDau:a(x=>YY(x).haiDau||0),
   triesNpc:a(x=>YY(x).tries.byNpc||0),birthDeath:a(x=>YY(x).birthDeath||0),
   cons:a(x=>x.snap[y].cons),consIn:a(x=>YY(x).consIn||0),consDead:a(x=>YY(x).consDead||0),consOut:a(x=>YY(x).consOut||0),consGone:a(x=>YY(x).consGone||0)})}
 const sum={lives:lives.length,deaths:lives.filter(x=>x.dead).length,herEnds:lives.map(x=>(x.ends||[]).length),endKinds:lives.flatMap(x=>(x.ends||[]).map(e=>e.fate)).slice(0,30),kidN0:+(lives.reduce((t,x)=>t+x.kidN0,0)/lives.length).toFixed(1),
  maxKids:lives.map(x=>Math.max(0,...x.snap.map(s=>s.kidsAll))),wallS:Math.round((Date.now()-t0)/1000),errs:errs.slice(0,6)};
 if(OUT)fs.writeFileSync(OUT,JSON.stringify({sum,T,lives}));console.log(JSON.stringify(sum));
 console.log("yr lives kids her sons | births her | say sayHai benh yeu haiN haiMe (onHer son dau) triesN bDeath | cons in dead out gone");
 for(const r of T)console.log([r.year,r.lives,r.kidsAlive,r.kidsHer,r.sons,"|",r.births,r.birthsHer,"|",r.say,r.sayHai,r.benh,r.yeu,r.haiByNpc,r.haiByMe,`(${r.haiOnHer} ${r.haiSon} ${r.haiDau})`,r.triesNpc,r.birthDeath,"|",r.cons,r.consIn,r.consDead,r.consOut,r.consGone].join(" "))
})().catch(e=>{console.error(e);process.exit(1)});
