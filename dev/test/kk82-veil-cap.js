/* kk82-veil-cap.js — K-VEIL-CAP gate (KK82; HAU-CUNG3 22:01Z: #kveil «Đang bày tranh…» stayed >20 s with no button, iPad, CDN stalls / 429).
   The kit screen-change veil (jscrv §97) must lift within BAL.kscrv.cap of going UP, whatever the picture fetches do — even when new views
   (a walk → the place's event card) arrive under it. Pictures from the CDN are held forever (--mode stall) or answered 429 (--mode 429).
   usage: node dev/test/kk82-veil-cap.js --root <wt> --save <y05.json> [--dev fold,ipad] [--mode stall|429]   env MUTATE=1: the old per-view cap (must FAIL).
   Harness setup only via page.evaluate (load save, walk with goTo); it reads #kveil; never taps. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs'),path=require('path');
const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i>0?process.argv[i+1]:d};const ROOT=path.resolve(arg('root',path.resolve(__dirname,'..','..'))),MODE=arg('mode','stall'),SAVETXT=fs.readFileSync(path.resolve(arg('save','y05.json')),'utf8');const DEVS=String(arg('dev','fold,ipad')).split(','),VP={fold:{width:755,height:1000},ipad:{width:1180,height:820}};let fails=0;
(async()=>{const b=await chromium.launch();for(const dev of DEVS){const ctx=await b.newContext({viewport:VP[dev],serviceWorkers:'block',hasTouch:true});
 await ctx.route('http://localhost:8817/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/javascript',body:fs.readFileSync(f)})});
 let armed=false;await ctx.route(u=>/ctm-img\.|\.(webp|png|jpe?g)(\?|$)/.test(String(u))&&!/localhost/.test(String(u)),async r=>{if(!armed)return r.continue().catch(()=>{});if(MODE==='429')return r.fulfill({status:429,body:'Too Many Requests'});/* stall: never answer */});
 const p=await ctx.newPage();await p.goto('http://localhost:8817/index.html');await p.waitForFunction(()=>typeof deser==='function'&&typeof KIT_SCRV==='object',null,{timeout:240000});
 await p.evaluate(t=>{try{localStorage.setItem('ctm-notes-seen','9999')}catch(e){}localStorage.setItem(SK(3),t);SLOT=3;const d=loadSlot(3);d.tab='act';quiet=true;deser(d);quiet=false;document.getElementById('title').hidden=true;Q.length=0;document.getElementById('modal').hidden=true;render()},SAVETXT);
 if(process.env.MUTATE)await p.evaluate(()=>{KIT_SCRV.capFromUp=false});await p.waitForTimeout(12000);await p.evaluate(()=>document.querySelectorAll('#kload').forEach(e=>e.remove()));armed=true;
 await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}document.getElementById('modal').hidden=true;render()});await p.waitForTimeout(1500);
 for(const t of ['Dư đồ']){const L=p.getByText(t,{exact:true}).first();const bb=await L.boundingBox().catch(()=>null);if(bb)await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2)}
 const res=await p.evaluate(async()=>{Q.length=0;try{closeModal()}catch(e){}document.getElementById('modal').hidden=true;
  const t0=performance.now();const log=[];const up=()=>{const v=document.getElementById('kveil');return !!(v&&!v.hidden&&!v.classList.contains('out'))};
  // move to a place she has not seen (cold pictures)
  let moved='';const P0=S.place;const tries=[];for(const k of places().map(x=>x.k)){if(k===S.place)continue;Q.length=0;const pl=S.place;try{goTo(k)}catch(e){tries.push(k+':'+e.message)}if(S.place!==pl){moved=pl+'→'+S.place;break}tries.push(k)}if(!moved){tab=tab==='act'?'map':'act';render();moved='tab '+tab+' tries '+tries.slice(0,4).join(',')};
  let last=null;let flip=0;for(let i=0;i<120;i++){if(i%24===10&&i<100){Q.length=0;const pl=S.place;for(const k of places().map(x=>x.k)){if(k===pl)continue;try{goTo(k)}catch(e){}if(S.place!==pl){flip++;break}}}const u=up();if(u!==last){log.push([Math.round(performance.now()-t0),u?'UP':'down',(KIT_SCRV.stat.last||{}).why||''] );last=u}await new Promise(r=>setTimeout(r,250))}
  return {moved,log,stat:{n:KIT_SCRV.stat.n,veiled:KIT_SCRV.stat.veiled,last:KIT_SCRV.stat.last,cap:KIT_SCRV.cap}}});
 const ups=[];let t=null;for(const [ms,st,why] of res.log){if(st==='UP')t=ms;else if(t!=null){ups.push(ms-t);t=null}}if(t!=null)ups.push(30000-t);
 const cap=res.stat.cap||10000,worst=Math.max(0,...ups),bad=worst>cap+1500;if(bad)fails++;
 console.log(bad?'FAIL':'ok',dev,MODE,'longest veil',worst,'ms (cap',cap,') views under it',res.stat.veiled,'last',JSON.stringify(res.stat.last));await ctx.close()}
 await b.close();console.log(fails?'KK82-VEIL-CAP FAIL '+fails:'KK82-VEIL-CAP ALL OK');process.exit(fails?1:0)})();
