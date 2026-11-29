/* KK88 K-STAND-CHIP scan (owner 29/11 ~18:17Z «Người nào bị cấm túc thì có chip cấm túc giống chip lãnh cung trên cái khung avatar á»):
   a person under cấm túc shows «<title> · cấm túc» on EVERY avatar-frame label (.pfrw, .j59t name tag, focus plate, HUD #me-r, person-card .pcs band) — the lãnh cung chip part; phạt quỳ stays OFF the label (KK87 face chip);
   lãnh cung wins over cấm túc; the chip goes when the state ends; every label stays ONE line (Fold 755x1000 + iPad 1180x820).
   usage: node dev/test/kk88-camtuc-chip.js <url> [WxH,...]   (SHOT=<dir> → stills) ; exit 1 on any BAD */
const {chromium}=require('playwright');const sleep=t=>new Promise(r=>setTimeout(r,t));
const [,,URL,SZS0]=process.argv;const SZS=SZS0||'755x1000,1180x820';const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch();let tot=0,bad=0;const ok=(c,m,x)=>{tot++;if(!c){bad++;console.log('BAD',m,JSON.stringify(x||''))}else console.log('ok ',m,JSON.stringify(x||''))};
for(const SZ of SZS.split(',')){const [W,H]=SZ.split('x').map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:W<1100,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>{errs.push(e.message.slice(0,150));console.log('ERR',e.message.slice(0,150))});
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function'&&window.kitFocus);await sleep(2000);await p.addStyleTag({content:'#kroul{display:none!important}'});
 await p.evaluate(async()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;window.__forceOrigin='thd';document.getElementById('title').hidden=true;quiet=true;start();quiet=false;
  await new Promise(r=>{let n=0;const t=()=>{if((S&&S.origin)||++n>150)r();else setTimeout(t,100)};t()});Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true;document.querySelectorAll('#klife').forEach(e=>e.remove())});
 await sleep(800);
 /* 1. logic: her + NPC, each standing, priority, clear */
 const L=await p.evaluate(()=>{const v=rivals.filter(x=>!x.out&&!x.dead).sort((a,b)=>(b.queen?1:0)-(a.queen?1:0))[0];window.__v=v;const o={};
  const lab=()=>({me:pMe().rw,v:pv(v).rw,vf:rkOfFace("consort",v)[1]});
  o.plain=lab();S.confined=2;v.confined=3;render();o.ct=lab();o.meR=document.getElementById('me-r').textContent.trim();
  const s0=KIT_FACEFX.seen;KIT_FACEFX.seen=()=>true/* she has seen her */;v.pen={k:'quy',until:wk()+2};o.ctpen=lab();v.confined=0;o.pen=lab();KIT_FACEFX.seen=()=>false;o.penUnseen=lab();KIT_FACEFX.seen=s0;v.pen=null;v.confined=3;
  v.out=1;v.coldFrom=v.rank;o.cold=lab();v.out=0;delete v.coldFrom;
  S.confined=0;render();o.meR0=document.getElementById('me-r').textContent.trim();S.confined=2;render();return o});
 ok(!/·/.test(L.plain.me)&&!/·/.test(L.plain.v),`${SZ} plain no chip`,L.plain);
 ok(/ · cấm túc$/.test(L.ct.me)&&/ · cấm túc$/.test(L.ct.v)&&/ · cấm túc$/.test(L.meR),`${SZ} cấm túc her+NPC+HUD`,[L.ct,L.meR]);
 ok(/ · cấm túc$/.test(L.ctpen.v),`${SZ} cấm túc with phạt quỳ`,L.ctpen);
 ok(!/·/.test(L.pen.v)&&!/·/.test(L.penUnseen.v),`${SZ} phạt quỳ alone: no frame chip (KK87 face-condition chip)`,[L.pen,L.penUnseen]);
 ok(/ · lãnh cung$/.test(L.cold.v)&&!/cấm túc/.test(L.cold.v),`${SZ} lãnh cung > cấm túc`,L.cold);
 ok(!/·/.test(L.meR0),`${SZ} HUD chip goes when it ends`,L.meR0);
 /* 2. stage: the confined NPC on her stage + the focus plate */
 const st=await p.evaluate(async()=>{const v=window.__v;S.visit={people:[v],where:'Càn Ninh cung'};window.kitKnown=()=>true;Q.length=0;render();
  for(let i=0;i<40;i++){const im=[...document.querySelectorAll('#stage .figimg')];if(im.length&&im.every(e=>e.complete&&e.naturalWidth))break;await new Promise(r=>setTimeout(r,250))}await new Promise(r=>setTimeout(r,600));
  const one=e=>{const r=e.getBoundingClientRect(),lh=parseFloat(getComputedStyle(e).lineHeight)||parseFloat(getComputedStyle(e).fontSize)*1.3;return{t:e.textContent.trim(),lines:Math.round(r.height/lh),cut:e.scrollWidth>e.clientWidth+1}};
  return [...document.querySelectorAll('#stage .j59t,#stage .pfrw')].filter(e=>/cấm túc/.test(e.textContent)).map(one)});
 ok(st.length>0&&st.every(x=>x.lines<=1&&!x.cut),`${SZ} stage tag one line`,st);
 if(SHOT)await p.screenshot({path:`${SHOT}/kk88-stage-${SZ}.png`});
 const fp=await p.evaluate(async()=>{const q=window.__v;const tok=document.querySelector('#stage #tokens .tok .figimg');
  const F=kitFocus.open({p:q,person:q,fig:tok,groups:[{k:'a',n:'Chuyện trò',acts:[{id:'x',n:'Hỏi han',word:'Vững'}]}],onAct:()=>{},onClose:()=>{}});window.__F=F;
  await new Promise(r=>setTimeout(r,1400));const pl=document.querySelector('.kfoc-plate');if(!pl)return{err:'no plate'};
  const t=[...pl.querySelectorAll('.j59t')].map(e=>{const r=e.getBoundingClientRect(),lh=parseFloat(getComputedStyle(e).lineHeight)||parseFloat(getComputedStyle(e).fontSize)*1.3;return{t:e.textContent.trim(),lines:Math.round(r.height/lh),cut:e.scrollWidth>e.clientWidth+1}});
  const a=pl.getBoundingClientRect(),bar=document.querySelector('nav.bar,.bar').getBoundingClientRect();return{t,cutNav:Math.round(a.bottom-bar.top),txt:pl.textContent.trim().slice(0,60)}});
 ok(!fp.err&&/cấm túc/.test(fp.txt)&&fp.t.every(x=>x.lines<=1&&!x.cut)&&fp.cutNav<=0,`${SZ} focus plate one line`,fp);
 if(SHOT)await p.screenshot({path:`${SHOT}/kk88-focus-${SZ}.png`});
 await p.evaluate(()=>{try{window.__F.destroy()}catch(e){}});await sleep(300);
 /* 3. person card (Hậu cung › Phi tần) */
 const pc=await p.evaluate(async()=>{S.visit=null;Q.length=0;document.getElementById('modal').hidden=true;tab='rv';try{K3SH.home=false}catch(e){};render();try{k3Shell()}catch(e){};await new Promise(r=>setTimeout(r,1500));
  const L=[...document.querySelectorAll('.pfrw,.j59t,.pc .pcs')].filter(e=>/cấm túc/.test(e.textContent)&&e.offsetParent);
  return L.slice(0,6).map(e=>{const r=e.getBoundingClientRect(),lh=parseFloat(getComputedStyle(e).lineHeight)||parseFloat(getComputedStyle(e).fontSize)*1.3;return{t:e.textContent.trim(),cls:e.className,lines:Math.round(r.height/lh),cut:e.scrollWidth>e.clientWidth+1}})});
 ok(pc.some(x=>/pcs/.test(x.cls))&&pc.every(x=>x.lines<=1&&!x.cut),`${SZ} person tab labels one line`,pc);
 if(SHOT)await p.screenshot({path:`${SHOT}/kk88-card-${SZ}.png`});
 ok(errs.length===0,`${SZ} no page errors`,errs);
 await ctx.close()}
 console.log(`STAND CHIPS ${tot} BAD ${bad}`);await b.close();process.exit(bad?1:0)})();
