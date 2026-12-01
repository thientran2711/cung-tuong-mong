/* E-N3-THAI: «Giữ thai» set + guard on the hại-thai odds, «Cầu tự» set, the «Long thai» chip card, NPC guard (law 1), old save.
   node dev/test/gthai.test.js [outdir] [file]   (file default dev/index.html, direct mode; shots to outdir, never git). exit 1 on any FAIL */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const OUT=process.argv[2]||'/tmp/gthai';fs.mkdirSync(OUT,{recursive:true});
const FILE=process.argv[3]||path.resolve(__dirname,'../index.html');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const boot=async p=>{await p.route(u=>/^https?:/.test(u.href)&&!/cdn|r2.dev|workers.dev|pages.dev/.test(u.host),r=>r.abort());await p.goto('file://'+FILE);await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;try{$("modal").hidden=true}catch(e){}})};
const card=p=>p.evaluate(()=>{const m=document.querySelector('#modal');return m&&!m.hidden?m.innerText.replace(/\n+/g,' | '):''});
(async()=>{const b=await chromium.launch();
 for(const [name,w,h] of [['fold',755,1000],['ipad',1180,820]]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await boot(p);
  /* (1) not pregnant: the Cầu tự set is always in the deck (was a random pool card) */
  const cau=await p.evaluate(()=>{S.preg=0;S.fake=0;S.pray=0;S.fert=0;S.bac=500;Q.length=0;deal();render();return deck.filter(a=>/^(Cầu tự|Bài thuốc dễ thụ thai|Cầu con) · /.test(a.n)).map(a=>a.n)});
  ok(cau.length===3&&/nhẹ/.test(cau[0])&&/vừa/.test(cau[1])&&/nặng/.test(cau[2]),`${name} Cầu tự set in Hành sự: ${cau.join(' | ')}`);
  /* (2) pregnant: the Giữ thai set in the deck, faces with Tốn + Được (+ odds word on Nặng), no % */
  const set=await p.evaluate(()=>{Q.length=0;S.preg=2;S.fake=0;S.hidden=false;S.pregUnk=0;S.anthai=0;S.gt=0;S.gtTo=0;S.bac=500;S.hh=90;S.th=90;S.suc=90;deal();render();
   return deck.filter(a=>/long thai|^An thai/.test(a.n)).map(a=>({n:a.n,c:a.c,o:a.o,x:a.x,lock:!!a.lock}))});
  ok(set.length===3&&set.map(a=>a.n).join()==="An thai · nhẹ,Canh giữ long thai · vừa,Xin che chở long thai · nặng",`${name} Giữ thai set: ${set.map(a=>a.n+(a.lock?' [lock]':'')).join(' | ')}`);
  const faceTxt=await p.evaluate(()=>{const L=[];document.querySelectorAll('button').forEach(b=>{if(/long thai|An thai/.test(b.textContent))L.push(b.innerText.replace(/\n+/g,' / '))});return L});
  ok(faceTxt.length>=3&&faceTxt.every(t=>!/\d+ ?%/.test(t)),`${name} deck faces (no %): ${faceTxt.slice(0,3).join(' || ').slice(0,500)}`);
  /* (3) the chip «Mang thai» → «Long thai» card (1 tap) with thái y lines + 3 + 2 options (tap 2) */
  let chip=null;for(let i=0;i<10&&!chip;i++){await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}render();try{renderHud2()}catch(e){}});await p.waitForTimeout(400);chip=await p.$('#k3tt [data-k3="preg"]')}
  if(chip){await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}});await p.waitForTimeout(700);await chip.click();await p.waitForTimeout(800)}
  const qd=await p.evaluate(()=>JSON.stringify({q:Q.map(x=>x.t),mh:document.getElementById('modal').hidden}));
  let t=await card(p);ok(chip&&/Long thai/.test(t)&&/An thai · nhẹ/.test(t)&&/Canh giữ long thai · vừa/.test(t)&&/Xin che chở long thai · nặng/.test(t)&&!/Mời thái y bắt mạch \| tốn|Xin bắt mạch \| tốn/.test(t),`${name} top-bar chip (tap 1) → Long thai card (≤3 buttons, no bắt mạch button): ${t.slice(0,520)} ${qd} chip=${!!chip}`);
  await p.screenshot({path:`${OUT}/${name}-1-long-thai.png`});
  {const o=await p.evaluate(()=>gtCard().opts.map(x=>x.n));ok(JSON.stringify(o)==='["An thai · nhẹ","Canh giữ long thai · vừa","Xin che chở long thai · nặng","Lui"]',`${name} E2-N3-THAI-3 Long thai door = one level of 3 + Lui (law 2): ${JSON.stringify(o)}`)}
  const vb=p.locator('#modal button',{hasText:'Canh giữ long thai · vừa'}).first();if(await vb.count())await vb.click();await p.waitForTimeout(500);
  {const c=await p.$('#modal .khconf:not([hidden]), #modal .klift .kcheck, #modal [data-khok]');if(c){await c.click();await p.waitForTimeout(1200)}}
  const g2=await p.evaluate(()=>({gt:gtOn(S),left:gtLeft(S),anthai:S.anthai,card:(document.querySelector('#modal')&&!document.querySelector('#modal').hidden)?document.querySelector('#modal').innerText.replace(/\n+/g,' | ').slice(0,300):''}));
  ok(g2.gt===2&&g2.anthai,`${name} tap 2 «Canh giữ long thai · vừa» → guard vừa ${g2.left} tuần; result: ${g2.card}`);
  await p.screenshot({path:`${OUT}/${name}-2-result.png`});
  await p.evaluate(()=>{Q.length=0;try{$("modal").hidden=true}catch(e){}render()});
  /* (3b) E2-N3-THAI-3 (RV-E2-9 FAIL 1): «Xin ngự y chăm thai» is the Vừa variant, no standalone card; one chest search; no stacked halvings */
  const ngy=await p.evaluate(()=>{const f=[];Q.length=0;try{$("modal").hidden=true}catch(e){}S.preg=2;S.pregWk=wk()-3;S.fake=0;S.hidden=false;S.pregUnk=0;S.gt=0;S.gtTo=0;S.anthai=0;S.pgCare=null;S.bac=500;deal();
   if(!S.court||!S.court.ty)return['no court physician'];
   if(deck.some(a=>a.n==="Xin ngự y chăm thai"))f.push('standalone «Xin ngự y chăm thai» still in the deck');
   const all=deck.filter(a=>/long thai|^An thai|ngự y/.test(a.n)).map(a=>a.n);if(all.length!==3)f.push('pregnancy guard buttons in deck: '+all.join(' | '));
   const i=deck.findIndex(a=>a.n==="Canh giữ long thai · vừa"),a=deck[i];if(!a)return f.concat(['no Vừa']);
   if(a.c.bac!==-pgCareCost(S))f.push(`Vừa (ngự y) Tốn bạc ${a.c.bac} ≠ −${pgCareCost(S)}`);if(!/kèm: ông bị mua chuộc thì thai dễ sảy/.test(a.x)||!/chăm thai: rủi ro động thai còn một nửa/.test(a.x))f.push('Vừa (ngự y) face: '+a.x);
   const b0=S.bac;{const r1=roll,a1=aRoll;roll=()=>true;aRoll=()=>true;/* the sure-row soft fail (BAL.odds.hi) is not what this checks */try{act(i)}finally{roll=r1;aRoll=a1}}if(!pgCareOn(S))f.push('Vừa (ngự y): no care');if(gtOn(S)!==2)f.push('Vừa (ngự y): guard '+gtOn(S));if(b0-S.bac!==pgCareCost(S))f.push(`Vừa (ngự y) bạc ${b0}→${S.bac}`);
   const lg=String(S.logs[0]||'').replace(/<[^>]*>/g,'');if(!/canh giữ long thai: thái y .* nhận chăm thai đến ngày sinh, rủi ro động thai còn một nửa.*Canh giữ bậc vừa/.test(lg))f.push('Vừa (ngự y) log: '+lg);
   /* once he cares, the Vừa falls back to the old ways (no double hire) */deal();const a2=deck.find(x=>x.n==="Canh giữ long thai · vừa");if(a2&&a2.c.bac!==-BAL.gthai.v.bac)f.push('Vừa after hire: '+JSON.stringify(a2.c));
   /* no stacked halvings: an thai + honest ngự y = the stronger one (BAL.gthai.anX vs riskX); bought = anX × badX */
   const r0=roll;let got=[];roll=x=>{got.push(x);return false};const t0=pregMonthP;
   const one=(an,care,bad)=>{got=[];S.preg=4;S.anthai=an;S.suc=90;S.pgCare=care?{w:S.pregWk,at:wk(),bad:bad||null}:null;try{pregMonthP(S)}catch(e){}return got.find(x=>typeof x==='number')};
   let base,both,an1,bought;try{base=one(0,0);an1=one(1,0);both=one(1,1);const v=liveRivals(true).find(x=>x.alive&&!x.out);bought=one(1,1,v&&v.id)}finally{roll=r0}
   if(!(Math.abs(an1-base*BAL.gthai.anX)<1e-9))f.push(`an thai ×${an1/base}`);if(!(Math.abs(both-base*Math.min(BAL.gthai.anX,BAL.pgRd.care.riskX))<1e-9))f.push(`an thai + ngự y ×${both/base} (want ×min)`);
   if(!(Math.abs(bought-base*BAL.gthai.anX*BAL.pgRd.care.badX)<1e-9))f.push(`bought ×${bought/base}`);
   S.pgCare=null;S.preg=2;S.anthai=0;
   /* ONE chest search: the guard (taintHit) and the ngự y visit both take it out through gtSoat */
   const v=liveRivals(true).find(x=>x.alive&&!x.out);S.gt=2;S.gtTo=wk()+9;const e={k:Object.keys(IT)[0],t:"xa",by:v.id};S.inv.push(e);const ev0=evG(S,v);roll=()=>true;let tx;try{tx=taintHit(S,e,false)}finally{roll=r0}
   if(S.inv.includes(e)||!S.preg)f.push('guard: planted xạ hương not taken out / pregnancy lost');if(evG(S,v)+0<ev0)f.push('guard: evidence');if(!/soát đồ: tìm thấy .* tẩm xạ hương/.test(String(S.logs[0]||'')))f.push('guard log '+S.logs[0]);
   S.gt=0;S.gtTo=0;
   /* «Ngáng chân» (j9 trip) reads BAL.gthai.trip[guard tier] (was a typed 25) */
   const ar=aRoll;aRoll=()=>true;const seen=[];roll=x=>{seen.push(x);return false};try{for(const g of [0,1,2,3]){S.preg=3;S.gt=g;S.gtTo=g?wk()+9:0;seen.length=0;trip(v,S);if(!seen.includes(BAL.gthai.trip[g]))f.push(`trip guard ${g}: rolls ${seen.join(',')}`)}}finally{aRoll=ar;roll=r0}
   S.gt=0;S.gtTo=0;
   /* co-op (law 1): her guard crosses to the friend mirror */
   /* (famLive / famIn / the friend build sit inside the jcoopworld closure: checked on the source below) */
   return f});
  {const src=fs.readFileSync(path.resolve(__dirname,'../build/jcoopworld.js'),'utf8');const L=src.split('\n');const has=(re,k)=>L.some(l=>re.test(l)&&k.test(l));
   if(!has(/^function famLive/,/gt:S\.preg&&!S\.hidden&&S\.gt/)||!has(/^function famLive/,/gtTo:/))ngy.push('co-op famLive: no gt/gtTo');
   if(!has(/^function famIn|^  if\(\(fm\.preg/,/f\.gt=fm\.gt\|\|0;f\.gtTo=fm\.gtTo\|\|0/))ngy.push('co-op famIn: no gt/gtTo');
   if(!has(/v\.inv=bagOf\(s\.inv\)/,/v\.gt=s\.gt;v\.gtTo=s\.gtTo\|\|0/))ngy.push('co-op friend build: no gt/gtTo')}
  /* law 2 cost ladder (Foreman E2 BAL call): Tốn bạc Nhẹ < Vừa < Nặng at every rank, Vừa = the ngự y variant when it can be hired */
  {const L=await p.evaluate(()=>{const R=[];const k0={rank:S.rank,bac:S.bac,inv:S.inv,arts:S.arts};S.inv=(S.inv||[]).filter(e=>!(e&&itm(e.k)&&itm(e.k).ant));S.arts=Object.assign({},S.arts,{y:0});
    for(let r=0;r<8;r++){S.rank=r;S.bac=5000;S.preg=2;S.pregWk=wk()-3;S.fake=0;S.hidden=false;S.pregUnk=0;S.gt=0;S.gtTo=0;S.pgCare=null;const A=gtActs(S).map(a=>-(a.c.bac||0));
     R.push({r,nhe:A[0],vua:A[1],nang:A[2],ngy:gtActs(S)[1].t.indexOf('chăm thai')>=0})}Object.assign(S,k0);return R});
   for(const x of L)ok(x.nhe<x.vua&&x.vua<x.nang&&x.ngy,`${name} rank ${x.r} Tốn bạc Nhẹ ${x.nhe} < Vừa ${x.vua}${x.ngy?' (ngự y)':''} < Nặng ${x.nang}`)}
  ok(!ngy.length,`${name} E2-N3-THAI-3 fold: ngự y = Vừa variant, one chest search, no stacked halving, trip guard, co-op mirror: ${ngy.join(' / ')||'all ok'}`);
  await p.evaluate(()=>{Q.length=0;try{$("modal").hidden=true}catch(e){}S.pgCare=null;S.gt=0;S.gtTo=0;render()});
  /* (4) the robot hại-thai trial: one rival runs ACT.musk «Bỏ xạ hương» against her N times, unguarded vs each guard tier — caught (stopped) count */
  const tri=await p.evaluate(()=>{const v=liveRivals(true).find(x=>x.alive&&!x.out)||rivals[1];const N=400,R={};const keep=JSON.stringify({preg:S.preg,suc:S.suc});
   const snapS=()=>({preg:S.preg,hidden:S.hidden,suc:S.suc});
   for(const g of [0,1,2,3]){let stop=0,lost=0;for(let i=0;i<N;i++){S.preg=3;S.fake=0;S.hidden=false;S.suc=90;S.gt=g;S.gtTo=g?wk()+9:0;v.bac=500;const r=ACT.musk.f(v,S);if(S.preg)stop++;else lost++}
    S.preg=3;R[g]={stop,lost,see:oSee(S,true)}}
   const o=JSON.parse(keep);S.preg=o.preg;S.suc=o.suc;S.gt=0;S.gtTo=0;return{v:v.name,R}});
  const sR=tri.R;ok(sR[0].stop<sR[1].stop&&sR[1].stop<sR[2].stop&&sR[2].stop<sR[3].stop,`${name} robot hại thai (${tri.v}, Bỏ xạ hương ×400): stopped unguarded ${sR[0].stop} · nhẹ ${sR[1].stop} · vừa ${sR[2].stop} · nặng ${sR[3].stop} (oSee ${sR[0].see}/${sR[1].see}/${sR[2].see}/${sR[3].see})`);
  /* (5) law 1: a pregnant NPC gets the same acts (provider) and the guard works on her too */
  const npc=await p.evaluate(()=>{const v=liveRivals(true).find(x=>x.alive&&!x.out&&!x.queen)||rivals[1];v.preg=3;v.fake=0;v.hidden=false;v.bac=500;v.gt=0;v.gtTo=0;v.confined=0;
   const N=agNeedsG(v);let opts=[];try{opts=(AGREG.consort.gthai(v,N,null)||[]).map(o=>o.k)}catch(e){opts=["ERR "+e.message]}const r2=AGRUN["cx3:gt2"](v);const g=gtOn(v);const s0=oSee(v,true);v.gt=0;const s1=oSee(v,true);v.preg=0;return{n:v.name,opts,r2,g,s0,s1}});
  ok(npc.g===2&&npc.s0>npc.s1,`${name} NPC ${npc.n}: provider ${JSON.stringify(npc.opts)}; ran «${npc.r2}»; guard ${npc.g}; oSee ${npc.s1}→${npc.s0}`);
  /* (6) old save: a save without gt / gtTo loads and reads guard 0 */
  const old=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(S));delete s.gt;delete s.gtTo;s.preg=2;const keep=S;try{S=s;return{on:gtOn(S),card:!!gtCard().opts.length}}finally{S=keep}});
  ok(old.on===0&&old.card,`${name} old save (no gt fields): guard 0, card builds`);
  await p.evaluate(()=>{S.preg=0;S.gt=0;S.pgCare=null;S.bac=Math.max(S.bac||0,500);S.suc=Math.max(S.suc||0,90);S.pray=0;S.fert=0;used=0;S.dead=false;Q.length=0;try{$("modal").hidden=true}catch(e){}deal()});/* E2-N3-THAI-3: a fresh buổi (the steps above spend khắc / bạc), so the Cầu con run is not starved */
  const cauRun=await p.evaluate(()=>{const i=deck.findIndex(a=>/^Cầu con · nặng/.test(a.n));const s=S.bac;const dbg={i,lock:i>=0&&deck[i].lock,t:i>=0&&deck[i].t,Q:Q.length,used,dead:S.dead,out:S.out};act(i);return{dbg,pray:S.pray,fert:S.fert,bac:s-S.bac,log:String((S.logs||[])[0]&&S.logs[0].t||S.logs&&S.logs[0]||"").replace(/<[^>]+>/g,"").slice(0,160)}});
  ok(cauRun.fert>0&&cauRun.bac>0,`${name} Cầu con · nặng runs: ${JSON.stringify(cauRun)}`);
  ok(!errs.length,`${name} no page errors ${errs.slice(0,3).join(' / ')}`);
  await p.close()}
 await b.close();console.log(fails?`${fails} FAIL`:'ALL OK');process.exit(fails?1:0)})();
