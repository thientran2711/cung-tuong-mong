/* f-origin — PER-ORIGIN START STATS FROM ONE TABLE (owner OD:L1485 16/11 ~23:08Z; restored 30/11 ~05:40Z / ~14:40Z; law 4 ONE CORE, law 14)
   node dev/test/f-origin.js [dev/index.html]
   1 one table: BAL.start.o has a row for EVERY player origin (ORIGINS incl. cnv + country branches ORIGIN_BR) with every start key;
     no ORIGINS / ORIGIN_BR entry keeps a start number (o / th / hh); start() and j42 srvInit type no start number and read the table
   2 new game: for every origin (forced, 12 seeds) her start Sắc / Tài / Tâm cơ / Đức / Sức / Danh / Sủng / Bạc / Thái hậu (+ cnv tin) = her row
     (a range: inside [lo,hi]; a value: equal)
   3 fits the origin, balanced (no origin stronger overall): the sum of the means of Sắc+Tài+Tâm cơ+Đức+Sức = that origin's LIVE sum (±1.5);
     best stat above the mean of all origins, weak stat below it; no origin ≥ another on EVERY stat (Sắc Tài Tâm cơ Đức Sức Danh Sủng Bạc Thái hậu)
   4 old saves untouched (her AND the NPCs): a save serialised before a change of BAL.start.o loads with the same stats (the table is read only by a NEW life)
   2b NPC consorts (law 1): a new consort with an origin row (agOrg) starts on it
   5 no page errors */
const {chromium}=require('playwright');const URL0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+require('path').resolve(URL0);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
/* LIVE sums (origin/main 4a8c627b, dev/measure/forigin-starts.js): Sắc 40–94, Tài 30–79, Tâm cơ 10–29, Đức 30, Sức 80 + the old ORIGINS deltas */
const LIVE_SUM={tt:251,dtq:271,muoi:251,cn:261,nc:251,bd:271,pf:271,td:281,ch:251,thd:281,cnv:251};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg)$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 /* source checks on the build files (start() / srvInit are wrapped many times in the page) */
 const fs=require('fs'),path=require('path'),BD=path.join(path.dirname(URL.replace(/^file:\/\//,'')),'build');
 const j2=fs.readFileSync(path.join(BD,'j2.js'),'utf8'),j42=fs.readFileSync(path.join(BD,'j42.js'),'utf8');
 const fnOf=(src,name)=>{const i=src.indexOf('function '+name+'(');let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1)}}return ''};
 await p.evaluate(([a,c])=>{window.__j2src=a;window.__j42src=c},[fnOf(j2,'start'),fnOf(j42,'srvInit')]);
 const r=await p.evaluate(()=>{localStorage.clear();SLOT=4;const t=document.getElementById('title');if(t)t.hidden=true;const o={};
  const T=BAL.start.o,ks=ORIGINS.map(x=>x.k).concat(Object.keys(ORIGIN_BR));o.ks=ks;
  const NEED=['sac','tai','tamco','duc','suc','danh','sung','bac','th','hh','best','weak'];
  o.miss=[];for(const k of ks){if(!T[k]){o.miss.push(k);continue}for(const x of NEED)if(T[k][x]==null)o.miss.push(k+'.'+x)}
  o.cnvTin=Array.isArray(T.cnv&&T.cnv.tin);
  o.left=ORIGINS.filter(x=>x.o||x.th!=null||x.hh!=null).map(x=>x.k).concat(Object.keys(ORIGIN_BR).filter(k=>ORIGIN_BR[k].o||ORIGIN_BR[k].th!=null||ORIGIN_BR[k].hh!=null));
  const st=window.__j2src,sv=window.__j42src;
  o.startTyped=(st.match(/\b(sung|danh|bac|suc|tai|sac|tamco|duc):\s*\d/g)||[]);o.startReads=/origStartRow\(/.test(st)&&/origRoll\(B0\.sac\)/.test(st);
  o.srvTyped=(sv.match(/S\.(tin|sung|danh|bac)=\s*\d/g)||[]);o.srvReads=/BAL\.start\.o\.cnv/.test(sv);
  /* 2 */
  const K=['sac','tai','tamco','duc','suc','danh','sung','bac','th'];o.bad=[];o.mean={};
  for(const k of ks){const acc={};for(let i=0;i<12;i++){try{store.set(NL_KEY,{seed:((i+7)*2654435761)>>>0||1,at:0})}catch(e){}window.__forceOrigin=k;
    try{start()}catch(e){o.bad.push(k+' crash '+e.message);continue}finally{window.__forceOrigin=undefined}
    const R0=T[k];for(const x of K){const v=S[x],w=R0[x];acc[x]=(acc[x]||0)+v;
     if(Array.isArray(w)?!(v>=w[0]&&v<=w[1]):v!==w)o.bad.push(k+'.'+x+'='+v+' want '+JSON.stringify(w))}
    if(k==='cnv'){const w=R0.tin;if(!(S.tin>=w[0]&&S.tin<=w[1]))o.bad.push('cnv.tin='+S.tin)}
    try{Q=[];if(typeof closeModal==='function')closeModal()}catch(e){}}
   o.mean[k]={};for(const x of K)o.mean[k][x]=acc[x]/12}
  /* 2b NPC consorts (two-way): every new consort with an origin row starts inside it (Sắc / Tài) and has Sức of her row */
  o.npc={n:0,bad:[],orgs:{}};for(let i=0;i<6;i++){try{store.set(NL_KEY,{seed:((i+31)*2654435761)>>>0||1,at:0})}catch(e){}window.__forceOrigin='thd';try{start()}finally{window.__forceOrigin=undefined}
   for(const v of rivals){const k=v.ag&&v.ag.o,R0=k&&T[k];if(!R0)continue;const LF=(BAL.start.npc.lift||{})[k]||{};o.npc.n++;o.npc.orgs[k]=(o.npc.orgs[k]||0)+1;
    if(!(v.sac>=R0.sac[0]&&v.sac<=R0.sac[1]&&v.tai>=R0.tai[0]-(LF.tai||0)&&v.tai<=R0.tai[1]-(LF.tai||0)))o.npc.bad.push(k+' '+v.sac+'/'+v.tai+'/'+v.suc)}
   try{Q=[];if(typeof closeModal==='function')closeModal()}catch(e){}}
  /* 3: means of the TABLE rows */
  const m=w=>Array.isArray(w)?(w[0]+w[1])/2:w;o.row={};for(const k of ks){o.row[k]={};for(const x of K)o.row[k][x]=m(T[k][x]);o.row[k].best=T[k].best;o.row[k].weak=T[k].weak}
  /* 4 old save */
  {window.__forceOrigin='thd';try{start()}finally{window.__forceOrigin=undefined}const snap=()=>JSON.stringify(K.map(x=>S[x]).concat([S.origin.k,S.tin||0]).concat(rivals.map(v=>[v.sac,v.tai,v.tamco,v.duc,v.danh,v.bac,v.suc])));const want=snap();
   const d=JSON.parse(JSON.stringify(ser()));const keep=JSON.stringify(BAL.start.o);for(const k in BAL.start.o)for(const x of ['sac','tai','tamco','duc','suc','danh','sung','bac','th'])BAL.start.o[k][x]=x==='bac'?999:7;
   deser(d);o.oldSave=snap()===want;o.oldSaveRow={want,got:snap()};BAL.start.o=JSON.parse(keep)}
  return o});
 /* 1 */
 ok(!r.miss.length,'1 BAL.start.o has a full row for every player origin',{origins:r.ks.length,miss:r.miss});
 ok(r.cnvTin,'1 cnv row holds her trust range tin');
 ok(!r.left.length,'1 no ORIGINS / ORIGIN_BR entry keeps a start number (law 14)',r.left);
 ok(!r.startTyped.length&&r.startReads,'1 start() types no start number and reads BAL.start.o',r.startTyped);
 ok(!r.srvTyped.length&&r.srvReads,'1 j42 srvInit (cnv) types no start number and reads BAL.start.o.cnv',r.srvTyped);
 /* 2 */
 ok(!r.bad.length,'2 every forced new life starts on its row (12 seeds × '+r.ks.length+' origins)',r.bad.slice(0,8));
 ok(r.npc.n>20&&!r.npc.bad.length,'2b new NPC consorts start on their origin row (Sắc / Tài range)',{n:r.npc.n,orgs:r.npc.orgs,bad:r.npc.bad.slice(0,5)});
 /* 3 */
 const five=['sac','tai','tamco','duc','suc'],ALL=['sac','tai','tamco','duc','suc','danh','sung','bac','th'];const sums={},off=[],bw=[];
 for(const k of r.ks){const R=r.row[k];sums[k]=five.reduce((a,x)=>a+R[x],0);if(Math.abs(sums[k]-LIVE_SUM[k])>1.5)off.push(k+' '+sums[k]+' vs '+LIVE_SUM[k]);
  }
 const AVG={};for(const x of ALL)AVG[x]=r.ks.reduce((a,k)=>a+r.row[k][x],0)/r.ks.length;
 for(const k of r.ks){const R=r.row[k];if(!(R[R.best]>AVG[R.best]))bw.push(k+' best '+R.best);if(!(R[R.weak]<AVG[R.weak]))bw.push(k+' weak '+R.weak)}
 ok(!off.length,'3 sum of Sắc+Tài+Tâm cơ+Đức+Sức means = the origin\'s LIVE sum (no origin stronger or weaker overall)',off.length?off:sums);
 /* F ruling B: the nhập cung selection base (BAL.selx.w .15 Sắc + .15 Tài + .05 Đức) of each row = the LIVE one (LIVE: Sắc 40–94, Tài 30–79, Đức 30 + td Tài +15, thd Tài +20 Đức +10) */
 const LB={},selOff=[];for(const k of r.ks){const st=k==='td'?136.5:k==='thd'?141.5:121.5,du=k==='thd'?40:30;LB[k]=.15*st+.05*du;const R=r.row[k],b=.15*(R.sac+R.tai)+.05*R.duc;if(Math.abs(b-LB[k])>.2)selOff.push(k+' '+b.toFixed(2)+' vs '+LB[k].toFixed(2))}
 ok(!selOff.length,'3 selection base (.15 Sắc + .15 Tài + .05 Đức) of every row = LIVE (ban hoa at entry unchanged)',selOff);
 ok(!bw.length,'3 each origin: its ONE best stat above the all-origin mean, its ONE weak stat below',bw);
 const dom=[];for(const a of r.ks)for(const c of r.ks){if(a===c)continue;if(ALL.every(x=>r.row[a][x]>=r.row[c][x]))dom.push(a+'>='+c)}
 ok(!dom.length,'3 no origin is ≥ another on every start stat',dom);
 /* 4 */
 ok(r.oldSave,'4 an old save loads with the same start stats after BAL.start.o changes (only a new life reads the table)',r.oldSave?undefined:r.oldSaveRow);
 ok(!errs.length,'5 no page errors',errs.slice(0,3));
 console.log(JSON.stringify({sums,mean:Object.fromEntries(r.ks.map(k=>[k,Object.fromEntries(Object.entries(r.mean[k]).map(([x,v])=>[x,Math.round(v)]))]))}));
 const n=res.filter(x=>!x).length;console.log(n?`FAIL ${n}/${res.length}`:`PASS ${res.length}/${res.length}`);await b.close();process.exit(n?1:0)})().catch(e=>{console.error(e);process.exit(1)});
