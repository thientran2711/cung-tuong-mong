/* kit-plate-grow (B-KIT-IPAD N9, KIT REQUEST from PREG-CARD 30/11 ~03:46Z: «the lifted plate on iPad has a fixed height (.khbc overflow hidden): long Được / Mất / Kèm lists get cut»;
   laws 10 + 11 + 12): the enlarged hand card (jkhand kitHandBigPlace → kitHandBigFit) must GROW into the free room of its frame and never clip a row, on Fold + iPad.
   Corpus: a real event frame (story + 3 kit option cards through cnvPend, the same path as every event hand) whose Được / Mất / Kèm rows are LONG (L = 1..4 × a long clause list),
   every card enlarged (real kitHandPlate path, plate settled); plus the real servant bribe set (kit-hand-clip corpus). Per plate: rows that stick out of the plate box (clip),
   the plate size, the room it had (window.__khdbg) and the type step used.
   usage: node dev/test/kit-plate-grow.js <root of BUILT site>   (exit 1 when a plate clips a row) */
const {chromium}=require('playwright');const D=require('./lib/device');
const [,,ROOT]=process.argv;
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{for(const dev of ['fold','ipadAir']){const srv=await D.serveRoot(ROOT);const b=await chromium.launch();
 const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce'});await ctx.route(/ctm-img\.victoria-tntt\.workers\.dev/,r=>r.abort());
 const p=await ctx.newPage();p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 const g=await D.openHost(p,srv.url);await p.waitForTimeout(2500);await g.addStyleTag({content:'#kroul,.kroul,[id^=kroul]{display:none!important}'});
 if(process.env.SHOTS){await g.evaluate(()=>{window.__kpgShot=1});const tk=setInterval(async()=>{try{const L=await g.evaluate(()=>{const L=window.__kpgShotNow;window.__kpgShotNow=0;return L});if(L){await p.screenshot({path:`${process.env.SHOTS}/${dev}-L${L}.jpg`,type:'jpeg',quality:70});await g.evaluate(()=>window.__kpgShotDone&&window.__kpgShotDone())}}catch(e){}},300);p.once('close',()=>clearInterval(tk))}
 const r=await g.evaluate(async(GM)=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;try{j95bOn=()=>false}catch(e){}
  const hits=[],sizes=[];let tried=0;start();Q.length=0;document.getElementById("modal").hidden=true;render();document.querySelectorAll('.klife,#curtain').forEach(e=>e.remove());
  const v=liveRivals(true)[1]||liveRivals(true)[0];const cl=["Sủng ++ với Hoàng thượng","Danh + trong cung","thiện cảm của "+v.name+" ++","một món đồ quý được ban","Thái hậu để mắt tới ngươi"];
  for(const L of [1,2,3,4]){const seg=k=>cl.slice(0,Math.min(5,1+L)).map((x,i)=>x+(L>2?" và lời đồn lan khắp hậu cung":"")).join(", ");
   const opts=[{id:"a",n:"Báo tin ngay",tag:"help",fx:{bac:-5},x:`được: ${seg()} · mất: ${seg()} · kèm: ${seg()}`,go:()=>""},{id:"b",n:"Giấu kín thêm ít lâu",tag:"work",fx:{},x:`được: ${seg()} · mất: ${seg()}`,go:()=>""},{id:"c",n:"Nhờ người dò ý",tag:"bribe",fx:{bac:-10},x:`kèm: ${seg()}`,go:()=>""}];
   Q.length=0;document.getElementById("modal").hidden=true;Q.push({t:"x",h:"<p>probe</p>",who:pv(v),opts:cnvPend(S,opts)});showModal();await new Promise(r=>setTimeout(r,200));
   for(const c of [...document.querySelectorAll("#modal button.kopt")]){if(!(c.parentElement&&c.parentElement.classList.contains("khand")))continue;
    kitHandPlate(c);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,500))));
    const dd=c.closest(".dlg");const z=dd&&dd.querySelector(":scope>.khplate");if(!z)continue;tried++;const P=z.getBoundingClientRect();
    const out=[...z.querySelectorAll(".khbi .krv>.ef,.khbi .krl,.khbi .krv,.khbn")].filter(e=>e.getClientRects().length&&e.textContent.trim()).map(e=>({t:e.textContent.replace(/\s+/g," ").trim().slice(0,30),q:e.getBoundingClientRect()})).filter(x=>x.q.bottom>P.bottom+1||x.q.top<P.top-1||x.q.right>P.right+1||x.q.left<P.left-1);
    const bc=z.querySelector(".khbc"),fi=z.querySelector(".khbi");const over=Math.max(bc.scrollHeight-bc.clientHeight,fi?fi.scrollHeight-fi.clientHeight:0);
    sizes.push({L,card:(c.querySelector(".kan,b")||c).textContent.trim().slice(0,20),w:Math.round(P.width),h:Math.round(P.height),fs:z.style.getPropertyValue("--khbfs"),over,room:window.__khdbg&&{top:window.__khdbg.top,bot:window.__khdbg.bot,wide:window.__khdbg.wide},clip:out.length});
    if((out.length||over>1)&&hits.length<8)hits.push({L,card:(c.querySelector(".kan,b")||c).textContent.trim().slice(0,30),by:out.length?Math.round(Math.max(...out.map(x=>x.q.bottom-P.bottom))):over,rows:out.map(x=>x.t).slice(0,3)});
    if(window.__kpgShot&&c===document.querySelector('#modal button.kopt')){window.__kpgShotNow=L;await new Promise(r=>{window.__kpgShotDone=r;setTimeout(r,4000)})}
    z.hidden=true}}
  Q.length=0;document.getElementById("modal").hidden=true;return {tried,hits,sizes}});
 ok(r.tried>=9,`${dev} long-row hand cards enlarged`,{cards:r.tried});console.log(JSON.stringify(r.sizes));
 ok(!r.hits.length,`${dev} no plate clips a row`,r.hits.slice(0,2));
 ok(!errs.length,`${dev} page errors 0`,errs.slice(0,3));await b.close();srv.close()}
 const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}`:`ALL OK (${res.length})`);process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
