/* F-LAW2-FAM3 proof (START_CORE ★ law 2 «a door opens at most ONE level» + NO MULTI-STEP CHAINS, law 3 clear result, law 1 two-way) on «Mạng che mặt» (jveil PEND.vlget):
   (1) one flat set in every state (≤1 button per tier, ≤3 tiered + «Thôi»), and NO tier button opens a 2nd choice card: each real tap gives the whole result
       (VỪA starts the thêu game directly with the picked material; NẶNG buys the picked veil / sends the errand); the NẶNG / VỪA face shows the real Bạc (Tốn)
       and the very veil / material (thành), the bạc moved = the face, the result names the veil (and the material);
   (2) her = NPC: the face's road / veil / material = vlBuyRoad / vlNvpPick / vlOutPick / vlMatPick of her state, and an NPC in the same state (same phẩm, skill, purse)
       gets the same picks; vlNpcMonth really buys / crafts with those picks (instrumented);
   (3) every feature stays a real outcome: materials 0/1/2, every Nội vụ phủ veil (plain sa + 3 grades of her phẩm) and every mua lén veil are reached over states / weeks;
   (4) mutant: a vlget whose NẶNG tap pushes the old veil list card is caught by (1).
   usage: node dev/test/f-law2-fam3.js <index.html> */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const r=await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;const t=document.getElementById('title');if(t)t.hidden=true;window.__nlInner=1;
  let a=0x2c1b3c6d;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;const LOG=[];const log0=log;log=function(x){LOG.push(String(x==null?"":x).replace(/<[^>]*>/g,""))};
  const out={f:[],faces:{},reach:{m:{},nvp:{},out:{}},taps:{},npc:{}};const pl=s=>String(s==null?"":s).replace(/<[^>]*>/g,"").trim();
  const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!x.coop);const v=V[0],w=V[1];
  const TW=/ · (nhẹ|vừa|nặng)(?: \(mệt\))?$/;const tierOf=n=>({"nhẹ":0,"vừa":1,"nặng":2})[(pl(n).match(TW)||[])[1]];
  /* phẩm and Thêu level are set per person by the test (the same for her and the NPC: the picks must then agree) */
  const P0=wdPOf,L0=wkLv;let PH=3;const LV=new Map();wdPOf=p=>p===S||p===v?PH:P0(p);wkLv=(p,k)=>LV.has(p)?LV.get(p):L0(p,k);
  const agent=()=>{const m=S.maid||(S.staff||[])[0];if(m)m.loyal=90;return vlAgent(S)};
  const card=()=>{const d=mkP("vlget",{});const m={opts:d.o,pid:"vlget"};ev3Fold(m);return m.opts};
  const face=(O,t)=>O.find(o=>tierOf(o.n)===t);
  const P_=[0,2,5,8],BAC=[0,8,20,60,150,600],LVS=[0,1,3];
  S.scar=null;scar70(S,2,w,"phan");const ag=agent();if(!ag)out.f.push("no agent for mua lén");
  for(const ph of P_)for(const bac of BAC)for(const lv of LVS){PH=ph;LV.set(S,lv);LV.set(v,lv);S.bac=bac;v.bac=bac;S.suc=80;
   const st=`P${ph}/b${bac}/lv${lv}`;const O=card();const names=O.map(o=>pl(o.n));const per=[0,0,0];let tiered=0;O.forEach(o=>{const t=tierOf(o.n);if(t!=null){per[t]++;tiered++}});
   if(per.some(n=>n>1)||tiered>3||names.filter(n=>!TW.test(n)).some(n=>n!=="Thôi"))out.f.push(`${st} not one flat set ${JSON.stringify(names)}`);
   names.forEach(n=>out.faces[n.replace(TW,"")]=1);
   /* (2) her face = her picks; NPC in the same state = the same picks */
   const m=vlMatPick(S),kn=vlNvpPick(S),ko=vlOutPick(S),rd=vlBuyRoad(S);out.reach.m[m]=1;
   if(vlMatPick(v)!==m||vlNvpPick(v)!==kn||(vlAgent(v)&&vlOutPick(v)!==vlOutPick(v)))out.f.push(`${st} NPC pick ≠ her pick: m ${vlMatPick(v)}/${m} nvp ${vlNvpPick(v)}/${kn}`);
   const vu=face(O,1),na=face(O,2);
   if(!vu||!/Tự tay kết/.test(pl(vu.n))||(VL.mat[m]?-(vu.fx||{}).bac!==VL.mat[m]:(vu.fx||{}).bac)||!String(vu.j67||"").includes(VL_MATS[m]))out.f.push(`${st} VỪA face ≠ material ${m}: ${vu&&JSON.stringify([vu.fx,vu.j67])}`);
   const kk=rd==="out"?ko:kn,pr=rd==="out"?vlOutPrice(ko):itm(kn).pr;(rd==="out"?out.reach.out:out.reach.nvp)[kk]=1;
   const locked=bac<Math.min(itm(kn).pr,vlOutPrice(ko));if(!na||(!locked&&na.vlr!==rd)||(!locked&&(-(na.fx||{}).bac!==pr||!String(na.j67||"").includes(itm(kk).n))))out.f.push(`${st} NẶNG face ≠ ${rd} ${kk} ${pr}: ${na&&JSON.stringify([na.vlr,na.fx,na.j67])}`)}
  /* mua lén over weeks: the errand brings different veils (the market has no phẩm marks); ask her mid purse with the agent */
  PH=3;LV.set(S,0);for(let wk=0;wk<40;wk++){S.turn=wk;S.bac=600;out.reach.out[vlOutPick(S)]=1}
  /* nvp grades: purse steps over her phẩm (3) and P8 */
  for(const ph of [0,3,8])for(let bac=0;bac<=800;bac+=2){PH=ph;S.bac=bac;out.reach.nvp[vlNvpPick(S)]=1}
  /* (3) every veil / material reachable */
  for(const ph of [3,8]){PH=ph;for(const k of vlNvpList(S))if(!out.reach.nvp[k])out.f.push(`Nội vụ phủ veil ${k} never picked (P${ph})`);for(const k of (PH===3?vlOutList(S):[]))if(!out.reach.out[k])out.f.push(`mua lén veil ${k} never picked`)}
  for(const m of [0,1,2])if(!out.reach.m[m])out.f.push(`material ${m} never picked`);
  for(const n of ["Tự tay kết mạng","Đặt ở Nội vụ phủ","Sai người mua lén ngoài cung"])if(!out.faces[n])out.f.push(`road «${n}» never a face`);
  /* (1) real taps: one level, the bạc on the face moves, the result names the veil */
  const tap=(t,setup)=>{Q.length=0;LOG.length=0;setup();const O=card();const i=O.findIndex(o=>tierOf(o.n)===t);const o=O[i];pushModal({t:"Mạng che mặt",h:"",opts:O,pid:"vlget"});
   const b0=S.bac,n0=(S.inv||[]).length;chooseM(i);const second=Q.filter(m=>m&&Array.isArray(m.opts)&&m.opts.filter(x=>x&&x.fx&&x.fx.bac<0||/^(Kết bằng|Mạng )/.test(pl(x&&x.n))).length>=2);
   const res={face:pl(o.n),tonBac:(o.fx||{}).bac||0,bac:S.bac-b0,items:(S.inv||[]).slice(n0).map(e=>e.k),log:LOG.slice(),pend:(typeof ptZ==="function"?ptZ().filter(z=>z&&z.kind==="vlbuy").length:null),second:second.map(m=>m.t)};Q.length=0;return res};
  PH=3;
  out.taps.nvp=tap(2,()=>{S.bac=120;S.khac=8;S.suc=80;const m=S.maid;if(m)m.loyal=10});
  if(out.taps.nvp.second.length)out.f.push("NẶNG Nội vụ phủ opened a 2nd card "+out.taps.nvp.second);
  {const T=out.taps.nvp,k=T.items[0];if(!k||T.bac!==T.tonBac||!T.log.some(l=>l.includes(itm(k).n)&&l.includes(`Bạc -${-T.tonBac}`)))out.f.push("nvp tap result "+JSON.stringify(T))}
  out.taps.craft=(()=>{const pa=playArt;let got=null;playArt=o=>{got=o;o.onDone(8,{})};const kg=window.kgDefer;if(kg)window.kgDefer=(pay,go)=>{kgPayNow(pay);go()};
   try{return tap(1,()=>{S.bac=150;S.khac=8;S.suc=80;LV.set(S,1)})}finally{playArt=pa;if(kg)window.kgDefer=kg}})();
  {const T=out.taps.craft;if(T.second.length||!T.items.some(vlIsK)||T.bac!==T.tonBac||!T.log.some(l=>/tự tay kết/.test(l)&&l.includes(VL_MATN[2])))out.f.push("craft tap "+JSON.stringify(T))}
  out.taps.out=tap(2,()=>{S.khac=8;S.suc=80;agent();PH=3;LV.set(S,0);S.bac=45;for(let t=0;t<60&&vlBuyRoad(S)!=="out";t++)S.turn=t});
  {const T=out.taps.out;if(T.second.length||!/mua lén/.test(T.face)||T.bac!==T.tonBac||!(T.items.length||T.pend))out.f.push("mua lén tap "+JSON.stringify(T))}
  /* (2b) the NPC's month: instrumented, its buys / crafts use the same picks */
  {const B0=vlBuyNvp,O0=vlBuyOut,C0=vlCraft;const got=[];vlBuyNvp=(p,k)=>{got.push(["nvp",k,vlNvpPick(p)]);return ""};vlBuyOut=(p,k)=>{got.push(["out",k,vlOutPick(p)]);return ""};vlCraft=(p,m)=>{got.push(["craft",m,vlMatPick(p)]);return ""};
   try{for(let i=0;i<300;i++){v.vl=null;v.inv=(v.inv||[]).filter(e=>!vlIs(e));v.scar=null;scar70(v,2,S,"phan");v.bac=[0,30,90,400][i%4];LV.set(v,i%3);PH=[1,3,6][i%3];vlNpcMonth(v)}}finally{vlBuyNvp=B0;vlBuyOut=O0;vlCraft=C0}
   const C={};got.forEach(g=>{C[g[0]]=(C[g[0]]||0)+1;if(g[1]!==g[2])out.f.push("npc pick ≠ shared pick "+JSON.stringify(g))});out.npc=C;if(!C.nvp||!C.craft)out.f.push("npc month never bought / crafted "+JSON.stringify(C))}
  /* (4) mutant: the old two-level NẶNG */
  {const p0=PEND.vlget;PEND.vlget=pp=>{const d=p0(pp);d.o=d.o.map(o=>tierOf(o.n)===2?Object.assign({},o,{fx:{},go:()=>pushDil(mkP("vlnvp"),"Nội vụ phủ")}):o);return d};
   const T=tap(2,()=>{S.bac=120;S.khac=8});PEND.vlget=p0;out.mutant=T.second;if(!T.second.length)out.f.push("mutant two-level NẶNG not caught")}
  wdPOf=P0;wkLv=L0;log=log0;return out});
 r.errs=errs;console.log(JSON.stringify(r,null,1));const bad=r.f.length||errs.length;console.log(bad?'F-LAW2-FAM3 FAIL':'F-LAW2-FAM3 PASS');await b.close();process.exit(bad?1:0)})();
