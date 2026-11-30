/* BTN-COUNT-2 boot (copied from the handover branch dev/handover/reports/btn-count-3011/v2/h.js): opens the host build and plays through the start with REAL taps. */
const {chromium}=require('playwright');const D=require('./device');
const VIS=`()=>[...document.querySelectorAll('button,[onclick],[role=button],[data-p]')].filter(e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return false;const h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h)||h.contains(e))}).map(e=>(e.textContent||'').replace(/\\s+/g,' ').trim().slice(0,60))`;
async function boot(dev,origin){const srv=await D.serveRoot(process.env.CTM_ROOT);const b=await chromium.launch();
 const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/\.(mp3|ogg|m4a|mp4|webm)(\?|$)/i,r=>r.abort());
 const f=await D.openHost(p,srv.url);await p.waitForTimeout(2500);
 const vis=()=>f.evaluate("("+VIS+")()");
 const tap=async(t,o)=>{const loc=f.locator('button,[onclick],[role=button],[data-p]').filter({hasText:t});const n=await loc.count();
  for(let i=0;i<n;i++){const l=loc.nth(i);if(await l.isVisible()){try{await l.tap({timeout:4000});return true}catch(e){}}}return false};
 const log=[];
 const advance=async(N)=>{for(let k=0;k<(N||60);k++){const V=await vis();
  if(process.env.FASTADV&&V.length>3&&!(await f.locator('.kdv-next:visible').count())&&!(await f.evaluate(()=>{const k=document.getElementById('klife');return !!k&&getComputedStyle(k).display!=='none'&&k.getBoundingClientRect().width>0}))&&!V.some(v=>/^(Tiếp|Bỏ qua|Vào cung ngay|Đã hiểu|Chơi luôn ở đây|Nhận)$/.test(v)))break;
  if(!(await f.locator('.kdv-next:visible').count())&&V.some(v=>/^Hành sự/.test(v))&&V.some(v=>/^Sang buổi/.test(v))&&!V.some(v=>/^(Tiếp|Bỏ qua|Vào cung ngay|Đã hiểu)$/.test(v)))break;
  let did=null;
  {const kn=f.locator('.kdv-next');const c=await kn.count();for(let i=0;i<c&&!did;i++){const l=kn.nth(i);if(await l.isVisible()){try{await l.tap({timeout:3000});did='kdv'}catch(e){}}}}
  if(did){log.push(did);await p.waitForTimeout(900);continue}
  const tried=new Set();const order=V.includes('Chơi luôn ở đây')?['Chơi luôn ở đây']:V.some(v=>v.startsWith('Nhận thân phận'))?(V.includes('✓')?['Nhận thân phận']:['Vào cung ngayTốn']):['Vào cung ngay','Chơi một mình','Bắt đầu kiếp mới',origin||'Con gái Tể tướng','Tiếp','Bỏ qua','Đã hiểu','Vào cung','Nhận','Được','Xong','Không tiếp','Chọn'];for(const t of order)
   if(V.some(v=>v===t||v.startsWith(t))){if(await tap(t)){did=t;break}}
  if(!did&&V.length){const c=V.find(v=>v&&!/^✕$/.test(v));if(c&&k>40){await tap(c);did='*'+c}}
  if(!did&&!V.length&&k>1&&!process.env.FASTADV){const vp=p.viewportSize();await p.touchscreen.tap(vp.width/2,vp.height*0.55);did='center'}
  log.push(did||'wait');await p.waitForTimeout(did?1200:2500)}};await advance();
 return {advance,b,srv,p,f,vis,tap,errs,log,close:async()=>{await b.close();srv.close()}}}
module.exports={boot,VIS};
const fs=require('fs');const LIB=fs.readFileSync(require('path').join(__dirname,'../act-audit.js'),'utf8').match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
module.exports.LIB=LIB;
