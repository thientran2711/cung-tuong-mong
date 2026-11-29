/* KK84 K-FOC-PLATE scan (KIT §92.5, OWNER 29/11 ~17:48Z «Lỗi tên dưới chân kìa»): the kitFocus name plate under the feet (title plate + rank + name)
   must sit WHOLE above the tab bar and inside the focus layer, title plate ≤ 2 lines (one while it fits).
   Cases per size: the queen on the stage (live token) + figure rects at the left / middle / right of the stage + no rect (fallback body), × plate «Trăng soi rèm ngọc» / plain.
   usage: node dev/test/kk84-foc-plate.js <url> [WxH,...]   (OUT=<dir> SHOT=1 → stills) ; exit 1 on any BAD */
const {chromium}=require('playwright');const sleep=t=>new Promise(r=>setTimeout(r,t));
const [,,URL,SZS0]=process.argv;const SZS=SZS0||'755x1000,1180x820,1366x1024';
(async()=>{const b=await chromium.launch();let tot=0,bad=0;
for(const SZ of SZS.split(',')){const [W,H]=SZ.split('x').map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:W<1100,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);p.on('pageerror',e=>console.log('ERR',e.message.slice(0,150)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function'&&window.kitFocus);await sleep(2000);await p.addStyleTag({content:'#kroul{display:none!important}'+(process.env.ZOOM?'html{font-size:'+process.env.ZOOM+'%!important}':'')});
 await p.evaluate(async()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;window.__forceOrigin='thd';document.getElementById('title').hidden=true;quiet=true;start();quiet=false;
  await new Promise(r=>{let n=0;const t=()=>{if((S&&S.origin)||++n>150)r();else setTimeout(t,100)};t()});Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true;document.querySelectorAll('#klife').forEach(e=>e.remove())});
 await sleep(800);
 for(const plate of [1,0]){
  await p.evaluate(async(plate)=>{const set=q=>{if(plate){q.dh=Object.assign(q.dh||{},{nights:{n:5,i:1,at:[1,2]}});q.titleWorn='dh-nights'}else q.titleWorn=null};
   const L=rivals.filter(v=>!v.out&&!v.dead).sort((a,b)=>(b.queen?1:0)-(a.queen?1:0)).slice(0,1);L.forEach(set);S.visit={people:L,where:'Càn Ninh cung'};window.kitKnown=()=>true;Q.length=0;
   render();for(let i=0;i<40;i++){const im=[...document.querySelectorAll('#stage .figimg')];if(im.length&&im.every(e=>e.complete&&e.naturalWidth))break;await new Promise(r=>setTimeout(r,250))}await new Promise(r=>setTimeout(r,600))},plate);
  for(const pos of ['token','left','mid','right','none']){
   const r=await p.evaluate(async(pos)=>{const md=document.getElementById('modal');if(md)md.hidden=true;const q=curPeople()[0];const tok=document.querySelector('#stage #tokens .tok .figimg');if(!q||!tok)return{err:'no person'};
    const st=document.getElementById('stage').getBoundingClientRect(),tr=tok.getBoundingClientRect();let fig=null,from=null;
    if(pos==='token')fig=tok;else if(pos!=='none'){const x=pos==='left'?st.left+4:pos==='mid'?st.left+st.width/2-tr.width/2:st.right-tr.width-4;from={left:x,top:tr.top,width:tr.width,height:tr.height,right:x+tr.width,bottom:tr.bottom}}
    const F=kitFocus.open({p:q,person:q,fig,from,groups:[{k:'a',n:'Chuyện trò',acts:[{id:'x',n:'Hỏi han',word:'Vững'}]}],onAct:()=>{},onClose:()=>{}});
    await new Promise(r=>setTimeout(r,1200));try{F.skipOpen()}catch(e){}await new Promise(r=>setTimeout(r,300));
    const R=e=>e.getBoundingClientRect();const pl=document.querySelector('.kfoc-plate');const k=pl&&pl.querySelector('.kdh');const bar=document.querySelector('nav.bar,.bar');const lay=pl.parentElement;
    const a=R(pl),kr=k&&R(k),br=R(bar),lr=R(lay);const lh=k?parseFloat(getComputedStyle(k).lineHeight)||12:0;const nm=pl.querySelector('.j59n');const nr=nm&&R(nm);
    const o={n:(pl.textContent||'').trim().slice(0,34),x:Math.round(a.left),w:Math.round(a.width),b:Math.round(a.bottom),nameB:nr?Math.round(nr.bottom):0,bar:Math.round(br.top),kLines:k?Math.round(kr.height/lh):0,cutNav:Math.round(a.bottom-br.top),cutLay:Math.round(Math.max(a.bottom-lr.bottom,a.right-lr.right,lr.left-a.left,lr.top-a.top))};
    window.__F=F;return o},pos);
   if(r.err){console.log(SZ,plate,pos,r.err);bad++;continue}
   tot++;const isBad=r.cutNav>0||r.cutLay>0||r.kLines>2;if(isBad)bad++;
   console.log(SZ,plate?'plate':'plain',pos,isBad?'BAD':'ok',JSON.stringify(r));
   if(process.env.SHOT&&plate&&pos==='token')await p.screenshot({path:`${process.env.OUT||'/tmp'}/kk84-foc-${SZ}.png`});
   await p.evaluate(()=>{try{window.__F.destroy()}catch(e){}});await sleep(200)}}
 await ctx.close()}
 console.log(`FOCUS PLATES ${tot} BAD ${bad}`);await b.close();process.exit(bad?1:0)})();
