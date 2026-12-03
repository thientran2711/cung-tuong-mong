/* COOP-KEEPGAP — co-op part H (owner OD 30/11 ~06:00Z «Ok, câu 5 theo khuyến nghị 20-30% đi» on OD L2048 ~08:00Z «dù mà tôi có chơi 2 người, chơi 5 người,
   10 người đi chăng nữa thì tất cả là đều dựa theo cái tay của cái người đó»). node dev/test/coop-keepgap.js [index.html]
   Every player (her phone or any seat: one path jmgid mgIdRes / mgIdOff, S = that player) is read by HER OWN hand b and keeps BAL.coop.keepGap of (b − median).
   For 2 / 5 / 10 players of real skill x (each plays one kind 400× on a matching board, noise ±1, seeded), mean result of the last 200 plays:
   1 BAL: keepGap .25 inside keepBand [.2, .3]; a value set outside the band is clamped into it; the old BAL.orig.id.gap key is gone (one number)
   2 per player: kept share = (result − median result 7.5) / (her hand b − 7.5) ≈ keepGap (not 0, not 1) for every player off the median
   3 weak players are not crushed: the spread of results = keepGap × the spread of skills; the weakest player stays ≥ target − keepGap·3
   4 no progress by spamming one subject: 200 more plays of the same kind → her result stays flat (|Δ| < .3); her edge from skill ≤ keepGap·(10 − 7.5)
   5 progression comes from study bậc + identity: an easier board (higher bậc, mgTier d −2) lifts the result by the board's own ease; sở trường / sở đoản move it by tgt
   6 law 1: her skip / odds roll (mgSkipRaw → mgIdShift) carries the same kept share; an NPC's play keeps its own hand (bell curve) + the same identity shift
   7 no page errors */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');const A=process.argv[2]||'index.html';
const U=x=>/^(https?|file):/.test(x)?x:'file://'+path.resolve(x);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,900):''))};
(async()=>{const b=await chromium.launch();const errs=[];
 const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();await require('./lib/veil').guard(p);p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(U(A),{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof mgIdRes==='function',null,{timeout:0});await p.waitForTimeout(1500);
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;window.__bot=1;Q.length=0});
 const r=await p.evaluate(()=>{const o={},I=BAL.orig.id,C=BAL.coop,S0=S,med=+I.prior;
  /* 1 */
  const k0=C.keepGap;o.bal={k:C.keepGap,band:C.keepBand,read:mgIdKeep(),noOld:!('gap' in I)};C.keepGap=.9;o.bal.hi=mgIdKeep();C.keepGap=0;o.bal.lo=mgIdKeep();C.keepGap=k0;
  const K=mgIdKeep();o.K=K;
  let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
  const who=x=>({name:'P'+x,origin:{k:'tt'},st:{f14:{road:'tt_co'}},mgB:{}});
  const tier=d=>{KG82.tier={kind:KIND,d};return KG82.tier};let KIND='ve';
  /* one player of real skill x plays kind n times on board d: graded play g = x + the board's ease + noise; returns mean result of the last half */
  const play=(P,kind,x,n,d)=>{KIND=kind;S=P;const ease=mgMedD(d||0,kind)-mgMedD(0,kind);const out=[],bs=[];for(let i=0;i<n;i++){tier(d||0);const g=cl(Math.round((x+ease+(rnd()*2-1))*10)/10,0,10);bs.push(mgIdB(kind,P));out.push(mgIdRes(kind,g))}
   S=S0;const h=Math.floor(n/2),M=v=>v.slice(h).reduce((a,y)=>a+y,0)/(v.length-h);return{mean:M(out),b:M(bs)}};/* b = her hand at each play, averaged over the same plays (the hand rolls) */
  const rows=n=>{const xs=n===2?[9,6]:Array.from({length:n},(_,i)=>Math.round((5+4.5*i/(n-1))*100)/100/* skills 5 … 9.5: a hand of 10 hits the board cap 10 (noise above 10 is cut), which only lowers her own kept share */);const R=[];
   const refP=play(who('med'),'ve',med,400).mean,ref=+I.tgt[""];/* the median player's result = the class target (her refP is shown as a check) */
   for(const x of xs){const P=who(x),m=play(P,'ve',x,400);R.push({x,b:Math.round(m.b*100)/100,res:Math.round(m.mean*100)/100,share:Math.abs(m.b-med)<.5?null:Math.round((m.mean-ref)/(m.b-med)*100)/100})}
   return{ref:Math.round(refP*100)/100,R}};
  o.t2=rows(2);o.t5=rows(5);o.t10=rows(10);
  /* 4 spam one subject */
  const SP=who('spam');const a1=play(SP,'ve',9.5,60).mean,a2=play(SP,'ve',9.5,200).mean;o.spam={first:Math.round(a1*100)/100,after200:Math.round(a2*100)/100,edgeMax:K*(10-med)};
  /* 5 bậc + identity */
  const B0=play(who('d0'),'ve',7.5,60,0).mean,Bm2=play(who('dm2'),'ve',7.5,60,-2).mean;o.tier={d0:Math.round(B0*100)/100,dm2:Math.round(Bm2*100)/100,ease:Math.round((mgMedD(-2,'ve')-mgMedD(0,'ve'))*100)/100};
  const tr=play(who('tr'),'co',7.5,60).mean,bt=play(who('bt'),'ve',7.5,60).mean,dn=play(who('dn'),'mua',7.5,60).mean;o.id={tr:Math.round(tr*100)/100,bt:Math.round(bt*100)/100,doan:Math.round(dn*100)/100,tgt:I.tgt};
  /* 6 law 1: her skip on a matching board (mgIdShift) for a strong and a weak hand; an NPC */
  const sk=x=>{const P=who('sk'+x);P.mgB={ve:{s:x*10,w:10,n:10}};S=P;const v=mgIdShift('ve',P);S=S0;return Math.round(v*1000)/1000};o.skip={s9:sk(9),s6:sk(6),want9:Math.round(K*1.5*1000)/1000,want6:Math.round(-K*1.5*1000)/1000};
  const npc={name:'N',id:778,nr:{o:'tt',r:'tt_co'}};o.npc={ve:mgIdShift('ve',npc),co:mgIdShift('co',npc)};
  KG82.tier=null;KG82.idNote=null;return o});
 const fmt=t=>t.R.map(x=>`x ${x.x} · b ${x.b} · result ${x.res} · kept ${x.share==null?'(median)':x.share}`).join(' | ');
 console.log('TABLE 2 players  (median result '+r.t2.ref+'): '+fmt(r.t2));console.log('TABLE 5 players  (median result '+r.t5.ref+'): '+fmt(r.t5));console.log('TABLE 10 players (median result '+r.t10.ref+'): '+fmt(r.t10));
 ok(r.bal.k===.25&&r.bal.band[0]===.2&&r.bal.band[1]===.3&&r.bal.read===.25&&r.bal.hi===.3&&r.bal.lo===.2&&r.bal.noOld,'1 BAL.coop.keepGap .25 in band [.2,.3]; out-of-band values clamp; no second gap key',r.bal);
 const all=[...r.t2.R,...r.t5.R,...r.t10.R].filter(x=>x.share!=null);
 ok(all.length>=12&&all.every(x=>Math.abs(x.share-r.K)<.1),'2 every player off the median keeps ≈ keepGap of her lead/lag (not 0, not 100 %) — 2 / 5 / 10 players',all.map(x=>x.share));
 const spread=t=>{const v=t.R.map(x=>x.res),xs=t.R.map(x=>x.x);return{res:Math.max(...v)-Math.min(...v),skill:Math.max(...xs)-Math.min(...xs),min:Math.min(...v)}};
 const s10=spread(r.t10),s5=spread(r.t5),s2=spread(r.t2);
 ok([s2,s5,s10].every(s=>Math.abs(s.res/s.skill-r.K)<.1&&s.min>=7.5-r.K*3-.3),'3 weak players not crushed: result spread ≈ keepGap × skill spread; weakest ≥ target − keepGap·3',{s2,s5,s10});
 ok(Math.abs(r.spam.after200-r.spam.first)<.3&&r.spam.after200-r.t10.ref<=r.spam.edgeMax+.3,'4 spamming one kind 200× more: result flat, edge ≤ keepGap·2.5',r.spam);
 ok(r.tier.dm2-r.tier.d0>=r.tier.ease-.4&&r.tier.ease>0&&r.id.tr-r.id.bt>1&&r.id.bt-r.id.doan>1,'5 progression = study bậc (easier board lifts the result) + identity (sở trường > thường > sở đoản)',{tier:r.tier,id:r.id});
 ok(Math.abs(r.skip.s9-r.skip.want9)<1e-6&&Math.abs(r.skip.s6-r.skip.want6)<1e-6&&r.npc.ve===0&&r.npc.co===r.id.tgt.tr-r.id.tgt[""],'6 law 1: her skip/odds carry the same kept share; an NPC keeps her own hand + the same identity shift',{skip:r.skip,npc:r.npc});
 ok(errs.length===0,'7 no page errors',errs.slice(0,5));
 await b.close();const n=res.filter(x=>!x).length;console.log(n?`${n} FAIL`:'ALL PASS ('+res.length+')');process.exit(n?1:0)})();
