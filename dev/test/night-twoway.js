/* night-twoway (LAW 1 two-way, owner 30/11 ~06:20Z «khi người khác được lật thẻ bài thì tao lại không thấy cái option này»):
   the 10-night ledger (jledger) lets the NPCs contest every not-played night of the tuần, hers included; she was offered a try only when an NPC
   held the PLAYED tối, and the played tối is hers whenever she has a night (OD:L1392). Now, right after her played-tối choice (held / kept /
   sat out — never after her own attack), she gets the SAME 10-second card for the tuần's first NPC night she can serve (jnf ldAsk, pid nfld).
   Cases:
     1 she holds the played tối + an NPC night later in the tuần → after «Thôi» on her card, the nfld card: «Tranh sủng · Chặn ngự giá · Thôi»,
       odds word + thành + hỏng before (law 3), the night named by its day
     2 Tranh sủng that succeeds → that day is HERS in the book (e.c, e.s, e.o), true line «Ngày N: …», and at the week's settle she gets the
       extra-night line + one more night record; the day is never contested again
     3 Chặn ngự giá that fails → the mode's own loss applied (real numbers in the line), the day stays the NPC's
     4 Thôi → no try, the day is contested at the settle as before (NPCs only)
     5 she attacked on the played tối (an NPC held it) → no second card
     6 her try is one of that night's batch: same odds function (nfOdds), the NPCs of that night roll with her
   usage: node dev/test/night-twoway.js <url>   (exit 0 = all pass) */
const {chromium}=require('./lib/dlgs-off').pw('tap');const [,,URL]=process.argv;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof nfOn==='function'&&typeof window.ldMineDay==='function',null,{timeout:0});await p.waitForTimeout(2000);
 await p.evaluate(()=>{window.T={};BAL.visit.cap=0;BAL.ag.emp.custom=[0,0];
  T.fresh=()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;window.__bot=1;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;S.preg=0;S.pregUnk=0;S.cyc=null;S.cyb=Object.assign(S.cyb||{},{lie:wk(),rk:wk(),rv:"lui"});
   const L=liveRivals(false).filter(v=>nightCh(v)>0&&!v.coop);L.forEach(v=>{v.preg=0});return L};
  T.ans={nfch:"Thôi",nfld:"Thôi"};T.seen={};
  T.drain=(max=80)=>{for(let n=0;n<max&&Q.length;n++){const m=Q[0];const o=m.opts||m.o;
    if(o&&o.length){let i=m.pid in T.ans?o.findIndex(x=>x.n===T.ans[m.pid]):o.findIndex(x=>!/Cáo bệnh|Tiến cử|Thôi/.test(x.n||""));if(i<0)i=o.findIndex(x=>x.n==="Thôi");if(i<0)i=0;
     if(m.pid==="nfch"||m.pid==="nfld")T.seen[m.pid]={opts:o.map(x=>x.n),x:o.map(x=>x.x||""),h:m.h};try{chooseM(i)}catch(e){Q.shift()}if(Q[0]===m)Q.shift()}else Q.shift()}};
  T.toEvening=()=>{let g=0;while((S.buoi||0)<B4L&&g++<8){T.drain();used=4;nextBuoi()}T.drain()};
  T.noNpc=()=>{const sw=window.stealWant;window.stealWant=()=>({u:0,p:0,mode:null});const kp=BAL.steal.keep.npcP;BAL.steal.keep.npcP=0;return()=>{window.stealWant=sw;BAL.steal.keep.npcP=kp}};
  /* the played tối goes to `pl` (S or an NPC); day index 4 (ngày base+5) to NPC v as a «pick»; every other day blank */
  T.pin=(pl,v)=>{const lp=window.ldPin;window.ldPin=function(){window.ldPin=lp;const L=window.ldRoll();L.days.forEach((e,i)=>{e.w=null;e.y="blank";delete e.c;delete e.s});
    L.p=0;L.days[0].w=pl===S?"me":pl.id;L.days[0].y="pick";L.days[4].w=v.id;L.days[4].y="pick";return pl}};
  /* the given values feed ONLY the night's own rolls (nfResolve tries); any other draw stays random */
  T.seq=a=>{const mr=Math.random;let i=0;Math.random=()=>/\bnfResolve\b/.test(new Error().stack||"")?(i<a.length?a[i++]:.5):mr();return()=>{Math.random=mr}};
  T.flip=()=>{S.toMorning=0;used=4;S.buoi=B4L;nextBuoi()};
  T.endDay=()=>{const d=wk();for(let g=0;g<12&&wk()===d;g++){T.drain();S.toMorning=0;used=4;S.buoi=B4L;nextBuoi()}T.drain()};
 });
 const R={};const ok=(k,c,info)=>{R[k]={pass:!!c,info}};
 /* 1 + 2: she holds the played tối; she takes the NPC night with Tranh sủng (roll .01) */
 let r=await p.evaluate(()=>{const L=T.fresh();const v=L[0];const un=T.noNpc();T.toEvening();T.pin(S,v);T.ans={nfch:"Thôi",nfld:"Tranh sủng"};
  const n0=S.nights||0,v0=v.nights||0;const lg0=S.logSeq||0;const us=T.seq([.01]);T.flip();T.drain();us();
  const Ld=window.ldNow&&window.ldNow();const e=Ld&&Ld.days[4];const lines=(S.logs||[]).slice(0,40).map(x=>String(x)).filter(s=>/Ngày \d+|thêm một đêm/.test(s));
  const st={c:e&&e.c,w:e&&e.w,s:e&&e.s,o:e&&e.o,meId:"me",v:v.id};T.endDay();un();
  const lines2=(S.logs||[]).slice(0,80).map(x=>String(x)).filter(s=>/thêm một đêm/.test(s));
  return{seen:T.seen.nfld||null,st,lines,lines2,nights:(S.nights||0)-n0,vN:(v.nights||0)-v0,d:e&&e.d}});
 const s1=r.seen;
 ok("1 nfld card after her own played tối: Tranh sủng / Chặn ngự giá / Thôi, odds word + thành + hỏng, named night",
  s1&&s1.opts.join("/")==="Thôi/Chặn ngự giá/Tranh sủng"/* CHAIN-AUDIT CA-E1: Nhẹ · Vừa · Nặng order */&&/thành: Hoàng thượng sang cung ngươi đêm ấy: .+ · hỏng: /.test(s1.x[2])&&/thành: .+ · hỏng: /.test(s1.x[1])&&s1.x[2].split(" · ")[0].length>2&&new RegExp(`Đêm (mồng|ngày) ${r.d}`).test(s1.h),r.seen);
 ok("2 her win → the day is hers in the book, true line, extra-night record at the settle",r.st.c===1&&r.st.w==="me"&&r.st.s===1&&r.st.o===r.st.v&&r.lines.some(s=>new RegExp(`Ngày ${r.d}: .*cung ngươi`).test(s.replace(/<[^>]+>/g,"")))&&r.lines2.length>=1&&r.nights>=2&&r.vN===0,r);
 /* 3: Chặn ngự giá that fails → the mode's own loss, the day stays the NPC's */
 r=await p.evaluate(()=>{const L=T.fresh();const v=L[1]||L[0];const un=T.noNpc();T.toEvening();T.pin(S,v);T.ans={nfch:"Thôi",nfld:"Chặn ngự giá"};
  const lose=stealLose("road");const k=Object.keys(lose)[0];const AL=[];const lg=log;log=function(h){AL.push(String(h));return lg.apply(this,arguments)};
  let b0=null,b1=null;const gm=window.ldContestMe;window.ldContestMe=function(){b0=S[k];try{return gm.apply(this,arguments)}finally{b1=S[k];window.ldContestMe=gm}};
  const us=T.seq([.99]);T.flip();T.drain();us();log=lg;
  const Ld=window.ldNow();const e=Ld.days[4];const ln=AL.map(x=>x.replace(/<[^>]+>/g,"")).filter(s=>/Ngày \d+:/.test(s));un();
  return{k,lose:lose[k],delta:b1-b0,c:e.c,w:e.w,v:v.id,ln}});
 ok("3 failed Chặn ngự giá → its own loss (real number), the day stays the NPC's",r.c===1&&r.w===r.v&&r.ln.some(s=>/không động lòng/.test(s))&&(r.delta<0||r.lose===0),r);
 /* 4: Thôi → no try; the day is contested only at the settle (e.c unset) */
 r=await p.evaluate(()=>{const L=T.fresh();const v=L[0];const un=T.noNpc();T.toEvening();T.pin(S,v);T.ans={nfch:"Thôi",nfld:"Thôi"};T.seen={};T.flip();T.drain();
  const e=window.ldNow().days[4];un();return{seen:!!T.seen.nfld,c:e.c,w:e.w,v:v.id,tried:!!(S.ntTry&&S.ntTry.ids.includes("me"))}});
 ok("4 Thôi → nothing taken, the day left to the settle",r.seen&&!r.c&&r.w===r.v,r);
 /* 5: an NPC holds the played tối and she attacks there → no second card */
 r=await p.evaluate(()=>{const L=T.fresh();const v=L[0],w=L[1];const un=T.noNpc();T.toEvening();T.pin(v,w);T.ans={nfch:"Tranh sủng",nfld:"Tranh sủng"};T.seen={};const us=T.seq([.99]);T.flip();T.drain();us();un();
  return{nfch:T.seen.nfch&&T.seen.nfch.opts,nfld:!!T.seen.nfld}});
 ok("5 her attack on the played tối → no second card",r.nfch&&r.nfch.includes("Tranh sủng")&&!r.nfld,r);
 /* 6: her try joins that night's NPC batch (an NPC attacker of that night rolls in the same resolve) */
 r=await p.evaluate(()=>{const L=T.fresh();const v=L[0],w=L[1];T.toEvening();T.pin(S,v);T.ans={nfch:"Thôi",nfld:"Tranh sủng"};
  const sw=window.stealWant;window.stealWant=(a,t)=>a===w&&t===v?{u:1,p:1,mode:"feign"}:{u:0,p:0,mode:null};const kp=BAL.steal.keep.npcP;BAL.steal.keep.npcP=0;
  const nr=window.nfResolve;let batch=null;const ST=window.__stealSt=window.__stealSt||[];const n0=ST.length;const us=T.seq([.99,.99]);T.flip();T.drain();us();window.stealWant=sw;BAL.steal.keep.npcP=kp;
  const add=ST.slice(n0).filter(x=>!x.live);return{n:add.map(x=>x.n),e:window.ldNow().days[4].c}});
 ok("6 one batch: her try + the NPC's try of that night resolved together",r.e===1&&r.n.includes(2),r);
 const fails=Object.entries(R).filter(([,v])=>!v.pass);
 for(const [k,v] of Object.entries(R))console.log((v.pass?"PASS ":"FAIL ")+k+(v.pass?"":"  "+JSON.stringify(v.info).slice(0,700)));
 if(errs.length)console.log("pageerrors:",errs.slice(0,5));
 await b.close();process.exit(fails.length||errs.length?1:0)})();
