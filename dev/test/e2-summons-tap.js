/* E2-SUMMONS real taps (law 12: Fold 755x1000 + iPad 1180x820), FIX r2 (OD L1916 kept): a maid life gets an invitation (a NOTICE only); a real tap
   «Sang buổi» ends her act → the answer card is ON SCREEN once (kit act cards ≤ 3 + the kit ✕ «Để sau»); a real tap ✕ → the notice stays (the tin
   panel keeps its answer button); real «Sang buổi» taps past the deadline → «Từ chối» with its cost + ONE line naming it (no second card).
   A second invitation: its once-card, a real tap «Từ chối» answers it (one line, no «quá hạn»). Then «Có người đến» (B40): ONE fixed «Hầu chuyện» + ✕,
   the visitor drawn on her stage. Every shot waits for the boot / life cover (#kboot, #klife) to go — tapping «Vào cung ngay» when it offers it.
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
  /* RV-E2-60 item 5: never shoot the boot / life cover — wait for it to go, tap «Vào cung ngay» when it is offered */
  const cover=async()=>{for(let i=0;i<60;i++){const c=await p.evaluate(()=>{const v=id=>{const e=document.getElementById(id);return !!(e&&e.getClientRects().length&&getComputedStyle(e).display!=="none"&&!e.hidden)};return{boot:v('kboot'),life:v('klife'),go:!!document.querySelector('#klife [data-klife]')}});
    if(!c.boot&&!c.life)return true;if(c.go)await p.click('#klife [data-klife]').catch(()=>{});await p.waitForTimeout(500)}return false};
  const modal=()=>p.evaluate(()=>{const M=document.getElementById('modal');const on=!!(M&&!M.hidden&&getComputedStyle(M).display!=="none");const B=on?[...M.querySelectorAll('button')].filter(x=>x.offsetParent&&x.getBoundingClientRect().width>40):[];
   return{on,t:on?(M.innerText||"").slice(0,400):"",title:Q[0]&&Q[0].t,smOrd:Q[0]&&Q[0].smOrd||null,must:!!(Q[0]&&Q[0].mustChoose),names:B.map(x=>(x.innerText||"").replace(/\s+/g," ").trim()).filter(Boolean),
    x:!!(on&&[...M.querySelectorAll('button,#mclose')].some(x=>x.offsetParent&&(x.id==="mclose"||/^[✕×]$/.test((x.innerText||"").trim())))),ord:(S.ordQ||[]).map(o=>o.id)}});
  const sang=async()=>{await cover();const sb=await p.$('button:has-text("Sang buổi")');if(!sb){await p.evaluate(()=>{for(const id of ['kmrew','dawn','kroul'])document.getElementById(id)&&document.getElementById(id).remove()});await p.waitForTimeout(300);return false}
   await sb.click({timeout:5000}).catch(()=>p.evaluate(()=>{try{nextBuoi()}catch(e){}}));await p.waitForTimeout(1500);
   await p.evaluate(()=>{for(const id of ['kmrew','dawn','kroul'])document.getElementById(id)&&document.getElementById(id).remove();document.querySelectorAll('.kmov').forEach(e=>e.remove())});return true};
  const other=async st=>{const bt=await p.$('#modal:not([hidden]) .kopt button, #modal:not([hidden]) button.kab, #modal:not([hidden]) .kacts button');if(bt)await bt.click().catch(()=>{});else await p.evaluate(()=>{try{closeModal()}catch(e){}});await p.waitForTimeout(400)};
  const oid=await p.evaluate(()=>S.ordQ[0]&&S.ordQ[0].id);
  /* real taps «Sang buổi» until her once-card is on screen; anything else that pops is answered with its first card */
  let seen=null;for(let i=0;i<8&&!seen;i++){const st=await modal();if(st.on&&st.smOrd===oid){seen=st;break}if(st.on){await other(st);continue}await sang()}
  const cv=await cover();
  ok(!!seen&&seen.x&&!seen.must&&seen.ord.includes(oid)&&/để quá hạn là coi như Từ chối/.test(seen.t),`${k}: at her act end the invitation's answer card is ON SCREEN once, with ✕ «Để sau», the deadline and its cost on the card`,seen&&{t:seen.t.slice(0,300),names:seen.names,x:seen.x});
  await p.waitForTimeout(800);const vis=await p.evaluate(()=>{const M=document.getElementById('modal');const r=M.getBoundingClientRect();const cs=getComputedStyle(M);const d=M.querySelector('.dlg');const rd=d&&d.getBoundingClientRect();const at=document.elementFromPoint(innerWidth/2,innerHeight/2);return{r:[r.x,r.y,r.width,r.height].map(Math.round),op:cs.opacity,vis:cs.visibility,z:cs.zIndex,dlg:rd&&[rd.x,rd.y,rd.width,rd.height].map(Math.round),dop:d&&getComputedStyle(d).opacity,at:at&&(at.id||at.className||at.tagName),inM:!!(at&&M.contains(at)),Q:Q.map(x=>x.t)}});if(!vis.inM)console.log('card not on top',JSON.stringify(vis));/* the card lifts in (kit animation): shoot after it lands */
  if(OUT)await p.screenshot({path:`${OUT}/${k}-1-summons-card.png`});
  const shot1=await p.evaluate(()=>{const v=id=>{const e=document.getElementById(id);return !!(e&&e.getClientRects().length&&!e.hidden&&getComputedStyle(e).display!=="none")};return{boot:v('kboot'),life:v('klife'),modal:v('modal')}});
  ok(cv&&!shot1.boot&&!shot1.life&&shot1.modal,`${k}: the card shot shows the card, not the boot / life cover (RV-E2-60 item 5)`,shot1);
  /* a real tap on the kit ✕ («Để sau»): the notice stays, its answer button in the tin panel */
  await p.click('#mclose').catch(async()=>{const x=await p.$('#modal button:has-text("✕")');if(x)await x.click().catch(()=>{})});await p.waitForTimeout(600);
  const lt=await p.evaluate(id=>{let sp=null;try{sp=(window.ERR&&typeof errPanel==="function")?errPanel():ptPanel()}catch(e){try{sp=ptPanel()}catch(x){}}const st=Q[0]&&Q[0].smOrd===id;return{left:(S.ordQ||[]).some(o=>o.id===id),again:st,facts:sp?(sp.facts||[]).map(f=>typeof f==="string"?f:(f&&f.text)||"").join(" | ").slice(0,300):"",btn:sp?(sp.opts||[]).map(o=>o.n+" ~ "+String(o.x||"").replace(/<[^>]*>/g,"")).join(" | "):""}},oid);
  ok(lt.left&&!lt.again&&/Xem lời nhờ|Nghe lệnh/.test(lt.btn)&&/quá hạn coi như Từ chối/.test(lt.btn+lt.facts),`${k}: ✕ keeps the notice: the tin panel still has its answer button and says «quá hạn coi như Từ chối (cost)»`,lt);
  /* real «Sang buổi» taps past the deadline: Từ chối with its cost + ONE line, no second card for it */
  const n0=await p.evaluate(()=>S.logSeq||0);let again=0;for(let i=0;i<16;i++){const st=await modal();if(st.on&&st.smOrd===oid)again++;if(st.on){await other(st);continue}const gone=await p.evaluate(id=>!(S.ordQ||[]).some(o=>o.id===id),oid);if(gone)break;await sang()}
  const dl=await p.evaluate(([n,id])=>({log:(S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-n)).map(l=>String(l&&l.h||l).replace(/<[^>]*>/g,"")),ord:(S.ordQ||[]).length,mine:(S.ordQ||[]).some(o=>o.id===id)}),[n0,oid]);const lateL=dl.log.filter(l=>/Quá hạn không đáp «Lời mời sang chơi»/.test(l));/* other orders (a «Việc chủ sai» of the same buổi) may lapse too: each has its own line */
  ok(again===0&&lateL.length===1&&/coi như Từ chối — .+→/.test(lateL[0]),`${k}: past the deadline = «Từ chối» with its cost + ONE line naming the invitation and the cost; no second card`,{again,lateL,ord:dl.ord});
  if(OUT){await cover();await p.screenshot({path:`${OUT}/${k}-1c-deadline-log.png`})}
  /* a second invitation: its once-card, a real tap on the NHẸ card «Từ chối» */
  const o2=await p.evaluate(()=>{Q.length=0;try{closeModal()}catch(e){}const m=srvM();const A=liveRivals(true).filter(v=>v.alive&&!v.out&&v!==m&&!rcvResident(S,v));const h=A.find(v=>k61Named(v))||A[0];S.ordQ=[];rcvAsk("invite",h,S);render();return S.ordQ[0]&&S.ordQ[0].id});
  let c2=null;for(let i=0;i<8&&!c2;i++){const st=await modal();if(st.on&&st.smOrd===o2){c2=st;break}if(st.on){await other(st);continue}await sang()}
  await cover();
  const tin0=await p.evaluate(()=>S.logSeq||0);
  const tc=c2&&await p.$('#modal:not([hidden]) button:has-text("Từ chối")');if(tc){await tc.click().catch(()=>{});await p.waitForTimeout(500);if(OUT)await p.screenshot({path:`${OUT}/${k}-2a-preview.png`});/* the kit: a tap previews the card, the ✓ (or a 2nd tap) confirms */const cf=await p.$('#modal:not([hidden]) .kokb, #modal:not([hidden]) [class*=ok-b], #modal:not([hidden]) [aria-label*="Chọn"]');if(cf)await cf.click().catch(()=>{});else{const t2=await p.$('#modal:not([hidden]) button:has-text("Từ chối")');if(t2)await t2.click().catch(()=>{})}}await p.waitForTimeout(900);
  const af=await p.evaluate(([n,id])=>({log:(S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-n))/* S.logs: newest first */.map(l=>String(l&&l.h||l).replace(/<[^>]*>/g,"")),ord:(S.ordQ||[]).filter(o=>o.id===id).length/* this invitation (another order may wait) */,danh:S.danh}),[tin0,o2]);
  ok(!!tc&&af.ord===0&&af.log.some(l=>/cáo bận|từ chối/i.test(l))&&!af.log.some(l=>/quá hạn|coi như từ chối/i.test(l)),`${k}: a real tap «Từ chối» on the once-card answers it (one line, no «quá hạn»)`,af);
  if(OUT){await cover();await p.screenshot({path:`${OUT}/${k}-2-after-tap.png`})}
  /* B40: the «Có người đến» card, the visitor on her stage */
  /* the visit is sometimes a provocation (apHostOpts Nhịn / Đáp trả — another matter, unchanged): the card is drawn again (setup, no tap) until the talk visit comes (≤ 8) */
  const g=await p.evaluate(async()=>{Q.length=0;try{closeModal()}catch(e){}const VV=liveRivals(true).filter(x=>x.alive&&!x.out&&x!==srvM());const v=VV.find(x=>k61Named(x))||VV[0];/* the agents' meeting (gmTick) has her in the record at the place: the same here */try{const R=S.roster,kh=j95kh();if(R&&R.P["v"+v.id])R.P["v"+v.id][kh][0]=palaceOf(srvM())}catch(e){}let m=null,tries=0;for(;tries<8;tries++){m=gmCard(v);if(m&&(m.opts||[]).some(c=>c&&/^Hầu chuyện/.test(String(c.n))||c&&/^(Hỏi han sức khỏe|Khen tài nghệ|Chia sẻ bí mật)/.test(String(c.n))))break}if(!m)return{none:1};Q.push(m);showModal();await new Promise(r=>setTimeout(r,5000));for(let i=0;i<6;i++){const t=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^Tiếp/.test((x.innerText||'').trim()));if(!t)break;t.click();await new Promise(r=>setTimeout(r,900))}
   const B=[...document.querySelectorAll('#modal button, .kfoc button, .kpk button, [class*=kfoc] button')].filter(x=>x.offsetParent).map(x=>(x.innerText||"").replace(/\s+/g," ").trim()).filter(Boolean);
   const ppl=(typeof curPeople==="function"?curPeople():[]).map(x=>x&&(x.ref&&x.ref.name||x.name));const vi=(typeof curPeople==="function"?curPeople():[]).findIndex(x=>x&&x.ref===v);const te=vi>=0?document.querySelector('#tokens .tok[data-p="'+vi+'"]'):null;const tok=te?{shown:!!te.getClientRects().length,i:vi}:{i:vi};
   return{v:v.name,B,onStage:ppl.includes(v.name),ppl:ppl.slice(0,8),tok}});
  ok(g.B&&g.B.filter(n=>/^Hầu chuyện/.test(n)).length===1&&!g.B.some(n=>/^(Hỏi han sức khỏe|Khen tài nghệ|Chia sẻ bí mật)/.test(n))&&g.B.length<=3&&!g.B.some(n=>/Khéo cáo lui|^Thôi$/.test(n)),`${k}: B40 «Có người đến» = ONE fixed «Hầu chuyện» card (+ ✕), the variant on its face`,g);
  ok(g.onStage&&g.tok&&g.tok.i>=0&&g.tok.i<=1,`${k}: B40 the visitor stands on her stage (law 6b)`,g);
  if(OUT){await cover();await p.screenshot({path:`${OUT}/${k}-3-visitor.png`})}
  ok(!errs.length,`${k}: no page errors`,errs.slice(0,3));await p.close()}
 await b.close();const f=res.filter(x=>!x).length;console.log(f?`FAIL ${f}`:'ALL PASS');process.exit(f?1:0)})();
