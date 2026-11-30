/* E-N17-EMPDAY robot — the Emperor's own day (BAL.empSched, j95empW / j95planEmp / empDayRows / empPub / empMovesAt), one fresh life:
   a  his weights per buổi = BAL.empSched.w × the same multipliers (no typed number left): edit BAL → the weights move
   b  place shares over many picks match the weights; every place ∈ BAL.empSched.pub; tn only at sáng and never when Thái hậu is gone
   c  the planned day (j95plan over every buổi): the morning court khắc are Cần Chính điện; his row places are pub / a palace (agent tea/visit deed) / away
   d  «Lịch ngài hôm nay» on his card: one line per buổi from now; «bây giờ» names his real place; «tai mắt báo» names the agent plan's place;
      an unknown line never names a place; the hash cache S.empKn keeps the same answer on a second read (no flicker)
   e  NPC seek (law 1): j95empSeek → vuon / tn / null, by weight ≥ seekMin, the place she may enter
   f  map: seenAt / countAt show and count him wherever he is now (pub), dtd keeps its Sủng gate
   g  empMovesAt: Đức Thọ cung refuses Hiến nghệ / Xin ân điển with a reason; court closes all
   h  old save without S.empKn loads and builds the card; 0 page errors; stills of his card at Fold 755x1000 + iPad 1180x820 (OUT dir, not git)
   usage: node dev/test/emp-day.js <dev/index.html | URL> [outDir]   → exit 1 on any FAIL or page error */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path'),fs=require('fs');
const [,,URL0,OUT0]=process.argv;const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+path.resolve(URL0);const OUT=OUT0||'/tmp/emp-day-out';fs.mkdirSync(OUT,{recursive:true});
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const boot=async(p)=>{await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>{localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;window.__bot=1;quiet=false;Q.length=0;try{deal()}catch(e){}render()})};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await boot(p);
 /* a */
 const a=await p.evaluate(()=>{const E=BAL.empSched;const tr=S.emp.traits.slice(),md=S.emp.mood;S.emp.traits=[];S.emp.mood=1;const out={};
  try{const z=j95z();const wk0=z.empWk,ln=z.emp&&z.emp.lean;if(z.empWk)z.empWk.busy=0;if(z.emp)z.emp.lean=null;
   const fav=liveRivals(true).slice().sort((a,b)=>(b.sung||0)-(a.sung||0))[0];const favV=c=>fav&&j95likely(fav,c)==="vuon"?E.fav:1;
   out.same=[0,1,2,3].every(c=>{const W=j95empW(c);return Math.abs(W.thu-E.w.thu[c])<1e-9&&Math.abs(W.vuon-E.w.vuon[c]*j95seaV(c)*favV(c))<1e-9&&(E.w.dtd[c]>0?W.dtd===E.w.dtd[c]:W.dtd==null)});
   const t1=E.w.thu[1];E.w.thu[1]=999;out.edit=j95empW(1).thu===999;E.w.thu[1]=t1;
   S.emp.traits=["chamchinh"];out.trait=Math.abs(j95empW(2).thu-E.w.thu[2]*E.trait.chamchinh[1])<1e-9;S.emp.traits=[];
   S.emp.mood=0;out.calm=Math.abs(j95empW(2).vuon-E.w.vuon[2]*j95seaV(2)*favV(2)*E.moodCalm)<1e-9;
   if(z.empWk)z.empWk.busy=wk0&&wk0.busy;if(z.emp)z.emp.lean=ln}finally{S.emp.traits=tr;S.emp.mood=md}return out});
 ok(a.same,'a weights = BAL.empSched.w (× season × favourite only, calm-free)',a);ok(a.edit,'a edit BAL.empSched.w → j95empW moves');ok(a.trait,'a Chăm chính × BAL.empSched.trait');ok(a.calm,'a calm × BAL.empSched.moodCalm');
 /* b */
 const bb=await p.evaluate(()=>{const E=BAL.empSched;const out={sh:{},bad:[],tn:{}};for(const c of [0,1,2,3]){const W=j95empW(c);const T=Object.values(W).reduce((s,x)=>s+Math.max(0,x),0);const C={};const N=4000;
   for(let i=0;i<N;i++){const k=j95pw(Object.entries(W));C[k]=(C[k]||0)+1;if(!E.pub.includes(k))out.bad.push(k)}
   out.sh[c]=Object.keys(W).map(k=>[k,+(W[k]/T).toFixed(3),+((C[k]||0)/N).toFixed(3)]);out.tn[c]=W.tn||0}
  const d0=S.thDead;S.thDead=true;out.tnDead=[0,1,2,3].map(c=>j95empW(c).tn||0);S.thDead=d0;return out});
 const maxDev=Math.max(...Object.values(bb.sh).flat().map(r=>Math.abs(r[1]-r[2])));
 ok(maxDev<.03&&!bb.bad.length,'b place shares match weights (max dev <0.03), all ∈ pub',{maxDev:+maxDev.toFixed(3),sh:bb.sh});
 ok(bb.tn[0]>0&&!bb.tn[1]&&!bb.tn[2]&&!bb.tn[3],'b Đức Thọ cung only at sáng',bb.tn);ok(bb.tnDead.every(x=>!x),'b no Đức Thọ cung when Thái hậu is gone');
 /* c: plan every buổi of a few days (the real planner, agent day on) */
 const cc=await p.evaluate(()=>{const out={rows:0,court:0,courtBad:0,pl:{},odd:[]};const b0=S.buoi;const n=BAL.led&&BAL.led.court||0;
  for(let d=0;d<20;d++){S.j95seed=1000+d*7919;for(let bi=0;bi<j95nB();bi++){S.buoi=bi;try{S.roster=null}catch(e){}const R=j95plan();const P=R.P.emp;if(!P)continue;const c=j95c(bi);
    for(let i=0;i<4;i++){out.rows++;const k=P[i][0];out.pl[k]=(out.pl[k]||0)+1;if(!(BAL.empSched.pub.includes(k)||k==="home"||k==="kn"||/^r\d/.test(k)||k===J95OUT_||k==null))out.odd.push(k)}
    if(c===0&&!(typeof worldWin==="function"&&worldWin("away")))for(let i=0;i<n;i++){out.court++;if(P[i][0]!=="thu")out.courtBad++}}
   S.tuan=(S.tuan||0)+1}
  S.buoi=b0;S.roster=null;try{j95plan()}catch(e){}return out});
 ok(cc.rows>0&&!cc.odd.length&&cc.pl.tn>0,'c planned rows: every place pub / a palace / away',cc);ok(cc.court>0&&!cc.courtBad,'c morning court khắc = Cần Chính điện',{court:cc.court,bad:cc.courtBad});
 /* d: the card */
 const dd=await p.evaluate(()=>{S.buoi=0;S.roster=null;j95plan();try{placeWhere()}catch(e){}const R=empDayRows();const R2=empDayRows();const h=empDayHTML();
  const lines=(h.match(/<h5>Lịch ngài hôm nay<\/h5>|Lịch ngài hôm nay/g)||[]).length;const nm=k=>accName(k);
  const now=R.find(r=>r.by==="now");const nowOk=!now||now.pl===nm(S.where.emp);
  const mat=R.filter(r=>r.by==="mat");const matOk=mat.every(r=>{let s=agDaySlot("emp",r.b);if(!s){const P=j95empBaseRow(agBase(AGD0.emp,[j95c(r.b)],r.b),j95c(r.b));s={pl:P[0]}}return s&&r.pl===nm(s.pl)});
  const unk=R.filter(r=>!r.by);const unkOk=unk.every(r=>!r.pl);
  /* force the eye: eye huge → every later day buổi is known; eye 0 → unknown */
  const e0=BAL.empSched.eye;S.empKn=null;BAL.empSched.eye=99;const RA=empDayRows();S.empKn=null;BAL.empSched.eye=0;const RZ=empDayRows();BAL.empSched.eye=e0;S.empKn=null;
  return{n:R.length,nB:j95nB(),b0:S.buoi||0,lines,nowOk,matOk,unkOk,same:JSON.stringify(R)===JSON.stringify(R2),R,allMat:RA.filter(r=>r.by==="mat").length,allLe:RA.filter(r=>r.by==="le").length,zMat:RZ.filter(r=>r.by==="mat").length,zUnk:RZ.filter(r=>!r.by).length,agd:typeof agDOn==="function"&&agDOn()}});
 ok(dd.n===dd.nB-dd.b0&&dd.lines>=1,'d «Lịch ngài hôm nay» block (Thói quen tab): one line per buổi from now',{n:dd.n,nB:dd.nB});
 ok(dd.nowOk&&dd.matOk&&dd.unkOk,'d «bây giờ» = his real place · «tai mắt báo» = his plan · «chưa rõ» names no place',dd.R);
 ok(dd.same,'d second read = same answers (S.empKn, no flicker)');ok(!dd.agd||dd.allMat>0,'d eye high → later buổi known by tai mắt',{allMat:dd.allMat,agd:dd.agd});ok(dd.zMat===0,'d eye 0 → none known by tai mắt',{zUnk:dd.zUnk});
 /* e */
 const ee=await p.evaluate(()=>{const v=liveRivals(true).find(x=>!x.out&&!x.confined);if(!v)return{none:1};const r=[0,1,2,3].map(c=>j95empSeek(v,c));
  const good=r.every((k,c)=>k==null||((k==="vuon"||k==="tn")&&j95empW(c)[k]>=BAL.empSched.seekMin));return{r,good}});
 ok(ee.none||ee.good,'e NPC seek → vuon / tn by weight ≥ seekMin',ee);
 /* f */
 const ff=await p.evaluate(()=>{const W=S.where=S.where||{};const o=W.emp;const out={};const RP=S.roster&&S.roster.P&&S.roster.P.emp,o2=RP&&RP.map(r=>r.slice());for(const k of ["vuon","tn","thu"]){W.emp=k;if(RP)RP.forEach(r=>r[0]=k);out[k]=[seenAt(k).some(f=>f.rk==="emp"),countAt(k)>(k==="tn"&&!S.thDead?1:0)]}
  const s0=S.sung;W.emp="dtd";S.sung=0;out.dtdLow=seenAt("dtd").some(f=>f.rk==="emp");S.sung=99;out.dtdHi=seenAt("dtd").some(f=>f.rk==="emp");S.sung=s0;W.emp=o;if(RP)o2.forEach((r,i)=>RP[i]=r);return out});
 ok(ff.vuon[0]&&ff.tn[0]&&ff.thu[0]&&ff.vuon[1]&&ff.tn[1]&&ff.thu[1],'f map face + count wherever he is (vuon/tn/thu)',ff);ok(!ff.dtdLow&&ff.dtdHi,'f Dưỡng Hòa điện keeps its Sủng gate');
 /* g */
 const gg=await p.evaluate(()=>({tn:empMovesAt("tn"),court:empMovesAt("thu","court"),vuon:empMovesAt("vuon")}));
 ok(gg.tn.hien&&gg.tn.xin&&!gg.tn.hau&&!gg.tn.dl,'g Đức Thọ cung: no Hiến nghệ / Xin ân điển (reason), Hầu chuyện / Dâng lễ ok',gg.tn);
 ok(Object.values(gg.court).every(x=>x),'g court closes every move');ok(Object.values(gg.vuon).every(x=>!x),'g garden: every move fits');
 /* h: stills of his card (Hậu cung › Chí tôn), then an old save without S.empKn */
 for(const [w,h,nm] of [[755,1000,'fold'],[1180,820,'ipad']]){await p.setViewportSize({width:w,height:h});
  await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}tab="court";render()});await p.waitForTimeout(600);
  const vis=await p.evaluate(()=>{const t=[...document.querySelectorAll('#panel .pct')].find(e=>/Thói quen/.test(e.textContent||''));if(t&&!t.hidden)t.click();const g=document.querySelector('#panel .khabemp');return !!g&&g.getBoundingClientRect().height>0&&g.querySelectorAll('.kr, tr, .krow, [class*=row]').length>=0});
  await p.waitForTimeout(300);await p.screenshot({path:`${OUT}/empday-card-${nm}.png`});ok(vis,`h «Thói quen» tab shows his day on ${nm} ${w}x${h}`)}
 const hh=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(S));delete s.empKn;try{S=s;window.S=s}catch(e){}let h="";try{h=empDayHTML()}catch(e){return{err:e.message}}return{ok:/Lịch ngài hôm nay/.test(h)}});
 ok(hh.ok,'h old save (no S.empKn) builds the card',hh);
 ok(!errs.length,'h 0 page errors',errs.slice(0,5));const J=await p.evaluate(()=>J95.errs.filter(e=>/dayrows/.test(e)));ok(!J.length,'h no empDayRows error',J);
 await b.close();const f=res.filter(x=>!x).length;console.log(`${res.length-f}/${res.length} ok`);process.exit(f?1:0)})();
