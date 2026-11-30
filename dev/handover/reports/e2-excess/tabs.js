const H=require('./h');const fs=require('fs');const dev=process.argv[2]||'fold';
(async()=>{const g=await H.boot(dev);await g.f.evaluate(H.LIB);await g.f.evaluate(()=>{AA.scen('hh')});await g.advance(40);
 const R={dev,tabs:{}};
 const tabs=await g.f.evaluate(()=>[...document.querySelectorAll('#tabs button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>({t:b.textContent.trim(),k:b.dataset.tab||b.dataset.s||b.dataset.kg||''})));
 R.main=tabs;
 const grab=()=>g.f.evaluate(()=>{const T=e=>(e&&e.textContent||'').replace(/\s+/g,' ').trim();
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>3&&r.height>3&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden'};
  const P=document.getElementById('panel')||document.body;
  // group visible buttons by parent class path
  const groups={};for(const b of P.querySelectorAll('button,[role=tab],[onclick]')){if(!vis(b))continue;const par=b.parentElement;const key=(par.id?'#'+par.id:'')+'.'+String(par.className||'').split(/\s+/).slice(0,2).join('.');(groups[key]=groups[key]||[]).push(T(b).slice(0,30))}
  const sel=[...P.querySelectorAll('[aria-selected=true],.on,.sel,.active')].filter(vis).map(T).filter(x=>x.length<30).slice(0,10);
  return {groups,sel,len:T(P).length,tap:[...P.querySelectorAll('button,[onclick],[role=button]')].filter(vis).length}});
 for(const t of [...tabs,...tabs.slice(0,4)]){await g.f.evaluate(()=>{Q.length=0});await g.advance(8);
  const ok=await g.f.locator('#tabs button').filter({hasText:t.t}).first().tap({timeout:4000}).then(()=>1,()=>0);await g.p.waitForTimeout(1200);
  const cur=await g.f.evaluate(()=>{const o=document.elementFromPoint(innerWidth/2,innerHeight-20);return o?(o.id||o.className||o.tagName)+'':''});R.tabs[t.t+(R.tabs[t.t]?'#2':'')]={ok,cur,top:await grab()};
 }
 R.errs=g.errs;fs.writeFileSync(`tabs-${dev}.json`,JSON.stringify(R,null,1));console.log('done');await g.close()})().catch(e=>{console.error(e);process.exit(1)});
