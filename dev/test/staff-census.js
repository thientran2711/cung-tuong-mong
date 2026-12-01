/* review/staff-cap-2 (owner OD 30/11 ~05:50Z: «coi thử là trong cung số người hầu có giảm bớt nhiều không?»): CENSUS of every maid + eunuch in
   the whole palace (her + every living NPC consort, cold palace included + the Thái hậu's household) under the OLD table (main before
   staff-cap-2) vs the NEW table (BAL.promo.cap as built), same seeds. Seeded world: Math.random = mulberry32(seed), start(), then the game's
   own world loop (rivalsTurn ×4 + monthTick per month, as ill-rate-sim-moms.js: NPC promotions, deaths, kỳ tuyển, households filled / trimmed by capSweep) with every
   card cleared; no player taps. Snapshot at year 1 / 5 / 10. Maids = hhHas (staff maids + the close maid, the "+1").
   usage: node dev/test/staff-census.js [dev/index.html] [seeds=4] [out.json]   → prints the table; exit 1 on page errors. */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const HTML=process.argv[2]||'dev/index.html',NS=+(process.argv[3]||4),OUT=process.argv[4]||'';
const OLD={cap:[[1,0],[2,0],[2,0],[2,1],[3,1],[3,2],[4,2],[5,2]],capTh:[5,2],capNd:[5,3]};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(u=>/^https?:/.test(u.href)||/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/.test(u.pathname),r=>r.abort().catch(()=>{}));
 await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof endTurn==='function',null,{timeout:180000});await p.waitForTimeout(2500);
 const NEW=await p.evaluate(()=>({cap:BAL.promo.cap.map(x=>x.slice()),capTh:BAL.promo.capTh.slice(),capNd:BAL.promo.capNd.slice()}));
 const res=[];const RN=['ĐƯ','TT','QN','Tần','Phi','QP','HQP','HH'];
 for(let s=1;s<=NS;s++){
  const r=await p.evaluate(([seed,OLD,NEW])=>{const mb=a=>function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
   const R0=Math.random;Math.random=mb(seed);Object.assign(BAL.promo,{cap:NEW.cap.map(x=>x.slice()),capTh:NEW.capTh.slice(),capNd:NEW.capNd.slice()});
   for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;window.__forceOrigin='muoi';
   start();window.__nlInner=0;Q.length=0;const d0=window.die;window.die=function(){};/* her life never ends in the census: the palace keeps running */
   const snaps={};const clr=()=>{try{Q.length=0;S.mg=null;S.dead=false;if(typeof KMQ!=="undefined")KMQ.length=0;kmBusy=false}catch(e){}};
   /* table count for one household under table T (as capOf, but from T): cold palace = row 0, Nữ đế = capNd */
   const row=(v,T)=>{if(v===S&&S.succ&&S.succ.p==="c")return T.capNd;return T.cap[v.out?0:Math.max(0,Math.min(7,rkOf(v)||0))]};
   const snap=()=>{const H=[S].concat(rivals.filter(v=>v&&v.alive!==false&&!v.dead&&!v.coop));const rk={};let m=0,e=0,om=0,oe=0,nm=0,ne=0;
    for(const v of H){const h=hhHas(v);m+=h[0];e+=h[1];const o=row(v,OLD),n=row(v,NEW);om+=o[0];oe+=o[1];nm+=n[0];ne+=n[1];const k=v.out?'LC':String(rkOf(v));rk[k]=(rk[k]||0)+1}
    const th=S.thO&&!S.thDead?(S.thO.staff||[]):[];const tm=th.filter(x=>x.role==="maid").length,te=th.filter(x=>x.role==="eunuch").length;
    /* review/e2-staff-refill: live vs table, her and the NPC households apart (each capped at its row, cold palace row 0) + the Nội vụ phủ pool */
    let nt=0,nl=0,ht=0,hl=0;for(const v of H){const c=capOf(v),h=hhHas(v),t=c[0]+c[1],l=Math.min(h[0],c[0])+Math.min(h[1],c[1]);if(v===S){ht+=t;hl+=l}else{nt+=t;nl+=l}}
    const PL=Object.values(S.npool||{}).flat().filter(Boolean);
    return{cons:H.length,rk,th:tm+te,me:rkOf(S),old:{m:om+tm,e:oe+te},neu:{m:nm+tm,e:ne+te},live:{m:m+tm,e:e+te},pool:PL.length,kept:PL.filter(x=>x.kept).length,gone:(S.nvpGone||[]).length,nt,nl,ht,hl}};
   let mo=0;for(const y of [1,5,10]){while(mo<12*y){try{for(let w=0;w<4;w++){clr();rivalsTurn()}clr();monthTick();clr();capSweep()}catch(err){snaps.err=String(err).slice(0,160);break}mo++}clr();snaps[y]=snap();snaps[y].year=S.year}
   window.die=d0;Math.random=R0;return{seed,snaps}},[s*7919+13,OLD,NEW]);
  res.push(r);console.error('seed',r.seed,JSON.stringify(r.snaps).slice(0,160))}
 if(OUT)fs.writeFileSync(OUT,JSON.stringify(res,null,1));
 const T=x=>x.m+x.e,av=(y,f)=>res.reduce((a,r)=>a+f(r.snaps[y]),0)/res.length;
 console.log(`Seeds ${res.map(r=>r.seed).join(', ')} (${res.length} worlds). Same palace counted under both tables (every household at its table row; Thái hậu = her named women).`);
 console.log('| Năm | Phi tần (TB) | Tổng người hầu cũ → mới | (−n, −x %) | cung nữ cũ → mới | thái giám cũ → mới | đang có thật (bảng mới) |');console.log('|---|---|---|---|---|---|---|');
 for(const y of [1,5,10]){const o=av(y,s=>T(s.old)),n=av(y,s=>T(s.neu));
  console.log(`| ${y} | ${av(y,s=>s.cons).toFixed(1)} | ${o.toFixed(1)} → ${n.toFixed(1)} | −${(o-n).toFixed(1)}, −${((o-n)/o*100).toFixed(0)} % | ${av(y,s=>s.old.m).toFixed(1)} → ${av(y,s=>s.neu.m).toFixed(1)} | ${av(y,s=>s.old.e).toFixed(1)} → ${av(y,s=>s.neu.e).toFixed(1)} | ${av(y,s=>T(s.live)).toFixed(1)} |`)}
 console.log('\nLive vs table (BAL.promo.cap as built; each household capped at its row):');console.log('| Năm | NPC có / bảng | (%) | nàng có / bảng | (%) | Nội vụ phủ pool (TB) | trong đó người bị trả về | đã chia đi nơi khác (tổng) |');console.log('|---|---|---|---|---|---|---|---|');
 for(const y of [1,5,10]){const a=av(y,s=>s.nl),b=av(y,s=>s.nt),c=av(y,s=>s.hl),d=av(y,s=>s.ht);console.log(`| ${y} | ${a.toFixed(1)} / ${b.toFixed(1)} | ${(100*a/Math.max(1e-9,b)).toFixed(0)} % | ${c.toFixed(1)} / ${d.toFixed(1)} | ${(100*c/Math.max(1e-9,d)).toFixed(0)} % | ${av(y,s=>s.pool).toFixed(1)} | ${av(y,s=>s.kept||0).toFixed(1)} | ${av(y,s=>s.gone||0).toFixed(1)} |`)}
 console.log('\nPer-rank consorts (mean over seeds; her included; LC = lãnh cung):');
 for(const y of [1,5,10]){const acc={};for(const r of res)for(const [k,v] of Object.entries(r.snaps[y].rk))acc[k]=(acc[k]||0)+v/res.length;
  console.log(`year ${y}: `+Object.keys(acc).sort((a,b)=>(a==='LC'?99:+a)-(b==='LC'?99:+b)).map(k=>`${k==='LC'?'LC':RN[+k]} ${acc[k].toFixed(1)}`).join(' · '))}
 console.log('\nper seed:');for(const r of res)console.log(r.seed,[1,5,10].map(y=>{const s=r.snaps[y];return `y${y}: ${s.cons} cons, old ${T(s.old)} → new ${T(s.neu)} (live ${T(s.live)}, TH ${s.th}, her ${RN[s.me]||s.me}, pool ${s.pool})`}).join(' | '),r.snaps.err||'');
 console.log(errs.length?'PAGE ERRORS '+errs.length+': '+errs.slice(0,3).join(' | '):'0 page errors');
 await b.close();process.exit(errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
