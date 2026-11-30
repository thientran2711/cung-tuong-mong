/* ROOM-BG (owner 29/11 ~19:23Z iPad: «Cái bàn này là nó mất cái nền phòng nãy giờ chưa thấy sửa lại luôn.»): EVERY stage backdrop the game can show
   recovers by itself after failed loads. usage: node dev/test/room-bg.js <fold|ipadAir> <outdir> [FAILS=3]   (needs bash dev/site/build_site.sh first)
   One game session; for each scenario (home rooms of the 8 palaces × chính điện / phối điện × rank × day / night, Ngọc Thanh các, every other place of
   places() incl. Càn Ninh, lãnh cung, servants' rows) the FIRST `FAILS` requests of every room painting (top-level img/*.webp, not fig/por/ev/kit) are cut
   (connection reset = weak line), then after WAIT s the stage is scored: the visible backdrop pixels (#stage with people/panels hidden) are compared with the bare stage (painting hidden): they must differ (a painting),
   not the stage's plain kit stripes. Prints one row per scenario + PASS/FAIL; shots of the first 3 scenarios + every failure in <outdir>. */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs');
const [,,DEV='ipadAir',OUT='/tmp/room-bg']=process.argv;const FAILS=+(process.env.FAILS||3),WAIT=+(process.env.WAIT||22000),ONLY=process.env.ONLY||"";
fs.mkdirSync(OUT,{recursive:true});const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const srv=await D.serveRoot(process.env.ROOT||undefined);const px=process.env.HTTPS_PROXY;
 const b=await chromium.launch(Object.assign({args:['--disable-dev-shm-usage']},px?{proxy:{server:px,bypass:'localhost,127.0.0.1'}}:{}));
 const ctx=await D.newDeviceContext(b,DEV);await ctx.route(/\.(mp3|ogg|mp4|webm)(\?|$)/,r=>r.abort().catch(()=>{}));
 let arm=false;const cnt=new Map();let cut=0;
 await ctx.route(/workers\.dev\/img\/[a-z0-9-]+\.webp(\?|$)/,r=>{const u=r.request().url().split('?')[0];const n=u.split('/img/')[1];
  if(arm&&!/^(fig|por|ev|ico|icon|kit|map|unknown)-/.test(n)){const c=cnt.get(u)||0;if(c<FAILS){cnt.set(u,c+1);cut++;return r.abort('connectionreset')}}return r.continue()});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(240000);
 const game=await D.openHost(p,srv.url);
 for(let i=0;i<200;i++){const s=await game.evaluate(()=>{const b=document.querySelector('#kload [data-kl="go"]');if(b){b.click();return ''}return window.KLOAD&&['done','skipped','all'].includes(KLOAD.phase)&&!document.getElementById('kload')?'ok':''}).catch(()=>'');if(s==='ok')break;await sleep(1500)}
 try{await p.getByText('Chơi luôn ở đây').click({timeout:3000})}catch(e){}
 await game.evaluate(()=>{window.__forceOrigin='thd';SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;quiet=false;Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true});
 const sc=await game.evaluate(()=>{const L=[];const R=["Tần","Phi","Quý phi"];
  for(let pal=0;pal<RES_SLUG.length;pal++)L.push({k:"home",pal,rank:R[pal%3],buoi:pal%4===3?3:pal%4,id:`home-${RES_SLUG[pal]}-${R[pal%3]}`});
  L.push({k:"home",pal:null,rank:"Đáp ứng",buoi:0,id:"home-ngoc-thanh"});
  for(const P of places())if(P.k!=="home"&&P.k!=="dtv"&&!/^r\d/.test(P.k))L.push({k:P.k,buoi:1,id:"place-"+P.k});
  return L});
 const rows=[];let shots=0;
 for(const s of sc){if(ONLY&&!s.id.includes(ONLY))continue;
  /* go to a neutral place first (loads with the line whole), then cut the line for the scenario's painting */
  arm=true;
  const got=await game.evaluate(s=>{try{quiet=true;Q.length=0;const r=RANKS.findIndex(x=>x.n===s.rank);if(r>=0){S.rank=r;S.prSeen={r,s:null}}S.pal=s.pal;S.out=false;S.buoi=s.buoi;S.visit=null;S.place=s.k;tab="act";render();quiet=false;render();
   const md=document.getElementById('modal');if(md)md.hidden=true;const im=document.getElementById('scimg');return{pic:(/img\/([^"')]+)\.webp/.exec(im.style.backgroundImage)||[])[1]||"",name:placeOf(S.place).n}}catch(e){return{err:String(e)}}},s);
  await sleep(WAIT);
  const st=await game.evaluate(()=>{const im=document.getElementById('scimg');const pic=(/img\/([^"')]+)\.webp/.exec(im.style.backgroundImage)||[])[1]||"";
   for(const id of ['modal','kload','pop'])document.querySelectorAll('#'+id).forEach(x=>x.hidden=true);const hide=e=>{while(e&&e!==document.body){const cs=getComputedStyle(e);if(cs.position==='fixed'){e.style.display='none';return}e=e.parentElement}};for(const e of document.querySelectorAll('body *')){if(e.children.length===0&&/Chạm để mở|Vào cung ngay/.test(e.textContent||''))hide(e)}
   const st=document.getElementById('stage');const hid=[];/* every fixed / sticky overlay that is not the stage's own frame (ceremonies, notices, chest, veil) */for(const e of document.body.querySelectorAll('*')){if(e.contains(st)||st.contains(e))continue;const cs=getComputedStyle(e);if((cs.position==='fixed'||cs.position==='sticky'||cs.position==='absolute'&&+cs.zIndex>5)&&cs.visibility!=='hidden'){hid.push([e,e.style.visibility]);e.style.visibility='hidden'}}st.querySelectorAll(':scope>*:not(#scimg):not(canvas)').forEach(e=>{hid.push([e,e.style.visibility]);e.style.visibility='hidden'});window.__rbHid=hid;
   return{pic,op:getComputedStyle(im).opacity,px:!!(window.PX&&PX.bg&&PX.bg.visible),pxt:window.PX?(PX.bgTry||0)+":"+String(PX.src||"").split("/img/")[1]:"",kc:window.KCDN&&KCDN.bg?(KCDN.bg()[pic+".webp"]||"-"):"n/a",rp:window.KCDN?KCDN.bgRepaints:0}});
  if(process.env.DBG)console.log(await game.evaluate(pic=>{const st=document.getElementById('stage');const o=[];for(const e of document.body.querySelectorAll('*')){const b=getComputedStyle(e).backgroundImage;if(pic&&b.includes(pic))o.push((e.id||e.className||e.tagName)+(st.contains(e)?' IN':' OUT'))}o.push('canvases:'+[...document.querySelectorAll('canvas')].map(c=>(c.id||c.className||'c')+(st.contains(c)?' IN':' OUT')+' '+getComputedStyle(c).display).join(','));return o.join(' ; ')},st.pic));
  const buf=await game.locator('#stage').screenshot({type:'png'});
  /* the bare stage (no painting: #scimg + Pixi canvas hidden) = the kit stripes; the score is how far the real stage is from it */
  await game.evaluate(()=>{const st=document.getElementById('stage');st.querySelectorAll(':scope>#scimg,:scope canvas').forEach(e=>{e.__rbv=e.style.display;e.style.setProperty('display','none','important')})});
  await sleep(300);const bare=await game.locator('#stage').screenshot({type:'png'});
  await game.evaluate(()=>{document.querySelectorAll('#stage *').forEach(e=>{if(e.__rbv!==undefined){e.style.display=e.__rbv;delete e.__rbv}});(window.__rbHid||[]).forEach(([e,v])=>e.style.visibility=v)});
  /* mean |difference| (0-255) on a 64×64 sample; stripes ≈ 0, a painting tens */
  const col=await game.evaluate(async ([x,y])=>{const px=async d=>{const im=new Image();im.src='data:image/png;base64,'+d;await im.decode();const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');g.drawImage(im,0,0,64,64);return g.getImageData(0,0,64,64).data};
   const A=await px(x),B=await px(y);let t=0;for(let i=0;i<A.length;i+=4)t+=(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2]))/3;return Math.round(t/(A.length/4)*10)/10},[buf.toString('base64'),bare.toString('base64')]);
  arm=false;const ok=col>=12;rows.push([s.id,got.name||got.err,st.pic,st.op,st.px,st.pxt,st.kc,col,ok?'ok':'STRIPES']);
  console.log(rows[rows.length-1].join(' | '));
  if(!ok||shots<3){shots++;fs.writeFileSync(`${OUT}/${DEV}-${s.id}.png`,buf)}}
 const bad=rows.filter(r=>r[8]!=="ok");
 console.log(`${DEV}: ${rows.length} backdrops, ${cut} loads cut, ${bad.length} left as stripes, page errors ${errs.length}`,errs.slice(0,3));
 console.log(bad.length||errs.length?'FAIL':'PASS');fs.writeFileSync(`${OUT}/${DEV}-table.json`,JSON.stringify(rows));await b.close();srv.close()})();
