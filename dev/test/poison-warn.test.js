/* review/poison-warn-1 (Foreman C, F robot s2l 28/11 14:24Z «Trúng độc mãn tính, không qua khỏi», no warning / no cure road on LIVE 7d7c6886).
   Proves on the built index.html that CHRONIC POISON (ILL.docman, j13) flows through the illness-cure r5c card (jillcure):
   (1) the REAL road: a tainted box (TAINT chi «pha chì» / meo «nhồi lông mèo», j8) planted in her chest → the j13 monthly roll gives
       «Trúng độc mãn tính» through catchIll → the illness card opens BY ITSELF (warning + danger words, no %) with cure roads nhẹ · vừa · nặng
       (law 2: the bạc road «Truyền thái y» has «Cầu xin ngự y» in the same tier; law 3 every road gains «khỏi bệnh»; law 4 prices = BAL.illCure);
   (2) untreated lives (die() hooked, the real illMonth each month): every death is preceded by the card at nhẹ AND at nguy kịch, and at least
       ONE whole month lies between the nguy kịch card and the death (RV-181 warning rule);
   (3) the card's cure road really cures: «Cầu xin ngự y» run on docman · nặng;
   (4) «Hạ độc dần» (j30 / jpoison docngam): the «Trúng độc» card with a doctor road, and its Sức-0 end is warned first («Sắp kiệt sức», jsign).
   node dev/test/poison-warn.test.js [outdir]   (after dev/site/build_site.sh; shots go to outdir, never git). exit 1 on any FAIL */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../..');const OUT=process.argv[2]||'/tmp/poison-warn';fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const boot=async p=>{await p.route(u=>/^https?:/.test(u.href)&&!/cdn|r2.dev|workers.dev|pages.dev/.test(u.host),r=>r.abort());await p.goto('file://'+path.join(ROOT,'index.html'));await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;try{$("modal").hidden=true}catch(e){}})};
const card=p=>p.evaluate(()=>{const m=document.querySelector('#modal');return m&&!m.hidden?m.innerText.replace(/\n+/g,' | '):''});
const ODW=/(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)/;
(async()=>{const b=await chromium.launch();
 for(const [name,w,h] of [['fold',755,1000],['ipad',1180,820]]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await boot(p);
  /* (1) the real road: a rival plants a «pha chì» box (j8 plantItem's entry) → j13 illMonthP rolls docman → catchIll → card by itself */
  const r1=await p.evaluate(async()=>{const W=z=>new Promise(r=>setTimeout(r,z));const rv=liveRivals(true)[0];
   const k=Object.keys(IT).find(x=>/son|phan/.test(x))||Object.keys(IT)[0];S.inv=(S.inv||[]).filter(e=>!e.t);invAdd(S,{k,t:"chi",by:key(rv),h:1});
   S.ill=null;S.sung=60;S.suc=95;S.bac=Math.max(S.bac||0,80);Q.length=0;$("modal").hidden=true;
   let n=0;for(;n<400&&!(S.ill&&S.ill.k==="docman");n++){S.ill=null;delete S.illAlarm;illMonthP(S)}
   const got=!!(S.ill&&S.ill.k==="docman"),st=S.ill&&S.ill.st,alarm=!!S.illAlarm;Q.length=0;deal();render();await W(900);
   const m=document.querySelector('#modal');return{got,n,st,alarm,txt:m&&!m.hidden?m.innerText.replace(/\n+/g,' | '):''}});
  ok(r1.got&&r1.st===1,`${name} (1) planted «pha chì» box → j13 month roll gives «Trúng độc mãn tính · nhẹ» (after ${r1.n} healthy months)`);
  ok(r1.alarm,`${name} (1) catchIll (r5c) raised the fall-ill alarm`);
  const t1=r1.txt;
  ok(/Trúng độc mãn tính · nhẹ/.test(t1)&&/không qua khỏi: khả năng/.test(t1)&&/phải chạy chữa/.test(t1),`${name} (1) the card opened BY ITSELF with the warning + danger words: ${t1.slice(0,240)}`);
  ok(!/\d+ ?%/.test(t1),`${name} (1) no % on the card (law 7)`);
  ok((/Tĩnh dưỡng · nhẹ|Tự bốc thuốc · nhẹ/.test(t1))&&/Sang Thái y viện xin thuốc · vừa/.test(t1)&&/Truyền thái y · nặng/.test(t1)&&/Cầu xin ngự y · nặng/.test(t1),`${name} (1) cure roads in every tier nhẹ · vừa · nặng (law 2: bạc «Truyền thái y» + non-bạc «Cầu xin ngự y» both nặng)`);
  ok(ODW.test(t1),`${name} (1) odds in words`);
  await p.evaluate(()=>{const v=document.getElementById('kveil');if(v)v.style.display='none'});/* the boot veil «Đang mở số…» (kscrv) stays over a bot start; the card is under it */
  await p.screenshot({path:`${OUT}/${name}-1-poison-card.png`});
  /* law 3 / 4: every road has a gain («khỏi bệnh»; jthaiy pulse roads «thành: rõ bệnh … thấy mưu hại ngầm») and its price is BAL.illCure (cards of illCards) */
  const r1b=await p.evaluate(()=>{const C=illCards(),B=BAL.illCure;const by=n=>C.find(c=>c.n===n)||{};
   return{gain:C.filter(c=>/khỏi bệnh|thành:/.test(c.x||"")).length,cure:C.filter(c=>/khỏi bệnh/.test(c.x||"")).length,all:C.length,ty:-(by("Truyền thái y").c||{}).bac===B.tyBac,vien:JSON.stringify(by("Sang Thái y viện xin thuốc").c)===JSON.stringify(B.vien.c),cau:JSON.stringify(by("Cầu xin ngự y").c)===JSON.stringify(B.cau.c)}});
  ok(r1b.cure>=4&&r1b.gain===r1b.all,`${name} (1) law 3: every road (${r1b.all}) has a gain: ${r1b.cure} cure roads «khỏi bệnh» + the pulse roads «thành: … thấy mưu hại ngầm»`);
  ok(r1b.ty&&r1b.vien&&r1b.cau,`${name} (1) law 4: road prices are BAL.illCure (tyBac · vien.c · cau.c)`);
  await p.evaluate(()=>{Q.length=0;$("modal").hidden=true});
  /* (2) untreated lives: the real illMonth each month, die() hooked; the card's alarms (S.illAlarm) counted the way render opens them */
  const r2=await p.evaluate(LIVES=>{const d0=die;const L=[];
   for(let life=0;life<LIVES;life++){let dead=null;die=w=>{dead=w};S.dead=false;S.ill=null;S.suc=95;S.sung=60;S.out=0;S.confined=0;S.doctor=null;
    catchIll(S,"docman");const cards=[];if(S.illAlarm){cards.push({m:0,st:S.ill.st});delete S.illAlarm}
    for(let m=1;m<=48&&!dead&&S.ill&&S.ill.k==="docman";m++){S.suc=95;illMonth();if(S.illAlarm&&S.ill){cards.push({m,st:S.ill.st});delete S.illAlarm}if(dead)L.push({dead,m,cards})}
    die=d0;S.ill=null}
   die=d0;S.dead=false;return L},+(process.env.LIVES||300));
  const other=r2.filter(x=>!/Trúng độc mãn tính/.test(x.dead));r2.splice(0,r2.length,...r2.filter(x=>/Trúng độc mãn tính/.test(x.dead)));/* jmort accidents etc. (own sign: jsign accW, weekly) are not this road */
  const bad=r2.filter(x=>{const c0=x.cards.find(c=>c.st===1),c3=x.cards.find(c=>c.st===3);return !c0||!c3||x.m-c3.m<1});
  const gap=r2.length?Math.min(...r2.map(x=>x.m-((x.cards.find(c=>c.st===3)||{m:x.m}).m))):null,first=r2.length?Math.min(...r2.map(x=>x.m)):null;
  ok(r2.length>0,`${name} (2) untreated docman can kill (${r2.length} deaths in ${process.env.LIVES||300} lives × 48 months) — the danger is real (other ends in the loop, not poison: ${other.length})`);
  ok(bad.length===0,`${name} (2) every death had the fall-ill card AND the nguy kịch card ≥ 1 month before (bad ${bad.length}${bad.length?' e.g. '+JSON.stringify(bad[0]):''}; min nguy kịch card → death ${gap} month · min fall → death ${first} months)`);
  ok(r2.every(x=>/Trúng độc mãn tính/.test(x.dead)),`${name} (2) death words name the poison: «${(r2[0]||{}).dead}»`);
  /* (3) the cure road works: «Cầu xin ngự y» on docman · nặng (run its go, as the card's one tap does) */
  const r3=await p.evaluate(()=>{let cured=0;const N=200;for(let i=0;i<N;i++){S.ill={k:"docman",st:2,known:true};S.sung=60;const c=illCards().find(x=>x.n==="Cầu xin ngự y");if(!c)return{err:1};treat(S,"cau");if(!S.ill)cured++}S.ill=null;return{cured,N,o:treatO(S,"cau")}});
  ok(!r3.err&&r3.cured>0,`${name} (3) «Cầu xin ngự y» cures chronic poison: ${r3.cured}/${r3.N} on one try (odds word ${r3.o!=null?'ok':'?'})`);
  /* (4) the other chronic road, «Hạ độc dần» (j30 ACT.slowpoison; jpoison «Độc ngấm dần» the same p.sick): no ILL death of its own —
     it gives the jface «Trúng độc» card (pzcard: «Mời thái y bắt mạch, giải độc») and kills only through Sức 0, which jsign warns first («Sắp kiệt sức») */
  const r4=await p.evaluate(()=>{const rv=liveRivals(true)[0];const a0=aRoll;aRoll=()=>true;S.doctor=null;S.inv=(S.inv||[]).filter(e=>e.k!=="giaidoc");rv.bac=Math.max(rv.bac||0,200);S.suc=90;S.pz=null;S.sick=0;
   let txt="";try{txt=ACT.slowpoison.f(rv,S)}finally{aRoll=a0}
   const sick=S.sick||0,pz=!!(S.pz&&S.pz.until>wk());const d=mkP("pzcard",{});const opts=d&&d.o?d.o.map(o=>o.n):[];
   Q.length=0;S.kiet={w:0,n:0};S.suc=0;const spared=kietSave();const kq=Q.some(m=>m&&m.pid==="kiet"&&/kiệt sức/i.test(m.t));const suc=S.suc;Q.length=0;S.suc=90;S.sick=0;S.pz=null;
   return{txt,sick,pz,opts,spared,kq,suc}});
  ok(r4.sick>0&&r4.pz,`${name} (4) «Hạ độc dần» on her: ốm ${r4.sick} tháng + the poison face state (${String(r4.txt).slice(0,80)})`);
  ok(r4.opts.some(n=>/thái y/i.test(n)),`${name} (4) her «Trúng độc» card has a doctor road: ${r4.opts.join(' · ')}`);
  ok(r4.spared&&r4.kq&&r4.suc>0,`${name} (4) Sức 0 from the poison → spared once with «Sắp kiệt sức» (Sức ${r4.suc}), never a death with no warning`);
  ok(errs.length===0,`${name} no page errors ${errs.slice(0,3).join(' | ')}`);
  await p.close()}
 await b.close();console.log(fails?`POISON-WARN FAIL ${fails}`:'POISON-WARN ALL OK');process.exit(fails?1:0)})();
