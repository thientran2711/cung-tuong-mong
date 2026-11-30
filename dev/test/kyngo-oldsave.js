/* E-TIER-B14e old-save gate for kỳ ngộ (law 2 NHẸ · VỪA convert of jky / jkyc, E-TIER-B14d f8319748).
   On the LIVE build: a kỳ ngộ card of each of N encounters (the converted choices first, the twinned ma_giao / ma_hoa / de_den among them) is
   opened by KY.arrive (the game's own entry) and the game is saved with the card OPEN (Q, ser()).
   In the new build each save is loaded (deser): the open card is dropped (PEND.kyngo builds nothing — a kỳ ngộ is never rebuilt from a save),
   the encounter stays USED (S.ky.seen[id] and S.ky.got keep it, so it cannot fire again for free), the game renders, a buổi passes, 0 page errors.
   usage: git show origin/main:index.html > /tmp/old.html && node dev/test/kyngo-oldsave.js /tmp/old.html [N=12] */
const {chromium}=require('./lib/dlgs-off').pw('off')/* side-line + road dialogue scenes off: this test checks the card (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const OLD=process.argv[2];const N=+(process.argv[3]||12);let VER='old';
if(!OLD){console.log('usage: node dev/test/kyngo-oldsave.js <old index.html> [N]');process.exit(2)}
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.startsWith('/__ver/')){VER=p.slice(7);return r.end(VER)}
 if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return fs.createReadStream(VER==='old'?OLD:path.join(ROOT,'index.html')).pipe(r)}
 const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m,x)=>{if(!c)fail++;if(!c||process.env.V)console.log((c?'ok   ':'FAIL ')+m+(x!==undefined&&!c?' '+JSON.stringify(x).slice(0,400):''));return c};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const URL='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();
 const ctx=await D.newDeviceContext(b,'fold',{deviceScaleFactor:1,reducedMotion:'reduce'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
 await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(VER+': '+e.message));
 const open=async()=>{const g=await D.openHost(p,URL,{timeout:120000});await g.waitForFunction(()=>typeof start==='function'&&document.getElementById('title')&&window.__ctmBuilt===1&&window.KY,null,{timeout:120000});return g};
 let g=await open();
 const saves=await g.evaluate(N=>{try{store.set(NL_KEY,null)}catch(e){}document.getElementById('title').hidden=true;SLOT=3;start();['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
  window.__bot=1;window.quiet=1;S.srv=null;S.rank=Math.max(S.rank||0,3);S.bac=Math.max(S.bac||0,999);
  const pref=["ma_giao","ma_hoa","de_den","th_kinh"];const ids=pref.concat(Object.keys(KY.DEF).filter(k=>!pref.includes(k)));const out=[];
  for(const id of ids){if(out.length>=N)break;const D=KY.DEF[id];if(!D)continue;Q.length=0;S.ky={m:0,cd:-1,seen:{},got:[],last:-1};for(const k in KY.DEF)if(k!==id)S.ky.seen[k]=0;
   BAL.kyngo.p0=100;BAL.kyngo.pity=0;const w=D.when;D.when=null;let ev=null;try{const k=(D.pl||["vuon"])[0]==="*"?"vuon":(D.pl||["vuon"])[0];KY.arrive(S,k,"oldsave");ev=Q[0]&&Q[0].evId}catch(e){ev='threw '+e.message}D.when=w;
   if(ev!=="kyngo:"+id)continue;const card=Q[0];out.push({id,opts:(card.opts||card.o||[]).map(o=>o.n),s:JSON.stringify(ser())});Q.length=0}
  return out},N);
 ok(saves.length>=Math.min(N,4),`LIVE: ${saves.length} saves with an open kỳ ngộ card (${saves.map(s=>s.id).join(', ')})`);
 ok(['ma_giao','ma_hoa','de_den'].some(id=>saves.some(s=>s.id===id)),'LIVE: a twinned encounter (ma_giao / ma_hoa / de_den) is among them');
 await fetch(URL+'__ver/new');g=await open();
 for(const s of saves){const R=await g.evaluate(s=>{try{store.set(NL_KEY,null)}catch(e){}document.getElementById('title').hidden=true;let err=null;
   try{deser(JSON.parse(s.s))}catch(e){err='deser '+e.message}const ky=(Q||[]).filter(q=>q&&(q.pid==='kyngo'||String(q.evId||'').startsWith('kyngo:')));
   const z=S&&S.ky||{};let rend=null;try{render();if(Q.length&&typeof showModal==='function')showModal();rend=true}catch(e){rend='render '+e.message}
   return{err,ky:ky.length,seen:!!z.seen&&z.seen[s.id]!=null,got:(z.got||[]).includes(s.id),rend}},s);
  ok(!R.err&&R.ky===0&&R.seen&&R.got&&R.rend===true,`${s.id}: old save loads — open card dropped, encounter stays used (seen + got), renders (old options: ${s.opts.join(' | ')})`,R)}
 ok(errs.length===0,'0 page errors '+(errs[0]||''));
 console.log(fail?`KYNGO OLDSAVE: ${fail} FAIL`:`KYNGO OLDSAVE: ALL PASS (${saves.length} saves)`);await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
