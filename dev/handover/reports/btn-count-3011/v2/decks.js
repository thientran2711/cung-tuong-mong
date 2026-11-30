/* BTN-COUNT-2: Hành sự / Phận sự / Lãnh cung decks, real taps on each deck button, then the inner choices of the door (modal). Audit only. */
const H=require('./h');const fs=require('fs');const dev=process.argv[2]||'fold';const OUT='/home/user/wt/btn2-shots/decks/';fs.mkdirSync(OUT,{recursive:true});
const RD=`(()=>{const T=e=>(e&&e.textContent||'').replace(/\\s+/g,' ').trim();const seen=b=>{if(!b.getClientRects().length)return false;const r=b.getBoundingClientRect();const h=document.elementFromPoint(Math.min(innerWidth-1,r.left+r.width/2),Math.min(innerHeight-1,Math.max(0,r.top+Math.min(r.height/2,14))));return !!h&&(h===b||b.contains(h))};
 const row=(b,k)=>{const e=b.querySelector('.kr-'+k);return e?T(e).replace(/^(Tốn|Được|Mất|Cần|Kèm|Ghi chú)\\s*/,''):''};
 const one=b=>{const t=T(b);return {name:b.classList.contains('kpk-b')?T(b.querySelector('.kfoc-t b')||b):(T(b.querySelector('.kan'))||t.slice(0,40)),vis:seen(b),plaque:b.classList.contains('kpk-b'),dis:b.disabled||b.classList.contains('kdis')||b.classList.contains('kfoc-off'),ton:row(b,'ton'),duoc:row(b,'duoc'),mat:row(b,'mat'),odds:T(b.querySelector('.kodm')),tiers:(t.match(/(Nhẹ|Vừa|Nặng)/g)||[]).join('/'),txt:t.slice(0,240)}};
 const m=document.getElementById('modal');const mo=m&&!m.hidden?{title:T(document.getElementById('mt')),opts:[...m.querySelectorAll('button.opt,button.kpk-b,.opts button')].map(one)}:null;
 return {panel:[...document.querySelectorAll('#panel button.ka,#panel button.card,#panel .pcb button')].map(one),modal:mo}})()`;
(async()=>{const g=await H.boot(dev);await g.f.evaluate(H.LIB);const out={};
 for(const sc of (process.argv[3]||'cao,srv,cold').split(',')){
  if(sc==='srv'){await g.f.evaluate(()=>{AA.fresh();for(let i=0;i<40&&!isSrv();i++){try{nlNew()}catch(e){}start()}S.buoi=0;used=0;render();})}
  else{await g.f.evaluate(()=>AA.scen('cao'));if(sc==='cold')await g.f.evaluate(()=>{try{cold('Bị vu cáo','')}catch(e){console.log(e)}})}
  g.log.length=0;await g.advance(40);
  const ok=await g.f.evaluate(()=>({srv:typeof isSrv==='function'&&isSrv(),out:S.out,rank:S.rank}));await g.f.evaluate(()=>AA.save());
  try{await g.tap('Hành sự')}catch(e){}await g.p.waitForTimeout(1000);await g.p.screenshot({path:OUT+`${dev}-${sc}.png`});
  const d0=await g.f.evaluate(RD);const doors=[];
  for(let j=0;j<d0.panel.length;j++){const b=d0.panel[j];if(!b.vis||b.dis)continue;
   await g.f.evaluate(()=>{AA.restore();S.buoi=0;used=0;window.__accStay=1;AA.show({tab:'act',place:'home'})});await g.p.waitForTimeout(500);await g.advance(20);try{await g.tap('Hành sự')}catch(e){}await g.p.waitForTimeout(600);
   const loc=g.f.locator('#panel button.ka,#panel button.card,#panel .pcb button').nth(j);
   try{await loc.scrollIntoViewIfNeeded({timeout:2000});await loc.tap({timeout:3000})}catch(e){doors.push({name:b.name,miss:1});continue}
   await g.p.waitForTimeout(900);const r=await g.f.evaluate(RD);if(r.modal&&j<14)await g.p.screenshot({path:OUT+`${dev}-${sc}-d${j}.png`});
   doors.push({name:b.name,modal:r.modal});
   await g.f.evaluate(()=>{AA.hide()})}
  out[sc]={state:ok,deck:d0.panel,doors};console.error(dev,sc,JSON.stringify(ok),d0.panel.length)}
 fs.writeFileSync(OUT+`${dev}.json`,JSON.stringify(out,null,1));console.error('errs',g.errs.length,g.errs.slice(0,3));await g.close()})().catch(e=>{console.error(e);process.exit(1)});
