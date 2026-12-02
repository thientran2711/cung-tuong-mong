/* review/balance-core unit checks (nobc: LIVE start values + no growth curve, D «A + drop growth/start»): start arts table, one course ladder, old-save migration,
   night odds from BAL.steal.m, rungDown, Emperor's month art, mode losses. usage: node dev/test/balance-core.js <index.html> → PASS/FAIL, exit 1 on FAIL */
const {chromium}=require('./lib/boot-life').pw(require('playwright'))/* boot-life: every life starts sync (__lifeStart, lib/boot-life.js) */;const path=require('path');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1000,height:755}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());await p.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const R=await p.evaluate(()=>{window.render=function(){};const out=[];const ok=(n,c,d)=>out.push([n,!!c,d===undefined?"":JSON.stringify(d)]);
  const go=k=>{window.__forceOrigin=k;for(let i=0;i<60;i++){try{localStorage.clear()}catch(e){}__lifeStart();if(S.origin.k===k)break}Q.length=0;S.mg=0};
  /* F-REDTESTS 01/12: start VALUES = the ONE table BAL.start.o (review/f-origin, owner OD:L1485; j2 start reads origStartRow(k), ORIGINS keep no
     start number). Read from BAL, never typed here (law 4): a [lo,hi] roll lands in [lo,hi], a plain number is that value. Fields start() takes
     straight from the row: Sắc / Tài / Tâm cơ / Đức / Sức (the money / court-mood fields move with start events, checked by dev/test/f-origin.js). */
  const SF=["sac","tai","tamco","duc","suc"],inRow=(r,f)=>{const x=r[f],v=S[f];return Array.isArray(x)?v>=x[0]&&v<=x[1]:v===x};
  for(const O of ORIGINS){const k=O.k;go(k);if(S.origin.k!==k)continue;const row=origStartRow(k);
   ok(`${k}: Sắc/Tài/Tâm cơ/Đức/Sức = BAL.start.o row`,!!row&&SF.every(f=>inRow(row,f)),{got:SF.map(f=>S[f]),row:row&&SF.map(f=>row[f])});
   {const A=originArts(k,S.st&&S.st.f14&&S.st.f14.road),T=BAL.art.tier;ok(`${k}: arts = BAL.orig.art row (one table) at the ladder floor`,ARTS.every(a=>artPts(S,a.k)===(A[a.k]?T[A[a.k]]:0))&&Object.keys(A).filter(a=>!ARTS.some(x=>x.k===a)).every(v=>S.vir[v]===A[v]),{arts:ARTS.map(a=>artPts(S,a.k)),row:A})}}
  /* F-RV14: NPCs are created by the SAME table (review/f-origin, OD:L1485; j8 rstats npcOrigRow, else BAL.start.npc.def) minus the player-only
     lift (BAL.start.npc.lift) — the old typed «sac>=40 && tai>=30» was stale and went red ~1 run in 10 (Tài 25–29 is a legal roll) */
  go("tt");const v=liveRivals(true)[0],NO=v&&(npcOrigRow(v)||BAL.start.npc.def),LF=(v&&npcOrigRow(v)&&BAL.start.npc.lift[agOrg(v)])||{},iv=(x,d,y)=>Array.isArray(x)?y>=x[0]-d&&y<=x[1]-d:y===x-d;
  ok("NPC start = BAL.start.o row of her origin (npc.def without one), no p.org",!!v&&!v.org&&iv(NO.sac,0,v.sac)&&iv(NO.tai,LF.tai||0,v.tai),v&&{org:v.org,sac:v.sac,tai:v.tai,row:[NO.sac,NO.tai],lift:LF.tai||0});
  /* ladder */const P={arts:{cam:0},artp:{cam:0}};let n=0;while(P.arts.cam<5&&n<500){crsPush(P.arts,P.artp,"cam",2);n++}
  ok("ladder: 2-point lessons to Tông sư take 40–70 lessons (OD 16/11 23:00Z «lên 100 quá nhanh»: old ladder 8; OD 25/11 23:52Z «bao giờ mới lên bậc»: review/balance-pace curve ~50)",n>=40&&n<=70,n);ok("Tông sư = 100 points",artPts(P,"cam")===100);
  ok("tier names from BAL.art.nm",artNm(3)===BAL.art.nm[3]);ok("artO = BAL.art.odds[bậc]",artO({arts:{y:3}},"y")===BAL.art.odds[3]);
  /* NPC and her: same points for the same lesson */go("muoi");S.arts.ky=0;S.artp.ky=0;const w=liveRivals(true)[1];w.arts.ky=0;w.artp.ky=0;addArt("ky",3);addArtP(w,"ky",3);
  ok("two-way: addArt(her) = addArtP(NPC)",artPts(S,"ky")===artPts(w,"ky"),[artPts(S,"ky"),artPts(w,"ky")]);
  /* old save */const old={arts:{cam:3,ky:5},artp:{cam:4,ky:0},vir:{dung:2},virp:{dung:3}};crsMigrate(old);
  ok("old save keeps its bậc, progress share moves",old.arts.cam===3&&old.arts.ky===5&&Math.abs(old.artp.cam-4/5*artNeed(3))<.2&&old.vir.dung===2,old);
  /* nobc: NO growth curve (LIVE growth): a gain of Tâm cơ at 50 lands whole, her and an NPC alike (two-way) */S.tamco=50;apply({tamco:20});w.tamco=50;ap(w,{tamco:20});
  /* CANON OVERWRITE (sếp FINAL 26/11 ~23:24Z + ~23:55Z): Sắc · Tài · Tâm cơ now go through the ONE stat-pace rule (size band + slowdown, jstatpace spG / BAL.stp.abs);
     the old BAL.grow curve stays gone; her and the NPC get the same gain (law 1) */
  ok("Tâm cơ +20 at 50 = the stat-pace rule (band + slowdown), her and the NPC the same",S.tamco===w.tamco&&S.tamco>50&&S.tamco<70&&S.tamco-50===spG("tamco",{},50,20,0,0,1),[S.tamco,w.tamco]);ok("BAL.grow is gone",typeof BAL.grow==="undefined"&&typeof growScale==="undefined");
  /* night odds */S.sung=40;S.sac=60;const f=oSteal(S,"feign"),r=oSteal(S,"road");S.sung=10;S.sac=85;const f2=oSteal(S,"feign"),r2=oSteal(S,"road");
  ok("Tranh sủng rides on Sủng, Chặn ngự giá on Sắc",f>r&&r2>f2,[f,r,f2,r2]);ok("oKeep is a number 5..95",oKeep(S)>=5&&oKeep(S)<=95,oKeep(S));
  ok("rungDown drops one word rung",oddsLv(rungDown(60,1))===oddsLv(60)-1&&rungDown(20,1)>=5,[rungDown(60,1),rungDown(20,1)]);
  S.emp.ea=null;empArtMonth();const ea=empArt();ok("Emperor's month art: one favoured, one disfavoured, different",ea&&ea.f!==ea.d&&ARTS.some(a=>a.k===ea.f),ea);
  tmPlace(S,BAL.steal.ea.mat);S.eaK=-1;eaLearn(true);ok("Tai mắt ≥ ea.mat (real spies, tmPlace) knows it at the month start",S.mat<BAL.steal.ea.mat||eaKnows(S),S.mat);
  for(const k of ARTS.map(a=>a.k)){S.arts[k]=0;S.artp[k]=0}S.arts[ea.f]=3;const fav=oSteal(S,"road");S.arts[ea.f]=0;S.arts[ea.d]=3;const dis=oSteal(S,"road");S.arts[ea.d]=0;const none=oSteal(S,"road");
  ok("favoured art up, disfavoured art down",fav>none&&dis<none,[fav,none,dis,ea,empArt(),S.turn]);
  /* r1 note 6: the shown word leaves out the month art she does not know */{for(const k of ARTS.map(a=>a.k)){S.arts[k]=0;S.artp[k]=0}S.arts[ea.f]=3;S.eaK=-1;const tr=oSteal(S,"road"),sh=stealShown(S,"road");S.eaK=S.turn;const sh2=stealShown(S,"road");S.arts[ea.f]=0;
   ok("stealShown: unknown month art → shown odds without it; known → the true odds",sh<tr&&sh2===tr,[tr,sh,sh2])}
  /* F2 (r1): every person uses HER OWN best art (an NPC with Thêu while she has Cầm), Thêu/Nấu count like any art */
  {const z=liveRivals(true)[2]||w;for(const k of ARTS.map(a=>a.k)){S.arts[k]=0;S.artp[k]=0;z.arts[k]=0;z.artp[k]=0}S.arts.cam=3;z.arts.theu=3;S.emp.ea={m:S.turn,f:"theu",d:"cam"};
   ok("NPC night art bonus = her own best art (Thêu favoured → up), hers (Cầm disfavoured → down)",stealArtB(z,"road")>0&&stealArtB(S,"road")<0&&stBestArt(z).k==="theu"&&stBestArt(S).k==="cam",[stealArtB(z,"road"),stealArtB(S,"road")]);
   S.emp.ea={m:S.turn,f:"nau",d:"theu"};ok("disfavoured Thêu lowers the NPC who is best at it",stealArtB(z,"feign")<0,stealArtB(z,"feign"));z.arts.theu=0;S.arts.cam=0;S.emp.ea=ea}
  const s0=S.sung,d0=S.danh;stealFail(S,w,"road");ok("Chặn ngự giá failure = BAL.steal.m.road.lose",Math.abs((S.sung-s0)-BAL.steal.m.road.lose.sung)<=2/* sg(): the Emperor's trait scales Sủng */&&S.danh===Math.max(0,d0+(BAL.steal.m.road.lose.danh||0)),[S.sung-s0,S.danh-d0]);
  ok("word() reads BAL.odds.cut (the one ladder)",word(BAL.odds.cut[3])==="Có cơ"&&word(BAL.odds.cut[3]-1)==="Tùy duyên");
  ok("ARTFX texts print BAL.art.stUp",ARTFX.cam[0].startsWith(`Tài +${BAL.art.stUp}`),ARTFX.cam[0]);
  return out});
 let bad=0;for(const [n,c,d] of R){console.log(`${c?"PASS":"FAIL"} | ${n} | ${d}`);if(!c)bad++}console.log("page errors:",errs.length,errs.slice(0,3).join(" | "));
 await b.close();process.exit(bad||errs.length?1:0)})();
