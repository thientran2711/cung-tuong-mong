/* F-LAW1-GAPS-B proof (law 1 two-way: her and an NPC follow ONE rule). Seeded Math.random + frozen clock (f-law1-rolls harness).
   gaps 3: fxNotice — the SAME function for her and for an NPC observer, poison (p.pz) and a wound (p.scar): notice rate, clue rate,
           the clue lands in the ONE evidence store (evG) and opens a real act against the author (ACT.trinhth.ok); an NPC can trace HER.
   gaps 4: the NPC picks among HER cure roads by what it can pay (PZRD / SCRD): item from its chest (used up), bạc road, Sức road,
           its own brew (odds = her card's), Thái hậu's Tuyết liên (odds = her card's; refused = favour −). Her card prices = the same table.
   gap 5:  the dtq hint shows no odds word for «kẻ vu cha» (npcWhy motive, no dice).
   econ:   N lives × M months of real endTurn() with poison / wounds / items injected; NPC alive, Sức, bạc (no negative), item stock (no hoarding).
   usage: node dev/test/f-law1-gaps-b.js <index.html> [N=1500]            (gaps)
          node dev/test/f-law1-gaps-b.js <index.html> econ [lives=24] [months=48]   */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();let pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const econ=process.argv[3]==='econ';
 const boot=()=>pg.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;const t=document.getElementById('title');if(t)t.hidden=true;window.__nlInner=1;
  {let tk=1.7e12;Date.now=()=>(tk+=1)}
  let a=0x9e3779b9;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  window.__seed=s=>{a=s>>>0};for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;return true});
 await boot();
 if(!econ){const N=+(process.argv[3]||1500);
  const r=await pg.evaluate((N)=>{const out={f:[]};const L=[];const log0=log;log=t=>L.push(String(t));
   const has=typeof fxNotice==="function"&&typeof pzNpcCure==="function"&&typeof scarNpcCure==="function";out.built=has;if(!has){out.f.push('not built');return out}
   const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!x.coop);const v=V[0],u=V[1],w=V[2];out.who=[v.name,u.name,w.name];
   const tog0=together;together=()=>false;/* a passing glance only: the rlPzWeek roll decides «seen», for both sides */
   S.met=S.met||{};S.met[u.id]=1;S.met[w.id]=1;w.schemes=(w.dws||0)+50;S.schemes=(S.dws||0)+50;/* law 6a: the authors really did the deed (deedCap: old schemes) */
   const obs=o=>{o.doctor=1;o.arts=Object.assign({},o.arts||{},{y:0})};
   /* gap 3: notice + clue, her vs NPC, poison and wound */
   const nt=(o,t,by,kind)=>{let n=0,c=0,ev=0;for(let i=0;i<N;i++){obs(o);t.pz=null;t.scar=null;if(kind==="pz")pzGive(t,2,"thu",by);else scar70(t,2,by,"phan");
     const g0=evG(o,by);const r=fxNotice(o,t,kind);if(r)n++;if(r===2)c++;ev+=evG(o,by)-g0;evA(o,by,-(evG(o,by)-g0))}t.pz=null;t.scar=null;return{notice:+(n/N).toFixed(3),clue:+(c/N).toFixed(3),evPer:+(ev/N).toFixed(3)}};
   out.notice={};for(const kind of ["pz","scar"]){out.notice[kind]={her_sees_u_by_w:nt(S,u,w,kind),npc_v_sees_u_by_w:nt(v,u,w,kind),npc_v_sees_u_by_HER:nt(v,u,S,kind)}}
   out.expect={notice:BAL.odb.jface.rlPzWeek/100,clue:+(BAL.odb.jface.rlPzWeek/100*(BAL.odb.jface.pzNt+BAL.odb.jface.docAdd)/100).toFixed(3)};
   for(const kind in out.notice){const R=out.notice[kind];const a=R.her_sees_u_by_w,b=R.npc_v_sees_u_by_w;if(Math.abs(a.notice-b.notice)>.05||Math.abs(a.clue-b.clue)>.05)out.f.push(`notice ${kind} her ${a.notice}/${a.clue} vs npc ${b.notice}/${b.clue}`);
    if(Math.abs(a.notice-out.expect.notice)>.05)out.f.push(`notice ${kind} rate ${a.notice} ≠ ${out.expect.notice}`);if(R.npc_v_sees_u_by_HER.clue<=0)out.f.push(`npc never traces her (${kind})`)}
   /* once per observer: a second look gives nothing */
   {obs(v);u.pz=null;pzGive(u,2,"thu",w);let first=0;for(let i=0;i<50&&!first;i++)first=fxNotice(v,u,"pz");const again=fxNotice(v,u,"pz");if(!first||again)out.f.push('once-per-observer '+first+'/'+again);u.pz=null}
   /* the clue is real evidence: an act against the author opens */
   {const g0=evG(v,w);evA(v,w,-g0);obs(v);u.pz=null;pzGive(u,2,"thu",w);let k=0;while(evG(v,w)<1&&k<200){(u.pz.nk||{})[v.id]=0;fxNotice(v,u,"pz");k++}
    out.clueUse={ev:evG(v,w),trinhthOk:!!(ACT.trinhth&&ACT.trinhth.ok(v,w)),uyhiepOk:!!(ACT.uyhiep&&ACT.uyhiep.ok(v,w))};if(!(evG(v,w)>=1&&ACT.trinhth&&(ACT.trinhth.ok(v,w)||rkOf(w)>=7||S.thDead)))out.f.push('clue not usable '+JSON.stringify(out.clueUse));evA(v,w,-evG(v,w)+g0);u.pz=null}
   out.logHerTraced=L.filter(t=>/lần ra dấu vết của ngươi/.test(t)).length;if(!out.logHerTraced)out.f.push('no log when an NPC traces her');
   together=tog0;
   /* gap 4a: poison roads, NPC by what it can pay */
   const pz4=(setup)=>{v.pz=null;pzGive(v,2,"thu",w);v.inv=(v.inv||[]).filter(e=>e.k!=="giaidoc");setup(v);const inv0=(v.inv||[]).filter(e=>e.k==="giaidoc").length,b0=v.bac,s0=v.suc,u0=v.pz.until;const k=pzNpcCure(v);
     return{road:k,bac:v.bac-b0,suc:v.suc-s0,giaidocUsed:inv0-(v.inv||[]).filter(e=>e.k==="giaidoc").length,cleared:!v.pz,tuanOff:v.pz?u0-v.pz.until:null}};
   const y0=o=>{o.arts=Object.assign({},o.arts||{},{y:0})};
   out.pzRoads={item:pz4(p=>{y0(p);p.bac=0;p.suc=80;invAdd(p,{k:"giaidoc"})})/* F-LAW2-CURE: the NẶNG pick (pzNang) takes the bạc thái y first when payable, the chest antidote when not */,bac:pz4(p=>{y0(p);p.bac=500;p.suc=80}),suc:pz4(p=>{y0(p);p.bac=0;p.suc=80}),
    skilled:pz4(p=>{p.arts=Object.assign({},p.arts||{},{y:yCareT()});p.bac=500;p.suc=80}),brew:pz4(p=>{y0(p);p.bac=0;p.suc=BAL.fcond.xinSuc-1}),none:pz4(p=>{y0(p);p.bac=0;p.suc=BAL.fcond.selfSuc-1})};
   const P=out.pzRoads;if(P.item.road!=="item"||P.item.giaidocUsed!==1||!P.item.cleared)out.f.push('pz item road '+JSON.stringify(P.item));
   if(P.bac.road!=="doc"||P.bac.bac!==-FXF.docMed)out.f.push('pz bạc road '+JSON.stringify(P.bac));if(P.suc.road!=="xin"||P.suc.suc!==-BAL.fcond.xinSuc)out.f.push('pz Sức road '+JSON.stringify(P.suc));
   if(P.skilled.road!=="doc")out.f.push('pz skilled road '+JSON.stringify(P.skilled));/* F-LAW2-CURE: the NPC takes the heaviest tier it can pay (pzNang), never brew-first (F-RV17 advisory 2) */if(P.brew.road!=="self"||P.brew.suc!==-BAL.fcond.selfSuc)out.f.push('pz brew '+JSON.stringify(P.brew));if(P.none.road!==null)out.f.push('pz none '+JSON.stringify(P.none));
   /* her card prices = the table; brew odds her = NPC (same Y thuật) and the NPC's real success rate */
   {S.pz=null;pzGive(S,2,"thu",w);const d=PEND.pzcard({});const O=(d&&d.o)||[];const g=re=>O.find(o=>re.test(o.n));out.herCard=O.map(o=>o.n);
    const self=g(/Tự sắc/);out.brewOdds={her:pzSelfO(S),npc:pzSelfO(v)};S.arts=Object.assign({},S.arts||{},{y:0});v.arts=Object.assign({},v.arts||{},{y:0});if(pzSelfO(S)!==pzSelfO(v))out.f.push('brew odds differ');
    let ok=0;for(let i=0;i<N;i++){v.pz=null;pzGive(v,2,"thu",w);v.bac=0;v.suc=BAL.fcond.xinSuc-1;const u0=v.pz.until;pzNpcCure(v);if(v.pz&&v.pz.until<u0)ok++}out.brewNpcRate=+(ok/N).toFixed(3);out.brewOddsTop=BAL.odb.jface.selfO;
    if(Math.abs(ok/N-pzSelfO(v)/100)>.06)out.f.push('npc brew rate '+ok/N+' vs odds '+pzSelfO(v));
    if(O.length!==3)out.f.push('her pzcard not one flat set of 3 '+JSON.stringify(out.herCard));/* F-LAW2-CURE: NHẸ · VỪA · NẶNG */S.pz=null;v.pz=null}
   /* gap 4b: wound roads */
   const sc4=(setup,cure)=>{v.scar=null;scar70(v,2,w,"phan");v.inv=(v.inv||[]).filter(e=>e.k!=="ngocdungcao");setup(v);const n0=(v.inv||[]).filter(e=>e.k==="ngocdungcao").length,b0=v.bac,s0=v.suc,th0=v.th||0,pg0=v.scar.pg;
     const k=cure?scarNpcCure(v):scarNpcTr(v);return{road:k,bac:v.bac-b0,suc:v.suc-s0,th:(v.th||0)-th0,ndcUsed:n0-(v.inv||[]).filter(e=>e.k==="ngocdungcao").length,cure:v.scar.cure,tr:v.scar.tr,pg:v.scar.pg-pg0}};
   out.scRoads={trBac:sc4(p=>{p.bac=500;p.suc=80}),trSuc:sc4(p=>{p.bac=0;p.suc=80}),trNone:sc4(p=>{p.bac=0;p.suc=5}),
    cureItem:sc4(p=>{p.bac=0;invAdd(p,{k:"ngocdungcao"})},1),cureBuy:sc4(p=>{p.bac=500},1)};
   const C=out.scRoads;if(C.trBac.road!=="ty"||C.trBac.bac!==-BAL.fcond.tyBac||C.trBac.suc!==BAL.eff.j70.sucC||C.trBac.tr!==BAL.fcond.trW)out.f.push('scar ty '+JSON.stringify(C.trBac));
   if(C.trSuc.road!=="xin"||C.trSuc.suc!==-BAL.fcond.xinSuc+BAL.eff.j70.sucC)out.f.push('scar xin '+JSON.stringify(C.trSuc));if(C.trNone.road!==null)out.f.push('scar none '+JSON.stringify(C.trNone));
   if(C.cureItem.road!=="ndc"||C.cureItem.ndcUsed!==1||!C.cureItem.cure||C.cureItem.pg!==BAL.eff.j70.ndcW)out.f.push('scar ndc '+JSON.stringify(C.cureItem));
   if(C.cureBuy.road!=="buy"||C.cureBuy.bac!==-BAL.ag.why.g2b.face.cureBac)out.f.push('scar buy '+JSON.stringify(C.cureBuy));
   {S.th=40;v.th=40;const npcO=scarLotusO(v);let ok=0,thL=0;for(let i=0;i<N;i++){v.th=40;const r=sc4(p=>{p.bac=0},1);if(r.road==="lotus")ok++;else if(r.road==="lotusNo")thL+=r.th}
    v.th=40;out.lotus={herOdds:scarLotusO(S),npcOdds:npcO,npcRate:+(ok/N).toFixed(3),refusedThAvg:+(thL/Math.max(1,N-ok)).toFixed(2)};if(scarLotusO(S)!==scarLotusO(v))out.f.push('lotus odds differ');
    if(Math.abs(ok/N-scarLotusO(v)/100)>.06)out.f.push('npc lotus rate '+ok/N+' vs '+scarLotusO(v));if(out.lotus.refusedThAvg!==BAL.eff.j70.thLotus)out.f.push('lotus refusal cost '+out.lotus.refusedThAvg)}
   {S.scar=null;scar70(S,2,w,"phan");const d=PEND.j70scar({});out.herScarCard=((d&&d.o)||[]).map(o=>o.n);S.scar=null;v.scar=null}
   /* gap 5 */
   {const src=[...document.scripts].map(x=>x.text).join('\n');const m=src.match(/từ năm thứ 3,[^`]*`/);out.dtqHint=m?m[0]:null;if(!m||/chanceW|khả năng/.test(m[0]))out.f.push('dtq hint vu cha: '+(m&&m[0]))}/* the hint shows through the chapter system (jorigins); checked in the built source as f-odds-typed does */
   log=log0;return out},N);
  r.errs=errs;console.log(JSON.stringify(r,null,1));console.log(r.f.length||errs.length?'F-LAW1-GAPS-B FAIL':'F-LAW1-GAPS-B PASS');await b.close();process.exit(r.f.length||errs.length?1:0)}
 /* ---- economy: lives × months of real endTurn ---- */
 const LV=+(process.argv[4]||24),MO=+(process.argv[5]||48);const all=[];
 let ctx0=pg.context();for(let life=0;life<LV;life++){if(life){await ctx0.close();ctx0=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});pg=await ctx0.newPage();pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
   await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(1500);await boot()}
  const r=await pg.evaluate(([life,MO])=>{__seed(0x1234567+life*7919);for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;
   let __tk=1.8e12+life*1e9;Date.now=()=>(__tk+=1);const cnt={pzNpc:0,scNpcTr:0,scNpcCure:0,notice:0,noticeClue:0,ex:[]};
   if(typeof pzNpcCure==="function"){const a=pzNpcCure;pzNpcCure=function(p){const k=a.apply(this,arguments);if(k)cnt.pzNpc++;return k};window.pzNpcCure=pzNpcCure}
   if(typeof scarNpcTr==="function"){const a=scarNpcTr;scarNpcTr=function(p){const k=a.apply(this,arguments);if(k)cnt.scNpcTr++;return k}}
   if(typeof scarNpcCure==="function"){const a=scarNpcCure;scarNpcCure=function(p){const k=a.apply(this,arguments);if(k)cnt.scNpcCure++;return k}}
   if(typeof fxNotice==="function"){const a=fxNotice;fxNotice=function(){const k=a.apply(this,arguments);if(k)cnt.notice++;if(k===2)cnt.noticeClue++;return k}}
   const ans=()=>{for(let k=0;k<8&&Q.length;k++){const q=Q.shift();try{if(q&&Array.isArray(q.opts)&&q.opts.length){const op=q.opts[q.opts.length-1];if(op.fx&&Object.keys(op.fx).length)apply(op.fx);if(typeof op.go==='function')op.go()}}catch(e){}}Q.length=0};/* answer pending cards with their last option (accw-fuzz harness) */let neg=0;
   for(let m=0;m<MO&&!S.dead;m++){
    if(m%4===0){const V=liveRivals(true).filter(x=>!x.coop);const x=V[m%Math.max(1,V.length)],y=V[(m+1)%Math.max(1,V.length)];
     try{if(x&&y&&x!==y){pzGive(x,1+(m%2),"thu",y);if(!x.scar&&m%8===0)scar70(x,2,y,"phan");if(m%12===0){invAdd(x,{k:"giaidoc"});invAdd(y,{k:"ngocdungcao"})}}}catch(e){cnt.ex.push(String(e.message).slice(0,80))}}
    {const t0=S.turn;for(let w=0;w<40&&!S.dead&&S.turn===t0;w++){__tk+=6e4;ans();S.mg=null;S.buoi=0;try{endTurn()}catch(e){cnt.ex.push(m+':'+String(e&&e.message).slice(0,100))}}}/* frozen clock: some endTurn calls are no-ops (time guard), so step until the month turns */
    const V=liveRivals(true);for(const v of V)if((v.bac||0)<0)neg++;
   }
   const V=rivals.filter(v=>v&&!v.coop);const live=V.filter(v=>v.alive&&!v.out);
   const inv=k=>V.reduce((n,v)=>n+((v.inv||[]).filter(e=>e.k===k).length),0);
   return{life,months:S.turn,dead:!!S.dead,npcAlive:live.length,npcTot:V.length,npcSucAvg:+(live.reduce((n,v)=>n+(v.suc||0),0)/Math.max(1,live.length)).toFixed(1),
    npcBacAvg:+(live.reduce((n,v)=>n+(v.bac||0),0)/Math.max(1,live.length)).toFixed(0),negBacMonths:neg,giaidoc:inv("giaidoc"),ngocdungcao:inv("ngocdungcao"),
    stillPz:live.filter(v=>v.pz&&v.pz.until>wk()).length,stillScar:live.filter(v=>v.scar).length,cnt}},[life,MO]);all.push(r);console.error('life',life,JSON.stringify({dead:r.dead,m:r.months,al:r.npcAlive,neg:r.negBacMonths,ex:r.cnt.ex.length}))}
 const sum=k=>all.reduce((n,r)=>n+(typeof r[k]==="number"?r[k]:0),0);const c=k=>all.reduce((n,r)=>n+r.cnt[k],0);
 const S={lives:all.length,npcAliveAvg:+(sum('npcAlive')/all.length).toFixed(2),npcSucAvg:+(sum('npcSucAvg')/all.length).toFixed(1),npcBacAvg:+(sum('npcBacAvg')/all.length).toFixed(0),
  negBacMonths:sum('negBacMonths'),giaidocLeft:sum('giaidoc'),ngocdungcaoLeft:sum('ngocdungcao'),pzNpc:c('pzNpc'),scNpcTr:c('scNpcTr'),scNpcCure:c('scNpcCure'),notice:c('notice'),noticeClue:c('noticeClue'),
  exceptions:all.reduce((n,r)=>n+r.cnt.ex.length,0),firstEx:(all.find(r=>r.cnt.ex.length)||{cnt:{ex:[]}}).cnt.ex.slice(0,3),pageErrors:errs.length};
 console.log(JSON.stringify({summary:S,lives:all.map(r=>({l:r.life,m:r.months,al:r.npcAlive,suc:r.npcSucAvg,bac:r.npcBacAvg,neg:r.negBacMonths,gd:r.giaidoc,ndc:r.ngocdungcao}))}));
 await b.close()})();
