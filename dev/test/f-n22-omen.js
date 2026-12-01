/* F-N22-OMEN (trungsinh row E): a childbirth death is never silent. Runs N pregnancies for HER and N for NPC consorts with a SEEDED
   Math.random (same seed both builds), months driven by pregMonth()/pregMonthP(), die() stubbed. Counts birth deaths and whether an
   omen line came before (an earlier month = "ahead", the same month above the death line = "same"). Rates must be identical LIVE vs branch
   (the line only reads birthRisk, no roll). Also: an old save mid-pregnancy (no p.bOm) loads and gets the line; bands; no %.
   usage: node dev/test/f-n22-omen.js <index.html> [N]   → prints one JSON line */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const N=+(process.argv[3]||2000),OFF=!!process.env.OMEN_OFF;/* OMEN_OFF=1: the branch with the line switched off (BAL.mort.bOmen=null) = the rate baseline on the same build */
 const r=await pg.evaluate(([N,OFF])=>{if(OFF&&BAL.mort)BAL.mort.bOmen=null;const f=[];try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;
  let a=0x9e3779b9;{let tk=1.7e12;Date.now=()=>(tk+=1);const pn=performance;try{pn.now=()=>(tk+=1)-1.7e12}catch(e){}}/* frozen clocks: time-budget code paths stay the same run to run */Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;
  const OM=/cửa sinh tử|e không dễ|hung hiểm|sắp đến ngày lâm bồn|thai nặng/,DEATH=/khó sinh, băng huyết mà chết|sinh hạ hài nhi rồi qua đời|“Giữ con\.”/;
  const d0=die,ds0=typeof deathSentence==='function'?deathSentence:null;let died=null;die=function(w){died=String(w||"");S.dead=true;return ""};
  const out={};const S0=JSON.parse(JSON.stringify(ser()));
  function trial(who){deser(JSON.parse(JSON.stringify(S0)));Q.length=0;died=null;S.dead=false;
   const p=who==="me"?S:liveRivals(true).filter(v=>!v.coop)[0];if(!p)return null;
   p.preg=1;p.fake=0;p.hidden=false;p.alive=true;p.bOm=0;p.khInd=0;p.khOd=0;p.barren=0;p.midBribe=null;p.midChk=0;
   p.age=17+Math.floor(Math.random()*26);p.suc=20+Math.floor(Math.random()*80);p.doctor=Math.random()<.4?(p===S?{}:1):null;if(p===S)S.age=p.age;
   if(Math.random()<.08&&p.preg)p.khInd=0;let txt="",seen=0,seenSame=0,res="birth",rs=[];
   for(let m=0;m<14&&p.preg;m++){if(m===3&&Math.random()<.05)p.khInd=1;/* thuốc thúc sinh some lives */
    const before=p.preg;let t="";try{t=(p===S?pregMonth():(pregMonth(),pregMonthP(p)))||""}catch(e){f.push(who+' '+e.message);break}
    const dead=p===S?!!died:p.alive===false;
    if(dead){const i=t.search(DEATH);const head=i>=0?t.slice(0,i):t;if(OM.test(txt))seen=1;else if(OM.test(head))seenSame=1;res="death";break}
    if(!p.preg&&(p.misN||0)>0&&before<9){res="mis"}
    txt+=t}
   return {res,seen,seenSame,still:p.stillN||0}}
  for(const who of ["me","npc"]){const o={n:0,births:0,deaths:0,omenAhead:0,omenSame:0,silent:0,mis:0};
   for(let i=0;i<N;i++){const t=trial(who);if(!t)break;o.n++;if(t.res==="mis")o.mis++;else o.births++;if(t.res==="death"){o.deaths++;if(t.seen)o.omenAhead++;else if(t.seenSame)o.omenSame++;else o.silent++}}
   o.deathPctOfBirths=+(100*o.deaths/Math.max(1,o.births)).toFixed(2);out[who]=o}
  /* bands + wording + old save (branch only) */
  let extra=null;if(typeof bOmenLine==="function"&&BAL.mort.bOmen){deser(JSON.parse(JSON.stringify(S0)));Q.length=0;const B=BAL.mort.bOmen;
   const lines=[];for(const [suc,age,doc] of [[90,18,1],[30,36,0],[20,42,0]]){S.preg=7;S.fake=0;S.bOm=0;S.suc=suc;S.age=age;S.doctor=doc?{}:null;lines.push([Math.round(birthRisk(S)),bOmenLine(S)])}
   if(lines.some(x=>/%|\d+ ?%/.test(x[1])))f.push('percent in line');
   S.preg=8;S.bOm=0;S.midBribe="x";S.suc=30;S.age=36;const br=bOmenLine(S);if(/mua chuộc/.test(br)||!/lảng tránh/.test(br))f.push('bribe named / no sign: '+br);S.midBribe=null;
   /* upgrade: band rises → one more line, never a second at the same band */
   S.bOm=0;S.suc=90;S.age=18;S.doctor={};const u1=bOmenLine(S);S.suc=20;S.age=42;S.doctor=null;const u2=bOmenLine(S),u3=bOmenLine(S);if(!u1||!u2||u3)f.push('upgrade rule');
   /* old save mid-pregnancy at month 7, 8 and 9 (no bOm field): loads, and the next month's text holds the line (above any birth line) */
   let ok=true;const old={};for(const mo of [7,8,9]){deser(JSON.parse(JSON.stringify(S0)));Q.length=0;died=null;S.dead=false;S.preg=mo;S.fake=0;S.hidden=false;S.suc=60;S.age=24;S.doctor=null;S.khInd=0;S.khOd=0;
    const o=JSON.parse(JSON.stringify(ser()));delete o.S.bOm;let t="";try{deser(o);Q.length=0;t=pregMonth()||""}catch(e){ok=false;f.push('old save m'+mo+' '+e)}
    const i=t.search(OM),j=t.search(/lâm bồn|sinh hạ|khó sinh|trở dạ|thai chết lưu|Giữ/);old['m'+mo]=i>=0&&(j<0||i<j)?"line":"none";if(old['m'+mo]!=="line")f.push('old save m'+mo+' no line before birth: '+t.slice(0,120))}
   extra={bands:B,lines,oldSave:ok,old}}
  die=d0;return {f,out,extra}},[N,OFF]);
 console.log(JSON.stringify(Object.assign(r,{errors:errs.slice(0,5)})));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
