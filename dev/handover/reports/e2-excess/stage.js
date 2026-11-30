const H=require('./h');const fs=require('fs');const dev=process.argv[2]||'fold';
(async()=>{const g=await H.boot(dev);await g.f.evaluate(H.LIB);await g.f.evaluate(()=>{AA.scen('hh')});await g.advance(40);
 const R={dev,stage:{}};const pls=await g.f.evaluate(()=>places().map(p=>p.k));await g.f.evaluate(()=>AA.save());
 for(const pl of pls){try{await g.f.evaluate(pl=>{AA.restore();Q.length=0;tab='act';window.__accStay=1;goTo(pl);AA.hide();render()},pl);await g.advance(20);
  R.stage[pl]=await g.f.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>3&&r.height>3&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
   const P=[...document.querySelectorAll('[data-p]')].filter(vis);
   const clip=[];for(const e of P){for(const n of e.querySelectorAll('*')){if(n.children.length)continue;const t=(n.textContent||'').trim();if(t.length>1&&(n.scrollWidth>n.clientWidth+1)&&getComputedStyle(n).overflow!=='visible')clip.push(t.slice(0,24))}}
   const ov=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i].getBoundingClientRect(),b=P[j].getBoundingClientRect();const ix=Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left)),iy=Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));if(ix*iy>0.3*Math.min(a.width*a.height,b.width*b.height))ov.push(i+'x'+j)}
   return {at:S.place,people:P.length,clip:clip.slice(0,8),overlap:ov.length}})}catch(e){R.stage[pl]={err:String(e).slice(0,80)}}}
 fs.writeFileSync(`stage-${dev}.json`,JSON.stringify(R,null,1));console.log('done');await g.close()})().catch(e=>{console.error(e);process.exit(1)});
