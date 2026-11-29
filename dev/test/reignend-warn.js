/* review/re-warn test (flight2 s21o / s25e PLAYSTOP: a reign end by phế / lật đổ ended her life with no warning that named the risk to her).
   usage: node dev/test/reignend-warn.js <url|file> [WxH]
   For each case (abd nhường ngôi · phe phế · coup lật đổ) × each path (card: she can act, eyes high · lowEyes: coup gate fails, eyes 0 and
   rumP 0 · out: !canAct, lãnh cung · old: an old save mid-case with no warning on record) × 3 runs (fresh lives = different seeds):
   the real month loop (monthTick → mortEmpDue → reMonth) runs until the reign ends (over()); a warning that names the risk to her
   («Nếu việc này thành», her fate words, an odds word, no %) must have reached Q in an EARLIER month than the end. Exit 1 on a failure. */
const {chromium}=require('playwright');const path=require('path');
const [,,URL0,VP]=process.argv;const [W,H]=(VP||'755x1000').split('x').map(Number);
const URL=/^https?:/.test(URL0)?URL0:'file://'+path.resolve(URL0);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,serviceWorkers:'block'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.reDbg,null,{timeout:120000});await p.waitForTimeout(1500);
 const fails=[];const ok=(c,m)=>{if(!c)fails.push(m)};const rows=[];
 for(const k of ['abd','phe','coup'])for(const path_ of ['card','lowEyes','out','old'])for(let run=0;run<3;run++){
  if(path_==='lowEyes'&&k!=='coup')continue;
  const r=await p.evaluate(([k,P,run])=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;
   for(let i=0;i<60;i++){start();if(S.ps&&!(typeof isSrv==='function'&&isSrv()))break}Q.length=0;$("modal").hidden=true;
   S.year=S.reign.y0+12;S.emp.age=34;const T=trS();T.H["Hộ bộ"].pow=80;T.bien=30;T.kho=30;
   const v=liveRivals(false)[0];v.clan="Hộ bộ";try{if(typeof clanOf==="function"&&clanOf(v)!=="Hộ bộ"){v.fam="Hộ bộ";v.house="Hộ bộ"}}catch(e){}v.sung=70;const kid=mkKid("m",16);kid.name="Hoàng tử Minh";(v.kids=v.kids||[]).push(kid);
   S.rank=[1,3,5][run];S.heir=null;if(S.mort){S.mort.empDue=null;S.emp.tho=200}
   const B=BAL.re,save={hi:BAL.odds.hi,cp:B.coup.pow,rumP:B.coup.rumP,eyesB:B.coup.eyes};BAL.odds.hi=100;
   if(P==='out')S.out=1;if(P==='lowEyes'){B.coup.rumP=0;B.coup.eyes=99}if(P==='card')B.coup.eyes=-99;/* card path: the eyes gate passes (detail = card) */
   const R=S.re=S.re||{a:0,F:{},seen:{},her:0};const f=reDbg.F('Hộ bộ');
   if(k==='abd'){R.a=P==='old'?100:B.abd.warn-1;if(P==='old')R.seen.abd=1;T.H["Hộ bộ"].pow=40;B.coup.pow=200}
   if(k==='phe'){T.H["Hộ bộ"].pow=90;f.ev=8;f.pm=P==='old'?B.phe.mo-1:0;f.her=200;B.coup.pow=200}
   if(k==='coup'){T.H["Hộ bộ"].pow=95;f.pl=P==='old'?B.coup.mo-1:0;f.her=200;B.coup.pow=68}
   const W=[];let got=null,n=0;const seen=new Set();
   const scan=()=>{for(const m of Q){if(!m||seen.has(m))continue;seen.add(m);const h=String(m.h||'');if(/Nếu việc này thành/.test(h))W.push({n,t:m.t,card:!!m.opts,must:!!m.must,txt:h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')})}};
   const o0=over;over=function(h,t){scan();got={n,h,t:String(t).replace(/<[^>]+>/g,'').slice(0,160)};return o0.apply(this,arguments)};
   let err=null;try{while(!got&&n<8&&!S.dead){if(k==='abd'&&P!=='old'&&n>0)R.a=Math.min(100,R.a+30);if(k==='phe')f.ev=8;monthTick();scan();n++;Q=Q.filter(m=>/^succ/.test(m.pid||''))}}catch(e){err=String(e)}
   over=o0;BAL.odds.hi=save.hi;B.coup.pow=save.cp;B.coup.rumP=save.rumP;B.coup.eyes=save.eyesB;S.out=0;
   return{got,W,err,end:S.re&&S.re.end&&S.re.end.k,wl:S.re&&S.re.wl,rank:S.rank}},[k,path_,run]);
  const w=r.W[0];const ends=!!r.got;const before=w&&ends&&w.n<r.got.n;
  const words=w&&/Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững/.test(w.txt)&&!/%/.test(w.txt);
  const fate=w&&/Thái phi|ni cô|xuất cung|Thái hậu|lụa trắng/.test(w.txt);
  rows.push({k,path:path_,run,rank:r.rank,end:r.end||'-',endM:ends?r.got.n:'-',warnM:w?w.n:'-',via:w?(w.card?'card':'news'):'-',must:w?w.must:'-',words:!!words,fate:!!fate,ok:!!(ends&&before&&words&&fate&&w.must)});
  ok(!r.err,`${k}/${path_}/${run}: error ${r.err}`);ok(ends&&r.end===k,`${k}/${path_}/${run}: the reign ends by ${k} (got ${r.end}, over ${r.got&&r.got.h})`);
  ok(before,`${k}/${path_}/${run}: a warning naming the risk reached her BEFORE the end (warn month ${w&&w.n}, end month ${r.got&&r.got.n})`);
  ok(words,`${k}/${path_}/${run}: the warning has an odds word and no %`);ok(fate,`${k}/${path_}/${run}: the warning names her fate`);ok(w&&w.must,`${k}/${path_}/${run}: warning is must:1 (never dropped by the event gate)`);
  if(path_==='out'||path_==='lowEyes')ok(w&&!w.card,`${k}/${path_}/${run}: detail = note (no card)`);if(path_==='card')ok(w&&w.card,`${k}/${path_}/${run}: detail = card with roads`);
  if(run===0)console.log(k,path_,'warning:',w?w.txt.slice(0,400):'NONE')}
 console.log('| case | path | run | rank | end | warn month | end month | via | must | odds word | fate | ok |');console.log('|---|---|---|---|---|---|---|---|---|---|---|---|');
 for(const x of rows)console.log(`| ${x.k} | ${x.path} | ${x.run} | ${x.rank} | ${x.end} | ${x.warnM} | ${x.endM} | ${x.via} | ${x.must} | ${x.words} | ${x.fate} | ${x.ok?'✓':'✗'} |`);
 ok(!errs.length,'page errors: '+errs.slice(0,3).join(' | '));
 console.log(fails.length?'FAIL\n- '+fails.join('\n- '):'PASS');await b.close();process.exit(fails.length?1:0)})();
