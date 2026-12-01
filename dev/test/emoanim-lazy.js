/* F-REDTESTS (perf red, FOREMAN F c4 order 01/12): the person-set seal clips img/kit/emo-anim/<set>-act-* (th- + every KIT_EMOSEAL roleSet /
   setExtra set, 63 clips each) are NOT in the blocking core (dev/site/assets.py ALWAYS) — they load ON USE, the way th- always did.
   This proves it on the BUILT root, HOST mode, real device profile, service worker ON, picture CDN reachable:
     1. assets.json: every <set>-act- clip is listed (so «Tải hết để chơi offline» still fetches it) and none is group core.
     2. online, the game's own lean path (jemoseal kesPartsUrl + kesProbe = what kesPre runs before a lean) loads out / loop / back of
        KEYS acts of EVERY set: every probe true, 0 HTTP errors on emo-anim responses.
     3. offline after that first play (context offline + reload: the SW answers): the same clips still load (cached on first use).
        A clip never played before is not on the device offline (false) — the same as th- on LIVE; jemoseal then keeps the still seal.
   usage: node dev/test/emoanim-lazy.js [--devices fold,ipadAir] [--keys 2]   exit 1 on FAIL */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const D=require('./lib/device');
const A=process.argv.slice(2);const opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A[i+1]};
const DEVS=String(opt('devices','fold,ipadAir')).split(','),KEYS=+opt('keys',2);
const ROOT=path.resolve(__dirname,'../..');const SET_RE=/^img\/kit\/emo-anim\/([a-z]+-)act-([a-z]+)\.webp$/;
const out=[];const ok=(n,c,d)=>{out.push([n,!!c]);console.log((c?'PASS':'FAIL')+' | '+n+(d===undefined?'':' | '+JSON.stringify(d).slice(0,600)))};
(async()=>{
 const M=JSON.parse(fs.readFileSync(path.join(ROOT,'assets.json'),'utf8')).files;const fam=M.filter(f=>/^img\/kit\/emo-anim\/[a-z]+-act-/.test(f[0]));
 const sets={};for(const f of fam){const m=SET_RE.exec(f[0]);if(m)(sets[m[1]]=sets[m[1]]||[]).push('act-'+m[2])}
 ok('assets.json lists the whole person-set clip family',fam.length>=63*15&&Object.keys(sets).length>=15,{files:fam.length,sets:Object.keys(sets).length});
 ok('no person-set clip is blocking core',fam.every(f=>f[3]!=='core'),{core:fam.filter(f=>f[3]==='core').length,groups:[...new Set(fam.map(f=>f[3]))]});
 const pick={};for(const s in sets)pick[s]=sets[s].slice(0,KEYS);const unplayed={};for(const s in sets)unplayed[s]=sets[s][sets[s].length-1];
 const srv=await D.serveRoot(ROOT);
 const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});
 for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev,{serviceWorkers:'allow'});const p=await ctx.newPage();const bad=[],seen=[];
  p.on('response',r=>{const u=r.url();if(/emo-anim\//.test(u)){seen.push(r.status());if(r.status()>=400)bad.push([r.status(),u.slice(-60)])}});
  let g=await D.openHost(p,srv.url,{timeout:300000});
  await g.waitForFunction(()=>navigator.serviceWorker&&navigator.serviceWorker.controller,null,{timeout:120000}).catch(()=>{});
  const run=(fr,P)=>fr.evaluate(P=>new Promise(res=>{const R={};let n=0;const all=[];
   for(const s in P)for(const k of P[s]){const el=document.createElement('img');el.className='kfseal kemo-'+k;el.setAttribute('data-kemos','img/kit/emo-'+s+k+'.webp');
    const U=kesPartsUrl(el,k);if(!U){R[s+k]='nourl';continue}for(const u of [U.out,U.loop,U.back]){n++;all.push(u);kesProbe(u,v=>{R[s+k+':'+u.split('/').pop()]=v;if(!--n)res({R,all})})}}
   if(!n)res({R,all});setTimeout(()=>res({R,all,timeout:true}),180000)}),P);
  const on=await run(g,pick);const onV=Object.entries(on.R);
  ok(`${dev}: online, every set plays out/loop/back on use (${Object.keys(pick).length} sets × ${KEYS} acts)`,onV.length===Object.keys(pick).length*KEYS*3&&onV.every(([,v])=>v===true)&&!on.timeout,{bad:onV.filter(([,v])=>v!==true).slice(0,8),n:onV.length});
  ok(`${dev}: 0 HTTP errors on emo-anim clips`,!bad.length&&seen.length>0,{bad:bad.slice(0,6),responses:seen.length});
  await ctx.setOffline(true);await p.reload({waitUntil:'domcontentloaded'}).catch(()=>{});
  await p.waitForSelector('#krotf',{timeout:120000,state:'attached'});
  await p.waitForFunction(()=>{const f=document.getElementById('krotf'),w=f&&f.contentWindow;try{return !!(w&&typeof w.kesProbe==='function')}catch(e){return false}},null,{timeout:120000,polling:250});g=D.gameFrame(p);
  const off=await run(g,pick);const offV=Object.entries(off.R);
  ok(`${dev}: offline after first play, the played clips still load (SW cache)`,offV.length===onV.length&&offV.every(([,v])=>v===true),{bad:offV.filter(([,v])=>v!==true).slice(0,8)});
  const un={};for(const s in unplayed)if(!pick[s].includes(unplayed[s]))un[s]=[unplayed[s]];const offU=Object.entries((await run(g,un)).R);
  console.log(`INFO | ${dev}: offline, never-played clips on the device: ${offU.filter(([,v])=>v===true).length}/${offU.length} (expected 0 — on use, like th- on LIVE; the still seal stays)`);
  await ctx.close()}
 await b.close();srv.close();const f=out.filter(x=>!x[1]).length;console.log(f?`FAIL ${f}`:'ALL PASS');process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
