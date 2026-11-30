/* N7b real taps (law 12: Samsung Fold 755x1000 + iPad 1180x820): two sample rows of the role-parity fix, her side by taps, the NPC side through the same engine.
   (1) «Ban cho kẻ hầu» (jseason ssBan): Tư trang → a tea pack → the button → her close maid gets it (lòng +BAL.stip.ban.maid); NPC: cx3:ban (jagacts3) runs ssBan.
   (2) «Xử trí» door on her close maid → «Điều đi việc ngoài» (jsrvroad srNgoaiSet); NPC: srNpcWho → srNgoaiSet (the monthly pass srNpcMonth).
   usage: node dev/test/n7b-parity-taps.js [dev/index.html] [outdir]   → PNG shots + one JSON line per device; exit 1 on a failed check */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const HTML=process.argv[2]||'dev/index.html',OUT=process.argv[3]||'/tmp/n7b-taps';fs.mkdirSync(OUT,{recursive:true});
const DEV=[["fold",755,1000],["ipad",1180,820]];let bad=0;
(async()=>{const b=await chromium.launch();
 for(const [nm,w,h] of DEV){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route(u=>/\.(mp3|ogg|mp4|webm)$/.test(u.pathname),r=>r.abort());await p.goto('file://'+path.resolve(HTML),{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
  await p.evaluate(()=>{let sd=20261118;Math.random=()=>{sd=(sd*16807)%2147483647;return (sd-1)/2147483646};localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;
   S.inv.push({k:"tragoi",d:S.turn});S.maid.loyal=60;try{closeModal()}catch(e){}render()});
  /* the new-life intro layers (scene loading card, the day title, the first reward pop-up) are dismissed as a player would, before the taps */
  const clear=async()=>{for(let i=0;i<6;i++){const n=await p.evaluate(()=>{let c=0;for(const id of ["klife","kmrew","kdaytc"]){const e=document.getElementById(id);if(e&&getComputedStyle(e).display!=="none"&&getComputedStyle(e).pointerEvents!=="none"){e.remove();c++}}return c});if(!n)break;await p.waitForTimeout(300)}};await p.waitForTimeout(1500);await clear();
  const R={dev:nm};
  /* (1) her side, taps */
  await p.click('[data-tab=inv]',{timeout:8000});await p.waitForTimeout(600);
  const tile=p.locator('[data-kinvkey="tutrang"][title^="Trà"]').last();await tile.scrollIntoViewIfNeeded();await clear();await tile.click();await p.waitForTimeout(700);
  await p.screenshot({path:`${OUT}/${nm}-1-ban-menu.png`});
  const l0=await p.evaluate(()=>({loy:S.maid.loyal,bag:(S.maid.inv||[]).length,inv:S.inv.filter(e=>e.k==="tragoi").length}));
  const btn=p.locator('button[data-kinvact="ban"]');R.banBtn=await btn.count();if(R.banBtn){await btn.first().click();await p.waitForTimeout(700)}
  await p.screenshot({path:`${OUT}/${nm}-2-ban-done.png`});
  const l1=await p.evaluate(()=>({loy:S.maid.loyal,bag:(S.maid.inv||[]).length,inv:S.inv.filter(e=>e.k==="tragoi").length,log:String((S.log||[])[0]||document.querySelector('#log, .klog')?.textContent||"").replace(/<[^>]+>/g,"").slice(0,160)}));
  R.her1={before:l0,after:l1};const ok1=R.banBtn>0&&l1.loy-l0.loy===await p.evaluate(()=>BAL.stip.ban.maid)&&l1.bag===l0.bag+1&&l1.inv===l0.inv-1;
  /* (1) NPC side: the same ssBan through cx3:ban */
  R.npc1=await p.evaluate(()=>{const v=liveRivals(true).find(x=>!x.out&&!x.queen&&x.maid);v.inv=(v.inv||[]).concat([{k:"tragoi",d:S.turn},{k:"tragoi",d:S.turn},{k:"tragoi",d:S.turn}]);v.maid.loyal=50;
   const ix=p3BanIx(v),l=v.maid.loyal,n=(v.maid.inv||[]).length;const r=AGRUN["cx3:ban"](v);return{ix,txt:r,loy:[l,v.maid.loyal],bag:[n,(v.maid.inv||[]).length]}});
  const ok1n=R.npc1.ix>=0&&R.npc1.bag[1]===R.npc1.bag[0]+1&&R.npc1.loy[1]>R.npc1.loy[0];
  /* (2) her side: the «Xử trí» door on her close maid, at home */
  await p.evaluate(()=>{try{closeModal()}catch(e){}/* B-RV-3: a motion box queued by the life (kitReward «Hộp gấm · Mẫu thân tặng», j93 .kmov) can stand over the door — clear the motion layer first */try{KMQ.length=0;document.querySelectorAll(".kmov").forEach(e=>e.remove())}catch(e){}tab="act";goTo("home");Q.length=0;render()});await p.waitForTimeout(700);
  const who=await p.evaluate(()=>{const P=(S.visit&&S.visit.people)||[];return P.findIndex(x=>x.kind==="maid")});R.maidAt=who;
  let ok2=false;
  if(who>=0){await p.evaluate(i=>{try{PEND.door?pushDil(mkP("door",{k:"xtri",i}),"Xử trí"):0;render()}catch(e){console.error(e)}},who);await p.waitForTimeout(700);
   await p.screenshot({path:`${OUT}/${nm}-3-xutri-door.png`});
   const b2=p.locator('#modal button',{hasText:'Điều đi việc ngoài'});R.ngoaiBtn=await b2.count();
   const s0=await p.evaluate(()=>({ng:!!S.maid.ngoai,loy:S.maid.loyal}));
   if(R.ngoaiBtn){await b2.first().click();await p.waitForTimeout(800);const c=p.locator('#modal button',{hasText:/^(Làm|Chọn|Đồng ý|Xác nhận)/});if(!(await p.evaluate(()=>!!S.maid.ngoai))&&await c.count()){await c.first().click();await p.waitForTimeout(600)}}
   await p.screenshot({path:`${OUT}/${nm}-4-ngoai-done.png`});
   const s1=await p.evaluate(()=>({ng:!!S.maid.ngoai,loy:S.maid.loyal}));R.her2={before:s0,after:s1};ok2=s1.ng&&s0.loy-s1.loy===await p.evaluate(()=>BAL.srvRoad.ngoai.loy)}
  /* (2) NPC side: srNpcWho picks a servant she half-trusts, srNgoaiSet sends her out (the same function) */
  R.npc2=await p.evaluate(()=>{const v=liveRivals(true).find(x=>!x.out&&(x.staff||[]).length);if(!v)return{none:1};const s=v.staff[0];s.tin=BAL.srvRoad.npc.ngoaiTin-5;delete s.ngoai;const who=srNpcWho(v,false).includes(s);const l=s.loyal;const txt=srNgoaiSet(v,s,true);return{who,txt,ng:!!s.ngoai,loy:[l,s.loyal]}});
  const ok2n=R.npc2.who&&R.npc2.ng;
  R.ok={her1:ok1,npc1:ok1n,her2:ok2,npc2:ok2n};R.errs=errs.slice(0,3);if(!(ok1&&ok1n&&ok2&&ok2n)||errs.length)bad++;console.log(JSON.stringify(R));await p.close()}
 await b.close();console.log(bad?"FAIL "+bad:"PASS");process.exit(bad?1:0)})();
