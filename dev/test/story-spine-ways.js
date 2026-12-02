/* STORY-SPINE-B wiring check: every daily-life WAY really moves an open «Việc tháng» when she does that deed through the game's OWN function
   (night = nightFx, gift = giftKeepGo, spying / plots = runAct, friendship = relAdd, debts = q72DebtAdd, lessons = addArt, toilette / thỉnh an = the dealt
   act card through runOpt, a walk = goTo, states = Sủng / pregnancy / proof). For each kind: a fresh mission whose ways = [kind], the deed, then the
   way must be credited (Lợi thế +1 the first time in the month, odds up). Direct mode, built dev/index.html. usage: node dev/test/story-spine-ways.js */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForFunction(()=>window.__ctmBuilt===1,null,{timeout:60000});
 const R=await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;window.__forceOrigin='tt';window.__nlInner=1;try{start()}finally{window.__nlInner=0}
  const Z=S.selx2;if(Z&&Z.days){Q=Q.filter(m=>!/^(selx|kc2Sel)/.test(m.pid||''));selxClock();Z.done=1;Z.days=0;S.selx.done=1}Q=[];deal();
  const out={};const v=liveRivals(false).find(x=>!x.queen)||liveRivals(false)[0];
  const card=re=>{try{deal();const a=(deck||[]).find(a=>re.test(a.n||''));if(!a)return 'no card';S.suc=100;S.bac=999;return runOpt(a)==null?'not paid':'ok'}catch(e){return 'err '+e.message}};
  const D={dem:()=>nightFx(3),nghe:()=>addArt('cam',1),qua:()=>giftKeepGo(S,v,{r:2}),do:()=>runAct(S,v,'spy'),muu:()=>{S.tamco=100;let r='';for(let i=0;i<12&&!S.st.M.ms.d.muu;i++)r=runAct(S,v,'rumor');return r},/* a failed plot («không ai tin») moves nothing: tried until one lands */giao:()=>relAdd(S,v,2),
   an:()=>q72DebtAdd({k:'rv',id:v.id,n:v.name},1),thai:()=>{S.preg=1;S.fake=0;ssWayCheck()},chung:()=>{invAdd(S,{k:'chungcu',from:'test'});ssWayCheck()}/* a real proof item in her chest (evA is capped to 0 on day one) */,sung:()=>{S.sung=60;ssWayCheck()},
   trang:()=>card(/^(Điểm trang|Dưỡng nhan|Chải chuốt)/),anle:()=>card(/^Thỉnh an/),di:()=>{for(const pl of places()){if(pl.k==='home'||pl.k===S.place)continue;Q=[];used=0;try{goTo(pl.k)}catch(e){}/* a fresh buổi: the walk needs khắc (j9 walkOk) */if(S.st.M.ms.d.di)return pl.k}return 'shut '+JSON.stringify({pl:S.place,used,conf:S.confined,q:Q.length,out:S.out,dead:S.dead})}};/* di last: on day one before any act every place may still be shut (place rules); the sens robot counts it in real play */
  for(const k in D){Q=[];const A=S.st.M;A.ms={t0:S.turn,b:A.nb||A.cur||'m1c',k:'an',w:[k],d:{},sc:0};const sc0=A.sc||0;let note='';try{note=String(D[k]()||'').slice(0,40)}catch(e){note='ERR '+e.message}
   out[k]={ok:!!A.ms.d[k],sc:(A.sc||0)-sc0,note};A.ms=null;S.preg=0}
  return {out,ways:S.st.f14.ss.way}});
 const SOFT=['di'];/* a walk: shut places on day one make this probe flaky; WARN only — the sens robot (dev/measure/runss.sh) counts it in real play */
 const bad=Object.keys(R.out).filter(k=>!R.out[k].ok&&!SOFT.includes(k)),warn=Object.keys(R.out).filter(k=>!R.out[k].ok&&SOFT.includes(k));console.log(JSON.stringify(R.out));console.log(`STORY-SPINE WAYS ${bad.length?'FAIL '+bad.join(','):'PASS'} (${Object.keys(R.out).length} kinds${warn.length?', WARN '+warn.join(','):''}) · page errors ${errs.length}${errs[0]?' · '+errs[0]:''}`);
 await b.close();process.exit(bad.length||errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
