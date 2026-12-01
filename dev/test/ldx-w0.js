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
 /* ldx-w0 (E2-LDX-W0, law 3 + law 11): the Kính sự phòng ledger card (nfld, ldX) and the Tranh sủng line (stealX) never print a ZERO prize («thêm Sủng 0»).
    Forces BAL.steal.m[mode].win to real / zero / tiny / mixed / empty, opens the nfld card, reads every option's x line. usage: node dev/test/ldx-w0.js <url> */
 const bad=/(Sủng|Danh|Đức|Sức|Ân tình)\s*[+\-−]?0(?![\d.,])/;const dang=/thêm\s*(·|$)|·\s*·|thêm\s*<\/?span[^>]*>\s*<\/span>/;
 const cases={paced0:null,real:null,zero:{sung:0,danh:0},tiny:{sung:.4,danh:.3},mixed:{sung:0,danh:3},empty:{}};const rows=[];
 for(const cn in cases)for(const m of["feign","road"]){
  const r=await p.evaluate(([cn,m,cs])=>{const L=T.fresh();const v=L[0];const un=T.noNpc();const W0=JSON.parse(JSON.stringify(BAL.steal.m));
   if(cs)BAL.steal.m[m].win=Object.assign({},cs);const sg0=window.sgSee;if(cn==="paced0")window.sgSee=(x,q)=>q===S?0:x;T.toEvening();T.pin(S,v);T.ans={nfch:"Thôi",nfld:"Thôi"};T.seen={};T.flip();T.drain();un();BAL.steal.m=W0;window.sgSee=sg0;
   const pl=h=>String(h||"").replace(/<[^>]+>/g,"");const s=T.seen.nfld;return s?{n:s.opts,x:s.x.map(pl)}:null},[cn,m,cases[cn]]);
  rows.push([cn,m,r]);ok(`${cn}/${m}: nfld card seen, no zero prize`,r&&r.x.length>=2&&r.x.every(x=>!bad.test(x)&&!dang.test(x)),r)}
 /* mode of each option: opts[0] = Tranh sủng (feign), opts[1] = Chặn ngự giá (road); each mode's own win is forced in its own case */
 const fails=Object.entries(R).filter(([,v])=>!v.pass);
 for(const [cn,m,r] of rows)console.log(`${cn} ${m} :: ${r?r.x.map(x=>x.slice(0,150)).join("  ||  "):"no card"}`);
 for(const [k,v] of Object.entries(R))console.log((v.pass?"PASS ":"FAIL ")+k+(v.pass?"":"  "+JSON.stringify(v.info).slice(0,700)));
 console.log("zero-prize strings:",fails.length,"page errors:",errs.length);if(errs.length)console.log("pageerrors:",errs.slice(0,5));
 await b.close();process.exit(fails.length||errs.length?1:0)})();
