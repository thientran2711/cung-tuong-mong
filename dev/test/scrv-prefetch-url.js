/* scrv-prefetch-url (OWNER-UI-A2 flight QA 29/11): the idle room-picture prefetch (jscrv §97.7 scrvPrefetch) must ask the CDN for real
   addresses. LIVE dfb37c08 built IMG_BASE+IMG_BASE+"img/…" → «https://ctm-img…/https://ctm-img…/img/x.webp» (404, prefetch never warmed a room).
   usage: node dev/test/scrv-prefetch-url.js [index.html]  → counts doubled / good / failed prefetch requests; exit 1 on any doubled address or none good */
const path=require('path');const {chromium}=require('playwright');const GAME=process.argv[2]||'dev/index.html';
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost'}}:{});const p=await b.newPage({viewport:{width:1180,height:820}});
const seen=[];p.on('requestfinished',async q=>{const u=q.url();if(/\.webp/.test(u)){let st=0;try{st=(await q.response()).status()}catch(e){}seen.push({u,st})}});p.on('requestfailed',q=>{if(/\.webp/.test(q.url()))seen.push({u:q.url(),st:-1})});
await p.goto('file://'+path.resolve(GAME));await p.waitForTimeout(3000);
const want=await p.evaluate(async()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;$("modal").hidden=true;
 KIT_SCRV.pre=Math.max(6,KIT_SCRV.pre||0);const n0=SCRV_OK.size;scrvPrefetch();await new Promise(r=>setTimeout(r,14000));
 return {pre:KIT_SCRV.pre,queued:KIT_SCRV.stat.pre||0,ok:SCRV_OK.size-n0,place:S.place}});
const dbl=seen.filter(x=>/https?:\/\/[^/]+\/https?:/.test(x.u)||/^file:.*https?:/.test(x.u));const good=seen.filter(x=>!dbl.includes(x)&&x.st===200&&/-(xuan|ha|thu|dong)-(sang|trua|chieu|toi)\.webp/.test(x.u));
console.log(JSON.stringify(want),`room-picture requests: doubled ${dbl.length} · good 200 ${good.length}`);dbl.slice(0,2).forEach(x=>console.log('  doubled',x.st,x.u.slice(0,140)));
await b.close();const bad=dbl.length>0||want.ok<1;console.log(bad?'scrv-prefetch-url: FAIL':'scrv-prefetch-url: PASS');process.exit(bad?1:0)})();
