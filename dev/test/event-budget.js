/* event-budget (owner OD 30/11 ~01:28Z «sự kiện thi thố có khi 1 ngày 2 3 cái liên tục»; MAIN 210 rules (1)–(3)): unit checks of the extended D2 cap
   (jevc EVENT-BUDGET section, BAL.evc.ct / day / keep / sog) on the built page.
   usage: node dev/test/event-budget.js <index.html> → ok / FAIL lines, last line PASS / FAIL n; exit 1 on FAIL */
const {chromium}=require('playwright');const path=require('path');
const [,,PAGE]=process.argv;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(300000);await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+path.resolve(PAGE),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<60;i++){start();if(!(typeof isSrv==='function'&&isSrv())&&S.ps)break}Q.length=0});
 const R=await p.evaluate(()=>{const R=[];const ok=(c,m)=>R.push([!!c,m]);const B=BAL.evc;
  ok(B&&B.ct&&B.ct.gap>1&&B.q.ct===1&&B.sog&&B.day&&typeof evcIsCt==="function"&&typeof evcCtNear==="function","BAL.evc.ct / q.ct / day / sog + jevc EVENT-BUDGET loaded");
  /* kinds */
  ok(evcKind({t:"Tết Đoan ngọ · Lời mời: Thi hát",pid:"j71i",pp:{k:"doanngo"},must:1})==="ct","festival-contest invitation j71i → ct (was fest: never refused)");
  ok(evcKind({t:"Yến tiệc đầu xuân · Lời mời",pid:"j71x",pp:{kk:"sac"},must:1})==="ct","feast sign-up j71x → ct");
  ok(["j71Day","j71Fest","j34R1","j34R2","j34Between"].every(rk=>evcKind({t:"x",rk,must:1,opts:[{n:"a"}]})==="ct"),"contest day / feast / Tranh ghế round + between cards → ct");
  ok(evcKind({t:"Tết Đoan ngọ · Hội thi Hát: kết quả",must:1})!=="ct","a contest RESULT is not a new contest");
  ok(evcCtKey({t:"Vòng 1: Tài nghệ",rk:"j34R1"})===evcCtKey({t:"Tranh ghế: giữa các vòng",rk:"j34Between"}),"a Tranh ghế round and its «giữa các vòng» = ONE contest that day");
  ok(evcKind({t:"Kính sự phòng",opts:[{n:"a"}],__evcW:1})==null,"day-flow card (night card) is never kind day");
  ok(evcKind({t:"Việc của kẻ hầu",opts:[{n:"a"}],__evcW:1})==="day","a bypassing optional world choice card → day (same daily total)");
  ok(evcKind({t:"Việc của kẻ hầu",opts:[{n:"a"}],__evcW:0})==null,"the same card from her own act → not counted");
  S.evcCtD=null;S.evcCtP=null;
  return R});

 const W=()=>p.waitForTimeout(700);const E=async f=>{const r=await p.evaluate(f);for(const x of r||[])R.push(x)};
 /* TEST SETUP ONLY: the life-start result card (jverdict #rtoast «Tiếp ▸») holds every new card until it is seen — take it down as a tap would */
 await p.evaluate(()=>{const t=document.getElementById("rtoast");if(t){t.hidden=true;t.className="";t.style.display="none"}});await p.waitForTimeout(300);
 await p.evaluate(()=>{S.evcCtD=null;S.evcCtP=null;S.evc=null;EVCW.length=0;Q.length=0;$("modal").hidden=true;window.__d0=wk();
  window.__c1={t:"Tết Đoan ngọ · Thi hát",ctk:"doanngo",must:1,opts:[{n:"Vào thi",fx:{}},{n:"Bỏ thi",fx:{}}],who:pEmp()};
  window.__c2={t:"Hội Phượng · Lời mời: Thi thêu",pid:"j71i",pp:{k:"phoenix"},must:1,opts:[{n:"Ghi tên",fx:{}},{n:"Không dự",fx:{}}],who:pEmp()};Q.push(__c1);showModal()});await W();
 await E(()=>[[Q[0]===__c1&&evcZ().ct,"first contest of the day is shown (z.ct = its key) "+JSON.stringify(S.evc)],[S.evcCtD===__d0,"the contest day is remembered (S.evcCtD)"]]);
 await p.evaluate(()=>{Q.shift();$("modal").hidden=true;Q.push(__c2);showModal()});await W();
 await E(()=>[[!Q.includes(__c2)&&EVCW.some(w=>w.m===__c2&&w.k==="ct"),"a second contest the same day waits in EVCW (not shown)"]]);
 await p.evaluate(()=>{window.__t0=[S.turn,S.tuan];S.tuan=0;S.turn+=Math.ceil((BAL.evc.wait+2)/3)+1;Q.length=0;$("modal").hidden=true;S.mg=null;evcRelease()});await W();
 await E(()=>{const r=[[Q.includes(__c2)||EVCW.length===0&&JSON.stringify(Q).length>=0&&Q.indexOf(__c2)>=0,`after ${wk()-__d0} days (wait ${BAL.evc.wait}) the held contest still comes (never dropped) q=${Q.map(m=>m.t)}`]];S.turn=__t0[0];S.tuan=__t0[1];Q.length=0;EVCW.length=0;S.evcCtD=null;$("modal").hidden=true;return r});
 await p.evaluate(()=>{window.__n0=JSON.stringify(S.logs||[]).length;window.__i1={t:"Áo trái mùa",h:"<p>Nội vụ phủ đưa áo mùa mới tới các cung.</p>",__evcW:1};Q.push(__i1);showModal()});await W();
 await E(()=>[[!Q.includes(__i1)&&JSON.stringify(S.logs).includes('Áo trái mùa'),"plain world info card → Sổ ghi line, no frame"]]);
 for(const [t,card,want] of [["a world card WITH a gain row stays a frame",'{t:"Thánh thượng ban thưởng",h:\'<p>Được ban: <span class="g">Sủng +2</span></p>\',__evcW:1}'],["a must card stays a frame",'{t:"Thánh chỉ",h:"<p>x</p>",must:1,__evcW:1}'],["her own act\'s card stays a frame",'{t:"Việc riêng",h:"<p>x</p>",__evcW:0}']]){
  await p.evaluate(`Q.length=0;$("modal").hidden=true;window.__ix=${card};Q.push(__ix);showModal()`);await W();await E(new Function(`return [[Q[0]===__ix,"${t}"]]`))}

 await E(()=>{const R=[];const ok=(c,m)=>R.push([!!c,m]);const B=BAL.evc;
  S.evcCtD=wk();ok(evcCtNear(wk()+1)&&!evcCtNear(wk()+B.ct.gap),`contest days ≥ ct.gap ${B.ct.gap} apart (near +1, free at +gap)`);
  try{const k=Object.keys(FV7).find(k=>FV7[k].some(v=>v[0]==="C")&&FV7[k].some(v=>v[0]!=="C"));const j=j7s(),nt=nextT7,fa=festAt7;
   const run=(near)=>{let n=0,c=0;nextT7=()=>({m:FEST[k].m,t:FEST[k].t[0],y:S.year+5});festAt7=()=>Object.assign({k},FEST[k]);
    try{for(let i=0;i<12;i++){S.evcCtP=null;S.evcCtD=near?wk():null;try{if(j.plans)delete j.plans[k];fPlan7()}catch(e){}const Pl=j.plans&&j.plans[k];if(Pl){n++;if(FV7[k][Pl.pp.vi][0]==="C")c++}}}finally{nextT7=nt;festAt7=fa}return[c,n]};
   const [c1,n1]=run(true),[c2,n2]=run(false);
   ok(n1>0&&c1===0,`festival «${k}» planned inside the gap 12× → ${c1}/${n1} contest variants (must be 0)`);
   ok(c2>0,`outside the gap the same festival still draws its contest (${c2}/${n2}) — no feature lost`)}catch(e){ok(false,"plan gate threw "+e.message)}
  S.evcCtD=null;S.evcCtP=null;return R});
 let f=0;for(const [g,m] of R){console.log((g?'ok   ':'FAIL ')+m);if(!g)f++}
 if(errs.length){console.log('FAIL page errors: '+errs.slice(0,3).join(' | '));f++}
 console.log(f?`FAIL ${f}`:'PASS');await b.close();process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(1)});
