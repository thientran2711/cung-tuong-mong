/* b-chain CA-B2 (MAIN 217, chain-audit 30/11 §4 + §7: Tìm gặp → kỳ ngộ = 10 taps with 3 result screens + a «Xong việc» goal modal; owner law 2
   NO MULTI-STEP CHAINS, law 3 one clear result). After: the kỳ ngộ choice gives ONE result card (the kit result card of the pick, with the kỳ ngộ
   outcome line folded in); the tutorial quest «Xong việc: …» is the §42.2 HUD notice chip (0 taps), never a modal.
   K1 a kỳ ngộ with choices: after the pick, Q holds no second «Kỳ ngộ» result card; the outcome line is written to the log (folded by logChoice)
   K2 the outcome numbers are real (Được / Mất on the result card = what runOpt applied): the log line names them
   G1 the first walk of a new life (chapter 1 quest «Đi một nơi trong cung»): no «Xong việc: …» card in Q; a notice «q14:*» with the line «Xong việc: … · Bạc +N»
   usage: node dev/test/b-chain-ca2.js [url]   Exit 1 on any FAIL. */
const {chromium}=require('playwright');const path=require('path');
const URL=process.argv[2]||'file://'+path.resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&window.KY&&typeof nfOn==='function',null,{timeout:0});await p.waitForTimeout(2000);
 const R=await p.evaluate(()=>{const o={};BAL.visit.cap=0;for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
  const fresh=()=>{window.__nlInner=1;for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}window.__nlInner=0;quiet=false;Q.length=0;S.rank=3;palFix();Q.length=0;S.palCer=0;window.__j95sEntOff=1;S.buoi=0;used=0;S.place="home"};
  /* G1 first walk of the life */
  fresh();const places=Object.keys(MAPH.places).filter(k=>k!=="home"&&k!=="kn"&&k!=="dtd"&&(typeof accessOf!=="function"||(accessOf(S,k)||{ok:true}).ok));
  const B=BAL.kyngo;const p0=[B.p0,B.pMax];B.p0=0;B.pMax=0;try{goTo(places[0])}catch(e){o.gerr=e.message}B.p0=p0[0];B.pMax=p0[1];
  o.gQ=Q.map(m=>m&&m.t);o.gNote=(typeof kitNoticeList==="function"?kitNoticeList():[]).filter(x=>/^q14:/.test(x.id)).map(x=>x.line);Q.length=0;
  /* K1/K2: force a kỳ ngộ with choices at the places, pick its first open option */
  B.p0=100;B.pMax=100;let card=null;
  for(let t=0;t<40&&!card;t++){fresh();for(const k of places){S.place="home";S.kyAt=null;Q.length=0;try{KY.arrive(S,k,"t")}catch(e){}const m=Q.find(x=>x&&x.pid==="kyngo"&&x.opts&&x.opts.length);if(m){card=m;break}}}
  o.found=!!card;if(!card)return o;
  Q.length=0;Q.push(card);const s0=S.logSeq||0;const i=card.opts.findIndex(x=>!x.off&&!(x.fx&&x.fx.bac&&S.bac+x.fx.bac<0));o.pick=card.opts[i<0?0:i].n;
  chooseM(i<0?0:i);
  o.after=Q.map(m=>m&&m.t);o.second=Q.filter(m=>m&&m.ky&&!m.opts).length;
  o.logLine=(S.logs||[]).map(x=>String(x).replace(/<[^>]+>/g,"")).find(x=>x.includes(o.pick))||"";
  return o});
 const res=[];const ok=(c,m)=>res.push((c?'ok   ':'FAIL ')+m);
 console.log(JSON.stringify(R).slice(0,900));
 ok(R.found,'a kỳ ngộ card with choices was made');
 ok(R.found&&R.second===0,`K1 after «${R.pick}»: no second «Kỳ ngộ» result card (Q ${JSON.stringify(R.after)})`);
 ok(R.found&&/[+−-]\d/.test(R.logLine||""),`K2 the pick's record line names the real changes: «${String(R.logLine||"").slice(0,140)}»`);
 ok(!(R.gQ||[]).some(t=>/^Xong việc/.test(t||"")),`G1 no «Xong việc» modal after the first walk (Q ${JSON.stringify(R.gQ)})`);
 ok((R.gNote||[]).some(l=>/^Xong việc: .+(·|,) Bạc \+\d+/.test(l)),`G1 HUD notice chip: ${JSON.stringify(R.gNote)}`);
 ok(!errs.length,'page errors: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));
 console.log(res.join('\n'));const f=res.filter(x=>x.startsWith('FAIL')).length;console.log(f?`b-chain-ca2: ${f} FAIL`:'b-chain-ca2: PASS');await b.close();process.exit(f?1:0)})();
