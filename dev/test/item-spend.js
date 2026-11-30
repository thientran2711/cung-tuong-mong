/* review/f-item-use ITEM-USE (a) (owner OD 30/11 ~19:00Z): every consuming act shows the spend BEFORE (Tốn) and AFTER (named result).
   Makeup: the «Điểm trang» deck card's Tốn names each part's lượt + what is left (+ hair oil for Kiểu cầu kỳ), a missing part's cap in Kèm;
   the result rows name «Hao N lượt son, hộp son còn M lượt», an emptied box by name (leaves the chest), the cap when a part is missing.
   usage: node dev/test/item-spend.js <build url | folder> <outdir> [WxH@dpr,...]   (shots: card + result; exit 1 on a FAIL) */
const {chromium}=require('playwright');const fs=require('fs'),http=require('http'),path=require('path');let [,,URL,OUT,SIZES]=process.argv;
function serve(root){const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.css':'text/css'};return new Promise(res=>{const s=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(new (require('url').URL)(q.url,'http://x').pathname).replace(/^\/+/,'')||'index.html');
 if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('nf')}r.setHeader('Content-Type',T[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});s.listen(0,'127.0.0.1',()=>res({url:'http://127.0.0.1:'+s.address().port+'/index.html',close:()=>s.close()}))})}fs.mkdirSync(OUT,{recursive:true});
const sleep=t=>new Promise(r=>setTimeout(r,t));let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(`${c?'PASS':'FAIL'} ${n}${x!==undefined?' '+JSON.stringify(x):''}`)};
(async()=>{let SV=null;if(!/^https?:/.test(URL)){SV=await serve(path.resolve(URL));URL=SV.url}const b=await chromium.launch();
 for(const sz of (SIZES||"755x1000@1,1180x820@1").split(",")){const [wh,dpr]=sz.split("@");const [W,H]=wh.split("x").map(Number);const errs=[];const tag=`${W}x${H}`;
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+dpr,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function');await sleep(2500);
  await p.addStyleTag({content:'#kroul,.kroul{display:none!important}'});
  await p.evaluate(()=>{new MutationObserver(()=>document.querySelectorAll('.kroul,#kload,#klife').forEach(e=>e.remove())).observe(document.body,{childList:true,subtree:true});const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<400;i++){start();if(!isSrv())break}
   Q.length=0;document.getElementById('modal').hidden=true;render()});await sleep(800);
  await p.evaluate(()=>{try{const dw=document.getElementById('dawn');if(dw){dw.classList.remove('on');dw.hidden=true}KMQ.length=0;document.querySelectorAll('.kmov').forEach(o=>o.remove());kmBusy=false}catch(e){}});
  /* 1. BEFORE: the card's Tốn row names each part's lượt and what is left */
  const cardRows=()=>p.evaluate(()=>{deck.length=0;deck.push(toilCard());render();const el=[...document.querySelectorAll('button.ka')].find(b=>/Điểm trang/.test(b.textContent));const R={};if(el)el.querySelectorAll('.kr').forEach(r=>{R[(r.querySelector('.krl')||{}).textContent]=r.querySelector('.krv').textContent.replace(/\s+/g,' ')});return R});
  await p.evaluate(()=>{lxInitAll();lxFix(S);S.toilette=null;S.buoi=0});const r1=await cardRows();r1.ton=r1["Tốn"]||"";
  ok(`${tag} card Tốn names son phấn lượt + left`,/Son \d(–\d)? lần \(hộp đang dùng còn \d+ lần.*; rương có \d+ hộp son\)/.test(r1.ton)&&/Mày/.test(r1.ton)&&/khắc/.test(r1.ton),r1.ton);
  /* 2. a missing part: the cap is said before the tap */
  await p.evaluate(()=>{window.__keep=S.inv.slice();S.inv=S.inv.filter(e=>!(lxOf(e.k)&&lxOf(e.k).part==="son"))});const r2=await cardRows();r2.t=JSON.stringify(r2);r2.x=r2.t;await p.evaluate(()=>{S.inv=window.__keep});
  ok(`${tag} card: no son → no Son in Tốn, the cap in Kèm (red row)`,!/Son \d/.test(r2["Tốn"]||"")&&/thiếu son: dung nhan cao nhất/.test(r2["Kèm"]||""),r2);
    /* 3. AFTER: a quick sitting names the spend; the numbers match the chest */
  await p.evaluate(()=>{S.toilette=null;S.buoi=0;render();toilOpen()});await sleep(1500);
  const r3=await p.evaluate(async()=>{const tot=()=>S.inv.filter(e=>lxOf(e.k)).reduce((a,e)=>a+e.u,0);const t0=tot();
   /* the son box: leave exactly 1 lượt so the sitting empties it (named + leaves the chest) */const sb=lxBoxes(S,"son");sb.forEach((e,i)=>{if(i)e.h=1});sb[0].u=1;const nm=lxName(sb[0]);const nSon=sb.length;const t1=tot();
   if(!TOIL.st){return{err:"no mirror"}}window.__rv=toilReveal;toilReveal=(o,d)=>d();/* the reveal plays in the real game; the test reads the result rows it then opens */toilFinish("quick");toilReveal=window.__rv;for(let i=0;i<40&&!document.getElementById('toildone');i++){document.querySelectorAll('.toilrev,[class*=reveal]').forEach(x=>x.click());await new Promise(r=>setTimeout(r,250))}sb.forEach(e=>{delete e.h});
   const res=document.getElementById('toildone')&&document.getElementById('toildone').closest('#kg82').querySelector('.kgr');return{t1,t2:tot(),lx:S.toilette.lx,mk:toilMk(S.toilette),res:res?res.textContent.replace(/\s+/g,' '):'',nm,nSon,sonAfter:lxBoxes(S,'son').length,gone:!S.inv.includes(sb[0])}});
  const spent=(r3.lx&&r3.lx.u||[]).reduce((a,x)=>a+x[1],0);
  ok(`${tag} result names the spend`,r3.lx&&(r3.mk==="moc"||(/Hao \d lần/.test(r3.res)&&spent===r3.t1-r3.t2)),{res:r3.res,t1:r3.t1,t2:r3.t2,spent,mk:r3.mk,err:r3.err});
  ok(`${tag} only the emptied son box left the chest`,r3.sonAfter===r3.nSon-1,[r3.nSon,r3.sonAfter]);
  ok(`${tag} emptied son box named + left the chest`,r3.mk==="moc"||(r3.gone&&r3.res.includes("dùng hết")&&r3.res.includes("hộp bỏ khỏi rương")),r3.nm);
  await p.screenshot({path:`${OUT}/result-${tag}.png`});
  await p.evaluate(()=>{try{const x=document.getElementById('toildone');if(x)x.click()}catch(e){}});await sleep(600);
  /* 4. the card on the Hành sự screen (shot) */
  await p.evaluate(()=>{S.toilette=null;S.buoi=0;if(Array.isArray(deck)&&!deck.some(a=>a.toil))deck.unshift(toilCard());render()});await sleep(800);
  const vis=await p.evaluate(()=>{const c=[...document.querySelectorAll('.kcard')].find(x=>/Điểm trang/.test(x.textContent));if(c)c.scrollIntoView({block:'center'});return !!c});
  await sleep(400);await p.screenshot({path:`${OUT}/card-${tag}.png`});ok(`${tag} card on screen`,vis);
  /* 6. law 11 hương (F-RV5): «Xông làm hương riêng» names the box in Tốn before; the pick and the month burn name «Hao 1 hộp … rương còn N hộp» after */
  const r6=await p.evaluate(()=>{const o={};const k=Object.keys(BAL.scent.list)[0],b=scBox(k);S.sc=null;S.scOff=0;S.scT=-1;S.inv=S.inv.filter(e=>e.k!==b);S.inv.push({k:b},{k:b},{k:b});
   const it=kinvItems().find(y=>y.g&&S.inv[y.g.i]&&S.inv[y.g.i].k===b);if(!it)return{err:"no item"};kinvOpen(it);const bt=[...document.querySelectorAll('[data-kinvact="scent"]')].pop();
   const R={};if(bt)bt.querySelectorAll('.kr').forEach(r=>{R[(r.querySelector('.krl')||{}).textContent]=r.querySelector('.krv').textContent.replace(/\s+/g,' ')});o.card=R;
   try{closeModal&&closeModal()}catch(e){}document.querySelectorAll('.kmov,#kpinfo').forEach(x=>x.remove());
   o.pick=scPick(S.inv.findIndex(e=>e.k===b));o.left1=scLeft(S,k);const L0=(typeof LOG!=="undefined"&&Array.isArray(LOG))?LOG.length:-1;S.scT=-1;const ol=log;let got="";log=x=>{got+=x;return ol(x)};scMonth();log=ol;o.month=got;o.left2=scLeft(S,k);return o});
  ok(`${tag} hương card Tốn names the box`,/1 hộp ngay rồi mỗi tháng 1 hộp \(rương có 3 hộp\)/.test((r6.card||{})["Tốn"]||""),r6.card||r6.err);
  ok(`${tag} hương pick + month named`,/Hao 1 hộp .* rương còn 2 hộp/.test(r6.pick||"")&&/đốt 1 hộp .* rương còn 1 hộp/.test(r6.month||"")&&r6.left2===1,{pick:r6.pick,month:r6.month});
  /* 7. ITEM-USE (b) (owner OD 30/11 ~21:15Z): «Nghỉ ngơi một lát» brews 1 tea; «Nghỉ ngơi dưỡng sức» burns 1 coal (Đông) / ice (Hạ) beside its tonic;
     Tốn before + named after; no piece → plain act that says what is missing; NPCs spend their own; oil every sitting */
  const r7=await p.evaluate(()=>{const o={};const strip=k=>{S.inv=S.inv.filter(e=>e.k!==k);S.invS=(S.invS||[]).filter(x=>x.k!==k)};["tragoi","trahop","tramoc","thanbac","thanden","bangda","bangvun"].forEach(strip);
   S.month=11;S.inv.push({k:"tragoi",from:"noivu",d:1},{k:"thanbac",from:"noivu",d:1});const L=restLat({n:"Nghỉ ngơi một lát",rest:"lat"}),R=restDs({n:"Nghỉ ngơi dưỡng sức",rest:"ds"});o.Lx=L.x;o.Rx=R.x;
   let lg="";const ol=log;log=x=>{lg+=x+" | ";return ol(x)};S.suc=40;L.go();R.go();log=ol;o.lg=lg;o.tea=iuLeft(S,"tragoi");o.coal=iuLeft(S,"thanbac");
   const L2=restLat({n:"Nghỉ ngơi một lát",rest:"lat"});S.month=5;["bangda","bangvun"].forEach(strip);const R2=restDs({n:"Nghỉ ngơi dưỡng sức",rest:"ds"});o.Lx2=L2.x;o.Rx2=R2.x;
   const v=consorts().find(x=>x!==S&&x.alive!==false&&!x.out);v.inv=v.inv||[];v.inv=v.inv.filter(e=>!/^tra|^than|^bang/.test(e.k));v.inv.push({k:"trahop",d:1},{k:"bangda",d:1});const n0=v.inv.length;AGRUN["cx3:restLat"](v);AGRUN["cx:rest"](v);o.npc=[n0,v.inv.length,v.inv.some(e=>e.k==="trahop"),v.inv.some(e=>e.k==="bangda")];
   /* oil: a plain (not Kiểu cầu kỳ) sitting spends BAL.allot.oil.every */const oil=()=>alOil(S).reduce((a,e)=>a+e.u,0);if(!alHasOil(S))S.inv.push({k:"aldau0",from:"noivu"});alFix(S);const u0=oil();const rec={makeup:true,score:60,look:"vua",col:toilColFix({})};lxSit(S,rec);o.oil=[u0,oil(),BAL.allot.oil.every,(rec.lx||{}).oil];return o});
  ok(`${tag} (b) cards: Tốn tea / coal + tonic, gains from the item`,/tốn: 1 gói Trà Long Tĩnh \(rương còn 1 gói\)/.test(r7.Lx)&&/tốn: 1 giỏ Than bạc sương/.test(r7.Rx)&&/thành: Sức \+\d/.test(r7.Lx),{L:r7.Lx,R:r7.Rx});
  ok(`${tag} (b) spent + named after`,r7.tea===0&&r7.coal===0&&/dùng Trà Long Tĩnh.*rương còn 0 gói/.test(r7.lg)&&/dùng Than bạc sương.*rương còn 0 giỏ/.test(r7.lg),r7.lg);
  ok(`${tag} (b) no piece: plain act says what is missing`,/kèm: hết trà/.test(r7.Lx2)&&/kèm: không có băng/.test(r7.Rx2),{L:r7.Lx2,R:r7.Rx2});
  ok(`${tag} (b) NPC spends her own tea + ice (law 1)`,r7.npc[1]<=r7.npc[0]-2&&!r7.npc[2]&&!r7.npc[3],r7.npc);
  ok(`${tag} (b) oil every sitting`,r7.oil[0]-r7.oil[1]===r7.oil[2]&&r7.oil[3]&&r7.oil[3][0]===r7.oil[2],r7.oil);
  /* 5. old save: a toilette record without the new fields renders no row and throws nothing */
  const r5=await p.evaluate(()=>{try{return JSON.stringify(lxResRows({lx:{cap:"tuyet",n:2,gone:[]}}))}catch(e){return "ERR "+e.message}});ok(`${tag} old record`,r5==="[]",r5);
  ok(`${tag} no page errors`,!errs.length,errs.slice(0,3));await ctx.close()}
 await b.close();if(SV)SV.close();console.log(bad?`FAIL ${bad}`:"ALL PASS");process.exit(bad?1:0)})();
