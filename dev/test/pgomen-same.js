/* pgomen-same (N22 E, review/e2-n22-omen, jpgomen.js): the omen line changes NO rate and NO random draw.
   usage: node dev/test/pgomen-same.js [branch index.html] [live index.html (path in this worktree)] [trials] → exit 1 on FAIL
   1 SAME OUTCOMES: in each build, with Math.random seeded the same, N whole pregnancies of her (month 1 → birth) run through the real monthly code
     (pregMonthP → birthP → jmort); every outcome is recorded (sảy / thai chết lưu / khó sinh chết / sinh — and the sex) and the whole sequence + counts
     must be IDENTICAL in the branch and in LIVE (any extra draw would shift the stream). die() is recorded, not run, so one life serves all trials.
   2 THE LINE: in the branch the line (span.pgomen «Thai đã bảy tháng … mẹ tròn con vuông <ladder word>») comes once per pregnancy that reaches month termM − BAL.pgOmen.at,
     never on a fake pregnancy; the word is one of the 7 KIT_ODDS words; no «%». BAL.mort.birth values are printed for both builds (must be equal). */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs'),path=require('path');
const [,,PAGE='index.html',LIVE='',N0='400']=process.argv;const N=+N0;
const SBR=fs.readFileSync(__dirname+'/save-boundary-reload.js','utf8');const H=eval(SBR.match(/const H=(`[\s\S]*?`);\n/)[1]);
const RUN=async(p,n)=>p.evaluate(async n=>{__sbr.newLife();await __sbr.settle();
 let a=12345;const rng=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
 const mr=Math.random;Math.random=rng;const d0=window.die,ds0=window.deathSentence;let dead=0;window.die=()=>{dead=1};window.deathSentence=()=>{dead=1};
 const out=[],C={};let lines=0,linesFake=0,bad=[];const st={suc:S.suc,age:S.age,doctor:S.doctor};
 try{for(let i=0;i<n;i++){S.suc=60;S.age=24;S.preg=1;S.fake=0;S.pregUnk=0;S.hidden=false;S.anthai=0;S.midBribe=0;S.midChk=0;S.dead=false;S.pgOmen=0;dead=0;const k0=(S.kids||[]).length,m0=S.misN||0,s0=S.stillN||0;let txt="";
   for(let m=0;m<12&&S.preg;m++){const t=String(pregMonthP(S)||"");txt+=t;if(/class="pgomen/.test(t)){lines++;if(!/mẹ tròn con vuông <b>(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)<\/b>/.test(t)||/%/.test(t))bad.push(t.slice(0,120))}}
   const k=(S.kids||[]).length>k0?S.kids[S.kids.length-1]:null;
   const o=dead?"chết":(S.misN||0)>m0?"sảy":(S.stillN||0)>s0?"chết lưu":k?("sinh "+k.sex):"khác";out.push(o);C[o]=(C[o]||0)+1}
  /* a fake pregnancy never gets the line */
  for(let i=0;i<20;i++){S.preg=1;S.fake=1;S.pgOmen=0;for(let m=0;m<12&&S.preg;m++){const t=String(pregMonthP(S)||"");if(/class="pgomen/.test(t))linesFake++}}
 }finally{Math.random=mr;window.die=d0;window.deathSentence=ds0;Object.assign(S,st)}
 let h=0;for(const ch of out.join("|"))h=(h*31+ch.charCodeAt(0))|0;
 return {C,hash:h,lines,linesFake,bad:bad.slice(0,3),reached:out.filter(x=>x!=="sảy").length,bal:JSON.stringify(BAL.mort.birth),has:typeof pgOmenLine==="function"}},n);
(async()=>{const srv=await D.serveRoot(path.resolve(__dirname,'../..'));const b=await chromium.launch();let bad=0;const ok=(c,l,x)=>{if(!c)bad++;console.log(c?'PASS':'FAIL',l,x!==undefined?JSON.stringify(x):'')};
 const seedInit=eval(SBR.match(/const seedInit=(seed=>\{[\s\S]*?\}\};)\n/)[1].replace(/;$/,''));
 const one=async page=>{const ctx=await D.newDeviceContext(b,'fold');await ctx.addInitScript(seedInit,7);await ctx.route(/\.(webp|png|jpg|mp3|mp4|webm)(\?|$)/,r=>r.abort());const p=await ctx.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,120)));
  await D.openDirect(p,srv.url.replace(/\/$/,'')+'/'+page);await p.waitForFunction(()=>typeof pregMonthP==='function'&&document.querySelector('#slots button'));await p.waitForTimeout(800);await p.evaluate(H);
  const r=await RUN(p,N);r.pe=pe;await ctx.close();return r};
 const B=await one(PAGE);console.log('branch',JSON.stringify({C:B.C,hash:B.hash,lines:B.lines,fake:B.linesFake}));
 ok(B.has&&B.lines>0&&B.lines>=B.reached&&B.lines<=N&&!B.bad.length,'the line once per pregnancy that reaches month termM − at, ladder word, no %',{lines:B.lines,reached:B.reached,bad:B.bad});
 ok(B.linesFake===0,'no line on a fake pregnancy',B.linesFake);ok(!B.pe.length,'no pageerror (branch)',B.pe);
 if(LIVE){const L=await one(LIVE);console.log('live  ',JSON.stringify({C:L.C,hash:L.hash,lines:L.lines}));
  ok(L.bal===B.bal,'BAL.mort.birth identical (rates unchanged)',B.bal.slice(0,160));
  ok(L.hash===B.hash&&JSON.stringify(L.C)===JSON.stringify(B.C),'same seed → the same birth outcomes, in the same order (no extra draw)',{live:L.C,branch:B.C})}
 await b.close();srv.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
