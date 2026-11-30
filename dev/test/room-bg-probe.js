/* ROOM-BG probe: put the player in Thừa Minh cung · Chiêu Huy điện (chính, buổi sáng), Hành sự tab, and report what paints the stage backdrop. usage: node dev/test/room-bg-probe.js <device> <outdir> */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs');
const [,,DEV='ipadAir',OUT='/tmp/room-bg']=process.argv;fs.mkdirSync(OUT,{recursive:true});const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const srv=await D.serveRoot();const px=process.env.HTTPS_PROXY;
 const b=await chromium.launch(Object.assign({args:['--disable-dev-shm-usage']},px?{proxy:{server:px,bypass:'localhost,127.0.0.1'}}:{}));
 const ctx=await D.newDeviceContext(b,DEV);await ctx.route(/\.(mp3|ogg|mp4|webm)(\?|$)/,r=>r.abort().catch(()=>{}));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(240000);
 const bad=[];p.on('requestfailed',r=>{if(/\.webp/.test(r.url()))bad.push(r.url().split('/img/')[1])});
 let failN=+(process.env.FAIL||0);const failed=[];if(failN)await ctx.route(new RegExp('workers\\.dev/img/('+(process.env.FAILRE||'[a-z-]+-cung[a-z-]*')+')\\.webp'),r=>{if(failN>0){failN--;failed.push(r.request().url().split('/img/')[1]);return r.abort('connectionreset')}return r.continue()});
 const game=await D.openHost(p,srv.url);
 for(let i=0;i<200;i++){const s=await game.evaluate(()=>{const b=document.querySelector('#kload [data-kl="go"]');if(b){b.click();return ''}return window.KLOAD&&['done','skipped','all'].includes(KLOAD.phase)&&!document.getElementById('kload')?'ok':''}).catch(()=>'');if(s==='ok')break;await sleep(1500)}
 await game.evaluate(()=>{window.__forceOrigin='thd';SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;quiet=false;Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true});
 await game.evaluate(()=>{quiet=true;const r=RANKS.findIndex(x=>x.n==="Phi");S.rank=r;S.prSeen={r,s:null};S.pal=4;S.out=false;S.buoi=0;tab="act";goTo("home");render();quiet=false;render()});
 await sleep(+(process.env.WAIT||4000));try{await p.getByText('Chơi luôn ở đây').click({timeout:3000})}catch(e){}
 await game.evaluate(()=>{const hide=e=>{while(e&&e!==document.body){const cs=getComputedStyle(e);if(cs.position==='fixed'||cs.position==='absolute'&&e.id==='modal'){e.style.display='none';return}e=e.parentElement}};for(const e of document.querySelectorAll('*')){if(e.children.length===0&&/Chạm để mở|Vào cung ngay/.test(e.textContent||''))hide(e)}for(const id of ['kload','modal','pop'])document.querySelectorAll('#'+id+',.'+id).forEach(x=>x.style.display='none')});await sleep(500);
 const info=await game.evaluate(()=>{const st=document.getElementById('stage');const o={scimg:SCIMG.home,res:resScene(residenceOf(S)),name:S.__resName,bgs:[]};
  for(const e of [st,...st.querySelectorAll('*')]){const cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=='none')o.bgs.push((e.id||e.className||e.tagName)+' :: '+cs.backgroundImage.slice(0,200))}
  o.canvas=st.querySelectorAll('canvas').length;o.scimgOp=getComputedStyle(document.getElementById('scimg')).opacity;o.pxbg=!!(window.PX&&PX.bg&&PX.bg.visible);o.pxkey=window.PX&&PX.key;o.kcdn=window.KCDN&&KCDN.bg?{bg:Object.entries(KCDN.bg()).filter(([k])=>/cung/.test(k)),re:KCDN.bgRetries,rp:KCDN.bgRepaints}:null;return o});
 console.log(JSON.stringify(info));console.log('failed webp:',bad.slice(0,10),'forced fails:',failed);
 await p.screenshot({path:`${OUT}/${DEV}-thua-minh${process.env.TAG||''}.jpg`,type:'jpeg',quality:70});
 console.log('page errors:',errs.length,errs.slice(0,3));await b.close();srv.close()})();
