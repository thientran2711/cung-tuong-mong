/* BTN-COUNT-2: person pop-ups with REAL taps on a real game screen (host mode, start played through by taps). Audit only. */
const H=require('./h');const fs=require('fs');const dev=process.argv[2]||'fold',sc=process.argv[3]||'cao';const OUT='/home/user/wt/btn2-shots/'+(process.env.POUT||'pops2')+'/';fs.mkdirSync(OUT,{recursive:true});
let PLACES=process.argv[4]?process.argv[4].split(','):null;
const COL=`(()=>{const w=document.getElementById('popw');if(!w)return null;const T=e=>(e&&e.textContent||'').replace(/\\s+/g,' ').trim();
 const seen=b=>{if(!b||!b.getClientRects().length)return false;const cs=getComputedStyle(b);if(cs.visibility==='hidden'||cs.display==='none')return false;const r=b.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height/2,14));return !!h&&(h===b||b.contains(h))};
 const tabs=[...document.querySelectorAll('button.pct')].filter(t=>t.getBoundingClientRect().width>0).map(t=>({t:T(t),on:t.classList.contains('on')}));
 const nm=b=>b.classList.contains('kpk-b')?T(b.querySelector('.kfoc-t b')||b):(T(b.querySelector('.kan'))||T(b).slice(0,40));
 const cards=[...w.querySelectorAll('button.ka,button.opt')];const plq=[...document.querySelectorAll('button.kpk-b')];
 const cardOf=n=>cards.filter(c=>nm(c)===n);
 const row=(b,k)=>{const e=b&&b.querySelector('.kr-'+k);return e?T(e).replace(/^(Tốn|Được|Mất|Cần|Kèm|Ghi chú)\\s*/,''):''};
 const face=plq.filter(seen).map(p=>({p,n:nm(p)})).concat(cards.filter(seen).map(c=>({c,n:nm(c)})));
 const vis=face.map(f=>{const C=f.c?[f.c]:cardOf(f.n);const c=C[0];const txt=c?T(c):T(f.p);return {name:f.n,plaque:!!f.p,ncard:C.length,plq:f.p?T(f.p).slice(0,160):'',dis:f.p?(f.p.classList.contains('kfoc-off')||f.p.classList.contains('kitoff')):(c.disabled||c.classList.contains('kdis')),
  ton:row(c,'ton'),duoc:row(c,'duoc'),mat:row(c,'mat'),why:row(c,'why'),odds:c?T(c.querySelector('.kodm')):'',tiers:(txt.match(/(Nhẹ|Vừa|Nặng)/g)||[]).join('/'),txt:txt.slice(0,260)}});
 const dom={};cards.concat(plq).forEach(b=>{const n=nm(b);dom[n]=(dom[n]||[]).concat(b.classList.contains('kpk-b')?'plaque':(seen(b)?'card-vis':'card-hid'))});
 return {name:T(w.querySelector('.pcname')),rk:T(w.querySelector('.pcrk')),tabs,vis,dom}})()`;
(async()=>{const g=await H.boot(dev);await g.f.evaluate(H.LIB);await g.f.evaluate(sc=>{AA.scen(sc)},sc);await g.advance(40);
 await g.f.evaluate(()=>AA.save());if(!PLACES)PLACES=['home'].concat(await g.f.evaluate(()=>places().map(p=>p.k)));const res=[];const seenKind=new Set();
 for(const pl of PLACES){
  const ppl=await g.f.evaluate(pl=>{AA.restore();Q.length=0;tab='act';window.__accStay=1;if(pl!=='home')goTo(pl);AA.hide();render();return [...document.querySelectorAll('[data-p]')].map(e=>({i:e.dataset.p,t:(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,40)}))},pl);
  await g.advance(30);const ppl2=await g.f.evaluate(()=>[...document.querySelectorAll('[data-p]')].map(e=>({i:e.dataset.p,t:(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,40)})));ppl.length=0;ppl.push(...ppl2);const at=await g.f.evaluate(()=>S.place);if(at!==pl&&pl!=='home'){console.error('noreach',pl,at);res.push({pl,noreach:at});continue}await g.p.waitForTimeout(800);await g.p.screenshot({path:OUT+`${dev}-${pl}.png`});
  for(const pp of ppl.slice(0,9)){
   const kind=pp.t.replace(/[A-ZĐ][^ ]*( [A-ZĐ][^ ]*)*$/,'').trim()||pp.t;const key=kind;if(seenKind.has(key)&&!/Hoàng hậu|Hoàng thượng|Thái hậu/.test(pp.t))continue;
   await g.f.evaluate(pl=>{AA.restore();Q.length=0;tab='act';window.__accStay=1;if(pl!=='home')goTo(pl);AA.hide();render()},pl);await g.advance(30);await g.p.waitForTimeout(300);
   const loc=g.f.locator(`[data-p="${pp.i}"]`).first();let how='tap';
   try{await loc.tap({timeout:3000})}catch(e){try{await loc.tap({timeout:3000,force:true});how='force'}catch(e2){how='miss'}}
   await g.p.waitForTimeout(1200);let c=await g.f.evaluate(COL);if(!c){res.push({pl,pp,how,none:true});continue}
   const per=[];const tabs=c.tabs.length?c.tabs:[{t:''}];
   for(let ti=0;ti<tabs.length;ti++){if(c.tabs.length){const tl=g.f.locator('button.pct:visible').nth(ti);try{await tl.tap({timeout:3000})}catch(e){}await g.p.waitForTimeout(700)}
    const c2=await g.f.evaluate(COL);per.push({tab:tabs[ti].t,vis:c2.vis,dom:c2.dom});
    if(!seenKind.has(key)){await g.p.screenshot({path:OUT+`${dev}-${pl}-p${pp.i}-t${ti}.png`})}}
   if(!seenKind.has(key)){try{const tl=g.f.locator('button.pct:visible').first();if(await tl.count())await tl.tap({timeout:2000});await g.p.waitForTimeout(500);const pq=g.f.locator('button.kpk-b:visible').first();if(await pq.count()){await pq.tap({timeout:2000});await g.p.waitForTimeout(700);await g.p.screenshot({path:OUT+`${dev}-${pl}-p${pp.i}-lift.png`})}}catch(e){}}
   seenKind.add(key);res.push({pl,pp,how,name:c.name,rk:c.rk,tabs:c.tabs.map(t=>t.t),per});
   console.error(dev,pl,pp.t,how,c.tabs.length,per.map(x=>x.vis.length).join('+'))}}
 // Hành sự deck at home
 await g.f.evaluate(()=>{AA.restore();AA.show({tab:'act',place:'home'})});await g.p.waitForTimeout(600);try{await g.tap('Hành sự')}catch(e){}await g.p.waitForTimeout(900);
 await g.p.screenshot({path:OUT+`${dev}-hanhsu.png`});
 const deck=await g.f.evaluate(`(()=>{const T=e=>(e&&e.textContent||'').replace(/\\s+/g,' ').trim();return [...document.querySelectorAll('#panel button')].map(b=>({name:T(b.querySelector('.kan'))||T(b).slice(0,40),txt:T(b).slice(0,300),tiers:(T(b).match(/\\b(Nhẹ|Vừa|Nặng)\\b/g)||[]).join('/'),dis:b.disabled||b.classList.contains('kdis')}))})()`);
 fs.writeFileSync(OUT+`${dev}-${sc}.json`,JSON.stringify({res,deck,errs:g.errs},null,1));console.error('done errs',g.errs.length);await g.close()})().catch(e=>{console.error(e);process.exit(1)});
