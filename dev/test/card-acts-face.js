/* RARE CARD-ACTS FACE SCAN (RV-E2-41 item 1–2, law 3 before; law 11 = ALL card-acts, unit 1 + unit 2): every card-act row as she sees it on Hành sự
   (a plain card's rows, or a kit deck door's choice rows after a click on the door), Fold 755x1000:
   (a) a rolled row (odds word below «Rất vững») shows a real BẠI — never missing, never the kit's empty «Tốn công, không được gì»;
   (b) THÀNH never reads «chẳng được gì» / «Không được gì thêm» (the gain must read as a gain);
   (c) no «%» anywhere (law 7). Locked rows («Cần: …») are listed, not judged (their effect is not on offer).
   usage: node dev/test/card-acts-face.js [dev/index.html] [ids,comma]   (exit 1 on a fail) */
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));const ONLY=(process.argv[3]||"").split(",").filter(Boolean);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(240000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
 const R=await p.evaluate(async ONLY=>{SLOT=2;document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<40;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(cdOf(S)&&!(S.origin&&S.origin.k==='cnv')&&!(typeof isSrvRoad==='function'&&isSrvRoad()))break}window.__nlInner=0;/* a palace life with the deck (a servant-road life has none) */Q.length=0;const out=[];const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const rowsOf=el=>{const o={};el.querySelectorAll('.kr').forEach(r=>{const l=((r.querySelector('.krl')||{}).textContent||"").trim();o[l]=((r.querySelector('.krv')||{}).textContent||"").replace(/\s+/g," ").trim()});return o};
  for(const id of (ONLY.length?ONLY:Object.keys(CV))){const d=cdOf(S);d.kho=d.kho.filter(t=>t.at!=="hand");const t=cdTok(S,id,{n:"thử"});t.at="hand";
   Object.assign(S,{sung:60,th:60,hh:60,bac:999,tamco:60,suc:80,danh:50,doctor:1});S.rank=Math.max(S.rank,6);S.dead=false;S.confined=0;S.cutPay=0;S.preg=0;S.khac=8;
   if(S.maid==null)S.maid=newMaid("Thử",60);const v=liveRivals(false).find(x=>!sameHouse(S,x));if(v){v.ev=3;v.ill={k:Object.keys(ILL)[0],m:3};v.alive=true;v.out=false}
   if(id==="th_tay"||id==="keu_oan")S.confined=2;
   if(id==="an_dien"){const w=liveRivals(false).find(x=>x!==v&&!x.queen);if(w){w.out=true;w.coldFrom=w.rank}}
   if(id==="doi_bat"){const k={name:"Thử nhi",alive:true,age:2,sex:"m"};S.kids.push(k);rtS().ng=null;rtNgSet(k,"emp",false)}
   try{const M=document.getElementById('modal');if(M)M.hidden=true;Q.length=0;closeAll()}catch(e){}try{tab="act";goTo("home")}catch(e){}deal();render();await wait(50);
   const C=deck.map((a,i)=>[a,i]).filter(z=>z[0].cv===id);const name=CV[id].n;
   const door=document.querySelector(`#panel button[data-ddoor="${name}"]`);
   if(door){door.click();await wait(250);const m=document.getElementById('modal');const L=m&&!m.hidden?[...m.querySelectorAll('button')].filter(bt=>bt.querySelector('.kr')):[];
    for(const bt of L){const txt=bt.innerText.replace(/\s+/g," ");const a=(C.find(z=>txt.includes(z[0].n))||[])[0];out.push({id,n:a?a.n:txt.slice(0,30),door:1,lock:a?a.lock:/Cần/.test(txt),word:a?word(a.o):"",rows:rowsOf(bt),txt})}
    try{closeAll()}catch(e){}if(m)m.hidden=true;Q.length=0}
   else for(const [a,i] of C){const el=document.querySelector(`#panel [data-i="${i}"]`);out.push({id,n:a.n,door:0,lock:a.lock,word:word(a.o),rows:el?rowsOf(el):{},txt:el?el.innerText.replace(/\s+/g," "):"",nodom:!el})}
   if(!C.length)out.push({id,n:"(none dealt)",rows:{},nodom:1})}
  return out},ONLY);
 let bad=0;const say=(g,m)=>{if(!g)bad++;console.log((g?"PASS ":"FAIL ")+m)};
 for(const r of R){const tag=`${r.id} «${r.n}»${r.door?" (door row)":""}`;if(r.nodom){say(false,`${tag}: not on Hành sự`);continue}
  if(r.lock){console.log(`LOCK ${tag}: ${r.rows["Cần"]||""}`);continue}
  const th=r.rows["Thành"]||r.rows["Được"]||"",bai=r.rows["Bại"]||r.rows["Mất"]||"";
  say(th&&!/chẳng được gì|Không được gì thêm/i.test(th),`${tag}: THÀNH reads as a gain «${th.slice(0,110)}»`);
  if(r.word!=="Rất vững")say(bai&&!/^Tốn công(, không được gì)?$/.test(bai)&&!/chỉ uổng công/.test(bai),`${tag} [${r.word}]: real BẠI «${bai.slice(0,110)}»`);
  say(!/%/.test(r.txt),`${tag}: no «%»`)}
 say(!errs.length,`page errors ${errs.length} ${errs.slice(0,2).join(" / ")}`);await b.close();process.exit(bad?1:0)})();
