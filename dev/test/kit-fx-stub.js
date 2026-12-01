/* K-FX-STUB (keeper B-KIT-ROWS-9, pre-existing ticket «accuse-tier pixi page error», FOREMAN_B_STATUS 30/11 18:55Z; KIT §68 jfx, law 11 whole group):
   kfSp (jfx) hands back a plain stand-in {v:{},stub:1} while a texture is still loading or the particle cap is full. A stand-in that joins the Pixi tree
   throws «r.updateLocalTransform is not a function» on every frame (seen on Hành sự iPad after an accuse tap: goldpetals → kfFall).
   Walks EVERY spawner of KF_SPAWN twice — (A) textures NOT loaded (stand-ins), (B) loaded — on Fold + iPad; after each: every node of the Pixi stage
   must be a real display object, the ticker runs 1 s, page errors 0.  usage: node dev/test/kit-fx-stub.js [devices…]   MUT=1 = the old kfFall guard → must FAIL */
const {chromium}=require('playwright');const D=require('./lib/device');const MUT=!!process.env.MUT;
const devs=process.argv.slice(2).length?process.argv.slice(2):['fold','ipadAir'];
(async()=>{const srv=await D.serveRoot();const b=await chromium.launch();let fail=0;
 for(const d of devs){const ctx=await D.newDeviceContext(b,d,{});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function'&&typeof KF_SPAWN==='object'&&typeof kfApp==='function',null,{timeout:90000});
  await g.evaluate(()=>{window.__bot=1;KLIFE.off=1;SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<60;i++){start();if(!(typeof isSrv==='function'&&isSrv()))break}window.__nlInner=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;render()});
  await p.waitForTimeout(3000);
  const R=await g.evaluate(async(MUT)=>{if(MUT){kfFall=function(tex,v,sc){const sr=KFX.sr||kfStageRect(),W=sr?sr.w:innerWidth,x=(sr?sr.x:0)+RS(0,W),y=(sr?sr.y:0)+RS(-70,-8),o=kfSp(tex,x,y,v,null,sc);if(o&&o.v&&sr&&KFX.wroot){o.v.clip=1;KFX.wroot.addChild(o)}return o}}
   KFX.q=1;await kfApp();try{kfWxSync()}catch(e){}
   if(!KFX.wroot){const P=window.PIXI;KFX.wroot=new P.Container();KFX.wmask=new P.Sprite(P.Texture.WHITE);KFX.wroot.mask=KFX.wmask;KFX.app.stage.addChild(KFX.wroot,KFX.wmask)}
   const bad=()=>{const out=[];const walk=(n,path)=>{for(const c of (n.children||[])){if(!c||typeof c.updateLocalTransform!=='function')out.push(path+'>'+(c&&c.stub?'stub':typeof c));else walk(c,path+'>'+(c.constructor&&c.constructor.name))}};walk(KFX.app.stage,'stage');return out};
   const res=[];const pt={x:innerWidth/2,y:innerHeight/2,r:{left:100,top:100,width:300,height:200,right:400,bottom:300}};
   const keys=Object.keys(KF_SPAWN);const saved={tex:Object.assign({},KFK.tex),loaded:new Set(KFK.loaded)};
   for(const pass of ['A','B']){
    if(pass==='A'){for(const k in KFK.tex)delete KFK.tex[k];KFK.loaded.clear();kfkLoad=()=>new Promise(()=>{})/* never resolves: stand-ins only */}
    else{Object.assign(KFK.tex,saved.tex);saved.loaded.forEach(k=>KFK.loaded.add(k))}
    for(const k of keys){let e=null;try{KF_SPAWN[k](pt)}catch(x){e=String(x).slice(0,100)}const B=bad();res.push({pass,k,bad:B.length,ex:e,first:B[0]||''});
     /* clear the tree again so one spawner's stand-in never blames the next */const kill=n=>{if(!n||!n.children)return;for(let i=n.children.length-1;i>=0;i--){const c=n.children[i];if(!c||typeof c.updateLocalTransform!=='function')n.children.splice(i,1);else kill(c)}};kill(KFX.app.stage)}}
   return res},MUT);
  await p.waitForTimeout(1000);
  const B=R.filter(r=>r.bad);if(B.length||errs.length)fail++;
  console.log(`${d}: spawners ${R.length/2} × 2 passes · stand-ins in the Pixi tree ${B.length}${B.length?' ('+B.map(r=>r.pass+':'+r.k).join(', ')+')':''} · spawner throws ${R.filter(r=>r.ex).length}${R.some(r=>r.ex)?' ('+R.filter(r=>r.ex).map(r=>r.pass+':'+r.k+' '+r.ex).join('; ')+')':''} · page errors ${errs.length} ${errs.length?JSON.stringify(errs.slice(0,2)):''}`);
  await ctx.close()}
 await b.close();srv.close();console.log(fail?`KIT-FX-STUB FAIL ${fail}`:'KIT-FX-STUB ALL PASS');process.exit(fail?1:0)})();
