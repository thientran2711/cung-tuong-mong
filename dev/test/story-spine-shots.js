/* STORY-SPINE-B look test: Fold 755x1000 (host) + iPad 1180x820 (host), CDN pictures stubbed (offline box).
   The sens bot (dev/measure/inpage6.js) plays a new life (origin ORIGIN, default tt) until (1) the «Việc tháng» talk is on top → shot (+ a tap = next line),
   then (2) the hồi choice through the «Mệnh truyện» card = ONE flat Nhẹ·Vừa·Nặng set → shot; prints the HUD chip data (ssChip) and page errors.
   Shots go to OUT (never git). usage: node dev/test/story-spine-shots.js <outdir> */
const {chromium}=require('playwright');const D=require('./lib/device');const BL=require('./lib/botlook');const fs=require('fs');const path=require('path');
const OUT=process.argv[2]||'/tmp/ss-shots';fs.mkdirSync(OUT,{recursive:true});const ORIGIN=process.env.ORIGIN||'tt';
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/axn1W0AAAAASUVORK5CYII=','base64');
const BOT=fs.readFileSync(path.join(__dirname,'..','measure','inpage6.js'),'utf8');
(async()=>{const srv=await D.serveRoot();const b=await chromium.launch();const res={};
 for(const dev of (process.env.DEVS||'fold,ipadAir').split(',')){const ctx=await D.newDeviceContext(b,dev);await ctx.route(/workers\.dev\//,r=>{const u=r.request().url();if(/\.json(\?|$)/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'{"files":[]}'});return r.fulfill({status:200,contentType:'image/png',body:PNG})});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  let g=await D.openHost(p,srv.url);await p.waitForTimeout(3000);
  await g.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(3000);g=D.gameFrame?await D.gameFrame(p):g;
  await g.evaluate(()=>{const n=document.querySelector('#slots button[data-new="1"]');if(n)n.click()});await p.waitForTimeout(1500);const settled=await BL.settleNew(g,p);
  await g.evaluate(BL.KEEP+`window.__origO=${JSON.stringify(ORIGIN)};`+BOT);await g.evaluate(o=>{window.__origO=o;try{Q=[];start()}catch(e){}},ORIGIN);
  const shot=async n=>{/* STORY-SPINE-E: one real top-bar redraw before each shot (the bot keeps the writers off; lib/botlook.js) */await BL.hud(g);await p.waitForTimeout(1200);await p.screenshot({path:path.join(OUT,`${dev}-${n}.png`)})};
  let found=null;for(let i=0;i<4000&&!found;i++){found=await g.evaluate(()=>{try{if(typeof S==='undefined'||!S||!S.origin){const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Tiếp|Bỏ qua|Bắt đầu|Vào cung)/.test(x.textContent.trim()));if(B[0])B[0].click();return null}
   const m=Q[0];if(m&&m.pid==='ss1')return 'ss1';window.__bot.step('sens',1);const n=Q[0];return n&&n.pid==='ss1'?'ss1':null}catch(e){return null}});if(i%50===0)await p.waitForTimeout(50)}
  res[dev]={found,settled,turn:await g.evaluate(()=>S.turn)};
  /* the origin roll screen («Luân hồi») the bot never taps: put it away the way a player does («Bỏ qua»), then show the queue */
  const skip=()=>g.evaluate(()=>{for(let k=0;k<8;k++){const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Bỏ qua|Tạ ơn|Chơi luôn ở đây)$/.test(x.textContent.trim())&&!x.closest("#modal .dlg"));if(!B[0])break;B[0].click()}});
  if(found){for(let k=0;k<4;k++){await skip();await p.waitForTimeout(400)}await p.waitForTimeout(800);await skip();await g.evaluate(()=>{showModal();render()});await shot('1-talk');await g.evaluate(()=>{try{document.querySelector('#modal .dlg').click()}catch(e){}});await shot('1b-talk-tap');
   res[dev].talk=await g.evaluate(()=>({t:Q[0].h.replace(/<[^>]+>/g,' ').slice(0,400),o:Q[0].opts.map(o=>o.n+' | '+(o.x||''))}));
   await g.evaluate(()=>{chooseM(0);while(Q.length&&Q[0].pid!=='vuoan'){if(Q[0].opts&&Q[0].opts.length)chooseM(0);else closeModal()}});
   for(let k=0;k<4;k++){await skip();await p.waitForTimeout(300)}await g.evaluate(()=>{try{closeModal()}catch(e){}render()});await shot('1c-hud-chip');
   res[dev].slot=await g.evaluate(()=>{const e=document.querySelector('[data-khs="ss"]');if(!e)return null;const r=e.getBoundingClientRect();return{text:e.textContent.replace(/\s+/g,' ').trim(),x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),odds:!!e.querySelector('.kodds,[class*="odds"]')}});
   res[dev].card=await g.evaluate(()=>{try{const L=storyActs67();if(!L.length)return 'no card (enemy move?) '+(Q[0]&&Q[0].pid);L[0].go();showModal();return L[0].n+' | '+L[0].t}catch(e){return 'ERR '+e}});
   for(let k=0;k<6;k++){await skip();await p.waitForTimeout(500)}await g.evaluate(()=>{showModal();render()});await shot('2-tier-choice');
   res[dev].choice=await g.evaluate(()=>{const m=Q[0];return m?{pid:m.pid,t:m.t,o:(m.opts||[]).map(o=>o.n+' | '+(o.j67||o.x||''))}:null});
   res[dev].chip=await g.evaluate(()=>window.__ssChip&&__ssChip())}
  res[dev].errs=errs.slice(0,6);await ctx.close()}
 console.log(JSON.stringify(res,null,1));await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
