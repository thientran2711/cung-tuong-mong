/* RV-E2-49 reviewer probes (FAIL items 1–2 of reports/e2-home-guest-rv4-e2.md). usage: node dev/test/home-guest-rv49-agrepro.js dev/index.html fold|ipad  → one line per visitor; FIX = ONE card each */
const {chromium}=require('playwright');const path=require('path');const [,,U0,DEV]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:DEV==='ipad'?{width:1180,height:820}:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto('file://'+path.resolve(U0),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
 for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
 const out=[];
 for(let n=0;n<6;n++){const r=await p.evaluate(async n=>{for(let k=0;k<12&&Q.length;k++){try{closeModal()}catch(e){Q.shift()}}try{nextBuoi()}catch(e){}for(let k=0;k<12&&Q.length;k++){try{closeModal()}catch(e){Q.shift()}}
   if(S.place!=='home')try{goTo('home')}catch(e){}S.place='home';try{BAL.evc.on=0}catch(e){}window.__e68off=1;for(let k=0;k<12&&Q.length;k++){try{closeModal()}catch(e){Q.shift()}}
   const R=S.roster,kh=j95kh();const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&!v.queen&&v.alive&&!v.out&&!v.confined);const v=L[n%L.length];
   /* a real agent deed aimed at her, at her palace, this khắc (the jagent pend + its record row, as agLand writes them) */
   const z=agZ?agZ():null;const pl={key:R.key,id:'v'+v.id,vid:v.id,k:'talk',kd:'',t:'me',kh,k1:kh,pl:'home',act:'trò chuyện với',why:'muốn trò chuyện'};
   try{(S.ag=S.ag||{}).pend=(S.ag.pend||[]);S.ag.pend.push(pl)}catch(e){}for(let q=kh;q<4;q++)R.P['v'+v.id][q]=['home','ag_talk','me','muốn trò chuyện'];
   j95sync();await new Promise(r=>setTimeout(r,100));showModal();
   const cards=Q.map(m=>({t:m.t,hg:m.__hg,por:m.who&&Array.isArray(m.who.w)?m.who.w[1]:null})).filter(c=>c.hg===v.id||c.por===v.id);
   return{v:v.name,st:S.hg&&S.hg.st[v.id],cards,q:Q.length}},n);out.push(r)}
 for(const r of out)console.log(JSON.stringify(r));console.log('errs',errs.slice(0,3));await b.close()})();
