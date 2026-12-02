/* scratch probe (not committed): hand-q72 turned card vs kitHandKeep rects */
const {chromium,openPage,gameFrame}=require('./lib');const seed=require('./seed');const walk=require('./walk');
(async()=>{const DEV=process.argv[2];const [W,H]=DEV==='fold'?[755,1000]:[1180,820];const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1,ctm.local'}}:{});
 const S=require('./sections');const sec=S.list.find(s=>s.k==='hand-q72');
 for(const sd of (process.argv[3]||'20261121').split(',').map(Number)){
 const {ctx,p}=await openPage(b,W,H,{seed:sd});const f=await gameFrame(p);await p.waitForTimeout(2500);let n=0;
 const shot=async(g,t)=>{n++;if(n<2)return;const r=await f.evaluate(()=>{const z=document.querySelector('.khplate:not([hidden])');if(!z)return {noplate:1};const dl=z.closest('.dlg,.khost');const Z=z.getBoundingClientRect();
   let K=[];try{K=(kitHandKeep(dl)||[]).map(k=>({l:Math.round(k.l??k.left),t:Math.round(k.t??k.top),r:Math.round(k.r??k.right),b:Math.round(k.b??k.bottom),w:k.what||k.k||''}))}catch(e){K=String(e)}
   const figs=[...document.querySelectorAll('.kstg-fig,.kscn-fig,.kt3,.kscn-tag,.ktalk-who')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return {c:e.className.toString().slice(0,30),l:Math.round(r.left),t:Math.round(r.top),r:Math.round(r.right),b:Math.round(r.bottom)}});
   const hit=[...document.querySelectorAll('img,[class*=fig],[class*=tag]')].filter(e=>{if(!e.getClientRects().length)return false;const r=e.getBoundingClientRect();return r.left<130&&r.right>0&&r.width>8&&r.height>8&&r.top<innerHeight&&r.bottom>150}).map(e=>{const r=e.getBoundingClientRect();return e.tagName+'.'+String(e.className).slice(0,40)+'@'+[r.left,r.top,r.right,r.bottom].map(Math.round)+' in '+String(e.parentElement&&e.parentElement.className).slice(0,30)}).slice(0,12);return {hit,dl:dl.className.toString().slice(0,40),Z:[Math.round(Z.left),Math.round(Z.top),Math.round(Z.right),Math.round(Z.bottom)],K,figs,wide:!!z.__khWide}});
   console.log(DEV,sd,JSON.stringify(r));await p.screenshot({path:`/home/user/wt/kfm-s/keep-${DEV}-${sd}.jpg`,type:'jpeg',quality:70})};
 try{await sec.run({p,f,shot,walk,seed,W,H,DEV})}catch(e){console.error(e.message)}await ctx.close()}
 await b.close()})();
