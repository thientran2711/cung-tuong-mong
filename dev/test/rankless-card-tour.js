/* rankless-card-tour (B-COOP-THING-8 r5, owed to B-RV-11 REVIEW 9): a servant / court person's card as the player opens it (tap on the stage =
   popIdx + renderStage) on Fold 755x1000 + iPad 1180x820; prints which info blocks the card carries (Thích / Đã biết / Dạo này …) and writes
   shots to OUT (outside git). Before RANKLESS (rkName threw in knownList) pcfTaste returned its catch "" → the taste / «Đã biết» part was gone.
   usage: python3 dev/build/assemble.py && OUT=<dir> node dev/test/rankless-card-tour.js [index.html] */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');const PAGE=process.argv[2]||'index.html';const OUT=process.env.OUT||'';
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const res={};
 for(const [w,h,dev] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto('http://localhost:8813/'+PAGE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof rkName==='function',null,{timeout:240000});
  let r=null;for(let t=0;t<6;t++){
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:60000});
  await p.evaluate(()=>{for(let i=0;i<30&&Q.length;i++){try{Q.length=0;document.getElementById('modal').hidden=true}catch(e){}}});await p.waitForTimeout(800);
  r=await p.evaluate(()=>{const L=curPeople();let i=L.findIndex(x=>x&&x.ref&&x.ref!==S&&x.ref!==S.emp&&!(x.ref.queen||typeof x.ref.rank==='number'));
   if(i<0)return{none:L.map(x=>x&&x.name)};const v=L[i].ref;
   /* staged: one thing she has heard about this person (a real «Đã biết» line: S.notes[id], the Sổ ghi source knownList reads) */
   try{kn();const k=v.id;(S.notes[k]=S.notes[k]||[]).push('Tiểu Thúy kể: '+v.name+' ưa trà sen, ghét ồn ào.')}catch(e){}let th='';try{rkName(v)}catch(e){th=String(e).slice(0,80)}
   for(const k of document.querySelectorAll('#klife,#kroulw,.kbd,#kdaytc'))k.style.display='none';tab='act';try{render()}catch(e){}popIdx=i;popMsg='';try{renderStage()}catch(e){}const c=document.querySelector('#popw .pcpop');
   return{who:v.name,kind:L[i].kind,rkName:th||rkName(v),card:!!c,blocks:c?[...c.querySelectorAll('.kpsec,.kpst,.kfr .kfl,.kr .kl')].map(x=>x.textContent.trim().slice(0,24)).filter(Boolean).slice(0,14):[],known:c?/Tiểu Thúy kể|trà sen/.test(c.textContent):false}});if(!r.none)break}
  res[dev+'Top']=await p.evaluate(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);let x=e,o=[];while(x&&o.length<6){o.push(x.tagName+'#'+x.id+'.'+String(x.className).slice(0,30));x=x.parentElement}return o.join(' < ')});if(OUT){fs.mkdirSync(OUT,{recursive:true});await p.waitForTimeout(1500);await p.evaluate(()=>{for(const k of document.querySelectorAll('#klife,#kroulw,.kbd,#kdaytc'))k.style.display='none';for(const b of document.querySelectorAll('.krbox')){const ov=b.parentElement;if(ov&&ov!==document.body)ov.style.display='none'}});await p.screenshot({path:path.join(OUT,dev+'.png')})}
  res[dev]=Object.assign(r,{errs});await ctx.close()}
 console.log(JSON.stringify(res,null,1));await b.close()})().catch(e=>{console.error(e);process.exit(2)});
