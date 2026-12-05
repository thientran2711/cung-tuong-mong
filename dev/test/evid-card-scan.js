/* E2-EVID-DOOR-4 (RV-E2-23 FAIL 1, laws 3 + 11): every RENDERED card of the Vu oan / Minh oan / evidence-door family, her side and the NPC side, read on the
   real #modal (never the raw option line), at hint clarity 0 / 1 / 2 (S.tamco = 0 / BAL.hintMid / BAL.hintSharp):
     G  no cost-only face: a row with Tốn shows a Thành / Được row that is not «chẳng được gì» / «không»
     P  proof kept: when the option's own line gains proof / witnesses / a cleared name («thành: … chứng cứ / nhân chứng …»), the rendered gain row names it
     D  no duplicated piece: the gain row holds no «·» and no clause twice
     R  the result after her tap names the real change (Vu oan Nhẹ / Vừa / Nặng, forced to succeed): pieces + tier (+ witness)
   usage: node dev/test/evid-card-scan.js <url> [W=755] [H=1000] [out.json]   exit 1 on a FAIL / page error. */
const {chromium}=require('playwright');const fs=require('fs');const [,,URL,W='755',H='1000',OUT]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;
  document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove());Q.length=0;try{closeModal()}catch(e){}render()});
 const R=await p.evaluate(()=>{const T=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();const r0=Math.random;
  const L=liveRivals(true).filter(x=>!x.queen&&!x.out&&!sameHouse(S,x));const v=L[0],w=L[1];
  const clean=x=>{x.wrongs=[];x.dw=0;x.schemes=0;x.dws=0;x.ev=0;x.evm={};x.evc={};x.ewc={};x.evq={};x.wsee={};x.voL=[]};
  const reset=()=>{for(const x of [S,v,w])clean(x);try{CHM.clear()}catch(e){}S.rank=3;v.rank=3;w.rank=3;S.bac=500;w.bac=500;v.bac=300;Q.length=0;BAL.vuoan.mo.npc=0;
   try{k61Know(v,"",true,2);k61Know(w,"",true,2)}catch(e){}S.met=S.met||{};S.met[v.id]=wk();S.met[w.id]=wk()};
  const show=c=>{Q.length=0;try{closeModal()}catch(e){}if(!c)return false;Q.unshift(c.opts?c:{t:c.t0||"",h:c.t,opts:c.o,who:c.who,pid:c.pid,pp:c.pp});showModal();return true};
  /* the rendered face of every option: label → row text */
  const read=()=>{const m=document.getElementById('modal');if(!m||m.hidden)return[];return [...m.querySelectorAll('button.opt')].map(o=>{const rows={};o.querySelectorAll('.kr').forEach(r=>{const l=T((r.querySelector('.krl')||{}).textContent).toUpperCase();const kv=r.querySelector('.krv');const v=kv?[...kv.childNodes].filter(n=>!(n.classList&&n.classList.contains('ksep'))).map(n=>T(n.textContent)).filter(Boolean).join(" ¦ "):T(r.textContent);/* chips kept apart (¦), so a «·» left INSIDE one chip is a real splice */if(l)rows[l]=(rows[l]?rows[l]+" / ":"")+v});
   const nm=T((o.querySelector('.kat b,.kat .kname,.kn,b')||{}).textContent)||T(o.innerText).split(/\n| TỐN/)[0];return{n:T(o.innerText).split("\n")[0].slice(0,40)||nm,rows,all:T(o.innerText)}})};
  const raw=c=>(c&&(c.o||c.opts)||[]).map(o=>String(o.x||"")+" "+String(o.hint||"")+" "+String(o.j67||""));
  const TC=[0,BAL.hintMid,BAL.hintSharp];const rows=[];/* HER proof gain (not a buyer\'s «người mua nắm …»): she holds more, keeps, takes back, the holder loses a piece on her, or the framing proof is destroyed */
  const HERP=/(^|[,;:]\s|\s·\s)(\d+ chứng cứ (tội \S+ )?về|nắm (thêm )?(\d+ )?chứng cứ|vẫn nắm|giữ \d+ chứng cứ|lấy lại \d+ chứng cứ|nàng mất \d+ món|chứng cứ vu oan|\S+ \S+ trả \d+ chứng cứ)/;window.__ecs={read,T};
  const scan=(fam,side,mk,tap)=>{for(let lv=0;lv<3;lv++){reset();S.tamco=TC[lv];let c=null;try{c=mk()}catch(e){rows.push({fam,side,lv,err:String(e).slice(0,120)});continue}
   if(!c){rows.push({fam,side,lv,err:"no card"});continue}let X=raw(c);if(c.direct){X=null}else show(c);
   if(tap){/* real tap on the row that opens the next level (the door's own go, J78.cardV etc. as in play) */const B=[...document.querySelectorAll('#modal button.opt')].find(b=>tap.test(T(b.innerText)));const O=(c.o||c.opts||[]).find(o=>tap.test(T(o.n)));Q.length=0;if(B)B.click();
    const q=Q[0];if(!q){rows.push({fam,side,lv,err:"tap opened nothing"});continue}c=q;X=raw(q);try{showModal()}catch(e){}}
   const F=read();const OFF=c.direct?F.map(f=>/^\s*$/.test(f.n)):(c.o||c.opts||[]).map(o=>!!o.off||o.lock===true);
   F.forEach((f,i)=>{const x=X?(X[i]||""):String((c.byN.find(r=>f.n.startsWith(r.n))||{}).x||"");const tx=(x.match(/thành:\s*(.*?)(?: · (?:hỏng|kèm|lộ):|$)/)||[])[1]||(x.match(/^\s*<span class="g">(.*?)<\/span>/)||[])[1]||"";/* a sure line: its leading gain span */const gainRaw=/class="g"[^>]*>[^<]*(chứng cứ|nhân chứng)/.test(x)||/(chứng cứ|nhân chứng)/.test(T(tx));
    const g=f.rows["THÀNH"]||f.rows["ĐƯỢC"]||"";const cost=f.rows["TỐN"]||"";const fl=[];
    if(/^(Thôi|Để sau)/.test(f.n)||OFF[i]){const o=(c.o||c.opts||[])[i]||{};rows.push({fam,side,lv,n:f.n,g,fl,off:OFF[i]?String((o.off&&o.off.why)||o.why||"locked"):"",x:T(x).slice(0,160)});return}
    if(cost&&(!g||/^(chẳng được gì|không)$/i.test(g)))fl.push("G");
    const opener=!/thành:/.test(x)&&!/class="g"/.test(x);/* a door row that opens the next level names its rows (no gain of its own) */
    if(!opener&&HERP.test(T(tx))&&!/chứng cứ|món đang nắm|minh oan|bị hủy/i.test(g))fl.push("P");if(!opener&&/nhân chứng/.test(T(tx))&&!/nhân chứng/i.test(g))fl.push("P");
    const cl=g.split(/,\s*|\s?[·¦]\s?/).map(s=>s.trim()).filter(Boolean);if(/·/.test(g)||new Set(cl).size<cl.length)fl.push("D");/* a glued «a·b» (two pieces spliced into one) or a clause twice */
    rows.push({fam,side,lv,n:f.n,cost,g,fl,x:T(x).slice(0,160)})})}
   Q.length=0;try{closeModal()}catch(e){}};
  /* real proof needs a real deed (law 6a): her proof on v, v's proof on her and on w (same set-up as evid-door #5) */
  const prep=()=>{for(let i=0;i<4;i++){deedAdd(v,"vp",null,1,"ăn vận vượt phẩm");deedAdd(w,"vp",null,1,"ăn vận vượt phẩm")}deedAdd(S,"trip",v,1,"ngáng chân nàng");try{CHM.clear()}catch(e){}
   evA(S,v,chNeed(v,"vp"),"vp");evA(v,S,1,"nhe");evA(v,w,2,"vp");v.bac=500;S.bac=500};
  const ri=x=>rivals.indexOf(x);const mk=(id,pp)=>{const d=PEND[id]&&PEND[id](pp);if(d){d.pid=id;d.pp=pp}return d};/* PEND directly (the j95b mkP layer may hold a card back) */
  scan("P16 «Vu oan» door (Hậu cung card / face-to-face)","her",()=>mkP("door",{r:ri(v),k:"P16"}));
  scan("j70 «Lời cảnh báo» (row «Vu oan nàng trước»)","her",()=>mk("j70thr",{v:v.id}));
  scan("PEND.vuoan «Minh oan» (NPC framed her)","npc→her",()=>{return mk("vuoan",{a:key(w),why:"bị vu dùng bùa ngải"})});
  scan("PEND.wdframe «Minh oan» (NPC giá họa)","npc→her",()=>mk("wdframe",{a:key(w),k:"tramphuong"}));
  scan("Chứng cứ panel «Minh oan» row (NPC framed her)","npc→her",()=>{Math.random=()=>0;try{voHit(w,S,1)}finally{Math.random=r0}const E=evidenceOf(w)||{};const byN=[].concat(E.back||[]).map(a=>({n:a.n,x:a.line||""}));try{k61Know(w,"",true,2)}catch(e){}S.met[w.id]=wk();kitEvidencePanel(w);return{direct:1,byN}});
  scan("P11 «Chứng cứ» door L1","her",()=>{prep();return mkP("door",{r:ri(v),k:"P11"})});
  scan("NPC offer dbask «Mua lại»","npc→her",()=>{prep();return mk("dbask",{a:v.id,k:"dbmua"})});
  scan("NPC offer dbask «Đổi chác»","npc→her",()=>{prep();return mk("dbask",{a:v.id,k:"dbdoi"})});
  /* R: the result she reads after the tap (forced success, no catch) */
  const res=[];const cf=window.caught,o0=window.odA;
  for(let i=0;i<3;i++){reset();window.caught=()=>"";window.odA=()=>100;Math.random=()=>0.01;let t="";try{t=T(ACT[BAL.vuoan.k[i]].f(S,v))}catch(e){t="ERR "+e}finally{Math.random=r0;window.caught=cf;window.odA=o0}
   const n=BAL.vuoan.n[i],wi=BAL.vuoan.wit[i];const ok=new RegExp(`${n} chứng cứ`).test(t)&&new RegExp(BAL.vuoan.T[i]).test(t)&&(!wi||/nhân chứng/.test(t));res.push({tier:BAL.vuoan.T[i],ok,t:t.slice(0,220)})}
  reset();return{rows,res}});
 /* P11 L2 «Giao dịch» by a REAL tap (the play road: Chứng cứ panel → «Giao dịch»; a queued notice is closed first, as evid-door #5) */
 for(const lv of [0,1,2]){await p.evaluate((lv)=>{document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove());Q.length=0;try{closeModal()}catch(e){}
   const L=liveRivals(true).filter(x=>!x.queen&&!x.out&&!sameHouse(S,x));const v=L[0],w=L[1];for(const x of [S,v,w]){x.wrongs=[];x.evm={};x.evc={};x.ewc={};x.evq={};x.wsee={};x.voL=[];x.ev=0}
   S.rank=3;v.rank=3;w.rank=3;S.tamco=[0,BAL.hintMid,BAL.hintSharp][lv];for(let i=0;i<4;i++){deedAdd(v,"vp",null,1,"ăn vận vượt phẩm");deedAdd(w,"vp",null,1,"ăn vận vượt phẩm")}deedAdd(S,"trip",v,1,"ngáng chân nàng");try{CHM.clear()}catch(e){}
   evA(S,v,chNeed(v,"vp"),"vp");evA(v,S,1,"nhe");evA(v,w,2,"vp");v.bac=500;S.bac=500;try{k61Know(v,"",true,2)}catch(e){}S.met=S.met||{};S.met[v.id]=wk();kitEvidencePanel(v)},lv);await sleep(900);
  await p.evaluate(()=>document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove()));
  try{await p.locator('#modal button.opt',{hasText:'Giao dịch'}).first().click({timeout:5000})}catch(e){R.rows.push({fam:"P11 «Chứng cứ» door L2 (real tap)",side:"her",lv,err:"no Giao dịch row"});continue}await sleep(900);
  for(let k=0;k<4;k++){const t=await p.evaluate(()=>document.getElementById('modal').innerText);if(/Mua/.test(t)&&/Bán|Đổi/.test(t))break;await p.evaluate(()=>{const x=document.querySelector('#modal .kx,#modal [data-x],#modal button[aria-label="Đóng"]');if(x)x.click();else try{closeModal()}catch(e){}});await sleep(700)}
  const F=await p.evaluate(()=>{const q=Q[0]||{};const O=q.opts||q.o||[];return __ecs.read().map((f,i)=>Object.assign(f,{x:String((O[i]||{}).x||""),off:!!(O[i]||{}).off}))});
  for(const f of F){if(/^Thôi/.test(f.n))continue;const g=f.rows["THÀNH"]||f.rows["ĐƯỢC"]||"";const fl=[];const tx=(f.x.match(/thành:\s*(.*?)(?: · (?:hỏng|kèm|lộ):|$)/)||[])[1]||"";const Tt=String(tx).replace(/<[^>]+>/g,"");
   if(!f.off){if((f.rows["TỐN"]||"")&&(!g||/^(chẳng được gì|không)$/i.test(g)))fl.push("G");if(/(^|,\s)(nắm (thêm )?(\d+ )?chứng cứ|lấy lại \d+ chứng cứ|nàng mất \d+ món)/.test(Tt)&&!/chứng cứ|món/.test(g))fl.push("P");const cl=g.split(/,\s*|\s?[·¦]\s?/).map(s=>s.trim()).filter(Boolean);if(/·/.test(g)||new Set(cl).size<cl.length)fl.push("D")}
   R.rows.push({fam:"P11 «Chứng cứ» door L2 (real tap: panel → Giao dịch)",side:"her",lv,n:f.n,g,fl,off:f.off?"locked":"",x:Tt.slice(0,160)})}}
 let fails=0;for(const r of R.rows){if(r.err){console.log(`ERR  ${r.fam} lv${r.lv}: ${r.err}`);continue}const bad=r.fl&&r.fl.length;if(bad)fails++;
  console.log(`${bad?'FAIL '+r.fl.join(''):r.off?'off  ':'ok   '} ${r.fam} [${r.side}] lv${r.lv} «${r.n}» Được/Thành: «${r.g}»${r.off?` (locked: ${r.off})`:""}`)}
 for(const r of R.res){if(!r.ok)fails++;console.log(`${r.ok?'ok  ':'FAIL R'} result Vu oan ${r.tier}: «${r.t}»`)}
 console.log('page errors:',errs.length,JSON.stringify(errs.slice(0,3)));if(errs.length)fails++;
 if(OUT)fs.writeFileSync(OUT,JSON.stringify(R,null,1));console.log(fails?`evid-card-scan ${W}x${H}: ${fails} FAIL`:`evid-card-scan ${W}x${H}: ALL PASS`);await b.close();process.exit(fails?1:0)})();
