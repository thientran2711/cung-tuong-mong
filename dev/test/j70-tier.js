/* E-TIER-B14e gate: j70 routes on law 2 NHẸ · VỪA · NẶNG (owner OD 27/11 ~00:46Z; replaces the old «every route offered, 2..3 cost points» rule).
   On the real build (index.html of this tree):
   C2 (E2-EV-TIER7 r2) the whole card at Bạc 0 and rich: «<act> ngay» tiered by its Tốn (BAL), ≤3 own buttons, one per tier, rising,
      a bạc ngay has its twin «…, không dùng bạc»;
   A  every live route (hand-written j70.js, jscent lò hương, composed j70sd) has a tier (how hidden, BAL.j70c.tier.vis) and its Tốn
      (need + bac + acc, tier.pts) falls in the band of the SAME tier (tier.cut) → cost and result rise together;
   B  NPC plotters (law 1): pickRoute70 over many draws returns only routes of the method's ladder — ≤3 a draw, one per tier;
   C  her «Bày mưu» card (PEND.j70start) for every act of OWN70: ≤3 route options, distinct tiers in order NHẸ → NẶNG with Tốn and hiddenness
      rising; every bạc route has its twin «…, không dùng bạc» (no Bạc, Sức of its tier) after the ladder;
   D  an NPC with 0 Bạc plotting a bạc route takes the twin: Bạc untouched, Sức paid = j70TwSuc; with Bạc she pays Bạc as before;
   E  her twin of a «pay on success» route never pays Bạc later (no p.payW);
   F  (with an old build) a LIVE save holding a running plot on EVERY live route loads in the new build: each plot keeps p.r and its route
      resolves under the SAME name; j70Tick runs; 0 page errors.
   MUTANT (env MUT=all): the ladder replaced by every route (the old rule) → must FAIL.
   usage: git show origin/main:index.html > /tmp/old.html && node dev/test/j70-tier.js [/tmp/old.html] */
const {chromium}=require('./lib/dlgs-off').pw('off')/* side-line + road dialogue scenes off: this test checks the card (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const OLD=process.argv[2]||'';const MUT=process.env.MUT||'';let VER=OLD?'old':'new';
let NEWHTML=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
if(MUT==='all')NEWHTML=NEWHTML.replace('window.j70Ladder=ladder70;','window.j70Ladder=(a,t,ms)=>{const o=[];for(const m of ms)for(const r of M70[m].R)o.push({m,r,i:tier70(r)});return o};');
if(MUT&&NEWHTML===fs.readFileSync(path.join(ROOT,'index.html'),'utf8')){console.log('FAIL mutant not applied '+MUT);process.exit(2)}
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.startsWith('/__ver/')){VER=p.slice(7);return r.end(VER)}
 if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return VER==='old'?fs.createReadStream(OLD).pipe(r):r.end(NEWHTML)}
 const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m,x)=>{if(!c)fail++;if(!c||process.env.V)console.log((c?'ok   ':'FAIL ')+m+(x!==undefined&&!c?' '+JSON.stringify(x).slice(0,500):''));return c};
const boot=()=>{try{store.set(NL_KEY,null)}catch(e){}document.getElementById('title').hidden=true;SLOT=3;start();['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
 window.__bot=1;window.quiet=1;S.srv=null;S.rank=Math.max(S.rank||0,3);S.bac=Math.max(S.bac||0,999);if(!S.maid)S.maid=newMaid(nmNew('maid'),50);if((S.staff||[]).length<4)fillStaff(S,true);
 S.kids=S.kids||[];while(S.kids.filter(k=>k.alive).length<2)S.kids.push(mkKid(S.kids.length?'f':'m',5));for(const v of liveRivals(true))if((v.staff||[]).length<2)try{fillStaff(v,true)}catch(e){}};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const URL='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();
 const ctx=await D.newDeviceContext(b,'fold',{deviceScaleFactor:1,reducedMotion:'reduce'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
 await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(VER+': '+e.message));
 const open=async()=>{const g=await D.openHost(p,URL,{timeout:120000});await g.waitForFunction(()=>typeof start==='function'&&document.getElementById('title')&&window.__ctmBuilt===1,null,{timeout:120000});return g};
 let g=await open();let saved=null;
 if(OLD){/* ---- F, LIVE side: a running plot on every live route, saved ---- */
  saved=await g.evaluate(boot=>{eval('('+boot+')')();window.__j95off=1;const z=j70();z.pl=[];const L=liveRivals(true).filter(v=>!v.confined&&!v.out);const plots=[];let i=0;
   for(const m in M70)for(const r of M70[m].R){const v=L[i++%L.length];v.bac=Math.max(v.bac||0,999);let P=null;try{P=newPlot70(v,S,m,r.id,"band")}catch(e){}
    if(!P||P.end)try{P=newPlot70(S,v,m,r.id,"own")}catch(e){}if(P&&!P.end)plots.push({id:P.id,m,r:r.id,n:r.n,need:P.need})}
   return{plots,s:JSON.stringify(ser()),routes:Object.values(M70).reduce((n,M)=>n+M.R.length,0)}},boot.toString());
  ok(saved.plots.length>=saved.routes*0.8,`LIVE: running plots saved on ${saved.plots.length} of ${saved.routes} live routes`);
  await fetch(URL+'__ver/new');g=await open()}
 /* ---- new build ---- */
 const R=await g.evaluate(boot=>{eval('('+boot+')')();window.__j95off=1;const out={A:[],B:[],C:[],C2:[],D:[],E:[]};const TT=BAL.j70c.tier;
  const ton=r=>TT.pts.need[r.nk]+TT.pts.bac[r.bk]+(r.acc?TT.pts.acc:0);
  /* A */
  for(const m in M70)for(const r of M70[m].R){const x=typeof j70Tier==="function"?j70Tier(r):{};out.A.push({m,id:r.id,t:x.t,tt:x.tt,ton:x.ton,num:r.vis===BAL.j70c.vis[r.vk]&&r.need===BAL.j70c.need[r.nk]&&r.bac===BAL.j70c.bac[r.bk]})}
  /* B: NPC draws */
  const L=liveRivals(true).filter(v=>!v.confined&&!v.out);
  for(const m in M70){const M=M70[m];const v=L[0];v.bac=999;const seen=new Set(),bad=[];let n=0;
   for(let k=0;k<60;k++){const r=pickRoute70(v,S,M);if(!r)continue;n++;seen.add(r.id)}
   const lad=j70Ladder(v,S,[m]);out.B.push({m,n,distinct:seen.size,lad:lad.map(x=>x.i),ladIds:lad.map(x=>x.r.id),inR:[...seen].every(id=>M.R.some(r=>r.id===id))})}
  /* C: her card for every act */
  for(const k in OWN70){const v=L.find(x=>(x.staff||[]).length)||L[0];let d=null;try{d=PEND.j70start({v:v.id,k})}catch(e){out.C.push({k,err:String(e).slice(0,200)});continue}
   if(!d){out.C.push({k,none:1});continue}const O=d.o.filter(o=>/^Bày mưu: /.test(o.n||""));const way=O.filter(o=>!o.twin),tw=O.filter(o=>o.twin);
   const idx=O.map(o=>d.o.indexOf(o));const R0=way.map(o=>{const nm=(o.n||"").replace(/^Bày mưu: /,"");for(const m of OWN70[k]){const r=M70[m].R.find(r=>r.n.toLowerCase()===nm);if(r)return r}return null});
   out.C.push({k,n:way.length,tiers:way.map(o=>o.tier),ton:R0.map(r=>r?ton(r):null),bac:R0.map(r=>r?r.bac:null),twins:tw.length,
    twinOk:tw.every(o=>{const c=JSON.stringify(o.fx||{});return !/"bac":-/.test(c)}),twinSuc:tw.map(o=>((o.fx||{}).suc)),twTier:tw.map(o=>o.tier),
    after:tw.every(o=>d.o.indexOf(o)>Math.max(...way.map(w=>d.o.indexOf(w)))),bacN:R0.filter(r=>r&&r.bac).length,names:O.map(o=>o.n)})}
  /* C2 (E2-EV-TIER7 r2, RV-E2-29 item 3): the whole card, ngay included, at Bạc 0 and rich: ≤3 own buttons (twins and «Thôi» aside), one per tier,
     rising (ngay's tier from its Tốn on BAL.j70c.tier: its Bạc band, no prep), and a ngay whose act costs Bạc has its twin (no Bạc) */
  for(const k in OWN70)for(const rich of [0,1]){const v=L.find(x=>(x.staff||[]).length)||L[0];const b0=S.bac;S.bac=rich?999:0;let d=null;try{d=PEND.j70start({v:v.id,k})}catch(e){}S.bac=b0;
   if(!d){out.C2.push({k,rich,none:1});continue}const own=d.o.filter(o=>!o.twin&&o.n!=="Thôi");const ng=own.find(o=>o.ng70),ngTw=d.o.find(o=>o.twin&&o.ng70);const A=ACT[k];const nb=-((A.c&&A.c.bac)||0);
   let bk="0";for(const q in BAL.j70c.bac)if(nb>=BAL.j70c.bac[q]&&BAL.j70c.bac[q]>=BAL.j70c.bac[bk])bk=q;const want=BAL.j70c.tier.cut.filter(c=>(BAL.j70c.tier.pts.bac[bk]||0)>=c).length;
   out.C2.push({k,rich,n:own.length,tiers:own.map(o=>o.tier),ng:!!ng,ngT:ng?ng.tier:null,want,nb,tw:!!ngTw,twNoBac:ngTw?!/Bạc/.test(JSON.stringify(ngTw.k||ngTw.x||"")):null,twOn:twinOn(),names:d.o.map(o=>o.n)})}
  /* D: NPC twin */
  {const v=L[1]||L[0];for(const m of ["poison","musk","bribe"]){const r=M70[m].R.find(x=>x.bac&&!x.acc&&!payWin70(M70[m],x));if(!r)continue;
   /* the rich run first: Sức its plot costs anyway (an outer wrapper's own effort) is the base; the poor one pays that + the twin's Sức */
   v.bac=999;v.suc=100;const P2=newPlot70(v,S,m,r.id,"band");const base=v.suc;out.D.push({m,r:r.id,rich:1,made:!!P2,nb:P2&&P2.nb,bac:v.bac,want:999-r.bac});
   v.bac=0;v.suc=100;const P=newPlot70(v,S,m,r.id,"band");out.D.push({m,r:r.id,made:!!P,nb:P&&P.nb,bac:v.bac,suc:v.suc,want:base-j70TwSuc(r,v.rank)})}}
  /* E: her twin of a pay-on-success route */
  {const v=L[2]||L[0];for(const m in M70){const r=M70[m].R.find(x=>x.bac&&payWin70(M70[m],x)&&x.acc!=="tsv");if(!r)continue;const P=newPlot70(S,v,m,r.id,"own",{nb:1});out.E.push({m,r:r.id,nb:P&&P.nb,payW:P&&P.payW});break}}
  return out},boot.toString());
 const T3=['NHẸ','VỪA','NẶNG'];
 const badA=R.A.filter(x=>x.t==null||x.t!==x.tt||!x.num);ok(!badA.length,`A: ${R.A.length} live routes, each Tốn in the band of its tier (and vis/need/bac = BAL.j70c tiers)`,badA.slice(0,8));
 const per={};for(const x of R.A)if(x.t!=null)(per[x.m]=per[x.m]||[0,0,0])[x.t]++;console.log('tiers per method (NHẸ/VỪA/NẶNG): '+Object.entries(per).map(([m,c])=>m+' '+c.join('/')).join(' · '));
 for(const x of R.B){ok(x.n>0&&x.inR&&x.lad.length<=3&&new Set(x.lad).size===x.lad.length&&x.lad.every((t,i)=>!i||t>x.lad[i-1]),`B ${x.m}: NPC ladder ${x.lad.map(t=>T3[t]).join(' · ')} (one route per tier)`,x);
  ok(x.distinct<=Math.max(3,x.lad.length)*3,`B ${x.m}: NPC picks within ladders (${x.distinct} distinct over ${x.n} draws)`,x)}
 for(const x of R.C){if(x.err||x.none){ok(false,`C ${x.k}: card`,x);continue}
  const rise=x.tiers.every((t,i)=>!i||t>x.tiers[i-1])&&x.ton.every((t,i)=>!i||t>x.ton[i-1]);
  ok(x.n>=1&&x.n<=3&&rise,`C ${x.k}: «Bày mưu» ${x.n} routes, tiers ${x.tiers.map(t=>T3[t]).join(' · ')}, Tốn ${x.ton.join(' < ')}`,x);
  ok(x.twins===x.bacN&&x.twinOk&&x.after&&x.twinSuc.every(s=>s<0),`C ${x.k}: ${x.twins} bạc twins (no Bạc, Sức ${x.twinSuc.join('/')}) after the ladder`,x)}
 for(const x of R.C2){if(x.none){ok(false,`C2 ${x.k}: card`,x);continue}const up=x.tiers.every((t,i)=>!i||t>x.tiers[i-1]);
  ok(x.n>=1&&x.n<=3&&up,`C2 ${x.k} ${x.rich?'rich':'Bạc 0'}: ${x.n} own buttons, tiers ${x.tiers.map(t=>T3[t]).join(' < ')} (one per tier)`,x);
  if(x.ng)ok(x.ngT===x.want,`C2 ${x.k}: «ngay» tier ${T3[x.ngT]} = its Tốn on BAL (Bạc ${x.nb})`,x);
  ok(!(x.nb>0&&x.twOn)||(x.tw&&x.twNoBac),`C2 ${x.k} ${x.rich?'rich':'Bạc 0'}: ${x.nb>0?'bạc «ngay» has its twin (no Bạc)':'no bạc ngay, no twin needed'}`,x)}
 ok(R.C2.length>=2*R.C.length,'C2 run '+R.C2.length);
 for(const x of R.D)ok(x.made&&(x.rich?(!x.nb&&x.bac===x.want):(x.nb&&x.bac===0&&x.suc===x.want)),`D ${x.m}/${x.r}: NPC ${x.rich?'with Bạc pays Bạc':'with 0 Bạc takes the twin (Sức)'}`,x);
 ok(R.D.length>=4,'D: NPC twin cases run '+R.D.length);for(const x of R.E)ok(x.nb&&!x.payW,`E ${x.m}/${x.r}: her twin never pays Bạc on success`,x);ok(R.E.length>=1,'E run');
 if(saved){const F=await g.evaluate(s=>{try{store.set(NL_KEY,null)}catch(e){}document.getElementById('title').hidden=true;deser(JSON.parse(s.s));const z=j70();
   const res=s.plots.map(x=>{const P=(z.pl||[]).find(p=>p.id===x.id);const r=P&&pr70(P);return{id:x.r,m:x.m,ok:!!P&&P.r===x.r&&!!r&&r.n===x.n&&P.need===x.need,n:r&&r.n}});
   let tick=null;try{for(let i=0;i<3;i++)j70Tick();tick=true}catch(e){tick=String(e).slice(0,200)}return{res,tick}},saved);
  const bad=F.res.filter(x=>!x.ok);ok(!bad.length,`F: ${F.res.length} saved running plots keep p.r and their route by name`,bad.slice(0,8));ok(F.tick===true,'F: j70Tick on the old save',F.tick)}
 ok(errs.length===0,'0 page errors '+(errs[0]||''));
 console.log(fail?`J70 TIER: ${fail} FAIL${MUT?' (mutant '+MUT+')':''}`:`J70 TIER: ALL PASS (${R.A.length} routes, ${R.C.length} acts${saved?', old save '+saved.plots.length+' plots':''})`);
 await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
