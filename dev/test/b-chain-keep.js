/* b-chain-keep (B-CHAIN-2, keeper finding 01/12 B-KIT-ROWS-9, law 3): in «Đổi người» change mode the person walking with her NOW was greyed
   («theo hầu chủ ở … · không theo được hôm nay»), not pre-selected, so «Giữ những người này» was greyed «chưa chọn ai» — she could not keep her pick.
   K1 after the first walk of the day (default pick), the chip «Đổi người» opens the picker in change mode
   K2 every person in today's pick: row NOT greyed and pre-selected (whatever her j95 row reads now: following her / on her way)
   K3 «Giữ những người này» is NOT greyed and names the same people; tapping it keeps S.ent.ids unchanged and she stays where she is
   K4 whole group: a person she picked who is NOT with her (pulled away by a deed) stays greyed (the busy rule still holds for real busy rows)
   K5 two-way: an NPC mistress's retinue already walking with her is kept by the same rule (j95sPick prev) — read-only check of the code path
   usage: node dev/test/b-chain-keep.js [url]   Exit 1 on any FAIL. */
const {chromium}=require('playwright');const path=require('path');
const URL=process.argv[2]||'file://'+path.resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof j95sEntAsk==='function'&&typeof nfOn==='function',null,{timeout:0});await p.waitForTimeout(2000);
 const R=await p.evaluate(()=>{const o={runs:[]};BAL.visit.cap=0;for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;
  const drain=()=>{for(let n=0;n<40&&Q.length;n++){const m=Q[0];if(m.opts&&m.opts.length){const i=m.opts.findIndex(x=>!x.off);try{chooseM(i<0?0:i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift()}};
  const endDay=()=>{const d=wk();S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui"});for(let n=0;n<12&&wk()===d;n++){window.__bot=1;drain();S.toMorning=0;used=4;S.buoi=B4L;nextBuoi()}drain();window.__bot=0};
  for(let run=0;run<6;run++){const r={};/* 6 lives (was 4): a life whose companion has a REAL busy row is skipped below, ≥ 2 judged */
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;quiet=false;S.rank=3;palFix();Q.length=0;S.palCer=0;
   endDay();S.buoi=0;used=0;S.place="home";Q.length=0;
   const places=Object.keys(MAPH.places).filter(k=>k!=="home"&&k!=="kn"&&k!=="dtd"&&(typeof accessOf!=="function"||(accessOf(S,k)||{ok:true}).ok));
   const k=places[run%places.length];r.k=k;try{goTo(k)}catch(e){r.err=e.message}drain();r.at=S.place;r.ids=S.ent&&S.ent.ids.slice();
   try{if(typeof j95sync==="function")j95sync()}catch(e){}
   const kh=j95kh();r.rows=(r.ids||[]).map(id=>{const x=S.roster&&S.roster.P[id]&&S.roster.P[id][kh];return x&&x.slice(0,3).join("|")});
   const N=kitNoticeList().find(x=>x.id==="entpick");r.chip=!!(N&&N.go);
   if(N&&N.go){Q.length=0;N.go();const m=Q[0];r.chg=!!(m&&m.pid==="entpick");
    if(r.chg){r.picks=m.opts.filter(c=>c.entId&&(r.ids||[]).includes(c.entId)).map(c=>({n:c.n,sel:!!c.sel,off:!!c.off,why:c.off?c.off.why:""}));
     const g=m.opts.find(c=>c.entGo);r.keep={n:g.n,off:!!g.off,x:g.x};const at0=S.place;chooseM(m.opts.indexOf(g));r.after=S.ent&&S.ent.ids.slice();r.stay=S.place===at0;r.left=Q.filter(z=>z.pid==="entpick").length}}
   /* K4: one picked person pulled away by a deed → greyed */
   if(r.ids&&r.ids.length&&S.roster){const id=r.ids[0];const e=S.roster.P[id];const kh2=j95kh();const save=e[kh2];e[kh2]=[S.place,"meet","v1","được triệu đi gặp người"];const L=j95sMine();const q=L.find(z=>z.id===id);r.k4=q?!q.free:null;e[kh2]=save}
   drain();o.runs.push(r)}
  o.npc=String(typeof j95sPick==="function")!=="undefined"&&/prev&&prev\.length/.test(document.documentElement.innerHTML);
  return o});
 const res=[];const ok=(c,m)=>res.push((c?'ok   ':'FAIL ')+m);
 console.log(JSON.stringify(R));
 /* B-RV-8 REVIEW 21 flake (1 of 6 on ceb21a16: «rows not kept»): K2/K3 judge only lives whose companions' record rows read WITH HER now
   (follow / go — her own walk); a row with a real deed (meet, shift, sleep, errand…) is a correct grey (K4's rule) and that life is skipped + printed */
 const withHer=r=>(r.rows||[]).length===(r.ids||[]).length&&(r.rows||[]).every(x=>x&&/^[^|]*\|(follow|go)\|/.test(x));
 const all=R.runs.filter(r=>r.ids&&r.ids.length&&r.at===r.k);const runs=all.filter(withHer);
 for(const r of all)if(!withHer(r))console.log(`skip ${r.k}: a companion's record row is a real busy row now ${JSON.stringify(r.rows)} (picks ${JSON.stringify(r.picks)})`);
 ok(runs.length>=2,`K1 walks with a companion: ${runs.length}/${R.runs.length}`);
 for(const r of runs){
  ok(r.chip&&r.chg,`K1 ${r.k}: chip «Đổi người» opens the change-mode picker (rows now ${JSON.stringify(r.rows)})`);
  ok(r.picks&&r.picks.length===r.ids.length&&r.picks.every(c=>c.sel&&!c.off),`K2 ${r.k}: current companions free + pre-selected ${JSON.stringify(r.picks)}`);
  ok(r.keep&&!r.keep.off,`K3 ${r.k}: «${r.keep&&r.keep.n}» not greyed · ${r.keep&&r.keep.x}`);
  ok(JSON.stringify(r.after)===JSON.stringify(r.ids)&&r.stay&&!r.left,`K3 ${r.k}: kept ${JSON.stringify(r.after)} = ${JSON.stringify(r.ids)}, stayed ${r.stay}`);
  ok(r.k4===true,`K4 ${r.k}: a picked person pulled away by a deed is still greyed (${r.k4})`)}
 ok(R.npc,'K5 NPC retinue rule (j95sPick prev) present');
 ok(!errs.length,'page errors: '+errs.length+(errs.length?' '+errs.slice(0,3).join(' | '):''));
 console.log(res.join('\n'));const f=res.filter(x=>x.startsWith('FAIL')).length;console.log(f?`b-chain-keep: ${f} FAIL`:'b-chain-keep: PASS');await b.close();process.exit(f?1:0)})();
