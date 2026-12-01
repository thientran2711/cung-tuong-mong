/* RV-E2-57 own probe (reviewer, not the author's robot / counter). usage: node home-guest-rv57-probe.js <index.html> <fold|ipad> <seed> <steps> <mode nat|busy> [shotdir]
   Counter = what is PAINTED: after every action and every tap the probe reads #modal (attribute hidden absent AND computed display not none) and its
   card object M.__m. A card is a VISIT card of consort v in buổi k when: m.__hg===v.id, OR its painted title is a visit title
   (Có khách tới thăm / Có người đến / Có người tìm đến / Người bên cạnh) and its portrait or its painted text names v, OR J95B.bind got a new «home»
   entry for v while it was painted. Distinct objects per (buổi, v): ≥2 = DOUBLE. «Unannounced» = v on her stage (homePeople) with no visit card
   painted for her this buổi AND no card of hers painted at all this buổi (split: guest kept from the previous buổi vs new).
   busy mode: every 6 steps a road brings a visitor — roster row (gate), a jagent deed (S.ag.pend + ag_talk row: the r4 «Người bên cạnh» road),
   an E95B consort event (e68Test), her own j24 card (AP_MK.apSorry) — the roads rotate. Taps are real clicks on rendered .opt buttons (seeded). */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const [,,U0,DEV,SEED,STEPS,MODE,SHOT]=process.argv;const VP=DEV==='ipad'?{width:1180,height:820}:{width:755,height:1000};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:VP});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.addInitScript(s=>{let a=s>>>0;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},+SEED||1);
 if(process.env.TID)await p.addInitScript(()=>{window.__TID=1});
 if(process.env.DIAG)await p.addInitScript(()=>{window.__DIAG=1});
 if(!SHOT)await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 await p.goto('file://'+path.resolve(U0),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;window.__nlInner=1;for(let k=0;k<400;k++){start();if(!isSrv()&&!S.out)break}});
 for(let i=0;i<30;i++){const gone=await p.evaluate(()=>{const r=document.getElementById('kmrew');if(r)r.remove();const bt=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent||'')&&x.offsetParent);if(bt)bt.click();return !/Sửa soạn nhập cung/.test(document.body.innerText)});if(gone)break;await p.waitForTimeout(300)}
 await p.evaluate(()=>{if(!document.getElementById('modal'))return;const C=window.__R={vis:{},any:{},dbl:[],un:[],unN:0,unOld:0,paints:0,bindN:0,roads:{},second:0};
  const VT=/^(Có khách tới thăm|Có người đến|Có người tìm đến|Người bên cạnh)/;
  let bcur=null;const bindNew=()=>{let L=[];try{const B=J95B.bind;const i=bcur?B.lastIndexOf(bcur):-1;L=B.slice(i+1);if(B.length)bcur=B[B.length-1]}catch(e){}return L};
  const painted=()=>{const M=document.getElementById('modal');if(!M||M.hasAttribute('hidden')||getComputedStyle(M).display==='none')return null;return M.__m||null};
  const rv=()=>liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v));
  const push=(o,k,m)=>{const L=o[k]=o[k]||[];if(!L.includes(m))L.push(m);return L};
  let last=null;
  window.__sample=()=>{const m=painted();const key=(()=>{try{return j95key()}catch(e){return'?'}})();const nb=bindNew();if(!m)return;
   if(m!==last){C.paints++;last=m}
   const M=document.getElementById('modal');const txt=(M.innerText||'');const ttl=String(m.t||'');let pid=null;try{const w=m.who;if(w&&Array.isArray(w.w)&&w.w[0]==='r')pid=w.w[1]}catch(e){}
   for(const v of rv()){const k=key+'|'+v.id;let why=null;
    if(m.__hg===v.id)why='hg';else if(VT.test(ttl)&&(pid===v.id||(pid==null&&String(m.h||'').includes(v.name))))why='title';/* the card's OWN portrait / body only (rv57 fix: the modal's guest chip names other visitors) */
    else if(nb.some(x=>x&&x.k==='home'&&x.id==='v'+v.id&&!x.past)){why='bind';C.bindN++}
    if(pid===v.id||m.__hg===v.id)push(C.any,k,m);
    if(why){if(window.__TID&&!(m.__p0&&m.__p0[v.id])){let hr=[],on='?';try{hr=hgRoads(m)}catch(e){}try{on=hgOn()}catch(e){}(m.__p0=m.__p0||{})[v.id]='p0 kh'+j95kh()+' used'+used+' on '+on+' busy '+(HG.busy|0)+' rk '+(S.roster&&S.roster.key)+' place '+S.place+' st '+(S.hg&&S.hg.st[v.id])+' vc '+JSON.stringify(S.hg&&S.hg.vc&&S.hg.vc[v.id])+' roads '+JSON.stringify(hr)+' Vs '+JSON.stringify(m.__hgVs||null)+' W '+JSON.stringify(m.__hgW||null)+' plDup '+(m.plDup?1:0)+' row '+String(S.roster.P['v'+v.id][j95kh()]).slice(0,45)}const L=push(C.vis,k,m);if(window.__DIAG&&!m.__dg){m.__dg=1;let hr=[];try{hr=hgRoads(m)}catch(e){}C.tr&&C.tr.length<900&&C.tr.push(k+' PAINT «'+ttl+'» why '+why+' on '+(()=>{try{return hgOn()}catch(e){return'?'}})()+' place '+S.place+' st '+(S.hg&&S.hg.st[v.id])+' vc '+JSON.stringify(S.hg&&S.hg.vc&&S.hg.vc[v.id])+' roads '+JSON.stringify(hr)+' W '+JSON.stringify(m.__hgW||null)+' key '+m.__hgKey+' row '+String(S.roster.P['v'+v.id][j95kh()]).slice(0,40)+' kh'+j95kh())}(m.__rv57=m.__rv57||{})[v.id]=why;if(L.length===2&&C.dbl.length<30)C.dbl.push(k+' '+v.name+': '+L.map(x=>'«'+x.t+'»('+(x.__rv57&&x.__rv57[v.id])+' '+((x.__p0&&x.__p0[v.id])||'')+(x.__tid?' #'+x.__tid+' made '+x.__mk+' key '+x.__hgKey+' ans '+(x.__hgAns|0)+' drop '+(x.__hgDrop|0):(x.__hg!=null?' NO-TID key '+x.__hgKey+' ans '+(x.__hgAns|0):''))+')').join(' + ')+' | painted at kh'+j95kh()+' used'+used+' st '+(S.hg&&S.hg.st[v.id])+' vc '+JSON.stringify(S.hg&&S.hg.vc&&S.hg.vc[v.id]))}}};
  window.__unann=()=>{try{if(S.place!=='home')return;const key=j95key();for(const x of homePeople()){const v=x&&x.ref;if(!v||v===S||!rivals.includes(v)||sameHouse(S,v))continue;const k=key+'|'+v.id;
    if(!(C.vis[k]&&C.vis[k].length)&&!(C.any[k]&&C.any[k].length)){const st=S.hg&&S.hg.st[v.id];const old=!!(S.hg&&S.hg.key===key&&st==='in');
     if(!C.unK)C.unK={};if(C.unK[k])continue;C.unK[k]=1;C.unN++;if(old)C.unOld++;if(C.un.length<20)C.un.push(k+' '+v.name+' st '+st+' row '+String(S.roster.P['v'+v.id][j95kh()]).slice(0,50))}}}catch(e){}};
  C.gave=[];C.gaveUnseen=0;{const lg=log;log=function(t){try{const x=String(t);const mm=/^(.+?) đứng chờ ngoài cửa hồi lâu/.exec(x);if(mm){const v=rv().find(v=>v.name===mm[1]);const k=j95key()+'|'+(v&&v.id);const seen=!!(C.vis[k]&&C.vis[k].some(m=>m.__hg!=null));if(!seen)C.gaveUnseen++;if(C.gave.length<12)C.gave.push(k+' '+mm[1]+(seen?' (card was painted)':' (card NEVER painted)'))}}catch(e){}return lg.apply(this,arguments)};window.log=log}
  if(window.__TID){const hc=hgCard;hgCard=function(v){const m=hc.apply(this,arguments);m.__tid=(C.tid=(C.tid||0)+1);m.__mk=j95key()+'@kh'+j95kh()+' used'+used;return m}}
  if(window.__DIAG){C.tr=[];const tr=x=>{if(C.tr.length<900)C.tr.push(j95key()+'@kh'+j95kh()+' used'+used+' '+x)};const st=()=>String(new Error().stack).split('\n').slice(2,8).map(x=>x.trim().replace(/^at /,'').replace(/ \(.*/,'')).join('<');
   const hc=hgCard;hgCard=function(v){const m=hc.apply(this,arguments);m.__tid=(C.tid=(C.tid||0)+1);tr('MAKE#'+m.__tid+' '+v.name+' '+st());return m};
   const hd=hgDrop;hgDrop=function(m){if(m&&m.__hg!=null)tr('DROP#'+m.__tid+' '+RV(m.__hg).name+' key'+m.__hgKey+' ans'+(m.__hgAns|0)+' st '+(S.hg&&S.hg.st[m.__hg])+' cm '+(hgCm()[m.__hg]===m)+' '+st());return hd.apply(this,arguments)}}
  const mo=new MutationObserver(()=>{try{__sample()}catch(e){}});mo.observe(document.getElementById('modal'),{attributes:true,childList:true,subtree:true});
 });
 const tap=async()=>p.evaluate(async()=>{const M=document.getElementById('modal');if(M.hasAttribute('hidden'))showModal();
  for(let w=0;w<60&&M.hasAttribute('hidden')&&Q.length;w++){try{if(window.DLGS&&DLGS.playing&&kitScene.cur){kitScene.cur.L.remove();__R.scene=(__R.scene||0)+1}}catch(e){}/* a real player taps through the scene */await new Promise(r=>setTimeout(r,120));showModal()}
  __sample();if(M.hasAttribute('hidden')){if(Q.length){const m=Q[0];__R.forced=(__R.forced||0)+1;if(m&&m.__hg!=null){__R.forcedHg=(__R.forcedHg||0)+1;(__R.fx=__R.fx||[]).push('DLGS '+(window.DLGS&&DLGS.playing)+' scene '+!!(window.kitScene&&kitScene.cur)+' ov '+[...document.querySelectorAll('.ov,#ov,.kscene,[id$=ov]')].filter(x=>x.offsetParent).map(x=>x.id||x.className).join(','))}try{closeModal()}catch(e){Q.shift()}}return'hidden'}
  const B=[...M.querySelectorAll('.opt[data-m]')].filter(x=>x.offsetParent&&!x.disabled);if(!B.length){const x=M.querySelector('.x,.kx,[data-close]');if(x)x.click();else try{closeModal()}catch(e){Q.shift()}return'none'}
  const bt=B[Math.floor(Math.random()*B.length)];bt.click();await new Promise(r=>setTimeout(r,70));__sample();return'tap'});
 const N=+STEPS||200;let roads=['row','agent','e68','own'];const shots=[];
 for(let i=0;i<N;i++){const r=await p.evaluate(({i,busy,roads})=>{if(S.dead)return'dead';S.mg=null;try{const ov=document.getElementById('ov');if(ov&&!ov.hidden)ov.hidden=true}catch(e){}
   if(S.place!=='home'&&!S.confined&&!S.out){try{goTo('home')}catch(e){}}
   if(busy&&i%6===1&&S.place==='home'&&typeof hgOn==='function'&&hgOn()){const R=S.roster,kh=j95kh();const L=liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&v.alive&&!v.out&&!v.confined&&R.P['v'+v.id]&&R.P['v'+v.id][kh]&&R.P['v'+v.id][kh][0]!=='home');
    const v=L[Math.floor(Math.random()*L.length)];const road=roads[(i/6|0)%roads.length];__R.roads[road]=(__R.roads[road]||0)+1;
    if(v){if(road==='row'){for(let k=kh;k<4;k++)R.P['v'+v.id][k]=['home','visit','me','sang thăm cung ngươi'];try{j95sync()}catch(e){}}
     else if(road==='agent'){(S.ag=S.ag||{}).pend=S.ag.pend||[];S.ag.pend.push({key:R.key,id:'v'+v.id,vid:v.id,k:'talk',kd:'',t:'me',kh,k1:kh,pl:'home',act:'trò chuyện với',why:'muốn trò chuyện'});for(let k=kh;k<4;k++)R.P['v'+v.id][k]=['home','ag_talk','me','sang thăm cung ngươi'];try{j95sync()}catch(e){}}
     else if(road==='e68'){const E=['gossipTea','embroidery','proudVisit','kindVisit','slyVisit','newGirlAdvice','autumnMoon','clanFather','borrowDress','doubtVisit','lotusSeason'];try{e68Test(E[(i/24|0)%E.length])}catch(e){}}
     else if(road==='own'){for(let k=kh;k<4;k++)R.P['v'+v.id][k]=['home','visit','me','sang thăm cung ngươi'];try{const c=AP_MK.apSorry({who:v});if(c)Q.push(c)}catch(e){}try{j95sync()}catch(e){}}}}
   return'ok'},{i,busy:MODE==='busy',roads});if(r==='dead')break;
  for(let k=0;k<10;k++){const n=await p.evaluate(()=>Q.length+(document.getElementById('modal').hasAttribute('hidden')?0:1));if(!n)break;
   if(SHOT&&shots.length<4){const s=await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hasAttribute('hidden'))showModal();const m=M.__m;return m&&!M.hasAttribute('hidden')&&(m.__hg!=null||/^(Có người đến|Có người tìm đến|Người bên cạnh)/.test(m.t||''))?String(m.t)+(m.__hg!=null?'-hg':''):null});
    if(s&&!shots.some(x=>x.startsWith(s))){await p.waitForTimeout(+process.env.SHOTWAIT||1800);const f=`${SHOT}/${DEV}-${shots.length+1}.png`;await p.screenshot({path:f});shots.push(s+' '+f)}}
   await tap()}
  await p.evaluate(()=>{__unann();if(used<3&&Math.random()<.7){try{if(can(1))spend(1);j95sync()}catch(e){}}else{try{nextBuoi()}catch(e){}}});
  await p.evaluate(()=>{__sample();__unann()})}
 const R=await p.evaluate(()=>{const C=__R;let hgN=0,keys=0,dblN=0;for(const k in C.vis){keys++;if(C.vis[k].length>1)dblN++;hgN+=C.vis[k].filter(m=>m.__hg!=null).length}
  let st={};try{st=Object.assign({},HG.stat||{})}catch(e){}return{paints:C.paints,visitKeys:keys,hgCards:hgN,doubles:dblN,dbl:C.dbl,unN:C.unN,unOld:C.unOld,gave:C.gave,gaveUnseen:C.gaveUnseen,un:C.un,bindN:C.bindN,tr:C.tr,forced:C.forced|0,fx:C.fx,scene:C.scene|0,forcedHg:C.forcedHg|0,roads:C.roads,hgStat:st}});
 R.errs=errs.slice(0,5);R.shots=shots;console.log(JSON.stringify({dev:DEV,seed:SEED,mode:MODE,build:path.basename(U0),...R}));await b.close()})();
