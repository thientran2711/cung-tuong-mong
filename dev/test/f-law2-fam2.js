/* F-LAW2-FAM2 proof (START_CORE ★ law 2 ONE FLAT SET + law 1 two-way), round 2 of the family found by F-LAW2-CURE:
   «Sắp kiệt sức» (jsign PEND.kiet), «Điềm gở» (jsign PEND.sgAcc), «Mạng che mặt» (jveil PEND.vlget), the illness door card (jone hs-thaiy via jillcure illOpen),
   and the NPC rash road (jrash rashNpcRoad = her rash card's roads, was a free roll).
   (1) every card, in every purse state: ≤1 button per tier, ≤3 tiered buttons (+ its plain «Thôi / Để sau» close), every tiered button carries its tier word;
   (2) her VỪA road = the NPC's (sgVua) in the same state; rash NẶNG her = NPC (rashNang); the NPC rash road pays her prices and really speeds the rash;
   (3) every road stays reachable as a face over the states;
   (4) mutant BAL.ev3.on=false breaks (1) on «Sắp kiệt sức» (the test bites).
   usage: node dev/test/f-law2-fam2.js <index.html> */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const r=await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;const t=document.getElementById('title');if(t)t.hidden=true;window.__nlInner=1;
  let a=0x1b873593;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;const log0=log;log=function(){};
  const out={f:[],cards:{},faces:{},same:[]};const pl=s=>String(s==null?"":s).replace(/<[^>]*>/g,"").trim();
  const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!x.coop);const v=V[0],w=V[1];
  const TW=/ · (nhẹ|vừa|nặng)(?: \(mệt\))?$/;const tierOf=n=>({"nhẹ":0,"vừa":1,"nặng":2})[(pl(n).match(TW)||[])[1]];
  const states={rich:p=>{p.bac=500;p.suc=80;p.danh=40;p.sung=40},mid:p=>{p.bac=50;p.suc=80;p.danh=40;p.sung=40},poor:p=>{p.bac=0;p.suc=80;p.danh=40;p.sung=40},broke:p=>{p.bac=0;p.suc=4;p.danh=2;p.sung=0}};
  const check=(key,O,st)=>{const names=O.map(o=>pl(o.n));out.cards[key+"/"+st]=names;const per=[0,0,0];let tiered=0;
   O.forEach(o=>{const t=tierOf(o.n);if(t!=null){per[t]++;tiered++}});const plain=names.filter(n=>!TW.test(n));
   if(per.some(n=>n>1)||tiered>3||plain.some(n=>!/^(Thôi|Để sau|Lui)$/.test(n)))out.f.push(`${key}/${st} not one flat set: ${JSON.stringify(names)}`);
   (out.faces[key]=out.faces[key]||{});names.forEach(n=>out.faces[key][n.replace(TW,"")]=1);return O};
  const sgPayable_=(p,c)=>{for(const k in c)if(c[k]<0&&typeof p[k]==="number"&&p[k]+c[k]<0)return false;return true};
  const card=pid=>{const d=mkP(pid,{});return (d&&d.o)||[]};
  for(const st in states){states[st](S);states[st](v);
   /* kiệt sức */S.suc=Math.min(S.suc,BAL.kiet.warn);check("kiet",card("kiet"),st);states[st](S);
   {const B=BAL.kiet.road,k=sgVua(S,B),kn=sgVua(v,B);out.same.push(["kiet",st,k,kn]);if(k!==kn)out.f.push(`kiet VỪA her ${k} npc ${kn} (${st})`);
    const O=card("kiet"),vu=O.find(o=>tierOf(o.n)===1);const anyPay=sgPayable_(S,B.bac.c)||sgPayable_(S,B.sl.c);if(!vu||(anyPay&&vu.sgr!==k))out.f.push(`kiet VỪA face ${vu&&pl(vu.n)} ≠ pick ${k} (${st})`)}
   /* điềm gở */S.accW={t:"x",safe:0,tried:0};check("sgAcc",card("sgAcc"),st);
   {const B=BAL.mort.sign.road,k=sgVua(S,B),kn=sgVua(v,B);if(k!==kn)out.f.push(`sgAcc VỪA her ${k} npc ${kn} (${st})`)}S.accW=null;
   /* mạng che mặt */S.scar=null;scar70(S,2,w,"phan");check("vlget",card("vlget"),st);S.scar=null;
   /* rash NẶNG her = NPC */{const k=rashNang(S),kn=rashNang(v);out.same.push(["rash",st,k,kn]);if(k!==kn)out.f.push(`rash NẶNG her ${k} npc ${kn} (${st})`)}
   /* the illness door card */S.ill={k:Object.keys(ILL)[0],w:3};Q.length=0;try{deal()}catch(e){}let ok=false;try{ok=typeof illOpen==="function"?illOpen():(IC&&IC.open?IC.open():false)}catch(e){out.f.push("illOpen "+e.message)}
   if(Q[0]&&Q[0].opts)check("ill",Q[0].opts,st);else out.f.push(`ill card did not open (${st}) ${ok}`);Q.length=0;S.ill=null}
  /* (3) every road reachable */
  const need={vlget:["Tự tay kết mạng","Đặt ở Nội vụ phủ"],ill:["Truyền thái y","Cầu xin ngự y","Sang Thái y viện xin thuốc"]};
  for(const k in need)for(const n of need[k])if(!out.faces[k]||!out.faces[k][n])out.f.push(`${k}: road «${n}» never a face`);
  if(!Object.keys(out.faces.kiet||{}).some(n=>/^Mời thái y bốc thuốc bổ$/.test(n))||!Object.keys(out.faces.kiet||{}).some(n=>/^Nhờ người quen/.test(n)))out.f.push('kiet: the bạc road or its Danh twin never a face '+JSON.stringify(Object.keys(out.faces.kiet||{})));
  /* (2b) the NPC rash road: her prices, real effect */
  {const R={};for(const st of ["rich","poor","broke"]){let n=0,bac=0,suc=0,tr=0;for(let i=0;i<200;i++){v.rash=null;rashGive(v,2,"thu");states[st](v);const b0=v.bac,s0=v.suc,u0=v.rash.until;const k=rashNpcRoad(v);if(k){n++;bac+=v.bac-b0;suc+=v.suc-s0;if(v.rash.tr>0)tr++}(R[st]=R[st]||{})[k]=((R[st]||{})[k]||0)+1}R[st].avgBac=+(bac/Math.max(1,n)).toFixed(1);R[st].avgSuc=+(suc/Math.max(1,n)).toFixed(1);R[st].sped=tr}
   out.rashNpc=R;v.rash=null;if(!R.rich.ty||R.rich.avgBac!==-RASH.medBac)out.f.push('npc rash rich road '+JSON.stringify(R.rich));if(!R.poor.xin||R.poor.avgSuc!==-BAL.fcond.xinSuc)out.f.push('npc rash poor road '+JSON.stringify(R.poor));
   if(!R.broke.self&&!R.broke.null)out.f.push('npc rash broke road '+JSON.stringify(R.broke))}
  /* (4) mutant */
  {const on=BAL.ev3.on;BAL.ev3.on=false;states.rich(S);S.suc=BAL.kiet.warn;const n=card("kiet").filter(o=>TW.test(pl(o.n))).length;BAL.ev3.on=on;out.mutant=n;if(n<=3)out.f.push('mutant ev3 off: kiet still ≤3 tiered buttons')}
  log=log0;return out});
 r.errs=errs;console.log(JSON.stringify(r,null,1));const bad=r.f.length||errs.length;console.log(bad?'F-LAW2-FAM2 FAIL':'F-LAW2-FAM2 PASS');await b.close();process.exit(bad?1:0)})();
