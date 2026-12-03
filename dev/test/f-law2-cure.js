/* F-LAW2-CURE proof (START_CORE ★ law 2 ONE FLAT SET + law 1 two-way + law 3 + law 6) for the cure family:
   «Trúng độc» (PEND.pzcard), «Chữa vết thương» (PEND.j70scar), «Nổi mẩn» (PEND.rashcard).
   (1) every card, in every purse / chest / veil state: at most ONE button per tier NHẸ · VỪA · NẶNG, at most 3 buttons, every button carries its tier word;
   (2) her button's road = the NPC's road in the same state (ONE pick function: pzNang / scarTrRoad / scarCureRoad);
   (3) every road stays reachable (keep every FEATURE): the set of faces seen over the states holds every road of the old cards;
   (4) a real tap on the NẶNG button runs exactly the road on its face (bạc / item really leaves), the result names it;
   (5) mutant BAL.ev3.on=false must break (1) (the test bites).
   usage: node dev/test/f-law2-cure.js <index.html> */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const r=await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;const t=document.getElementById('title');if(t)t.hidden=true;window.__nlInner=1;
  let a=0x2545F491;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;
  const out={f:[],cards:{},faces:{pzcard:{},j70scar:{},rashcard:{}},same:[]};const pl=s=>String(s==null?"":s).replace(/<[^>]*>/g,"").trim();
  const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!x.coop);const v=V[0],w=V[1];
  const TW=/ · (nhẹ|vừa|nặng)(?: \(mệt\))?$/;const tierOf=n=>({"nhẹ":0,"vừa":1,"nặng":2})[(pl(n).match(TW)||[])[1]];
  const drop=(p,k)=>{p.inv=(p.inv||[]).filter(e=>e.k!==k)};
  const states={rich:p=>{p.bac=500;p.suc=80},mid:p=>{p.bac=70;p.suc=80},poor:p=>{p.bac=0;p.suc=80},broke:p=>{p.bac=0;p.suc=2},
   richItem:p=>{p.bac=500;p.suc=80;invAdd(p,{k:"giaidoc"});invAdd(p,{k:"ngocdungcao"})},poorItem:p=>{p.bac=0;p.suc=80;invAdd(p,{k:"giaidoc"});invAdd(p,{k:"ngocdungcao"})},
   midItem:p=>{p.bac=70;p.suc=80;invAdd(p,{k:"giaidoc"});invAdd(p,{k:"ngocdungcao"})},poorNoTh:p=>{p.bac=0;p.suc=80;S.thDead=1},veil:p=>{p.bac=500;p.suc=80;invAdd(p,{k:Object.keys(IT).find(vlIsK)||"mcnt"})}};
  const reset=p=>{drop(p,"giaidoc");drop(p,"ngocdungcao");p.inv=(p.inv||[]).filter(e=>!vlIs(e));p.vl=null;p.pz=null;p.scar=null;p.rash=null};
  const give=(p,pid)=>{if(pid==="pzcard")pzGive(p,2,"thu",w);else if(pid==="j70scar")scar70(p,2,w,"phan");else rashGive(p,2,"thu")};
  const card=pid=>{const d=mkP(pid,{});return (d&&d.o)||[]};
  const thDead0=S.thDead;
  for(const st in states){for(const pid of ["pzcard","j70scar","rashcard"]){S.thDead=thDead0;reset(S);reset(v);states[st](S);states[st](v);give(S,pid);give(v,pid);
    const O=card(pid);const names=O.map(o=>pl(o.n));out.cards[pid+"/"+st]=names;
    const per=[0,0,0];let bad=0;O.forEach(o=>{const t=tierOf(o.n);if(t==null)bad++;else per[t]++});
    if(O.length>3||per.some(n=>n>1)||bad)out.f.push(`${pid}/${st} not one flat set: ${JSON.stringify(names)}`);
    names.forEach(n=>out.faces[pid][n.replace(TW,"")]=1);
    /* (2) her road = the NPC road in the same state */
    const nang=O.find(o=>tierOf(o.n)===2),vua=O.find(o=>tierOf(o.n)===1);
    if(pid==="pzcard"){const k=pzNang(S),kn=pzNang(v);const RE={doc:/^Mời thái y/,item:/^Uống thuốc giải/,xin:/^Sang Thái y viện/};
     out.same.push([pid,st,k,kn,nang&&pl(nang.n)]);if(k!==kn||!nang||(k&&!RE[k].test(pl(nang.n))))out.f.push(`pz NẶNG her ${nang&&pl(nang.n)} / pick ${k} / npc ${kn} (${st})`)}
    if(pid==="j70scar"){const k=scarTrRoad(S),kn=scarTrRoad(v);out.same.push([pid+":vua",st,k,kn,vua&&pl(vua.n)]);if(k!==kn||!vua||(k&&!({ty:/^Mời thái y/,xin:/^Sang Thái y viện/})[k].test(pl(vua.n))))out.f.push(`scar VỪA her ${vua&&pl(vua.n)} / ${k} / npc ${kn} (${st})`);
     const c=scarCureRoad(S),cn=scarCureRoad(v);out.same.push([pid+":nang",st,c,cn,nang&&pl(nang.n)]);if(c!==cn||(c&&(!nang||!({ndc:/^Thoa Ngọc dung cao/,buy:/^Mua Ngọc dung cao/,lotus:/^Xin Thái hậu/})[c].test(pl(nang.n)))))out.f.push(`scar NẶNG her ${nang&&pl(nang.n)} / ${c} / npc ${cn} (${st})`)}}}
  S.thDead=thDead0;
  /* (3) every road reachable */
  const need={pzcard:["Nằm nghỉ chờ khỏi","Tự sắc thuốc giải độc","Mời thái y bắt mạch, giải độc","Uống thuốc giải trong rương","Sang Thái y viện xin thuốc giải"],
   j70scar:["Để tự lành","Mời thái y chữa trị","Sang Thái y viện xin thuốc","Thoa Ngọc dung cao trong rương","Mua Ngọc dung cao","Xin Thái hậu ban Tuyết liên"],
   rashcard:["Để tự khỏi","Tự sắc thuốc thảo mộc","Mời thái y kê thuốc","Sang Thái y viện xin thuốc"]};
  for(const pid in need)for(const n of need[pid])if(!out.faces[pid][n])out.f.push(`${pid}: road «${n}» never reachable`);
  for(const pid of ["j70scar","rashcard"])if(!Object.keys(out.faces[pid]).some(n=>/^Đeo /.test(n)))out.f.push(`${pid}: the veil from her chest never reachable (NHẸ)`);
  /* (4) a real tap on NẶNG runs the road on its face */
  const L=[];const log0=log;log=function(t){L.push(pl(t));return log0.apply(this,arguments)};
  const tap=(pid,st)=>{reset(S);states[st](S);give(S,pid);const d=mkP(pid,{});Q.length=0;Q.push({t:pid,h:d.t,opts:d.o,who:null,pid:d.pid,pp:d.pp});showModal();
   const O=Q[0].opts;const i=O.findIndex(o=>tierOf(o.n)===2);const face=pl(O[i].n);const b0=S.bac,g0=(S.inv||[]).filter(e=>e.k==="giaidoc").length,n0=(S.inv||[]).filter(e=>e.k==="ngocdungcao").length,u0=S.pz&&S.pz.until;L.length=0;
   const bt=document.querySelector(`#modal .opts button[data-m="${i}"]`);if(!bt){out.f.push(`${pid}/${st}: no NẶNG button drawn`);return null}bt.click();
   return{face,bac:S.bac-b0,giaidoc:(S.inv||[]).filter(e=>e.k==="giaidoc").length-g0,ndc:(S.inv||[]).filter(e=>e.k==="ngocdungcao").length-n0,pzGone:!S.pz,pzOff:S.pz&&u0?u0-S.pz.until:null,cure:S.scar&&S.scar.cure,log:L.slice(-3)}};
  out.tap={pzRich:tap("pzcard","rich"),pzItem:tap("pzcard","poorItem"),pzRichItem:tap("pzcard","richItem"),scarRich:tap("j70scar","rich"),scarItem:tap("j70scar","poorItem")};
  const T=out.tap;
  if(!T.pzRich||!/^Mời thái y/.test(T.pzRich.face)||T.pzRich.bac!==-FXF.docMed)out.f.push('tap pz rich '+JSON.stringify(T.pzRich));
  if(!T.pzItem||!/^Uống thuốc giải/.test(T.pzItem.face)||T.pzItem.giaidoc!==-1||!T.pzItem.pzGone||T.pzItem.bac!==0)out.f.push('tap pz item '+JSON.stringify(T.pzItem));
  if(!T.pzRichItem||!/^Uống thuốc giải/.test(T.pzRichItem.face)||T.pzRichItem.giaidoc!==-1||!T.pzRichItem.pzGone||T.pzRichItem.bac!==0)out.f.push('tap pz rich+item (the owned antidote is used, F-LAW2-FAM2) '+JSON.stringify(T.pzRichItem));
  if(!T.scarRich||!/^Mua Ngọc dung cao/.test(T.scarRich.face)||T.scarRich.bac!==-BAL.ag.why.g2b.face.cureBac||!T.scarRich.cure)out.f.push('tap scar rich '+JSON.stringify(T.scarRich));
  if(!T.scarItem||!/^Thoa Ngọc dung cao/.test(T.scarItem.face)||T.scarItem.ndc!==-1||!T.scarItem.cure||T.scarItem.bac!==0)out.f.push('tap scar item '+JSON.stringify(T.scarItem));
  for(const k in T)if(T[k]&&!T[k].log.some(x=>/Ngươi liệu theo cách: /.test(x)))out.f.push(`tap ${k}: the result does not name the road`);
  log=log0;Q.length=0;try{$("modal").hidden=true}catch(e){}
  /* (5) mutant: the fold off must break the flat set */
  {const on=BAL.ev3.on;BAL.ev3.on=false;reset(S);states.rich(S);give(S,"pzcard");const n=card("pzcard").length;BAL.ev3.on=on;out.mutant=n;if(n<=3)out.f.push('mutant ev3 off still ≤3 buttons: the test does not bite')}
  reset(S);reset(v);return out});
 r.errs=errs;console.log(JSON.stringify(r,null,1));const bad=r.f.length||errs.length;console.log(bad?'F-LAW2-CURE FAIL':'F-LAW2-CURE PASS');await b.close();process.exit(bad?1:0)})();
