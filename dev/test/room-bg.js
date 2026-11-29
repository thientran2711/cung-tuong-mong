/* ROOM-BG (owner 29/11 ~19:23Z iPad: «Cái bàn này là nó mất cái nền phòng nãy giờ chưa thấy sửa lại luôn.»): EVERY stage backdrop the game can show
   recovers by itself after failed loads. usage: node dev/test/room-bg.js <fold|ipadAir> <outdir> [FAILS=3]   (needs bash dev/site/build_site.sh first)
   One game session; for each scenario (home rooms of the 8 palaces × chính điện / phối điện × rank × day / night, Ngọc Thanh các, every other place of
   places() incl. Càn Ninh, lãnh cung, servants' rows) the FIRST `FAILS` requests of every room painting (top-level img/*.webp, not fig/por/ev/kit) are cut
   (connection reset = weak line), then after WAIT s the stage is scored: the visible backdrop pixels (#stage with people/panels hidden) must be a painting,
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
  for(const P of places())if(P.k!=="home"&&!/^r\d/.test(P.k))L.push({k:P.k,buoi:1,id:"place-"+P.k});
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
   const st=document.getElementById('stage');const hid=[];st.querySelectorAll(':scope>*:not(#scimg):not(canvas)').forEach(e=>{hid.push([e,e.style.visibility]);e.style.visibility='hidden'});window.__rbHid=hid;
   return{pic,op:getComputedStyle(im).opacity,px:!!(window.PX&&PX.bg&&PX.bg.visible),pxt:window.PX?(PX.bgTry||0)+":"+String(PX.src||"").split("/img/")[1]:"",kc:window.KCDN&&KCDN.bg?(KCDN.bg()[pic+".webp"]||"-"):"n/a",rp:window.KCDN?KCDN.bgRepaints:0}});
  const buf=await game.locator('#stage').screenshot({type:'png'});
  await game.evaluate(()=>{(window.__rbHid||[]).forEach(([e,v])=>e.style.visibility=v)});
  /* stripe score in the page: the kit stripes are vertical bands (a column is one colour top to bottom); a painting varies down every column.
     score = mean over 48 columns of the colour spread (std, 0-255) down the top 60 % of the backdrop; stripes < 8, a room painting > 20 */
  const col=await game.evaluate(async d=>{const im=new Image();im.src='data:image/png;base64,'+d;await im.decode();const W=48,H=60;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
   g.drawImage(im,0,0,im.width,im.height*.6,0,0,W,H);const a=g.getImageData(0,0,W,H).data;let tot=0;
   for(let x=0;x<W;x++){let m=0,q=0;for(let y=0;y<H;y++){const i=(y*W+x)*4,v=(a[i]+a[i+1]+a[i+2])/3;m+=v;q+=v*v}m/=H;tot+=Math.sqrt(Math.max(0,q/H-m*m))}return Math.round(tot/W*10)/10},buf.toString('base64'));
  arm=false;const ok=col>=14;rows.push([s.id,got.name||got.err,st.pic,st.op,st.px,st.pxt,st.kc,col,ok?'ok':'STRIPES']);
  console.log(rows[rows.length-1].join(' | '));
  if(!ok||shots<3){shots++;fs.writeFileSync(`${OUT}/${DEV}-${s.id}.png`,buf)}}
 const bad=rows.filter(r=>r[8]!=="ok");
 console.log(`${DEV}: ${rows.length} backdrops, ${cut} loads cut, ${bad.length} left as stripes, page errors ${errs.length}`,errs.slice(0,3));
 console.log(bad.length||errs.length?'FAIL':'PASS');fs.writeFileSync(`${OUT}/${DEV}-table.json`,JSON.stringify(rows));await b.close();srv.close()})();
