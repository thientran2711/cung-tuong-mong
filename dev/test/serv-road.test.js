/* review/serv-road (MAIN 210, owner 30/11 ~02:25Z): «Nâng đỡ» · «Xử trí» on her personal maid and every own servant; why she is suspected; NPC parity.
   usage: node dev/test/serv-road.test.js <dir with built index.html, e.g. dev>   (last line = summary; exit 1 on any FAIL) */
const {chromium}=require('playwright');const D=require('./lib/device');const ROOT=process.argv[2]||'dev';
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch();const ctx=await D.newDeviceContext(b,'ipadAir');
 await ctx.route(/ctm-img\.victoria-tntt\.workers\.dev/,r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 const g=await D.openDirect(p,srv.url);await p.waitForTimeout(3000);
 const R=await g.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
  for(let i=0;i<400;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}Q.length=0;try{document.getElementById('modal').hidden=true}catch(e){}
  const out=[];const ok=(c,m)=>out.push((c?"PASS ":"FAIL ")+m);const rnd=Math.random;const force=v=>{Math.random=()=>v};const unforce=()=>{Math.random=rnd};
  const home=()=>{S.place="home";S.visit={k:"home",people:homePeople(),talked:false,tk:{}};popIdx=null;Q.length=0;used=0};
  const P=k=>curPeople().find(x=>x.kind===k);
  /* run a member of a door through the real talk path (doorPick → talk(-1-j)) */
  const tap=(kind,re)=>{home();const p=P(kind);if(!p)return "none: no "+kind+" on stage";popIdx=curPeople().indexOf(p);const raw=doorRaw(p);const j=raw.findIndex(a=>a&&re.test(a.n));if(j<0)return "none";Q.length=0;S.visit.talked=false;S.visit.tk={};used=0;doorPick({i:popIdx,k:"x",kind:p.kind,rid:null,nm:p.name},j,raw[j].n);Q.length=0;return raw[j].n};
  let step='setup';try{
  S.bac=1000;S.danh=50;if(rkOf(S)<4)S.rank=4;/* a seat whose household cap (capOf) holds a staff maid and a eunuch: an over-cap servant is moved out on render */home();
  if(!(S.staff||[]).some(s=>s.role==="maid")){const n=mkServ("maid");n.loyal=80;S.staff.push(n);home()}
  if(!(S.staff||[]).some(s=>s.role==="eunuch")){const n=mkServ("eunuch");n.loyal=70;S.staff.push(n);home()}
  step='1';/* 1. doors on both cards, old rows gone */
  for(const k of ["maid","serv"]){const p=P(k);if(!p){ok(false,`${k}: not on the stage (${curPeople().map(x=>x.kind).join(",")}; staff ${S.staff.length}, isSrv ${isSrv()}, out ${S.out})`);continue}const A=talkOpts(p);const names=A.map(a=>a.n);
   ok(A.some(a=>a.door==="ndo")&&A.some(a=>a.door==="xtri"),`${k}: both doors «Nâng đỡ» «Xử trí» (${names.join(" | ")})`);
   ok(!names.some(n=>/^(Thưởng|Phạt|Tha lỗi$|Tiến cử$|Đổi người$|Đề bạt lên|Thưởng phạt$)/.test(n)),`${k}: no old Thưởng phạt / Tiến cử / Đổi người / Đề bạt row`);
   for(const dk of ["ndo","xtri"]){const d=mkP("door",doorPP(p,curPeople().indexOf(p),dk));const rows=d?d.o.filter(o=>o.n!=="Thôi"):[];
    ok(rows.length>=2&&rows.length<=3,`${k} ${dk}: ${rows.length} rows (≤3): ${rows.map(o=>o.n).join(" | ")}`);
    ok(rows.every(o=>/ · (nhẹ|vừa|nặng)$/.test(o.n)),`${k} ${dk}: every row names its tier`);
    const tiers=rows.map(o=>o.n.split(" · ").pop());ok(new Set(tiers).size===tiers.length,`${k} ${dk}: one row per tier`);
    ok(rows.every(o=>o.x&&!/undefined|NaN/.test(o.x)),`${k} ${dk}: every row shows its line (no undefined/NaN)`);
    ok(typeof ONE!=="object"||ONE.mode(dk)==="tier","door "+dk+": jone TIER mode (choice card, never a one-tap auto pick)")}}
  step='2';/* 2. Nâng đỡ on the personal maid */
  const m0=S.maid;let b0=S.bac,l0=m0.loyal;tap("maid",/^Ban thưởng/);ok(S.bac===b0-BAL.house.thuongBac&&S.maid.loyal>l0,`maid Ban thưởng: Bạc ${b0}→${S.bac}, thiện cảm ${l0}→${S.maid.loyal}`);
  let mp0=S.maid.mp||0;const gc=tap("maid",/^Xin ghi công/);if(/^none/.test(gc)||!/^Xin ghi công/.test(gc)){const pm=P("maid");if(!pm){out.push("INFO the maid left the room (day schedule): step 2 rest skipped");return out}const vr=doorRaw(pm).find(a=>a.tier==="vừa");ok(vr&&(vr.lock?/phẩm của ngươi|thiện cảm cần/.test(vr.t):true),`maid Vừa slot is «${vr&&vr.n}»${vr&&vr.lock?" locked: "+vr.t:""}`)}else ok((S.maid.mp||0)===mp0+BAL.ag.par3.house.merit,`maid Xin ghi công: công lao ${mp0}→${S.maid.mp}`);
  S.maid.mp=BAL.dbMerit;S.maid.loyal=90;home();const rk0=srAs(S.maid,()=>srk(S.maid));const mx=srAs(S.maid,()=>srkMax(S,S.maid));
  force(0);const n1=tap("maid",/^Thăng phẩm/);unforce();
  if(rk0<mx)ok(S.maid.rk===rk0+1,`maid Thăng phẩm (${n1}): bậc ${rk0}→${S.maid.rk}`);else ok(/phẩm của ngươi/.test(JSON.stringify(doorRaw(P("maid")).filter(a=>/^Thăng phẩm/.test(a.n)).map(a=>a.t))),"maid at cap: Thăng phẩm locked with the reason");
  step='3';/* 3. why on the card */
  if(!S.staff.some(s=>s.role==="maid")){const n=mkServ("maid");n.loyal=80;S.staff.push(n);out.push("INFO staff maid added at step 3 (staff was: "+S.staff.map(s=>s.role).join(",")+")")}home();const sv=(curPeople().find(x=>x.kind==="serv"&&x.ref&&x.ref.role==="maid")||{}).ref;if(!sv){out.push('INFO no staff maid in the room now: steps 3-6 skipped this run');return out}const v=liveRivals(true).find(x=>x&&x.alive);sv.tin=60;force(0);try{svTouch(v,sv,"talk",svtPlace(S))}catch(e){out.push("INFO svTouch "+e.message)}unforce();home();
  ok(sv.tin<60&&/Bị nghi: lén nói chuyện với/.test(hsvInfo(sv)),`why: Chủ tin 60→${sv.tin}; card «${(hsvInfo(sv).match(/Bị nghi[^·]*/)||[""])[0]}»`);
  {const p=curPeople().find(x=>x.ref===sv);if(!p){out.push("INFO "+sv.name+" is away from the room (day schedule): steps 3b-6 skipped this run");return out}const pp=doorPP(p,curPeople().indexOf(p),"xtri");const d=mkP("door",pp);ok(d&&/Bị nghi/.test(d.t),"why: the «Xử trí» card header names it");}
  ok(/Bị nghi/.test(bondBars(sv)),"why: Cung nhân tab info line (bondBars) names it");
  if(!curPeople().some(x=>x.ref===sv)){out.push('INFO '+sv.name+' is away from the room (day schedule): steps 4-6 skipped this run');return out}
  step='4';/* 4. Xử trí: outside work, then back */
  home();l0=sv.loyal;const sp=homePeople().find(x=>x.kind==="serv"&&x.ref===sv);
  S.visit.people=homePeople();popIdx=curPeople().findIndex(x=>x.ref===sv);
  const tapS=(re)=>{const p=curPeople().find(x=>x.ref===sv);popIdx=curPeople().indexOf(p);const raw=doorRaw(p);const j=raw.findIndex(a=>a&&re.test(a.n));if(j<0)return"none";Q.length=0;S.visit.talked=false;S.visit.tk={};used=0;doorPick({i:popIdx,k:"x",kind:"serv",nm:p.name},j,raw[j].n);Q.length=0;return raw[j].n};
  tapS(/đi việc ngoài$/);ok(!!sv.ngoai&&sv.loyal===Math.max(0,l0-BAL.srvRoad.ngoai.loy),`Điều đi việc ngoài: ngoai set, thiện cảm ${l0}→${sv.loyal}`);
  ok(bestSent(S)!==sv&&(watcher(S)||{}).s!==sv,"outside work: never sent / never the watcher");
  {const raw=doorRaw(curPeople().find(x=>x.ref===sv));const dl=raw.filter(a=>/^(Sai đi dò la|Nghe ngóng chung|Giao việc phòng bị)$/.test(a.n));ok(dl.length&&dl.every(a=>a.lock),"outside work: Dò la / Giao việc locked with reason")}
  {const lk=svtLeakO(sv);const ng=sv.ngoai;delete sv.ngoai;const lk2=svtLeakO(sv);sv.ngoai=ng;ok(lk<=lk2,`outside work: slip odds ${lk2}→${lk}`)}
  l0=sv.loyal;tapS(/về hầu trong$/);ok(!sv.ngoai&&sv.loyal===Math.min(100,l0+BAL.srvRoad.ngoai.back),`Gọi về hầu trong: thiện cảm ${l0}→${sv.loyal}`);
  step='5';/* 5. Răn dạy */
  l0=sv.loyal;tapS(/^Răn dạy/);ok(sv.loyal<l0,`Răn dạy: thiện cảm ${l0}→${sv.loyal}`);
  step='6';/* 6. Trả về Nội vụ phủ: staff servant lives on in the pool */
  b0=S.bac;force(0);tapS(/về Nội vụ phủ$/);unforce();ok(!S.staff.includes(sv)&&npool().maid.includes(sv)&&sv.grudge===1&&S.bac===b0-BAL.house.swapBac,`Trả về: left her house, in Nội vụ phủ pool with grudge, Bạc ${b0}→${S.bac}`);
  step='7';/* 7. eunuch: Nặng row says why */
  if(!S.staff.some(s=>s.role==="eunuch")&&hhHas(S)[1]<capOf(S)[1]){const ne=mkServ("eunuch");ne.loyal=70;S.staff.push(ne);}home();{const e=S.staff.find(s=>s.role==="eunuch");const ep=e&&curPeople().find(x=>x.ref===e);if(ep){const p=ep;const r=doorRaw(p).find(a=>/hầu Hoàng thượng/.test(a.n));ok(r&&r.lock&&/chỉ cung nữ/.test(r.t),"eunuch: Tiến cử row locked «chỉ cung nữ …»")}else ok(true,"eunuch: none in house")}
  step='8';/* 8. Tiến cử the personal maid */
  home();const mm=S.maid;const nR=rivals.length;const room=roomFor("consort");force(0);const tn=tap("maid",/hầu Hoàng thượng$/);unforce();out.push("INFO tap "+tn);
  ok(S.maid!==mm&&(room?rivals.length===nR+1:true),`Tiến cử: maid ${mm.name} left her house (new maid ${S.maid.name}); consorts ${nR}→${rivals.length} (room ${room})`);
  step='9';/* 9. personal maid back to Nội vụ phủ */
  home();const m2=S.maid;force(0);tap("maid",/về Nội vụ phủ$/);unforce();ok(S.maid!==m2&&npool().maid.some(x=>x.name===m2.name),`maid Trả về: ${m2.name} → pool, new maid ${S.maid.name}`);
  step='10';/* 10. NPC parity: an NPC sends a half-trusted servant to outside work */
  const nv=liveRivals(true).find(x=>x&&x.alive&&(x.staff||[]).length);if(nv){const x=nv.staff[0];x.spyFor=null;x.tin=BAL.srvRoad.npc.ngoaiTin-1;delete x.ngoai;force(0);srNpcMonth();unforce();ok(!!x.ngoai,`NPC ${nv.name}: ${x.name} sent to outside work (Chủ tin ${x.tin})`)}
  }catch(e){out.push('FAIL step '+step+': '+e.message)}
  return out});
 R.forEach(l=>console.log(l));const f=R.filter(l=>l.startsWith("FAIL")).length;console.log(`serv-road.test: ${R.length-f}/${R.length} PASS, page errors ${errs.length}${errs.length?" "+errs.join(" / "):""}`);await b.close();srv.close();process.exit(f||errs.length?1:0)})();
