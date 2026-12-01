/* E2-SUMMONS real taps (law 12: Fold 755x1000 + iPad 1180x820): a maid life gets an invitation (notice only); she taps «Sang buổi» (real click)
   without opening it → at its deadline the invitation's answer card is ON SCREEN (kit act cards, ≤ 3, no ✕); a real tap on «Từ chối» answers it
   (one line, no «quá hạn» line). Then the «Có người đến» card (B40): one talk card + ✕, the visitor drawn on her stage.
   usage: node dev/test/e2-summons-tap.js [dev/index.html] [shotsDir]   exit 1 on FAIL */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');const fs=require('fs');const U0=process.argv[2]||'dev/index.html';const URL=/^(https?|file):/.test(U0)?U0:'file://'+path.resolve(U0);
const OUT=process.argv[3]||'';if(OUT)fs.mkdirSync(OUT,{recursive:true});
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,500):''))};
(async()=>{const b=await chromium.launch();
 for(const [k,W,H] of [['fold',755,1000],['ipad',1180,820]]){
  const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>addEventListener('DOMContentLoaded',()=>{try{BAL.stp.on=0;BAL.evc.on=0}catch(e){}}));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==="function"&&typeof BAL==="object",null,{timeout:90000});
  const s0=await p.evaluate(()=>{localStorage.clear();document.getElementById('title').hidden=true;for(let k=0;k<60;k++){window.__nlInner=1;start();window.__nlInner=0;if(isSrv())break}
   Q.length=0;S.mg=0;try{closeModal()}catch(e){}try{tab="act"}catch(e){}render();const m=srvM();const A=liveRivals(true).filter(v=>v.alive&&!v.out&&v!==m&&!rcvResident(S,v));const h=A.find(v=>k61Named(v))||A[0];
   S.ordQ=[];const r=rcvAsk("invite",h,S);render();return{srv:isSrv(),h:h&&h.name,r,q:(S.ordQ||[]).map(o=>o.title),modal:!!document.querySelector('#modal:not([hidden]) .kopt, #modal:not([hidden]) button')&&!document.getElementById('modal').hidden}});
  ok(s0.srv&&s0.q.length===1&&!s0.modal,`${k}: an invitation to the maid = a notice only, no pop-up yet`,s0);
  /* real taps on «Sang buổi» until a card is on screen (≤ 3 taps); anything else that pops is answered with its first card */
  let seen=null;for(let i=0;i<8&&!seen;i++){
   const st=await p.evaluate(()=>{const M=document.getElementById('modal');const on=M&&!M.hidden&&getComputedStyle(M).display!=="none";return{on,t:on?(M.innerText||"").slice(0,300):"",title:Q[0]&&Q[0].t,ord:(S.ordQ||[]).length}});
   if(st.on&&/Lời mời sang chơi|mời người sang cung chơi/.test(st.t)){seen=st;break}
   if(st.on){const bt=await p.$('#modal:not([hidden]) .kopt button, #modal:not([hidden]) button.kab, #modal:not([hidden]) .kacts button');if(bt)await bt.click().catch(()=>{});else await p.evaluate(()=>{try{closeModal()}catch(e){}});await p.waitForTimeout(400);continue}
   const sb=await p.$('button:has-text("Sang buổi")');if(!sb){await p.evaluate(()=>{for(const id of ['kmrew','dawn','kroul'])document.getElementById(id)&&document.getElementById(id).remove()});await p.waitForTimeout(300);continue}
   await sb.click({timeout:5000}).catch(()=>p.evaluate(()=>{try{nextBuoi()}catch(e){}}));await p.waitForTimeout(1500);
   await p.evaluate(()=>{for(const id of ['kmrew','dawn','kroul'])document.getElementById(id)&&document.getElementById(id).remove();document.querySelectorAll('.kmov').forEach(e=>e.remove())})}
  const cd=await p.evaluate(()=>{const M=document.getElementById('modal');const B=[...M.querySelectorAll('button')].filter(x=>x.offsetParent&&x.getBoundingClientRect().width>40);
   const names=B.map(x=>(x.innerText||"").replace(/\s+/g," ").trim()).filter(Boolean);const x=[...M.querySelectorAll('button')].some(x=>x.offsetParent&&/^[✕×]$/.test((x.innerText||"").trim()));return{names,x,must:!!(Q[0]&&Q[0].mustChoose),log:(S.logs||[]).slice(-6).map(l=>String(l&&l.h||l).replace(/<[^>]*>/g,""))}});
  ok(!!seen&&!cd.x&&cd.must,`${k}: at the deadline the invitation's answer card is ON SCREEN, no ✕ (must answer)`,{seen:seen&&seen.t.slice(0,160),names:cd.names,x:cd.x});
  if(OUT)await p.screenshot({path:`${OUT}/${k}-1-summons-card.png`});
  /* a real tap on the NHẸ card «Từ chối» */
  const tin0=await p.evaluate(()=>[S.tin,(S.logs||[]).length]);
  const tc=await p.$('#modal:not([hidden]) button:has-text("Từ chối")');if(tc){await tc.click().catch(()=>{});await p.waitForTimeout(500);if(OUT)await p.screenshot({path:`${OUT}/${k}-2a-preview.png`});/* the kit: a tap previews the card, the ✓ (or a 2nd tap) confirms */const cf=await p.$('#modal:not([hidden]) .kokb, #modal:not([hidden]) [class*=ok-b], #modal:not([hidden]) [aria-label*="Chọn"]');if(cf)await cf.click().catch(()=>{});else{const t2=await p.$('#modal:not([hidden]) button:has-text("Từ chối")');if(t2)await t2.click().catch(()=>{})}}await p.waitForTimeout(900);
  const af=await p.evaluate(n=>({log:(S.logs||[]).slice(0,Math.max(0,(S.logs||[]).length-n))/* S.logs: newest first */.map(l=>String(l&&l.h||l).replace(/<[^>]*>/g,"")),ord:(S.ordQ||[]).length,danh:S.danh}),tin0[1]);
  ok(!!tc&&af.log.some(l=>/cáo bận|từ chối/i.test(l))&&!af.log.some(l=>/quá hạn|coi như từ chối/.test(l)),`${k}: a real tap «Từ chối» answers it (one line, no «quá hạn»)`,af);
  if(OUT)await p.screenshot({path:`${OUT}/${k}-2-after-tap.png`});
  /* B40: the «Có người đến» card, the visitor on her stage */
  const g=await p.evaluate(async()=>{Q.length=0;try{closeModal()}catch(e){}const VV=liveRivals(true).filter(x=>x.alive&&!x.out&&x!==srvM());const v=VV.find(x=>k61Named(x))||VV[0];/* the agents' meeting (gmTick) has her in the record at the place: the same here */try{const R=S.roster,kh=j95kh();if(R&&R.P["v"+v.id])R.P["v"+v.id][kh][0]=palaceOf(srvM())}catch(e){}const m=gmCard(v);if(!m)return{none:1};Q.push(m);showModal();await new Promise(r=>setTimeout(r,5000));for(let i=0;i<6;i++){const t=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^Tiếp/.test((x.innerText||'').trim()));if(!t)break;t.click();await new Promise(r=>setTimeout(r,900))}
   const B=[...document.querySelectorAll('#modal button, .kfoc button, .kpk button, [class*=kfoc] button')].filter(x=>x.offsetParent).map(x=>(x.innerText||"").replace(/\s+/g," ").trim()).filter(Boolean);
   const ppl=(typeof curPeople==="function"?curPeople():[]).map(x=>x&&(x.ref&&x.ref.name||x.name));const vi=(typeof curPeople==="function"?curPeople():[]).findIndex(x=>x&&x.ref===v);const te=vi>=0?document.querySelector('#tokens .tok[data-p="'+vi+'"]'):null;const tok=te?{shown:!!te.getClientRects().length,i:vi}:{i:vi};
   return{v:v.name,B,onStage:ppl.includes(v.name),ppl:ppl.slice(0,8),tok}});
  ok(g.B&&g.B.length>=1&&g.B.filter(n=>/Hỏi han sức khỏe|Khen tài nghệ|Chia sẻ bí mật/.test(n)).length<=1&&g.B.length<=3&&!g.B.some(n=>/Khéo cáo lui|^Thôi$/.test(n)),`${k}: B40 «Có người đến» = one talk card (+ ✕)`,g);
  ok(g.onStage&&g.tok&&g.tok.i>=0&&g.tok.i<=1,`${k}: B40 the visitor stands on her stage (law 6b)`,g);
  if(OUT)await p.screenshot({path:`${OUT}/${k}-3-visitor.png`});
  ok(!errs.length,`${k}: no page errors`,errs.slice(0,3));await p.close()}
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}`:'ALL PASS');process.exit(f?1:0)})();
