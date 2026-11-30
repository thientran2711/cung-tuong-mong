const H=require('./h');const fs=require('fs');const dev=process.argv[2]||'fold';const OUT=`out-${dev}.json`;
const T=`const T=e=>(e&&e.textContent||'').replace(/\\s+/g,' ').trim();`;
(async()=>{const g=await H.boot(dev);await g.f.evaluate(H.LIB);await g.f.evaluate(()=>{AA.scen('hh')});await g.advance(40);
 const R={dev};
 R.kinds=await g.f.evaluate(()=>Object.keys(KG82.kinds).length);
 R.kindList=await g.f.evaluate(()=>Object.keys(KG82.kinds).join(','));
 // main tabs: visible ones
 const tabs=await g.f.evaluate(()=>[...document.querySelectorAll('#tabs button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>b.textContent.trim()));
 R.tabsVisible=tabs;R.screens={};
 for(const t of tabs){
  try{await g.f.evaluate(()=>{Q.length=0});const ok=await g.tap(t);await g.p.waitForTimeout(900);
   R.screens[t]=await g.f.evaluate(`(()=>{${T}
    const vis=e=>{const r=e.getBoundingClientRect();return r.width>3&&r.height>3&&r.left<innerWidth&&r.top<innerHeight&&r.right>0&&r.bottom>0&&getComputedStyle(e).visibility!=='hidden'};
    const P=document.getElementById('panel');const btn=[...document.querySelectorAll('button,[onclick],[role=button]')].filter(vis);
    const sub=[...document.querySelectorAll('#panel [role=tab],#panel .pct,#panel .ktab,#panel .kst,#panel .subtabs button,#panel .tabs button')].filter(vis).map(T);
    const rows=P?[...P.querySelectorAll('.kr,.row,li,.kcard,.kperson,.ka,.krow,.kpc')].filter(vis).length:0;
    const kids=P?P.children.length:0;
    return {ok:${'1'},tappable:btn.length,sub,rows,kids,ptext:P?T(P).length:0,names:[...new Set(btn.map(T).filter(x=>x&&x.length<40))].slice(0,70)}})()`)}catch(e){R.screens[t]={err:String(e).slice(0,100)}}}
 // people on stage per place
 R.stage={};
 const pls=await g.f.evaluate(()=>places().map(p=>p.k));
 await g.f.evaluate(()=>AA.save());
 for(const pl of pls){try{await g.f.evaluate(pl=>{AA.restore();Q.length=0;tab='act';window.__accStay=1;goTo(pl);AA.hide();render()},pl);await g.advance(30);
  R.stage[pl]=await g.f.evaluate(()=>({at:S.place,people:document.querySelectorAll('[data-p]').length,names:[...document.querySelectorAll('[data-p]')].map(e=>(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,28)).slice(0,30)}))}catch(e){R.stage[pl]={err:String(e).slice(0,80)}}}
 R.errs=g.errs;fs.writeFileSync(OUT,JSON.stringify(R,null,1));console.log('done',dev);await g.close()})().catch(e=>{console.error(e);process.exit(1)});
