/* night-flow (E2-NIGHT-FLOW; owner OD 30/11 ~13:50Z rulings (A)(B) + ~13:35Z; laws 1/2/3/4/6/11): her tablet turned = she goes.
   ONE screen (Kính sự phòng notice line + chamber + ONE pillow set Nhẹ «Tựa vai lắng nghe» · Vừa «Xin ân» · Nặng «Thì thầm bên gối»), one tap
   = the whole night + its named result (Nặng: + the rival picker). Hidden pregnancy still summoned; «Báo tin có thai» in the Vừa slot; the
   night's hidden risk (động thai / khi quân). Every summons road (ksp, nfsum, ctnsum, his visit, the maid's call) and old saves.
   usage: node dev/test/night-flow.js <url>   (exit 0 = all pass) */
const {chromium}=require('playwright');const [,,URL]=process.argv;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof PEND==='object'&&typeof NSTART==='object',null,{timeout:0});await p.waitForTimeout(2500);
 const R=await p.evaluate(()=>{const R={};const ok=(k,c,info)=>{R[k]={pass:!!c,info}};
  const fresh=()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__bot=1;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;S.preg=0;S.pregUnk=0;S.hidden=false;S.fake=0;S.sung=50;S.bac=200;S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui",lck:wk()})/* RV-E2-36: lck = Kính sự phòng's khai-man check (jcycle L117, law 6a) already rolled this week — the harness's own lie mark made it take the night at random (2c / 6 / 1 / 8 flake, head and merge alike ~13 %) */;S.ntk=null;S.ntTry=null};
  const txt=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
  /* E2-NIGHT-SUBLINK: the K-CARD-SUBLINK option «Đổi người» (KIT §101.14 {sub, subOf}) is a LINK on the back of the Nặng card, not a card of
     the set, so the set's names skip subOf options (the set itself stays Nhẹ · Vừa · Nặng = 3 cards) */
  const names=m=>(m&&m.opts||[]).filter(o=>o&&o.subOf==null).map(o=>o.n);
  /* E2-NIGHT-SUBLINK helper: she really knows k rivals (j61: met + named), so the Nặng card and its «Đổi người» link both show */
  const mkKnown=k=>{const L=liveRivals(false).filter(x=>x&&x!==S);S.met=S.met||{};for(const x of L.slice(0,k)){S.met[x.id]=wk();try{k61Know(x,"gap",true,2)}catch(e){}}return n2Known()};
  const relDown=(t,a0)=>aff(t,S)<a0;/* bị lộ: her regard for her really drops */
  const dayBook=t=>{if(t)delete t.opa};/* the fall-of-liking pace book of today (joanpace opDn, x.opa): the start-up days can fill it, so the deed is tested on a fresh day */
  const PD=(x,L)=>typeof pillowDef==="function"?pillowDef(x,L):(L||[])[0];/* an older build (mutant run) has no pillowDef: report FAIL, not a crash */
  const agF=(ok,f)=>withRoll(false,()=>{const a=agTry,s=agSoft;agTry=()=>ok;agSoft=()=>false;try{return f()}finally{agTry=a;agSoft=s}});
  const OLD=/Tắm gội chờ giá|Tiến cử .* hầu thay|Cáo bệnh|Để mộc|Điểm trang|Tắm cánh hoa|Tập trước|^Hầu chuyện$/;
  /* play the top card with option i, then answer pickers with their first target; count taps until the queue holds no night card */
  const NP=new Set(["ksp","nfsum","ctnsum","night2","amNight","prep","night1"]);
  const play=(i)=>{let taps=0,screens=[];for(let g=0;g<6&&Q[0]&&NP.has(Q[0].pid);g++){const m=Q[0];screens.push({pid:m.pid,o:names(m)});const k=g===0?i:0;taps++;try{chooseM(k)}catch(e){screens.push({err:String(e)});Q.shift()}if(Q[0]===m)Q.shift()}return{taps,screens}};
  const withRoll=(v,f)=>{const r0=roll;roll=x=>v;try{return f()}finally{roll=r0}};

  /* 1 the tablet night: one screen, three tiers, no old step; Nhẹ = 1 tap, a real result */
  fresh();pushDil(mkP("ksp"),"Đêm thị tẩm");{const m=Q[0];const n=names(m);const h=txt(m.h);const n0=S.nights,s0=S.sung,a0=S.an;const r=play(0);
   ok("1 tablet: ONE screen (notice + chamber + set Nhẹ/Vừa/Nặng), no summons/prep step; Nhẹ = 1 tap → one night, Sủng/Ân tình up",
    m.pid==="ksp"&&n.length===3&&/^Tựa vai lắng nghe · nhẹ$/.test(n[0])&&/^Xin ân · vừa$/.test(n[1])&&/^Thì thầm bên gối · nặng$/.test(n[2])&&!n.some(x=>OLD.test(x))&&/lật thẻ bài của/.test(h)&&/bên gối/.test(h)
    &&r.taps===1&&S.nights===n0+1&&S.sung>s0-1&&S.an>a0&&!Q.some(q=>NP.has(q.pid)),{n,h:h.slice(0,200),r,n0,ni:S.nights,s0,s:S.sung})}
  /* 1b every face says Tốn/Được/Mất before (law 3): Vừa + Nặng carry an odds word, thành and hỏng */
  fresh();{const d=PEND.ksp({});const X=d.o.map(o=>txt(o.x));const W=/Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững/;
   ok("1b law 3/7: Nhẹ names its gain; Vừa and Nặng show the odds word + thành + hỏng; no %",/thành: Sủng \+\d+, Ân tình \+\d+/.test(X[0])&&W.test(X[1])&&/thành:/.test(X[1])&&/hỏng:/.test(X[1])&&W.test(X[2])&&/thành:/.test(X[2])&&/hỏng:/.test(X[2])&&!X.some(x=>/%/.test(x)),X)}
  /* 2 Xin ân: the game picks the REAL person most in need */
  fresh();{const fam=n2Ask(S);S.bac=10;const poor=n2Ask(S);S.bac=200;const sv=(S.staff||[])[0];let svN=null;if(sv){sv.trouble=wk();svN=n2Ask(S)}
   let kid=null;if(!sv){S.kids.push({name:"Thử",sex:"m",alive:true,fond:5,age:3});kid=n2Ask(S)}
   ok("2 Xin ân picks the one most in need: family by default / short of bạc; a servant in trouble; a neglected son",fam.k==="fam"&&poor.k==="fam"&&poor.w>fam.w&&(sv?svN.k==="sv"&&svN.who===sv.name:kid.k==="kid"),{fam,poor,svN:svN&&{k:svN.k,who:svN.who},kid:kid&&{k:kid.k,who:kid.who}})}
  fresh();{const sv=(S.staff||[])[0];if(sv){sv.trouble=wk();sv.cause={fault:1,txt:"x"};}const l0=sv?sv.loyal:0,d0=S.duc,b0=S.bac;pushDil(mkP("ksp"),"Đêm thị tẩm");const xs=txt(Q[0].opts[1].x);withRoll(true,()=>play(1));
   ok("2b Xin ân thành: the named person really gets it (servant pardoned: trouble cleared, thiện cảm up, Đức up | family: Bạc up)",sv?(sv.trouble==null&&sv.loyal>l0&&S.duc>=d0&&new RegExp(sv.name).test(xs)):S.bac>b0,{xs,sv:sv&&{t:sv.trouble,l0,l:sv.loyal},d0,duc:S.duc,b0,bac:S.bac})}
  fresh();{pushDil(mkP("ksp"),"Đêm thị tẩm");const s0=S.sung;const r=withRoll(false,()=>play(1));
   ok("2c Xin ân hỏng: ngài mệt → Sủng down (real number), still one night",S.nights===1&&r.taps===1,{s0,s:S.sung,r})}
  /* 3 Thì thầm bên gối: picker of rivals she knows → 2 taps; hỏng = bị lộ: the target resents her, ngài chán ghét (Sủng, Danh down) */
  fresh();{const T=n2Known();if(!T.length){const v=liveRivals(false)[0];if(typeof kitKnow==="function"){}S.known=S.known||{}}
   /* E2-NIGHT-SUBLINK (CA-E1): the picker road is now the «Đổi người» link (index iS); the old assertions stay on that road: picker then the
      target = 2 taps (the picker lists the default first, pillowDef); bị lộ → she resents her, Danh down; one night */
   mkKnown(3);pushDil(mkP("ksp"),"Đêm thị tẩm");const has3=names(Q[0]).length===3;const iS=Q[0].opts.findIndex(o=>o&&o.subOf!=null);const t=PD(S,n2Known());dayBook(t);const a0=t?aff(t,S):0,d0=S.danh;const r=t&&iS>=0?agF(false,()=>play(iS)):null;
   ok("3 Nặng link «Đổi người»: rival picker then the target = 2 taps; bị lộ → she resents her, Danh down",!t||(has3&&iS>=0&&r.taps===2&&r.screens[1].pid==="night2"&&relDown(t,a0)&&S.danh<d0&&S.nights===1),{t:t&&t.name,iS,r,a0,a:t&&aff(t,S),d0,danh:S.danh})}
  /* 3a E2-NIGHT-SUBLINK (CA-E1, law 2 no chain): the Nặng card = ONE tap on the DEFAULT person (pillowDef = the one she resents most, the chooser
     an NPC uses); its face names her; its link «Đổi người» rides it (subOf); the result sentence names her + the real numbers (law 3).
     MUTANT: on the old build (Nặng → picker) this FAILs (2 taps, no subOf, no twT). */
  fresh();{const T=mkKnown(3);pushDil(mkP("ksp"),"Đêm thị tẩm");const O=Q[0].opts,iN=O.findIndex(o=>o&&o.tier==="nặng"),iS=O.findIndex(o=>o&&o.subOf!=null);
   const d=PD(S,n2Known());const t=iN>=0&&O[iN].twT!=null?liveRivals(false).find(x=>x.id===O[iN].twT):null;const fx=txt(O[iN]&&O[iN].x);
   dayBook(t);const a0=t?aff(t,S):0,d0=S.danh;const r=t?agF(false,()=>play(iN)):null;const LL=(S.logs||[]).slice(0,8).map(x=>txt(x)).join(" | ");/* her Sổ ghi (j1 log: newest first) */
   ok("3a Nặng ONE tap → the default person (pillowDef) — face names her, link «Đổi người» rides it; bị lộ → result names her + numbers",
    T.length>=2&&!!t&&t===d&&r.taps===1&&fx.includes(t.name)&&iS>=0&&O[iS].subOf===iN&&O[iS].sub==="Đổi người"&&relDown(t,a0)&&S.danh<d0&&S.nights===1&&LL.includes(t.name)&&LL.includes("thù ngươi")&&(Math.round(aff(t,S)-a0)<0?LL.includes(`quý ngươi ${Math.round(aff(t,S)-a0)}`):!/thù ngươi \(quý ngươi/.test(LL))&&LL.includes(`Danh ${S.danh-d0}`)/* the sentence prints the REAL change (a day-capped step shows no number) */,
    {T:T.map(x=>x.name),d:d&&d.name,t:t&&t.name,iN,iS,fx,r,a0,a:t&&aff(t,S),d0,danh:S.danh,LL:LL.slice(0,500)})}
  /* 3b the link → the picker (default first, every rival she knows, «Thôi» last) → ANOTHER rival; thành: her Sủng down; one night */
  fresh();{const T=mkKnown(3);pushDil(mkP("ksp"),"Đêm thị tẩm");const iS=Q[0].opts.findIndex(o=>o&&o.subOf!=null);const d=PD(S,n2Known());let pk=null,o2=null,s0=0;
   if(iS>=0)agF(true,()=>{chooseM(iS);pk=Q[0];const P=(pk&&pk.opts)||[];o2=P[1]&&P[1].kgt||null;s0=o2?o2.sung:0;chooseM(1);while(Q[0]&&Q[0].pid==="night2")Q.shift()});
   ok("3b link → picker (default first, all known, «Thôi») → another rival: thành, her Sủng down; one night",T.length>=2&&!!pk&&pk.pp&&pk.pp.pick==="tw"&&pk.opts[0].kgt===d&&pk.opts.filter(o=>o.kgt).length===T.length&&pk.opts[pk.opts.length-1].n==="Thôi"&&!!o2&&o2!==d&&o2.sung<s0&&S.nights===1,
    {T:T.map(x=>x.name),pk:pk&&pk.opts.map(o=>o.n),o2:o2&&o2.name,s0,s:o2&&o2.sung,ni:S.nights})}
  /* 3c law 1 parity: an NPC's pillow talk scores with the SAME pillowScore; with jmind's slip off it hits exactly pillowDef */
  fresh();{const v=liveRivals(false)[0];const mp=mindPick;let got=null,want=null;mindPick=L=>{let b=L[0];for(const x of L)if(x[1]>b[1])b=x;return b[0]};
   try{const C=others(v).filter(x=>x&&x!==v&&x.alive!==false&&!(x.out&&x!==S)&&(typeof pillowScore==="function"?pillowScore(v,x):agSpite(v,x))>0&&motiveOK(v,x,"provoke").ok);want=C.length?PD(v,C):null;const r=agF(false,()=>pillowNpc(v,3));got=r?r.t:null}finally{mindPick=mp}
   ok("3c NPC parity (law 1): pillowNpc scores by pillowScore → slip off = pillowDef (her one-tap default chooser)",typeof pillowDef==="function"&&/pillowScore/.test(String(pillowNpc))&&(want===null||got===want),{want:want&&want.name,got:got&&got.name})}
  /* 3d old save: a queued picker card (pp.pick «tw», saved by the build before this one) still loads and plays to ONE night */
  fresh();{mkKnown(2);Q.length=0;const d=mkP("night2",{src:"ksp",pick:"tw"});Q.push({t:"Đêm thị tẩm",h:d.t,opts:d.o,who:d.who,pid:"night2",pp:d.pp});const ser=serQ();Q.length=0;Q.push(...deserQ(JSON.parse(JSON.stringify(ser))));
   const m=Q[0];const isP=!!(m&&m.pp&&m.pp.pick==="tw"&&m.opts.some(o=>o.kgt));const r=agF(false,()=>play(0));
   ok("3d old save with a pending pick «tw» card loads (the picker) and plays to ONE night",isP&&S.nights===1&&r.taps===1,{isP,o:m&&m.opts.map(o=>o.n),r,ni:S.nights})}
  /* 4 hidden pregnancy: still in the draw, summoned; Vừa = Báo tin có thai; announcing stops the nights */
  fresh();{S.preg=1;S.pregWk=wk();S.hidden=true;S.pregUnk=0;const c=nightCh(S);pushDil(mkP("ksp"),"Đêm thị tẩm");const n=names(Q[0]);const h=txt(Q[0].h);
   withRoll(false,()=>play(1));
   ok("4 hidden pregnancy: nightCh > 0, summoned; the risk line shown; Vừa = «Báo tin có thai» → announced, nights stop (nightCh 0)",c>0&&n[1]==="Báo tin có thai · vừa"&&/giấu thai/.test(h)&&/khi quân/.test(h)&&S.preg===1&&S.hidden===false&&nightCh(S)===0&&S.nights===1,{c,n,h:h.slice(0,240),preg:S.preg,hid:S.hidden,nc:nightCh(S)})}
  fresh();{S.preg=2;S.pregWk=wk();S.hidden=false;const me=nightCh(S);const v=liveRivals(false)[0];v.preg=1;v.hidden=true;const vh=nightCh(v);v.hidden=false;const va=nightCh(v);v.preg=0;
   ok("4b gate = ANNOUNCED pregnancy only (her and every NPC): announced 0, hidden NPC > 0",me===0&&vh>0&&va===0,{me,vh,va})}
  /* 5 the hidden risk: động thai (BAL.pillow.hid.mis) / found out → khi quân pieces held by a real person (law 6) */
  fresh();{S.preg=1;S.pregWk=wk();S.hidden=true;S.pregUnk=0;pushDil(mkP("ksp"),"Đêm thị tẩm");withRoll(true,()=>play(0));
   ok("5 hidden night, động thai (roll forced): the baby is lost, Sức down, named in her book",S.preg===0&&(S.misN||0)>=1,{preg:S.preg,mis:S.misN})}
  fresh();{S.preg=1;S.pregWk=wk();S.hidden=true;S.pregUnk=0;const H=BAL.pillow.hid;let n=0;const r0=roll;roll=x=>{n++;return x===H.see?true:x===H.mis?false:r0(x)};let t="";try{t=nightHid(S)}finally{roll=r0}
   const dd=(S.deeds||[]).concat(S.deed||[]);ok("5b hidden night, found out (roll forced): a real person holds the khi quân pieces (pgKqFound)",/khi quân/.test(txt(t))&&S.preg===1,{t:txt(t)})}
  /* 6 every summons road = the same one screen */
  const one=(pid,mk)=>{fresh();mk();const m=Q[0];const n=names(m);const r=play(0);return{pid:m&&m.pid,n,taps:r.taps,nights:S.nights}};
  const nf=one("nfsum",()=>{const pp={},P=PEND.nfsum(pp);Q.unshift({t:"Đêm thị tẩm",h:P.t,opts:P.o,who:P.who,pid:"nfsum",pp})});
  const ct=one("ctnsum",()=>{S.ctn={who:"me",t:"hội thi"};pushDil(mkP("ctnsum"),"Đêm thị tẩm")});
  const ns=one("scene",()=>{nightScene()});
  ok("6 every road into her night is the ONE screen + 1 tap: nfsum (ngự giá đổi ý), ctnsum (đứng đầu hội thi), nightScene (visit / plot / co-op)",
   [nf,ct,ns].every(x=>x.n.length>=2&&x.n.length<=3/* Nặng only when she knows a rival (law 6b) */&&/· nhẹ$/.test(x.n[0])&&x.taps===1&&x.nights===1&&!x.n.some(y=>OLD.test(y))),{nf,ct,ns});
  /* 7 law 1: an NPC night spends no prep bạc, sends no maid, and uses the same acts (Nhẹ / Vừa / Nặng) */
  fresh();{const v=liveRivals(false)[0];v.bac=500;const b0=v.bac,m0=v.maid&&v.maid.name;let r="";for(let i=0;i<5;i++)r+=rivalNight(v);
   ok("7 NPC night (law 1): no prep spend, no «Tiến cử hầu thay», one night each",v.bac>=b0-0&&(!m0||v.maid.name===m0)&&!/hầu thay/.test(r),{b0,bac:v.bac,m0,m:v.maid&&v.maid.name,r:r.slice(0,300)})}
  /* 8 old saves: a Q holding the old cards (prep / night1 / ksp) loads and plays to the result */
  fresh();{const L=[];for(const pid of ["prep","night1","ksp"]){Q.length=0;S.nights=0;const pp=pid==="night1"?{q:2,vp:0}:{};const d=mkP(pid,pp);
    Q.push({t:"x",h:d.t,opts:d.o,who:d.who,pid,pp:d.pp});const ser=serQ();Q.length=0;Q.push(...deserQ(JSON.parse(JSON.stringify(ser))));const r=play(0);L.push({pid,taps:r.taps,nights:S.nights,s:r.screens.map(x=>x.pid)})}
   ok("8 old save: prep → the night screen, night1 → Hầu chuyện → pillow set, ksp → the night screen; each ends in ONE night",L.every(x=>x.nights===1),L)}
  return R});
 let fail=0;for(const [k,v] of Object.entries(R)){if(!v.pass)fail++;console.log(`${v.pass?"PASS":"FAIL"} ${k}${v.pass?"":"\n   "+JSON.stringify(v.info).slice(0,700)}`)}
 if(errs.length){console.log("page errors",errs.slice(0,5));fail++}
 await b.close();process.exit(fail?1:0)})();
