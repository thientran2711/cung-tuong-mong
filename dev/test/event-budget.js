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

 const E=async f=>{const r=await p.evaluate(f);for(const x of r||[])R.push(x)};
 /* paint gate: driven through evcGate (the jevc gate itself, the same function showModal calls), so the checks do not depend on the other showModal
    wrappers in front of it (life-start toast / verdict holds of this test page — the open harness issue of the first worker) */
 await E(()=>{const R=[];const ok=(c,m)=>R.push([!!c,m]);S.evcCtD=null;S.evc=null;EVCW.length=0;Q.length=0;const d0=wk();
  const c1={t:"Hội Phượng · Thi bắn cung",ctk:"phoenix",must:1,opts:[{n:"Vào thi",fx:{}},{n:"Bỏ thi",fx:{}}],who:pEmp()};
  const c2={t:"Thi tài ngày Thất tịch · Lời mời",pid:"j71x",pp:{kk:"tai"},must:1,opts:[{n:"Ghi tên",fx:{}},{n:"Không dự",fx:{}}],who:pEmp()};
  Q.push(c1);evcGate();ok(Q[0]===c1,"first contest card of the day passes the gate");evcSeen(c1);
  ok(evcZ().ct==="f:phoenix"&&S.evcCtD&&S.evcCtD.w===d0&&S.evcCtD.k==="f:phoenix","the contest day is marked (z.ct + S.evcCtD {w,k})");
  Q.length=0;Q.push(c2);evcGate();ok(!Q.includes(c2)&&EVCW.some(w=>w.m===c2&&w.k==="ct"),"a second contest card (another contest's invitation) the same day waits in EVCW");
  const t0=[S.turn,S.tuan];S.turn+=Math.ceil((BAL.evc.wait+2)/3)+1;S.evc=null;Q.length=0;S.mg=null;evcRelease();
  ok(Q.includes(c2),`after more than wait ${BAL.evc.wait} days the held contest card still comes (never dropped)`);
  S.turn=t0[0];S.tuan=t0[1];Q.length=0;EVCW.length=0;S.evcCtD=null;S.evc=null;
  const n0=JSON.stringify(S.logs||[]).length;const i1={t:"Đồ thất lạc",h:"<p>Nội vụ phủ tìm thấy một chiếc khăn rơi ở hành lang.</p>",__evcW:1};Q.push(i1);evcGate();
  ok(!Q.includes(i1)&&JSON.stringify(S.logs||[]).includes("Đồ thất lạc"),"plain world info card (no choice, no Được/Mất) → Sổ ghi line, no frame");
  for(const [t,c] of [["a world card WITH a gain row stays a frame",{t:"Thánh thượng ban thưởng",h:'<p>Được ban: <span class="g">Sủng +2</span></p>',__evcW:1}],
    ["a must card stays a frame",{t:"Thánh chỉ",h:"<p>x</p>",must:1,__evcW:1}],["her own act's card stays a frame",{t:"Ngươi dạo vườn",h:"<p>x</p>",__evcW:0}]]){Q.length=0;Q.push(c);evcGate();ok(Q[0]===c,t)}
  /* news digests + notices (MAIN 211 ruling 30/11): no choice, no Được / Mất row → one Sổ ghi line; a red line / Được row / must / choice keeps the frame */
  const lg=()=>JSON.stringify(S.logs||[]);
  const nw={t:"Tin trong cung buổi này",kind:"news",h:'<p class="past">Tháng tư</p><p>Đêm qua thẻ bài của A được lật. B gặp Họa Nhi (cung ngươi) giữa đường; nàng về khóc với ngươi (thiện cảm +3).</p>',__evcW:1};
  Q.length=0;Q.push(nw);evcGate();ok(!Q.includes(nw)&&/Tin trong cung buổi này<\/b>: Đêm qua thẻ bài/.test(lg())&&lg().includes("thiện cảm +3"),"news digest (no choice, no Được/Mất row) → one Sổ ghi line, its numbers kept word for word");
  const nt={t:"Thỉnh bình an mạch",kind:"notice",h:'<p class="past">Tháng năm</p><p>Lời thái y: <b class="g">Khỏe mạnh</b> · khí huyết dồi dào.</p>',__evcW:1};
  log("Thỉnh bình an mạch: Khỏe mạnh.");const nL=(S.logs||[]).length;Q.length=0;Q.push(nt);evcGate();
  ok(!Q.includes(nt)&&(S.logs||[]).length===nL&&/Thỉnh bình an mạch<\/b>: Lời thái y: Khỏe mạnh/.test(S.logs[0]),"plain notice → Sổ ghi; the physician's own short line is replaced by the full one (one line, not two)");
  /* never the same news twice (E2-FEST-BUDGET): the world already logged the digest's sentences as plain lines → they fold into the one titled line */
  log("Ngày cũ, dòng khác.");log("Trong cung truyền tai nhau: Thường tại C đang tình tứ, vì được Hoàng thượng lật thẻ.");log("Sứ đoàn đã lên đường về nước, mang theo quốc thư đáp lễ.");log("Ngươi đọc sách.");
  const dL=(S.logs||[]).length;const nw2={t:"Tin trong cung buổi này",kind:"news",h:'<p class="past">Tháng tư</p><p>Trong cung truyền tai nhau: Thường tại C đang tình tứ, vì được Hoàng thượng lật thẻ.</p>',__evcW:1};
  Q.length=0;Q.push(nw2);evcGate();const cnt=(S.logs||[]).filter(x=>x.includes("Thường tại C đang tình tứ")).length;
  ok(!Q.includes(nw2)&&cnt===1&&(S.logs||[]).length===dL&&(S.logs||[]).some(x=>/data-evs="1">Tin trong cung buổi này<\/b>: Trong cung truyền tai nhau: Thường tại C/.test(x))&&(S.logs||[]).some(x=>x.includes("Ngươi đọc sách")),"news digest whose sentence the world already logged → ONE titled line in its place (not the same news twice), other lines kept ("+cnt+")");
  const nw3={t:"Tin trong cung buổi này",kind:"news",h:'<p class="past">Tháng tư</p><p>Một vị Phi sai người sang ghé chơi cung ta, mang theo hộp trà.</p>',__evcW:1};
  Q.length=0;Q.push(nw3);evcGate();ok((S.logs||[]).some(x=>x.includes("Thường tại C đang tình tứ"))&&(S.logs||[]).some(x=>x.includes("mang theo hộp trà")),"a second news digest in the same tuần is its own line: the first digest's line is kept, never overwritten");
  Q.length=0;Q.push(Object.assign({},nw3));const sL=(S.logs||[]).length;evcGate();ok((S.logs||[]).length===sL&&(S.logs||[]).filter(x=>x.includes("mang theo hộp trà")).length===1,"the very same digest again → nothing written (not the same news twice)");
  { const n0=(S.logs||[]).length;log("Một vị Phi sai người sang ghé chơi cung ta, mang theo hộp trà.");ok((S.logs||[]).length===n0,"the world's plain line logged AFTER our titled line of the same tuần is not written again");
    log("Ngươi tự tay pha một ấm trà mới.");ok((S.logs||[]).length===n0+1,"any other plain line is written as before"); }
  log("Đêm qua Hoàng thượng được mời sang cung <b>một vị Quý nhân</b>.");const qL=(S.logs||[]).length;Q.length=0;Q.push({t:"Tin trong cung buổi này",kind:"news",h:'<p>Đêm qua Hoàng thượng được mời sang cung <span class="pn">một vị Quý nhân</span> .</p>',__evcW:1});evcGate();
  ok((S.logs||[]).length===qL&&(S.logs||[]).filter(x=>/mời sang cung/.test(x)).length===1,"the same sentence in other markup (card vs log line: «Quý nhân .» / «Quý nhân.») still folds into one line");
  { Q.length=0;Q.push({t:"Tin trong cung buổi này",kind:"news",h:'<p>Đêm qua thẻ bài của D được lật.</p>',__evcW:1});evcGate();const n1=(S.logs||[]).length;
    log("Đêm qua thẻ bài của D được lật. E sai người sang ghé chơi cung ngươi.");
    ok((S.logs||[]).length===n1&&(S.logs||[]).filter(x=>x.includes("thẻ bài của D")).length===1&&(S.logs||[]).some(x=>/data-evs="1">Tin trong cung buổi này<\/b>: Đêm qua thẻ bài của D được lật\. E sai/.test(x)),"the world's later FULLER line of the same news → our one titled line takes the fuller text (one line)"); }
  const pc={t:"Sứ đoàn vào triều",h:'<p>Sứ đoàn đã lên đường về nước, mang theo quốc thư đáp lễ.</p>',__evcW:1};const pL=(S.logs||[]).length;Q.length=0;Q.push(pc);evcGate();
  ok(!Q.includes(pc)&&(S.logs||[]).filter(x=>x.includes("Sứ đoàn đã lên đường")).length===1&&(S.logs||[]).length===pL,"plain world card already logged by the world → one titled line, not two");
  for(const [t,c] of [["a news digest with a red line (a harm of hers) stays a frame",{t:"Tin trong cung buổi này",kind:"news",h:'<p><span class="r">X nắm thêm chứng cứ về ngươi.</span></p>',__evcW:1}],
    ["a notice with a stat change of hers (+N) stays a frame",{t:"Mèo ốm",kind:"notice",h:"<p>Ngươi chăm mèo: Sức −5.</p>",__evcW:1}],
    ["a notice with a Được row stays a frame",{t:"Thái hậu ban thưởng",kind:"notice",h:"<p>Được Yến sào</p>",__evcW:1}],
    ["a news card with a choice stays a frame",{t:"Tin đồn",kind:"news",h:"<p>x</p>",opts:[{n:"Nghe"}],__evcW:1}],
    ["a must news card stays a frame",{t:"Quốc tang",kind:"news",h:"<p>x</p>",must:1,__evcW:1}],
    ["the monthly summary kit panel (owner OD 26/11) stays a frame",{t:"Tin trong cung · tổng kết tháng",kind:"news",h:"",kit:{facts:["a"]},__evcW:1}]]){Q.length=0;Q.push(c);evcGate();ok(Q[0]===c,t)}
  ok(BAL.evc.sogNews===1,"BAL.evc.sogNews (one core)");
  {const s0=S.logSeq||0;log("Ngươi dạo vườn: ngắm hoa");evcSogLine({t:"Tin trong cung buổi này",h:"<p>Trời đổ mưa.</p>"});logChoice({t:"Dạo vườn"},{n:"Ngắm hoa"},null,s0);
   const L=S.logs.slice(0,3).join("|");ok(/Tin trong cung buổi này<\/b>: Trời đổ mưa/.test(S.logs[0])&&/Dạo vườn/.test(S.logs[1])&&!/Dạo vườn.*Trời đổ mưa/.test(S.logs[1]),"a Sổ ghi line written during her choice stays its own line (not folded into the choice line) "+L.slice(0,160))}
  Q.length=0;return R});
 /* the contest calendar (OD 30/11 ~02:05Z / ~02:10Z) */
 await E(()=>{const R=[];const ok=(c,m)=>R.push([!!c,m]);const B=BAL.evc;
  ok(JSON.stringify(B.ctFest)==='["newyear","phoenix","thattich","trungthu"]'&&B.ct.gap>=2,`contests only at BAL.evc.ctFest ${JSON.stringify(B.ctFest)}, ct.gap ${B.ct.gap} ≥ 2`);
  ok(FEST.phoenix.t.length===1,"Hội Phượng is ONE tuần (FEST.phoenix.t "+JSON.stringify(FEST.phoenix.t)+")");
  ok(!evcCtFestOn("doanngo")&&!evcCtFestOn("giaothua")&&evcCtFestOn("trungthu"),"evcCtFestOn: the hook FEST-FAVOR reads (complement = favour-night festivals)");
  const j=j7s();const nC=k=>{let c=0,n=0;for(let i=0;i<30;i++){j.vu["f:"+k]=[];const vi=fvPick(k);if(vi==null)continue;n++;if(FV7[k][vi][0]==="C")c++}return[c,n]};
  for(const k of Object.keys(FV7).filter(k=>!B.ctFest.includes(k))){const [c,n]=nC(k);ok(n>0&&c===0,`«${k}» (not a contest festival): ${c}/${n} contest variants drawn (must be 0; it still has its festival card)`)}
  {const [c,n]=nC("trungthu");ok(c===n&&n>0,`«trungthu» (contest festival) draws its contest every year (${c}/${n})`)}
  ok(evcCtFx("newyear")==="sac"&&evcCtFx("thattich")==="tai"&&!evcCtFx("trungthu")&&!evcCtFx("phoenix"),"Tết / Thất tịch: the feast (FX7) is the contest of the day");
  try{const nt=nextT7,fa=festAt7;let r1,P;nextT7=()=>({m:1,t:0,y:S.year+3});festAt7=()=>Object.assign({k:"newyear"},FEST.newyear);try{if(j.plans)delete j.plans.newyear;r1=fPlan7();P=j.plans&&j.plans.newyear}finally{nextT7=nt;festAt7=fa}
   ok(r1==null&&P&&!P.pp,"Tết: no second j71 invitation / plan (one sign-up card: the feast j71x)");if(j.plans)delete j.plans.newyear}catch(e){ok(false,"newyear plan threw "+e.message)}
  {const fa=(m,t)=>{try{return festAt7(m,t)}catch(e){return null}};const tT=evcInvT(12),tS=evcInvT(6);
   ok(!fa(12,tT)&&!fa(6,tS)&&tS===1,`feast sign-up cards come on a tuần with no festival (Tết: tháng chạp tuần ${tT}, not Lạp bát / Giao thừa; Thất tịch: tháng sáu tuần ${tS}, not Hội Phượng)`);
   const sm=S.month,st=S.tuan,j=j7s();const fx0=j.fxi;j.fxi={};S.month=6;S.tuan=0;const a=fxInvite7();S.tuan=tS;const b=fxInvite7();const c=fxInvite7();S.month=sm;S.tuan=st;j.fxi=fx0;
   const bad=BAL.evc.ctFest.filter(k=>!evcCtFx(k)).filter(k=>{const f=FEST[k];let m=f.m,t=f.t[0]-1;if(t<0){t=2;m=m===1?12:m-1}return !!fa(m,t)});
   ok(!bad.length,"festival-contest invitations (j71i, the tuần before Hội Phượng / Trung thu) never land on another festival's day "+bad.join(","));
   {const f=FEST.vulan||FEST.trungcuu;const ft=festToday;festToday=()=>Object.assign({k:FEST.vulan?"vulan":"trungcuu"},f);const t=`${fShort7(FEST.vulan?"vulan":"trungcuu")} · Trai yến`;
    let e1,e2,e3;try{e1=sp13Movable({t,must:1});e3=sp13Movable({t:"x",rk:"ffav"});e2=sp13Movable({t:"Lời nhận xét",h:"<p>x</p>"})}finally{festToday=ft}
    ok(e1===false&&e3===false&&e2!==false,"the festival's own card (FEST-FAVOR favour card) is never moved by jspread; other cards still are "+[e1,e3,e2])}
   ok(!a&&b&&b.pid==="j71x"&&b.must&&!c,"Thất tịch sign-up: none on Hội Phượng day, one on the next free tuần, once a year")}
  ok(fDay7("thattich")==null,"Thất tịch day: no second j71 card (the feast contest is the card)");
  /* gap: another contest's last day, and the calendar contest days */
  const L0=B.ctFest;B.ctFest=[];S.evcCtD={w:wk(),k:"f:phoenix"};ok(evcCtNear(wk()+1,"seat")&&!evcCtNear(wk()+B.ct.gap,"seat")&&!evcCtNear(wk()+1,"f:phoenix"),`a Tranh ghế round waits inside ct.gap ${B.ct.gap} of another contest's day (not of its own rounds)`);B.ctFest=L0;S.evcCtD=null;
  const cur=(S.month-1)*3+S.tuan,tt=(FEST.trungthu.m-1)*3+FEST.trungthu.t[0],dd=((tt-cur)%36+36)%36;ok(evcCtNear(wk()+dd,"seat")&&evcCtNear(wk()+dd+1,"seat"),"a Tranh ghế round on / next to Trung thu waits (calendar contest day)");
  return R});
 /* Tranh ghế «giữa các vòng» merged into the round card */
 await E(()=>{const R=[];const ok=(c,m)=>R.push([!!c,m]);const c0=S.contest;try{Q.length=0;S.contest={r:4,c:["me"],sc:{me:[5]},pr:{},dq:[],round:1,t0:wk(),len:1,cut:{}};
   const r1={t:"Vòng 1: Tài nghệ",rk:"j34R1",must:1,opts:[{n:"Đàn",fx:{}}]},o={t:"Tin khác",h:"<p>x</p>"};Q.push(r1,o);myBetween();const i=Q.findIndex(x=>x&&x.rk==="j34Between");
   ok(i===1&&Q[i].evcCont&&/^Vòng 1: Tài nghệ · rồi$/.test(Q[i].t)&&evcCtKey(Q[i])===evcCtKey(r1),`«giữa các vòng» = the second step of the round card (right after it, same title, one contest key) q=${Q.map(m=>m.t).join(" | ")}`)}
  catch(e){ok(false,"between merge threw "+e.message)}finally{S.contest=c0;Q.length=0}return R});
 let f=0;for(const [g,m] of R){console.log((g?'ok   ':'FAIL ')+m);if(!g)f++}
 if(errs.length){console.log('FAIL page errors: '+errs.slice(0,3).join(' | '));f++}
 console.log(f?`FAIL ${f}`:'PASS');await b.close();process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(1)});
