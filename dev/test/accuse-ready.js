/* ACCUSE-READY test (review/accuse-ready, KIT §10.1): she holds 1 piece then a full charge on a consort she met → card chip «Chứng cứ M/N ›» / «Đủ chứng cứ tố giác ›»,
   evidence panel (disabled reason, no hand overlap), one notice, Hành sự «Tố giác» card on top → tap → panel → «Tố giác» real tap → the accused falls; law 1 NPC gate = chOK.
   usage: node dev/test/accuse-ready.js <url> [W] [H] [outdir] [tag] → JSON + "errs". */
const {chromium}=require('playwright');const [,,URL,W='1180',H='820',OUT='.',TAG='br']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+W,height:+H},serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});await sleep(1500);
 const clean=async()=>{for(let k=0;k<3;k++){await p.evaluate(()=>{Q.length=0;closeModal();document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove())});await sleep(300)}};
 const R={};
 const su=await p.evaluate(()=>{S.rank=3;const L=liveRivals(true).filter(x=>!x.queen&&!x.out&&!sameHouse(S,x)&&x.rank<5);const v=L[0],w=L[1];
  v.wrongs=[];deedAdd(v,"poison",w,2,`bỏ độc vào điểm tâm của ${w.name}`);S.met=S.met||{};S.met[v.id]=S.turn;try{k61Know(v,"",true,2)}catch(e){};S.bac=500;evA(S,v,1);return {v:v.id,vn:v.name,i:rivals.indexOf(v),w:w.id}});
 await clean();
 const card=async(tag)=>{await p.evaluate(()=>{Q.length=0;closeModal();tab='rv';render()});await sleep(700);await p.evaluate(()=>{Q.length=0;closeModal()});await sleep(300);
  const sn=await p.evaluate(id=>shortN(RV(id).name),su.v);const f=p.locator('.pstrip .pface',{hasText:sn});const fc=await f.count();
  if(fc){const pi=await f.first().getAttribute('data-pi');await p.evaluate(pi=>{PG.rv=+pi;render()},pi);await sleep(700);await p.evaluate(()=>{Q.length=0;closeModal()});await sleep(300)}else{const pv=await p.locator('.pstrip').first().innerText().catch(()=>'nostrip');console.log('no face for',sn,'strip:',pv.replace(/\s+/g,' ').slice(0,200))}
  return p.evaluate(()=>[...document.querySelectorAll('[data-kev]')].filter(e=>e.offsetParent).map(e=>e.className+' | '+e.innerText))};
 R.partialChip=await card();
 await p.evaluate(id=>{Q.length=0;closeModal();kitEvidencePanel(RV(id))},su.v);await sleep(1000);
 R.partialPanel=await p.evaluate(()=>[...document.querySelectorAll('#modal [data-kevact]')].map(b=>(b.disabled?'[off] ':'')+b.innerText.replace(/\s+/g,' ').slice(0,110)));
 await p.screenshot({path:`${OUT}/${TAG}-${W}-1panel-partial.png`});
 R.overlap=await p.evaluate(()=>{const o=[...document.querySelectorAll('#modal [data-kevact]')].map(b=>b.getBoundingClientRect());const rows=[...document.querySelectorAll('#modal .kevs > *')].map(b=>b.getBoundingClientRect());let n=0;for(const a of o)for(const r of rows)if(a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top)n++;return n});
 // fill the charge
 R.fill=await p.evaluate(id=>{const v=RV(id);for(let i=0;i<8&&!accOK(S,v);i++)evA(S,v,1);Q.length=0;closeModal();render();return {ok:accOK(S,v),ev:evG(S,v)}},su.v);await sleep(600);
 R.notice=await p.evaluate(()=>(typeof kitNoticeList==='function'?kitNoticeList():[]).filter(n=>/^accr:/.test(n.id)).map(n=>n.line));
 await p.screenshot({path:`${OUT}/${TAG}-${W}-2notice.png`});
 await clean();R.readyChip=await card();await p.screenshot({path:`${OUT}/${TAG}-${W}-3card-ready.png`});
 // Hành sự
 await p.evaluate(()=>{Q.length=0;closeModal();tab='act';render()});await sleep(800);
 R.deck=await p.evaluate(()=>deck.filter(a=>a&&a.accr!=null).map(a=>a.n+' · '+a.t));
 R.deckDom=await p.evaluate(()=>[...document.querySelectorAll('button,.card,[data-i]')].filter(e=>e.offsetParent&&/Tố giác/.test(e.innerText)).map(e=>e.tagName+'.'+e.className.slice(0,40)+' | '+e.innerText.replace(/\s+/g,' ').slice(0,90)).slice(0,4));
 await p.evaluate(()=>{const e=[...document.querySelectorAll('button.card')].find(e=>/Tố giác/.test(e.innerText));if(e)e.scrollIntoView({block:'center'})});await sleep(500);await p.screenshot({path:`${OUT}/${TAG}-${W}-4hanhsu.png`});
 // tap the Hành sự card → panel → Tố giác
 const di=await p.evaluate(()=>deck.findIndex(a=>a&&a.accr!=null));
 await p.evaluate(i=>act(i),di);await sleep(1000);R.afterCard=await p.evaluate(()=>({modal:!document.getElementById('modal').hidden,title:(document.querySelector('#modal .kpt, #modal h3, #modal .k3ttl')||{}).innerText||document.getElementById('modal').innerText.slice(0,60)}));
 await p.screenshot({path:`${OUT}/${TAG}-${W}-5panel-ready.png`});
 R.readyPanel=await p.evaluate(()=>[...document.querySelectorAll('#modal [data-kevact]')].map(b=>(b.disabled?'[off] ':'')+b.innerText.replace(/\s+/g,' ').slice(0,90)));
 const ab=await p.$('#modal:not([hidden]) button[data-kevact="accuse"]:not([disabled]), #modal:not([hidden]) button[data-kevact="trinhhh"]:not([disabled])');
 if(ab){await p.evaluate(()=>{window.__r0=Math.random;Math.random=()=>0.02});await ab.click();await sleep(1200);await p.evaluate(()=>{Math.random=window.__r0})}
 R.tapped=!!ab;R.after=await p.evaluate(id=>{const v=RV(id);return {out:!!v.out,rank:v.rank,ev:evG(S,v),deck:deck.filter(a=>a&&a.accr!=null).length,n:(S.accrN?Object.keys(S.accrN):[])}},su.v);
 // law 1: NPC gate
 R.law1=await p.evaluate(id=>{const w=RV(id);deedAdd(S,"trip",w,1,`ngáng chân ${w.name}`);w.evm=w.evm||{};w.evm.me=0;const before=accOK(w,S);evA(w,S,3);return {before,after:accOK(w,S),same:accOK(w,S)===chOK(w,S)}},su.w);
 const bad=[];if(!R.partialChip.some(x=>/Chứng cứ \d+\/\d+ ›/.test(x)))bad.push('partial chip');if(!R.readyChip.some(x=>/chip ok/.test(x)&&/Đủ chứng cứ tố giác/.test(x)))bad.push('ready chip');
 if(!R.partialPanel.some(x=>/^\[off\] Tố giác/.test(x)))bad.push('accuse road not shown disabled');if(R.overlap)bad.push('hand overlap');if(R.notice.length!==1)bad.push('notice count '+R.notice.length);
 if(R.deck.length!==1)bad.push('deck card');if(!R.tapped||!R.after.out)bad.push('accuse tap');if(!R.law1.same||R.law1.before||!R.law1.after)bad.push('law1');if(errs.length)bad.push('page errors');
 console.log(JSON.stringify(R,null,1));console.log('errs',errs.slice(0,5));console.log(bad.length?'FAIL '+bad.join(', '):'PASS');process.exitCode=bad.length?1:0;await b.close()})();
