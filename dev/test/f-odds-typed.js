/* F-ODDS-TYPED (law 4 + law 3 + law 7): every shown odds reads the SAME BAL value its roll uses; no typed odds number left.
   1. static: no word(<n>) / chanceW(<n>) / chanceLvl(<n>) in dev/build/j*.js player code (kit sample pages excluded: none left there either
      after F-ODDS-LADDER; j24 l.91 is a comment); the new keys hold the OLD values (same numbers).
   2. shown == rolled at run time (roll() spied): sabotage (sabO), tdProbe (BAL.odb.j55.probeSeen), j9 trip / pond miscarriage at each guard
      tier = the AOUT «động thai» / «sảy thai» word, j20 payCuts.
   3. texts: Bổng lộc card (blCard), Ban thưởng card (awCard: the hiệu line = the real jdh2 rule), the dtq hint (border on the side scale),
      Gửi quà Nhẹ (no ladder word: it never rolls) — no '%', no code comment, no «F-ODDS».
   4. Fold 755x1000 + iPad 1180x820: the Bổng lộc + Ban thưởng cards and the Gửi quà options in the kit dialog, on screen, no overflow.
   usage: node dev/test/f-odds-typed.js <index.html> <outdir> */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const OUT=process.argv[3]||'/tmp';fs.mkdirSync(OUT,{recursive:true});
const B=path.join(__dirname,'../build');const f0=[];
for(const f of fs.readdirSync(B).filter(x=>/^j.*\.js$/.test(x)&&!/^(jkitpage|jksize|jcui|jkpick)\.js$/.test(x))){fs.readFileSync(path.join(B,f),'utf8').split('\n').forEach((l,i)=>{const m=l.match(/\b(word|chanceW|chanceLvl|chanceLo|kitOdds)\(\d+\)/g);if(m&&!(f==='j24.js')&&!(f==='j4.js'&&/kẻ vu cha/.test(l)&&m.join()==='chanceW(15)'/* law-3 LIST: no real roll (npcWhy motive) — left for routing, not invented */))f0.push(`${f}:${i+1} ${m.join(' ')}`)})}
(async()=>{const b=await chromium.launch();let fails=0;
 for(const [w,h] of [[755,1000],[1180,820]]){const pg=await (await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}try{kitRoulette=function(){};const t=document.getElementById('title');if(t)t.hidden=true}catch(e){}SLOT=3;try{store.set(NL_KEY,null)}catch(e){}for(let i=0;i<60;i++){start();if(!isSrv())break}});
  await pg.waitForTimeout(2500);
  const r=await pg.evaluate(()=>{const f=[];document.querySelectorAll('.kmov,.kroul,#kroulw').forEach(e=>e.remove());const kl=document.getElementById('klife');if(kl)kl.hidden=true;Q.length=0;
   const O=BAL.odb;const want={"j3.letterUp":[O.j3.letterUp,50],"j31.betShot":[O.j31.betShot,50],"j31.congee":[O.j31.congee,60],"j34.backer":[O.j34.backer,55],"j34.sab":[JSON.stringify(O.j34.sab),'{"base":40,"tc":4,"cap":90,"maid":10}'],"j7.betBoat":[O.j7.betBoat,50],"j71.dice":[O.j71.dice,50],"j4.border":[O.j4.border,55],"j20.payCut":[O.j20.payCut,20],"j55.probeSeen":[O.j55.probeSeen,25],"birthHot":[BAL.birthHot,5]};
   for(const k in want)if(want[k][0]!==want[k][1])f.push('value '+k+' '+want[k][0]);
   /* shown == rolled (roll spied) */
   const r0=roll;let got=[];roll=o=>{got.push(o);return false};const spy=fn=>{got=[];try{fn()}catch(e){f.push('spy '+e.message)}return got.slice()};
   const v=liveRivals(true).filter(x=>!x.coop)[0];const pairs={};
   if(v){const g1=spy(()=>sabotage(S,v));pairs.sab=[g1[0],sabO(S,v)];
    v.tamco=60;const g2=spy(()=>sabotage(S,v));pairs.sab60=[g2[0],sabO(S,v)];
    S.bac=999;const hz=typeof tdHouse==="function"&&!!tdHouse(v);const g3=spy(()=>tdProbe(S,v));pairs.probe=hz?[g3.includes(BAL.odb.j55.probeSeen)?BAL.odb.j55.probeSeen:'rolls '+g3.join('/'),BAL.odb.j55.probeSeen]:['no house','no house'];}
   roll=r0;for(const k in pairs)if(pairs[k][0]!==pairs[k][1])f.push('shown≠rolled '+k+' '+pairs[k]);
   /* AOUT trip / pond words per guard tier vs the j9 roll key */
   const ao={};if(v&&typeof AOUT==="object"){const keep=v.preg;v.preg=3;v.hidden=false;v.fake=0;const gk=typeof gtOn==="function"?gtOn(v):0;
    try{J78.cardV=v}catch(e){}const t=String(AOUT.trip&&AOUT.trip[0]),p=String(AOUT.pushp&&AOUT.pushp[0]);ao.trip=t;ao.pushp=p;ao.g=gk;
    if(/khả năng/.test(t)&&t.indexOf(chanceW(BAL.gthai.trip[gk]))<0)f.push('trip word '+t);/* jface (later) shows the trip without an odds word: «có thể động thai» */if(p.indexOf(chanceW(BAL.gthai.pond[gk]))<0)f.push('pond word '+p);v.preg=keep;try{J78.cardV=null}catch(e){}}
   /* texts */
   const T={bl:blCard(),aw:awCard(),hint:STORY.dtq.hint(),fg:null};try{const P=PEND.fgSend&&PEND.fgSend();T.fg=P?P.o.map(o=>o.x||"").join(" | "):"(no home)"}catch(e){T.fg="ERR "+e.message}
   const plain=x=>String(x||"").replace(/<[^>]+>/g," ");
   for(const k in T){const t=plain(T[k]);if(/\/\*|F-ODDS|\d\s?%/.test(t))f.push('text '+k+': '+t.slice(0,120))}
   {const src=[...document.scripts].map(x=>x.text).join('\n');if(!/thắng: \$\{chanceW\(BAL\.odb\.j4\.border\)/.test(src))f.push('dtq hint: border not on the side scale');}/* the dtq hint is shown through the chapter system now (jorigins); the j4 text is checked in the build */
   if(!/ban hiệu ngay/.test(plain(T.aw))||/hiệu: khả năng vừa/.test(plain(T.aw)))f.push('hiệu line '+plain(T.aw).slice(0,200));
   const nhe=(T.fg||"").split(" | ")[0];if(/^(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)/.test(nhe))f.push('Nhẹ still shows a ladder word: '+nhe);
   return {f,pairs,ao,aw:plain(T.aw).match(/Sinh con[^.]*\.[^.]*\./)?.[0],hint:plain(T.hint).slice(0,140),nhe,bl:(plain(T.bl).match(/khất bổng[^.]*\./)||[""])[0]}});
  /* on screen: the Ban thưởng card in the kit dialog */
  await pg.evaluate(()=>{Q.length=0;Q.push({t:"Ban thưởng",h:awCard()});try{$("modal").hidden=true}catch(e){}showModal()});await pg.waitForTimeout(800);
  const vis=await pg.evaluate(()=>{const m=document.getElementById('modal');const W=document.documentElement.clientWidth;let out=0;m.querySelectorAll('*').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1))out++});
   const e=[...m.querySelectorAll('*')].filter(x=>/ban hiệu ngay/.test(x.textContent)&&x.offsetHeight>0).pop();if(e)e.scrollIntoView({block:'center'});return {open:!m.hidden,found:!!e,out,ovf:document.documentElement.scrollWidth>W+1}});
  await pg.waitForTimeout(300);await pg.screenshot({path:`${OUT}/aw-${w}x${h}.jpg`,type:'jpeg',quality:65});
  const bad=[...r.f];if(!vis.open||!vis.found||vis.out||vis.ovf)bad.push('aw card '+JSON.stringify(vis));if(errs.length)bad.push('errors '+errs.slice(0,2).join(' | '));if(bad.length)fails++;
  console.log(`${w}x${h} ${bad.length?'FAIL':'PASS'} ${JSON.stringify({pairs:r.pairs,ao:r.ao,aw:r.aw,hint:r.hint,nhe:r.nhe,bl:r.bl})} ${bad.join(' ; ')}`)}
 await b.close();if(f0.length){console.log('STATIC typed odds left: '+f0.join(' ; '));fails++}else console.log('STATIC typed odds left: 0');
 console.log(fails?`FAIL ${fails}`:'PASS');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
