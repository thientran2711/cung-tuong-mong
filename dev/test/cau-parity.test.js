/* E2-PARITY-FIX-2 (law 1 + law 4; RV-E2-37 FAIL 1–2; Foreman E2 c5 ruling «law 1 wins, NO exempt row»): the «Cầu tự» set is ONE builder for her
   and every NPC. Gates (old build FAIL → new PASS):
   G1 her «Cầu tự · nhẹ» = the two-way deed TW pray: same lock (TW.pray.req) for her and an NPC with the Thái y medicine running (fert>0, pray 0),
      her card's go runs TW.pray.run (one effect), same cost BAL.tw.pray, same odds TW.pray.o.
   G2 an NPC can choose her «Cầu con · nặng»: the consort provider offers cx3:cau (AGREG), the runner AGRUN["cx3:cau"] pays BAL.gthai.cau
      {bac, suc} and gives pray AND fert BAL.gthai.cau.m months (win) or fert BAL.ag.cx2.fert.m months (fail) — her numbers.
   G3 her nặng / the NPC nặng are the SAME act object builder (cauNang): name, cost, odds odA(doer, prayO + cau.oB), lock when pray>0 && fert>0.
   node dev/test/cau-parity.test.js [file]   (file default dev/index.html). exit 1 on any FAIL */
const {chromium}=require('playwright');const path=require('path');
const FILE=process.argv[2]||path.resolve(__dirname,'../index.html');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
(async()=>{const b=await chromium.launch();
 for(const [name,w,h] of [['fold',755,1000],['ipad',1180,820]]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route(u=>/^https?:/.test(u.href)||/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/.test(u.pathname),r=>r.abort());await p.goto('file://'+FILE);await p.waitForTimeout(2500);
  await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;try{$("modal").hidden=true}catch(e){}});
  const r=await p.evaluate(()=>{const R={};const v=liveRivals(true).find(x=>x&&!x.out&&!x.preg&&x.alive!==false);R.v=!!v;if(!v)return R;
   const prep=x=>{x.preg=0;x.fake=0;x.pray=0;x.fert=0;x.bac=500;x.suc=90;x.confined=0};prep(S);prep(v);
   const C=BAL.gthai.cau,F=BAL.ag.cx2.fert,g=BAL.tw.g;
   /* G1: medicine running, no prayer: her nhẹ and the NPC's pray take the same lock */
   S.fert=F.m;v.fert=F.m;const her=(cauActs()||[]).find(a=>/^Cầu tự · nhẹ/.test(a.n));R.herLockFert=her?!!her.lock:null;R.npcReqFert=!!TW.pray.req(v);
   S.fert=0;v.fert=0;S.pray=1;v.pray=1;const her2=(cauActs()||[]).find(a=>/^Cầu tự · nhẹ/.test(a.n));R.herLockPray=her2?!!her2.lock:null;R.npcReqPray=!!TW.pray.req(v);S.pray=0;v.pray=0;
   const h3=(cauActs()||[]).find(a=>/^Cầu tự · nhẹ/.test(a.n));R.nheCost=JSON.stringify(h3&&h3.c)===JSON.stringify(twCost("pray"));R.nheOdds=h3&&h3.o===TW.pray.o(S);
   {const r0=TW.pray.run;let hit=0;TW.pray.run=function(){hit++;return r0.apply(this,arguments)};try{h3.go.call(h3)}catch(e){R.goErr=String(e)}TW.pray.run=r0;R.nheOneRun=hit===1&&S.pray===g.pray;S.pray=0}
   /* G2: the NPC can choose and run the nặng */
   R.prov=!!(AGREG.consort&&AGREG.consort.cau);let offered=false;try{if(R.prov){const N=Object.assign({},agNeeds(v));for(const need of [null,"kid"]){for(const o of AGREG.consort.cau(v,Object.assign({},N),need)||[])if(o&&o.k==="cx3:cau")offered=true}}}catch(e){R.provErr=String(e)}R.offered=offered;
   R.runner=typeof AGRUN==="object"&&typeof AGRUN["cx3:cau"]==="function";
   const runs=[];if(R.runner){const r0=Math.random;for(const forced of [0.0001,0.9999]){prep(v);const b0=v.bac,s0=v.suc;Math.random=()=>forced;let txt="";try{txt=AGRUN["cx3:cau"](v,null,{})}catch(e){txt="ERR "+e}Math.random=r0;
     runs.push({forced,bac:b0-v.bac,suc:s0-v.suc,pray:v.pray,fert:v.fert,txt:String(txt).slice(0,120)})}}R.runs=runs;
   /* G3: one builder — same name / cost / odds rule / lock for her and the NPC */
   if(typeof cauNang==="function"){prep(S);prep(v);const a=cauNang(S),n=cauNang(v);R.sameName=a.n===n.n;R.sameCost=JSON.stringify(a.c)===JSON.stringify(n.c)&&a.c.bac===-C.bac&&a.c.suc===-C.suc;
    R.oddsHer=a.o===odA(S,g.prayO+C.oB);R.oddsNpc=n.o===odA(v,g.prayO+C.oB);v.pray=2;v.fert=2;R.npcLockBoth=!!cauNang(v).lock;v.pray=0;v.fert=0}else R.noBuilder=1;
   R.C=C;R.Fm=F.m;return R});
  ok(r.v,`${name} an NPC consort to test`);
  ok(r.herLockFert===false&&r.npcReqFert===true,`${name} G1 medicine running, no prayer: her nhẹ open (lock ${r.herLockFert}) and the NPC may pray (TW.pray.req ${r.npcReqFert}) — one gate`);
  ok(r.herLockPray===true&&r.npcReqPray===false,`${name} G1 a prayer still holds: her nhẹ locked (${r.herLockPray}), NPC refused (req ${r.npcReqPray})`);
  ok(r.nheCost&&r.nheOdds,`${name} G1 her nhẹ cost = BAL.tw.pray (${r.nheCost}), odds = TW.pray.o (${r.nheOdds})`);
  ok(r.nheOneRun,`${name} G1 her nhẹ runs TW.pray.run (one effect function) ${r.goErr||''}`);
  ok(r.prov&&r.offered,`${name} G2 NPC provider consort.cau offers cx3:cau (prov ${r.prov}, offered ${r.offered}) ${r.provErr||''}`);
  const win=(r.runs||[]).find(x=>x.forced<.5),lose=(r.runs||[]).find(x=>x.forced>.5);
  ok(r.runner&&win&&win.bac===r.C.bac&&win.suc===r.C.suc&&win.pray===r.C.m&&win.fert===r.C.m,`${name} G2 NPC cx3:cau win pays ${r.C.bac} bạc ${r.C.suc} Sức, pray+fert ${r.C.m} months: ${JSON.stringify(win)}`);
  ok(r.runner&&lose&&(lose.fert===r.Fm&&!lose.pray||lose.bac===0&&lose.suc>=0&&!lose.fert),`${name} G2 NPC cx3:cau fail → fert ${r.Fm} months only (or the odds-cap soft miss: nothing paid but Sức share): ${JSON.stringify(lose)}`);
  ok(!r.noBuilder&&r.sameName&&r.sameCost&&r.oddsHer&&r.oddsNpc&&r.npcLockBoth,`${name} G3 one builder cauNang: name ${r.sameName} cost ${r.sameCost} odds her ${r.oddsHer} npc ${r.oddsNpc} lock ${r.npcLockBoth}`);
  ok(!errs.length,`${name} page errors ${errs.length} ${errs.slice(0,2).join(' | ')}`);
  await p.close()}
 await b.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})();
