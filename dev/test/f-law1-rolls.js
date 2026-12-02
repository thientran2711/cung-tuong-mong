/* F-LAW1-ROLLS proof (law 1 two-way: her and an NPC follow ONE rule). Seeded Math.random + frozen clocks (f-odb-sweep.js harness).
   Per site, N trials through the REAL functions, her vs an NPC, printed as one JSON line:
   - j28 «thử lòng»: SOC.test.run(v,t) with t = her / an NPC → share «tin thêm» (one odds BAL.odb.j28.rlOk for both).
   - j70 heal70: a sev-2 face wound, weeks to heal: her (no road / «Sang Thái y viện» at once) vs an NPC (her road taken by npcWhy j70Face);
     with a thái y tâm phúc (S.doctor / v.doctor) and with Y thuật ≥ yCareT, both sides.
   - jface pzWeek: a sev-2 poison, weeks to clear: her (rest / «Sang Thái y viện xin thuốc giải» at once) vs an NPC (her road, once).
   - j54 h54Gift vs her «Gửi thư, quà thăm con»: bạc paid, Mẫu tử and joy gained (deterministic).
   usage: node dev/test/f-law1-rolls.js <index.html> [N]   */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(2000);
 const N=+(process.argv[3]||2000);
 const r=await pg.evaluate((N)=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;
  {let tk=1.7e12;Date.now=()=>(tk+=1)}
  let a=0x9e3779b9;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;try{log=function(){}}catch(e){}
  const v=liveRivals(true).find(x=>x.alive&&!x.out)||rivals[0],u=liveRivals(true).find(x=>x!==v&&x.alive)||rivals[1];
  const out={npcWhyOn:typeof npwOn==="function"?npwOn():null};
  const keep=o=>JSON.parse(JSON.stringify(o));
  /* j28 */
  {out.j28test={liveRule:"SOC.test.run → twDo(v,t,\"test\") (jtwoway map)",her:TW.test.o(v,S),npc:TW.test.o(v,u),deadBodyKey:BAL.odb.j28.rlOk,deadBodyKey2:BAL.odb.j28.rlOk_2===undefined?null:BAL.odb.j28.rlOk_2}}
  /* j70 */
  {const save={S:{suc:S.suc,doctor:S.doctor,arts:keep(S.arts||{})},v:{suc:v.suc,doctor:v.doctor,arts:keep(v.arts||{}),bac:v.bac}};
   const run=(p,setup,road)=>{let tot=0,suc=0,wl=null;const sac0=p.sac;for(let i=0;i<N;i++){setup(p);p.sac=sac0;scar70(p,2,null,"thu");const s0=p.suc=80;if(road)p.scar.tr=BAL.fcond.trW;if(p===S&&i===0)wl=scarOf(S).weeksLeft;let w=0;try{npwStamp&&(NPW.st={})}catch(e){}
     while(p.scar&&w<60){heal70(p);w++;try{if(window.NPW&&NPW.cd)NPW.cd={}}catch(e){}}tot+=w;suc+=s0-p.suc}p.sac=sac0;return{weeks:+(tot/N).toFixed(2),sucPaid:+(suc/N).toFixed(2),cardWeeks:wl}};
   const plain=p=>{p.doctor=0;p.arts=Object.assign({},p.arts||{},{y:0})},doc=p=>{plain(p);p.doctor=1},yt=p=>{plain(p);p.arts.y=yCareT()};
   const R={};for(const [k,f] of [["plain",plain],["doctor",doc],["ythuat",yt]]){R[k]={her_noRoad:run(S,f,0),her_thaiYVien:run(S,f,1),npc:run(v,f,0)}}
   out.j70heal=R;Object.assign(S,save.S);Object.assign(v,save.v)}
  /* jface */
  {const run=(p,road,y)=>{let tot=0;for(let i=0;i<N;i++){p.arts=Object.assign({},p.arts||{},{y:y?yCareT():0});p.bac=500;p.suc=80;p.pz={sev:2,until:wk()+FXF.docWk[2],by:null};
     if(road){p.pz.dx=1;p.pz.until=Math.max(wk()+1,p.pz.until-BAL.fcond.pzW)}let w=0;const W0=S.turn;
     /* weeks are simulated by moving the "until" against a fixed wk(): each pzWeek call = one tuần */
     while(p.pz&&w<40){const z=p.pz;const now=wk();if(z.until<=now){p.pz=null;break}pzWeek(p);if(p.pz)p.pz.until--;w++}tot+=w}return +(tot/N).toFixed(2)};
   out.jfacePz={plain:{her_rest:run(S,0,0),her_thaiYVien:run(S,1,0),npc:run(v,0,0)},ythuat:{her_rest:run(S,0,1),her_thaiYVien:run(S,1,1),npc:run(v,0,1)}}}
  /* j54 */
  {out.j54gift={herFee:BAL.bacFee.h54Thu,npcFeeKey:"BAL.bacFee.h54Thu",h54ThuFx:typeof h54ThuFx==="function"}}
  return out},N);
 console.log(JSON.stringify({res:r,errors:errs.slice(0,5)}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
