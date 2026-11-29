/* dev/test/flight-offline.js — FLIGHT-OFFLINE A1 (owner flies 29/11, plays OFFLINE on Fold + iPad).
   The BUILT root (index.html + sw.js + assets.json = what LIVE serves) on a local origin, pictures / CDN music from the REAL CDN through a
   switchable local proxy, so «offline» really cuts every line (proxy refuses + local server drops + context.setOffline → navigator.onLine false).
   1. fresh profile, service worker on: title → «Lần đầu nhập cung» core download (or «Vào cung ngay») → Thiết lập › «Tải hết để chơi offline» runs
      for MIN minutes (bounded subset: the CDN music + core + figures + effects come first in its list), then «Tạm ngưng».
   2. a new life, PRE buổi online (so the room the life starts in is cached like on her device), save.
   3. OFFLINE: proxy off, server off, setOffline(true) → reload → game boots from the SW → the save loads → BUOI buổi played offline → save → reload → the save
      restores (same buổi / name). Music + SFX: every audio request answered (200/206) and AU.cur advancing.
   Every failed request offline is classified:
     NOT-IN-MANIFEST  the game asked for a file «Tải hết» can never bring (BUG: play-stopper class)
     CACHED-BUT-MISS  in the cache under its key but still failed (BUG: key mismatch)
     NOT-YET          in assets.json, not reached by the bounded download (a full «Tải hết» covers it)
   usage: node dev/test/flight-offline.js [dev=fold|ipadAir] [min=6] [pre=4] [buoi=32] [out=dir]   (built root = this checkout; GAME_ROOT=<dir> to serve another) */
'use strict';
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http'),net=require('net');const D=require('./lib/device');
const A=Object.fromEntries(process.argv.slice(2).map(s=>{const i=s.indexOf('=');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1)]}));
const DEV=A.dev||'fold',MIN=+(A.min||6),PRE=+(A.pre||4),BUOI=+(A.buoi||32);
const OUT=path.resolve(A.out||path.join(require('os').tmpdir(),'flight-offline-'+DEV));fs.mkdirSync(OUT,{recursive:true});
const ROOT=path.resolve(process.env.GAME_ROOT||path.join(__dirname,'../..'));
const CDN='https://ctm-img.victoria-tntt.workers.dev/';const sleep=t=>new Promise(r=>setTimeout(r,t));
let fails=0;const ok=(c,m,x)=>{console.log((c?'PASS ':'FAIL ')+m+(x!==undefined?' · '+JSON.stringify(x).slice(0,900):''));if(!c)fails++};
const log=(...a)=>console.log('['+new Date().toISOString().slice(11,19)+']',...a);
/* ---- the line: switchable ---- */
const LINE={on:true,socks:new Set()};
function staticServer(){const TY={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.png':'image/png','.webp':'image/webp','.txt':'text/plain'};
 return new Promise(res=>{const s=http.createServer((q,r)=>{if(!LINE.on){q.socket.destroy();return}let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';p=p.replace(/^\/+/,'');
   const f=path.join(ROOT,p);if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}
   r.setHeader('Content-Type',TY[path.extname(f)]||'application/octet-stream');r.setHeader('Cache-Control','no-cache');fs.createReadStream(f).pipe(r)});
  s.on('connection',c=>{LINE.socks.add(c);c.on('close',()=>LINE.socks.delete(c))});s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}))})}
function switchProxy(){const up=new URL(process.env.HTTPS_PROXY||'http://127.0.0.1:34945');
 return new Promise(res=>{const s=http.createServer((q,r)=>{r.statusCode=405;r.end()});
  s.on('connect',(q,c,head)=>{if(!LINE.on){c.destroy();return}LINE.socks.add(c);c.on('close',()=>LINE.socks.delete(c));
   const u=net.connect(+up.port,up.hostname,()=>{u.write(`CONNECT ${q.url} HTTP/1.1\r\nHost: ${q.url}\r\n\r\n`);u.once('data',d=>{c.write(d);if(head&&head.length)u.write(head);u.pipe(c);c.pipe(u)})});
   LINE.socks.add(u);u.on('close',()=>LINE.socks.delete(u));u.on('error',()=>c.destroy());c.on('error',()=>u.destroy())});
  s.listen(0,'127.0.0.1',()=>res({port:s.address().port,close:()=>s.close()}))})}
function cut(){LINE.on=false;for(const s of LINE.socks)try{s.destroy()}catch(e){}LINE.socks.clear()}
/* ---- manifest (what «Tải hết» can bring) ---- */
const MAN=JSON.parse(fs.readFileSync(path.join(ROOT,'assets.json'),'utf8'));const MP=new Map(MAN.files.map(f=>[f[0],f]));
const relOf=u=>{try{const x=new URL(u);if(u.startsWith(CDN))return decodeURIComponent(x.pathname.slice(1));if(x.hostname==='127.0.0.1')return decodeURIComponent(x.pathname.slice(1));return null}catch(e){return null}};
(async()=>{
 const srv=await staticServer(),px=await switchProxy();log('root',ROOT,'served at',srv.url,'proxy',px.port);
 const b=await chromium.launch({proxy:{server:'http://127.0.0.1:'+px.port,bypass:'localhost,127.0.0.1'}});
 const ctx=await D.newDeviceContext(b,DEV,{serviceWorkers:'allow'});
 const NET=[];let phase='online';
 /* only what the PAGE asked for counts (a request the service worker makes itself = its background refresh of a data file it already answered from the shell) */
 const rec=(u,st,how,q)=>{const r=relOf(u);if(r===null)return;try{if(q&&q.serviceWorker())return}catch(e){}NET.push({phase,r:r.replace(/\?.*$/,''),st,how,u:u.slice(0,200)})};
 ctx.on('requestfinished',async q=>{try{const s=await q.response();rec(q.url(),s?s.status():0,'fin',q)}catch(e){}});
 ctx.on('requestfailed',q=>rec(q.url(),0,'fail:'+((q.failure()||{}).errorText||''),q));
 const errs=[];const p=await ctx.newPage();p.on('pageerror',e=>errs.push(phase+': '+e.message));
 p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|net::ERR/.test(m.text()))errs.push(phase+' console: '+m.text().slice(0,200))});
 p.on('crash',()=>errs.push(phase+': PAGE CRASH'));
 const G=()=>D.gameFrame(p);
 const heap=async tag=>{try{const m=await G().evaluate(()=>performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null);log('heap',tag,m,'MB');return m}catch(e){return null}};
 /* 1. boot online */
 let f=await D.openHost(p,srv.url,{timeout:180000});log('host open');
 const kl=async()=>G().evaluate(()=>{const k=window.KLOAD||{};const c=k.core||{};return{ph:k.phase,have:c.have,total:c.total,box:!!document.getElementById('kload'),title:!!(document.getElementById('title')&&!document.getElementById('title').hidden)}}).catch(e=>({e:e.message}));
 for(let i=0;i<1800;i++){const s=await kl();if(i%30===0)log('kload',JSON.stringify(s));
  if(s.ph==='ask'){await G().evaluate(()=>{const b=document.querySelector('#kload [data-kl="web"]')||document.querySelector('#kload [data-kl="go"]');if(b)b.click()});await sleep(1000);continue}
  if(s.title&&!s.box)break;await sleep(1000)}
 await sleep(2000);await p.screenshot({path:path.join(OUT,'1-title.jpg'),type:'jpeg',quality:60});
 /* «Tải hết để chơi offline» through the game's own panel hook (the same function the Thiết lập row button calls) */
 const oa=()=>G().evaluate(()=>{const O=window.CTM_OFFLINE;if(!O)return{none:1};const w=O.words&&O.words();return{st:O.state(),w,left:(O.list&&O.list().length)}}).catch(e=>({e:e.message}));
 log('offall before',JSON.stringify(await oa()));
 await G().evaluate(()=>window.CTM_OFFLINE.start());
 const t0=Date.now();while(Date.now()-t0<MIN*60e3){await sleep(30e3);log('offall',JSON.stringify(await oa()))}
 await G().evaluate(()=>window.CTM_OFFLINE.pause());await sleep(1500);const oaEnd=await oa();log('offall paused',JSON.stringify(oaEnd));
 /* 2. new life online, PRE buổi, save */
 const life=async n=>G().evaluate(async n=>{const out={buoi:0,dialogs:0,err:null,stuck:0};const sl=t=>new Promise(r=>setTimeout(r,t));
  const kick=()=>document.querySelectorAll('.krskip,#kload [data-kl="go"],.kmov [data-km-close],.kpod-next,#kdaytc').forEach(b=>{try{b.click()}catch(e){}});
  const drain=async()=>{kick();await sl(150);kick();for(let j=0;j<20&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length){const L=m.opts.map((c,i)=>c.off?-1:i).filter(i=>i>=0);chooseM(L.length?L[Math.floor(Math.random()*L.length)]:0)}else closeModal()}catch(e){Q.shift();try{showModal()}catch(e){}}out.dialogs++;await sl(150)}
   for(const x of [...document.querySelectorAll('#ov,#modal')].filter(x=>!x.hidden)){const bt=[...x.querySelectorAll('button')].find(b=>b.offsetParent&&!b.disabled);if(bt){bt.click();await sl(150)}}};
  try{for(let i=0;i<n*4&&out.buoi<n&&!S.dead;i++){await drain();const b0=S.buoi+'/'+S.turn;
    try{const L=places().filter(p=>p.k&&p.k!==S.place);const pl=L[Math.floor(Math.random()*L.length)];if(pl&&Math.random()<.25){goTo(pl.k);await sl(400);await drain()}}catch(e){}
    for(const t of [...document.querySelectorAll('#tabs [data-tab]')].filter(b=>b.offsetParent)){if(Math.random()<.15){t.click();await sl(200)}}
    await drain();const nx=document.getElementById('next');if(nx&&!nx.disabled&&nx.offsetParent){nx.click()}else{out.stuck++}
    /* the buổi change is animated (day card, scene veil): wait for it like a player, answering what comes up */
    for(let w=0;w<40&&S.buoi+'/'+S.turn===b0&&!S.dead;w++){await sl(300);if(w%5===4)await drain()}
    if(S.buoi+'/'+S.turn!==b0)out.buoi++;else{try{Q.length=0;closeModal()}catch(e){}}}
   try{save()}catch(e){out.err='save '+e}out.turn=S.turn;out.b=S.buoi;out.name=S.name;out.dead=!!S.dead;out.slot=typeof SLOT!=='undefined'?SLOT:null}catch(e){out.err=String(e&&e.stack||e).slice(0,300)}return out},n);
 const st0=await G().evaluate(async()=>{try{document.getElementById('title').hidden=true;for(let i=0;i<10;i++){try{nlNew()}catch(e){}start();if(S&&S.name)break}render();return{name:S.name,origin:S.origin&&S.origin.k}}catch(e){return{err:String(e)}}});log('new life',JSON.stringify(st0));
 await sleep(4000);const onl=await life(PRE);log('online play',JSON.stringify(onl));await heap('after online');
 await G().evaluate(()=>{try{OPT.snd=true;OPT.mute=false}catch(e){}}).catch(()=>{});{const v=p.viewportSize();await p.touchscreen.tap(v.width-6,4).catch(()=>{})}await sleep(3000);
 const auOn=await G().evaluate(async()=>{try{const a=AU.cur;if(!a)return{cur:null,unlocked:AU.unlocked,snd:OPT.snd,mute:OPT.mute};const t0=a.currentTime;await new Promise(r=>setTimeout(r,2500));return{src:String(a.src).slice(-60),t0,t1:a.currentTime,paused:a.paused}}catch(e){return{err:String(e)}}}).catch(e=>({e:e.message}));log('online audio',JSON.stringify(auOn));
 await p.screenshot({path:path.join(OUT,'2-online.jpg'),type:'jpeg',quality:60});
 /* service worker must control the page before the line goes */
 const ctl=await G().evaluate(()=>!!navigator.serviceWorker.controller).catch(()=>false);ok(ctl,'service worker controls the game frame before going offline');
 /* 3. OFFLINE */
 cut();await ctx.setOffline(true);phase='offline-boot';log('LINE CUT');
 await p.reload({waitUntil:'domcontentloaded',timeout:120000}).catch(e=>errs.push('reload '+e.message));
 let booted=false;for(let i=0;i<180;i++){booted=await p.evaluate(()=>{const f=document.getElementById('krotf'),w=f&&f.contentWindow;try{const t=w.document.getElementById('title');return !!(w.start&&t&&!t.hidden&&!w.document.getElementById('kload'))}catch(e){return false}}).catch(()=>false);if(booted)break;await sleep(1000)}
 ok(booted,'offline reload: game boots to the title (no network at all)');await p.screenshot({path:path.join(OUT,'3-offline-title.jpg'),type:'jpeg',quality:60});
 const resume=async()=>{const r=await G().evaluate(()=>{try{const b=document.querySelector('#slots [data-load]');if(!b)return 'no slot button';b.click();return 'tap '+b.dataset.load}catch(e){return 'err '+e}}).catch(e=>'x '+e.message);await sleep(4000);
  return G().evaluate(r=>{try{return{r,name:S&&S.name,turn:S&&S.turn,b:S&&S.buoi,ck:S?[S.year,S.month,S.tuan,S.buoi]:null,dead:S&&S.dead,onLine:navigator.onLine,title:!document.getElementById('title').hidden}}catch(e){return{r,err:String(e)}}},r).catch(e=>({err:e.message}))};
 const ld=await resume();
 log('offline load',JSON.stringify(ld));ok(ld.name===onl.name&&ld.turn===onl.turn&&!ld.dead,'offline: the online save loads (same name + turn)',{ld,onl});
 if(!ld.name){log('save did not load — new life offline to keep testing play');await G().evaluate(()=>{try{document.getElementById('title').hidden=true;for(let i=0;i<10;i++){try{nlNew()}catch(e){}start();if(S&&S.name)break}render()}catch(e){}}).catch(()=>{})}
 phase='offline-play';await sleep(3000);
 const au0=await G().evaluate(()=>({cur:AU&&AU.cur?{src:String(AU.cur.src).slice(-60),t:AU.cur.currentTime,paused:AU.cur.paused}:null,unlocked:AU&&AU.unlocked})).catch(e=>({e:e.message}));
 /* a real gesture unlocks the audio (as her first tap does) */
 await G().evaluate(()=>{try{OPT.snd=true;OPT.mute=false}catch(e){}}).catch(()=>{});{const v=p.viewportSize();await p.touchscreen.tap(v.width-6,4).catch(()=>{})}await sleep(4000);
 const off=await life(BUOI);log('offline play',JSON.stringify(off));await heap('after offline play');
 ok(!off.err&&off.buoi>=Math.min(30,BUOI),'offline: '+BUOI+' buổi played (no throw)',off);
 const au1=await G().evaluate(async()=>{const r={};try{const a=AU.cur;r.cur=a?{src:String(a.src).slice(-70),t0:a.currentTime,paused:a.paused,dead:!!a.dead}:null;await new Promise(x=>setTimeout(x,2500));if(a)r.cur.t1=a.currentTime;r.fails=Object.keys(window.KMUSF||{}).length}catch(e){r.err=String(e)}return r}).catch(e=>({e:e.message}));
 log('audio',JSON.stringify(au0),JSON.stringify(au1));
 ok(au1.cur&&!au1.cur.dead&&au1.cur.t1>au1.cur.t0,'offline: background music plays (clock advances)',au1);
 await p.screenshot({path:path.join(OUT,'4-offline-play.jpg'),type:'jpeg',quality:60});
 const saved=await G().evaluate(()=>{try{save()}catch(e){}return typeof S==='object'&&S?{name:S.name,turn:S.turn,b:S.buoi,ck:[S.year,S.month,S.tuan,S.buoi],slot:SLOT}:{}}).catch(()=>({}));
 phase='offline-reload';await p.reload({waitUntil:'domcontentloaded',timeout:120000}).catch(e=>errs.push('reload2 '+e.message));
 for(let i=0;i<120;i++){booted=await p.evaluate(()=>{const f=document.getElementById('krotf'),w=f&&f.contentWindow;try{return !!(w.start&&w.document.getElementById('title')&&!w.document.getElementById('kload'))}catch(e){return false}}).catch(()=>false);if(booted)break;await sleep(1000)}
 const ld2=await resume();
 /* clock = year, month, tuần, buổi (S.turn does not move each tuần and S.buoi wraps, so (turn,buoi) alone misread a later tuần as older — B-run 29/11) */
 const ckGe=(a,b)=>{if(!a||!b)return false;for(let i=0;i<4;i++){if(a[i]!==b[i])return a[i]>b[i]}return true};
 ok(ld2.name===saved.name&&ckGe(ld2.ck,saved.ck),'offline: save after offline play restores after an offline reload',{saved,ld2});
 /* classify */
 const cachedPaths=await G().evaluate(async()=>{const c=await caches.open('ctm-assets');const ks=await c.keys();return ks.map(q=>q.url)}).catch(e=>[]);
 const CP=new Set(cachedPaths.map(u=>relOf(u)).filter(Boolean).map(x=>x.replace(/\?.*$/,'')));
 const bad=NET.filter(x=>x.phase!=='online'&&(x.st===0||x.st>=400));const cls={};const ex={};
 const OPTIONAL=/^img\/kit\/emo-(anim|fx)\//;for(const x of bad){if(OPTIONAL.test(x.r))continue;const k=!MP.has(x.r)?'NOT-IN-MANIFEST':CP.has(x.r)?'CACHED-BUT-MISS':'NOT-YET';cls[k]=(cls[k]||0)+1;(ex[k]=ex[k]||new Set()).add(x.r+' ['+x.st+' '+x.how+']')}
 const onBad=NET.filter(x=>x.phase==='online'&&(x.st===404||x.st===0&&!/ERR_ABORTED/.test(x.how)));
 const R={dev:DEV,root:ROOT,oaEnd,cached:CP.size,online:{n:NET.filter(x=>x.phase==='online').length,bad:[...new Set(onBad.map(x=>x.r+' ['+x.st+' '+x.how+']'))].slice(0,40)},
  offline:{n:NET.filter(x=>x.phase!=='online').length,bad:bad.length,cls,ex:Object.fromEntries(Object.entries(ex).map(([k,v])=>[k,[...v].slice(0,40)]))},errs:errs.slice(0,40),au0,au1};
 fs.writeFileSync(path.join(OUT,'result.json'),JSON.stringify(R,null,1));
 console.log(JSON.stringify(R,null,1).slice(0,6000));
 ok(!cls['NOT-IN-MANIFEST'],'offline: no request for a file outside assets.json',ex['NOT-IN-MANIFEST']&&[...ex['NOT-IN-MANIFEST']].slice(0,20));
 ok(!cls['CACHED-BUT-MISS'],'offline: every cached file answers offline',ex['CACHED-BUT-MISS']&&[...ex['CACHED-BUT-MISS']].slice(0,20));
 ok(!errs.filter(e=>/offline/.test(e)).length,'offline: no JS error',errs.filter(e=>/offline/.test(e)).slice(0,10));
 console.log(fails?'FLIGHT-OFFLINE FAIL '+fails:'FLIGHT-OFFLINE ALL PASS');
 await b.close();srv.close();px.close();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
