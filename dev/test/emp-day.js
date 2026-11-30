/* N17 EMP-DAY robot — the Emperor's real day (BAL.empSched, jempday.js, j95 j95empW / j95planEmp / j95seekW, jagday emp base row).
   a  his place shares per buổi over N planned buổi match BAL.empSched.w × today's multipliers (j95empW); no place outside BAL.empSched.pub;
      Đức Thọ cung 0 while Thái hậu is dead; the morning-court khắc (BAL.led.court) are always Cần Chính điện, also with the agent day on
   b  every number is read from BAL: editing BAL.empSched.w / .trait / .sur / .seekMin moves the result
   c  «Lịch ngài hôm nay»: one line per buổi on BOTH Emperor cards (Chí tôn tab empCard + modal empCardHTML); the «bây giờ» line names
      his real place; a «chưa rõ» line names no place; a «tai mắt báo» line is true to the drawn day; lines do not flicker between renders
   d  an NPC seeking him goes to vuon / tn by his weight (j95seekW), never below BAL.empSched.seekMin
   e  0 page errors over played buổi; an old save without S.empKn renders; the map counts / draws him at tn when he is there
   f  shots of the card: Fold 755x1000 + iPad 1180x820 (OUT dir, never in git)
   usage: node dev/test/emp-day.js <dev/index.html> [OUT dir] → exit 1 on any FAIL or page error */
const {chromium}=require('./lib/dlgs-off').pw('off');const [,,URL0,OUT]=process.argv;const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+require('path').resolve(URL0);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const boot=async(p)=>{await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>{localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;window.__bot=1;quiet=false;Q.length=0;try{deal()}catch(e){}render()})};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await boot(p);
 /* a + b: shares */
 const A=await p.evaluate(()=>{const out={};const N=3000;J95.cal=false;const sur=J95.SUR;J95.SUR=0;const tdo=S.thDead;
  const share=c=>{const n={};for(let i=0;i<N;i++){const P=AGD0.emp(c);const k=P[P.length-1][0];n[k]=(n[k]||0)+1}for(const k in n)n[k]=+(n[k]/N).toFixed(3);return n};
  const exp=c=>{const W=j95empW(c);let t=0;for(const k in W)t+=Math.max(0,W[k]);const e={};for(const k in W)if(W[k]>0)e[k]=+(W[k]/t).toFixed(3);return e};
  out.sh=[0,1,2,3].map(share);out.ex=[0,1,2,3].map(exp);
  out.pubOK=out.sh.every(s=>Object.keys(s).every(k=>BAL.empSched.pub.includes(k)));
  S.thDead=1;out.tnDead=[0,1,2,3].map(c=>j95empW(c).tn);out.shDead=share(0);S.thDead=tdo;
  /* b: BAL edits move the result */
  const w0=JSON.stringify(BAL.empSched.w);BAL.empSched.w.tn=[500,0,0,0];out.tnBig=share(0).tn||0;BAL.empSched.w.thu=[0,0,0,0];out.thuZero=share(0).thu||0;BAL.empSched.w=JSON.parse(w0);
  const t0=BAL.empSched.busy;const z=j95z();const bw=z.empWk&&z.empWk.busy;z.empWk=z.empWk||{};z.empWk.busy=1;const a1=j95empW(1).thu;BAL.empSched.busy=4;const a2=j95empW(1).thu;BAL.empSched.busy=t0;z.empWk.busy=bw;out.busyMoves=a2>a1;
  /* surprise reads BAL.empSched.sur (J95.SUR only the agBase off-switch) */
  J95.SUR=sur;const s0=BAL.empSched.sur;BAL.empSched.sur=0;let sw0=0;for(let i=0;i<800;i++){const P=AGD0.emp(1);if(P.some(r=>r[0]!==P[0][0]))sw0++}
  BAL.empSched.sur=100;let sw1=0;for(let i=0;i<800;i++){const P=AGD0.emp(1);if(P.some(r=>r[0]!==P[0][0]))sw1++}BAL.empSched.sur=s0;out.sur=[sw0,sw1];
  /* the court khắc: base (j95) and outer (agent day) plans */
  const C=(BAL.led&&BAL.led.court)||0;let cbad=0;for(let i=0;i<500;i++){const P=AGD0.emp(0);for(let k=0;k<C;k++)if(P[k][0]!=="thu"||P[k][1]!=="court")cbad++}out.cbad=cbad;out.C=C;
  J95.cal=true;out.agOn=typeof agDOn==="function"&&agDOn();S.buoi=0;try{const D=agDz();D.d=-1}catch(e){}const P=j95planEmp(0);out.outer=P.map(r=>r[0]+":"+r[1]);
  const sl={};try{for(let i=0;i<40;i++){agDz().d=-1;agDayEnsure();const s=agDaySlot("emp",0);const k=s?s.pl+":"+s.a:"none";sl[k]=(sl[k]||0)+1}}catch(e){sl.err=String(e)}out.slot0=sl;
  return out});
 for(let c=0;c<4;c++){const s=A.sh[c],e=A.ex[c];const d=Object.keys(Object.assign({},s,e)).map(k=>Math.abs((s[k]||0)-(e[k]||0)));ok(Math.max(...d)<.04,`a share buổi ${c} matches BAL weights`,{s,e})}
 ok(A.pubOK,'a every planned place is in BAL.empSched.pub');
 ok(A.tnDead.every(x=>x===0)&&!(A.shDead.tn),'a Đức Thọ cung 0 while Thái hậu is dead',A.tnDead);
 ok(A.tnBig>.6&&A.thuZero===0,'b editing BAL.empSched.w moves his morning',[A.tnBig,A.thuZero]);
 ok(A.busyMoves,'b BAL.empSched.busy read');
 ok(A.sur[0]<80&&A.sur[1]>600,/* j95dice holds odds to BAL.odds (lowest band) */'b in-buổi change of mind = BAL.empSched.sur',A.sur);
 ok(A.C>0&&A.cbad===0,'a court khắc always Cần Chính điện (base plan)',[A.C,A.cbad]);
 ok(A.outer.slice(0,A.C).every(x=>x==="thu:court"),'a court khắc kept on the outer plan (agent day '+(A.agOn?'on':'off')+')',A.outer);
 ok(!A.agOn||(!A.slot0.err&&!A.slot0["thu:court"]),'a agent day: his morning slot = his main place, not the court row',A.slot0);
 /* c: card lines */
 const C=await p.evaluate(()=>{const out={};const grp=()=>empDayRows().map(r=>`${r.nm}: ${r.txt||"chưa rõ"} — ${r.how}`);
  const nB=j95nB();out.nB=nB;const tab=grp();out.tab=tab;out.html=(typeof empDayHTML==="function"?empDayHTML():"").split('class="kr"').length-1;
  const names=[...new Set(Object.keys(BAL.empSched.w).concat(liveRivals(true).map(v=>palaceOf(v))).map(k=>{try{return placeName(k)}catch(e){return k}}))];
  out.unkBad=empDayRows().filter(r=>!r.txt&&names.some(n=>n&&(r.how||"").includes(n))).length;
  const cur=S.buoi||0;out.nowOK=!!(tab[cur]&&tab[cur].includes(placeName(S.where.emp)));
  const again=grp();out.stable=JSON.stringify(again)===JSON.stringify(tab);
  /* tai mắt: max eyes → every middle buổi of the day is known, and true to his drawn slot */
  const e0=BAL.empSched.eye;BAL.empSched.eye=100;S.empKn=null;const L=grp();BAL.empSched.eye=e0;let eyeBad=0,eyeN=0;
  for(let i=cur+1;i<nB-1;i++){const s=empDaySlot(i);if(!s){eyeBad++;continue}eyeN++;if(!(L[i].includes(placeName(s.pl))&&/tai mắt báo/.test(L[i])))eyeBad++}out.eye=[eyeN,eyeBad];
  const D=agDz();const t1=D.P.emp&&D.P.emp[1];if(t1&&cur<1){const pl=t1.pl;S.buoi=1;agReplanB();out.kept=[pl,D.P.emp[1].pl,!!D.P.emp[1].told];S.buoi=cur}
  BAL.empSched.eye=0;S.empKn=null;const L0=grp();BAL.empSched.eye=e0;out.eye0=L0.slice(cur+1,nB-1).filter(l=>/tai mắt/.test(l)).length;
  delete S.empKn;try{empDayRows();out.old=true}catch(e){out.old=String(e)}
  return out});
 /* both Emperor cards: the block sits in the «Thói quen» tab of the person panel */
 const dom=async(open)=>{await p.evaluate(o=>{Q.length=0;try{closeModal()}catch(e){}if(o==="modal")showEmp();else{tab="court";render()}},open);await p.waitForTimeout(900);return p.evaluate(o=>{
   const pcs=[...document.querySelectorAll(o==="modal"?"#modal .pc":"#panel .pc")].filter(pc=>pc.querySelector(".khabemp"));const pc=pcs[pcs.length-1];if(!pc)return{n:0};const k=pc.querySelector(".khabemp");
   const btn=pc.querySelector('.kppt>.pct[data-kppv="hab"]');const tabs=pc.querySelectorAll('.kppt>.pct').length;
   /* kit person panel (Chí tôn tab): in the «Thói quen» view; a card without kit tabs (the modal): in its facts column */const inHab=tabs?!!(k.closest(".kppv")&&btn&&!btn.hidden&&[...pc.querySelectorAll(".kppv")].indexOf(k.closest(".kppv"))===[...pc.querySelectorAll(".kppt>.pct")].indexOf(btn)):!!k.closest(".pcr");
   const r={n:k.querySelectorAll(".kr").length,tabs,inHab,par:k.parentNode&&k.parentNode.className,btnHidden:btn?btn.hidden:null,buttons:k.querySelectorAll("button").length};try{if(o==="modal")closeModal()}catch(e){}Q.length=0;return r},open)};
 const DM=await dom("modal"),DT=await dom("tab");
 for(const [nm,d] of [["modal",DM],["Chí tôn tab",DT]])ok(d.n===C.nB&&d.inHab&&(!d.tabs||d.btnHidden===false)&&d.buttons===0,`c ${nm}: «Lịch ngài hôm nay» block in the «Thói quen» tab, one row per buổi, no button`,d);
 ok(C.tab.length===C.nB&&C.html===C.nB,'c one kitRows row per buổi',[C.tab.length,C.html,C.nB]);
 ok(C.nowOK,'c «bây giờ» line names his real place',C.tab);
 ok(C.unkBad===0,'c «chưa rõ» never names a place');
 ok(C.stable,'c lines do not flicker between renders');
 ok(!C.kept||C.kept[0]===C.kept[1],'c a reported buổi keeps the reported place',C.kept);
 ok(C.eye[0]>0&&C.eye[1]===0,'c «tai mắt báo» true to the drawn day (eye max)',C.eye);
 ok(C.eye0===0,'c eye 0 → no tai mắt line');
 ok(C.old===true,'e old save (no S.empKn) renders',C.old);
 /* d: NPC seek */
 const Dd=await p.evaluate(()=>{const out={};const v=liveRivals(true).find(x=>!x.queen&&!x.out)||liveRivals(true)[0];const w0=JSON.stringify(BAL.empSched.w);
  BAL.empSched.w.tn=[200,0,0,0];BAL.empSched.w.vuon=[0,0,300,0];out.s0=j95seekW(v,0);out.s2=j95seekW(v,2);out.s3=j95seekW(v,3);
  const m0=BAL.empSched.seekMin;BAL.empSched.seekMin=99999;out.place=j95itPlace(v,{k:"emp",why:"x"},0);BAL.empSched.seekMin=m0;out.place2=j95itPlace(v,{k:"emp",why:"x"},0);
  BAL.empSched.w=JSON.parse(w0);out.acc=[j95acc(v,"tn"),j95acc(v,"vuon")];return out});
 ok((Dd.s0[0]==="tn"||!Dd.acc[0])&&(Dd.s2[0]==="vuon"||!Dd.acc[1]),'d NPC seek goes to his likeliest public place by BAL weight',Dd);
 ok(Dd.place===null&&Dd.place2&&Dd.place2[1]==="seekemp",'d seekMin from BAL',[Dd.place,Dd.place2]);
 /* e: map at tn + play */
 const E=await p.evaluate(()=>{const out={};const W=S.where;const e0=W.emp;const R=S.roster,sv=R&&R.P.emp;const put=k=>{W.emp=k;if(R)R.P.emp=[0,1,2,3].map(()=>[k,"thinhth",null,""])};put("tn");const n0=countAt("tn");put("thu");const n1=countAt("tn");put("tn");out.cnt=[n0,n1];out.face=seenAt("tn").length>seenAt("thu").length-(W.emp==="thu"?1:0);W.emp=e0;if(R)R.P.emp=sv;
  let n=0;for(let i=0;i<16;i++){try{Q.length=0;nextBuoi();Q.length=0;n++;courtTabHTML();empCardHTML()}catch(e){out.err=String(e);break}}out.n=n;out.errs=J95.errs.filter(x=>/empday/.test(x));return out});
 ok(E.cnt[0]===E.cnt[1]+1,'e Dư đồ counts him at Đức Thọ cung',E.cnt);
 ok(!E.err&&E.n===16&&!E.errs.length,'e 16 buổi played, card each buổi, no empday error',E);
 /* f: shots */
 if(OUT){require('fs').mkdirSync(OUT,{recursive:true});for(const [w,h,nm] of [[755,1000,'fold'],[1180,820,'ipad']]){await p.setViewportSize({width:w,height:h});
   await p.addStyleTag({content:'#kboot,#kbootw,#kload,#klife,.kmov{display:none!important}'});await p.evaluate(()=>{document.querySelectorAll('#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove());Q.length=0;showEmp()});await p.waitForTimeout(600);
   const tb=p.locator('#modal .pct[data-kppv="hab"]').first();const tbn=await tb.count();if(tbn){await tb.click();await p.waitForTimeout(400)}
   const vis=await p.evaluate(()=>Math.max(0,...[...document.querySelectorAll('#modal .khabemp')].map(k=>[...k.querySelectorAll('.krl')].filter(e=>e.getBoundingClientRect().height>0).length)));ok(vis===4||vis===3,`f ${nm} the buổi lines are visible`,vis);
   await p.screenshot({path:`${OUT}/empday-${nm}.png`});const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);ok(!ov,`f ${nm} no horizontal overflow`);
   /* Hậu cung › Chí tôn (kit person panel): «Thói quen» tab open */
   await p.evaluate(()=>{Q.length=0;try{showModal()}catch(e){}const m=document.getElementById("modal");if(m)m.hidden=true;tab="court";render()});await p.waitForTimeout(900);const hb=p.locator('#panel .pct[data-kppv="hab"]').first();const hn=await hb.count();ok(hn>0,`f ${nm} Chí tôn «Thói quen» tab shown`);if(hn){await hb.click();await p.waitForTimeout(500)}
   const v2=await p.evaluate(()=>Math.max(0,...[...document.querySelectorAll('#panel .khabemp')].map(k=>[...k.querySelectorAll('.krl')].filter(e=>e.getBoundingClientRect().height>0).length)));ok(v2===4||v2===3,`f ${nm} Chí tôn tab: buổi rows visible`,v2);
   await p.screenshot({path:`${OUT}/empday-tab-${nm}.png`})}}
 ok(errs.length===0,'0 page errors',errs.slice(0,3));
 await b.close();const f=res.filter(x=>!x).length;console.log(`${res.length-f}/${res.length} ok`);process.exit(f?1:0)})();
