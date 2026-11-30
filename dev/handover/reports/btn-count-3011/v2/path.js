/* BTN-COUNT-2 find-ability: explicit real-tap paths from home, counted; target must be hit-testable at the end. Audit only. */
const H=require('./h');const fs=require('fs');const dev=process.argv[2]||'fold';const sc=process.argv[3]||'cao';const PATHS=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
const HIT=`(t)=>{const els=[...document.querySelectorAll('button,[onclick],[data-p],[role=button],.kan,.kfoc-t b')].filter(e=>(e.textContent||'').replace(/\\s+/g,' ').includes(t));return els.some(e=>{const r=e.getBoundingClientRect();if(r.width<2)return false;const h=document.elementFromPoint(Math.min(innerWidth-1,r.left+r.width/2),Math.min(innerHeight-1,Math.max(0,r.top+Math.min(r.height/2,12))));return h&&(h===e||e.contains(h)||h.contains(e))})}`;
(async()=>{const g=await H.boot(dev);await g.f.evaluate(H.LIB);await g.f.evaluate(()=>AA.scen('cao'));await g.advance(40);
 if(sc==='preg')await g.f.evaluate(()=>{S.preg=2;S.hidden=true;render()});await g.f.evaluate(()=>{AA.save()});process.env.FASTADV='1';const out=[];
 for(const P of PATHS){await g.f.evaluate(()=>{AA.restore();S.buoi=0;used=0;window.__accStay=1;Q.length=0;goTo('home');AA.hide();render()}).catch(()=>{});
  await g.advance(15);let taps=0,ok=true,note=[];
  for(const st of P.steps){let done=false;
   if(st.scroll){await g.f.evaluate(t=>{const e=[...document.querySelectorAll('.kan,button')].find(x=>(x.textContent||'').includes(t));if(e)e.scrollIntoView({block:'center'})},st.scroll);note.push('scroll');await g.p.waitForTimeout(400);continue}
   if(st.dp){const loc=g.f.locator('[data-p]').filter({hasText:st.dp}).first();try{await loc.tap({timeout:3000});done=true}catch(e){try{await loc.tap({timeout:2000,force:true});done=true;note.push('covered:'+st.dp)}catch(e2){}}}
   else done=await g.tap(st);
   if(!done){ok=false;note.push('MISS '+JSON.stringify(st)+' vis='+JSON.stringify(await g.vis()).slice(0,500));break}taps++;await g.p.waitForTimeout(900);
   const acc=await g.tap('Đi một mình').catch(()=>false);if(acc){taps++;note.push('+accompany dialog')}
   await g.advance(12)}
  const hit=ok&&await g.f.evaluate(`(${HIT})(${JSON.stringify(P.target)})`);
  await g.p.screenshot({path:`/home/user/wt/btn2-shots/path-${dev}-${sc}-${P.id}.png`});
  if(process.env.VIS)console.error('VIS',JSON.stringify(await g.vis()).slice(0,1500));out.push({id:P.id,target:P.target,taps,ok:!!hit,note:note.join(' ')});console.error(dev,P.id,taps,hit,note.join(' '))}
 fs.writeFileSync(`/home/user/wt/btn2-shots/path-${dev}-${sc}.json`,JSON.stringify(out,null,1));await g.close()})().catch(e=>{console.error(e);process.exit(1)});
