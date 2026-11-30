/* review/event-cull item 7 (VERIFY, owner 30/11 ~02:50Z law 3): night1 «Hầu chuyện» (the one-tap talk, E-TIER-B13) changes Sủng for real — but one step
   later: the tap grades the night (s) and opens «Đêm thị tẩm» (night2); EVERY night2 road runs nightFx(s) = Sủng / Ân tình from nightGain(s) (BAL.night).
   The robot audit read 0 % because it measured the night1 tap alone. Forced: both a good and a bad talk, the Sủng that lands equals nightGain(s).
   node dev/test/night1-talk-real.js [dev/index.html] */
const {chromium}=require('./lib/dlgs-off').pw('tap');const path=require('path');const PAGE=process.argv[2]||'dev/index.html';let pass=0,fail=0;const ok=(c,m)=>{if(c){pass++;console.log('PASS '+m)}else{fail++;console.log('FAIL '+m)}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce'});const p=await ctx.newPage();p.setDefaultTimeout(120000);
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto('file://'+path.resolve(PAGE),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof PEND==='object'&&PEND.night1);await p.waitForTimeout(2000);
 const R=await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__bot=1;start();const out=[];
  for(const q of [3,-2]){Q.length=0;S.rank=0;S.sung=5;S.spc={};S.emp.mood=1;/* fixed mood: the same s every run */S.an=40;S.preg=0;/* far below the rank bar: stat-pace (BAL.stp) keeps the full rise */const r0=Math.random;Math.random=()=>0;/* R(3)=0, rolls pass */
   const d=PEND.night1({q});const o=d.o[0];const s0=S.sung;o.go();const n2=Q.find(m=>m&&/Đêm thị tẩm/.test(m.t||""))||Q[0];const s1=S.sung;
   const sv=n2&&n2.pp?n2.pp.s:null;const last=n2&&n2.opts?n2.opts[n2.opts.length-1]:null;const a0=S.an;
   /* the expected stat-pace rise is read BEFORE the road lands (spG carries a fraction in S.spc: read after, it is off by one) */
   const want=sv!=null?spG("sung",S,S.sung,nightGain(sv).sung,S.rank|0,null,1):null;if(last)last.go();Math.random=r0;
   out.push({one:d.o.length,name:o.n,x:plain(dilLine(o)),afterTalk:s1-s0,s:sv,last:last&&last.n,landed:S.sung-s1,want,raw:sv!=null?nightGain(sv).sung:null})}
  Q.length=0;return out});
 for(const r of R){ok(r.one===1&&r.name==='Hầu chuyện',`one «Hầu chuyện» road (${r.name})`);ok(/Sủng/.test(r.x),'its line names Sủng before the tap: '+r.x.slice(0,120));
  ok(r.afterTalk===0&&r.s!=null,`the talk itself opens «Đêm thị tẩm» with the graded night s=${r.s} (no change yet: ${r.afterTalk})`);
  ok(r.landed>0&&Math.abs(r.landed-r.want)<=1,`«${r.last}» lands Sủng +${r.landed} = nightGain(s) ${r.raw} through stat-pace ${r.want} (±1: stat-pace carries the fraction of a rise in holder.spc, jstatpace L5 — no other Sủng source rides night2: bestow/giftTaste give an item only)`)}
 ok(R[0].raw>R[1].raw&&R[0].landed>=R[1].landed,`a better talk grades a better night (raw ${R[0].raw} > ${R[1].raw}, landed ${R[0].landed} ≥ ${R[1].landed})`);ok(errs.length===0,'page errors: '+(errs[0]||0));
 await b.close();console.log(fail?`FAIL ${fail} / PASS ${pass}`:`ALL PASS ${pass}`);process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
