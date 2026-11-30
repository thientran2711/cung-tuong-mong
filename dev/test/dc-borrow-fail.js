/* dc-borrow-fail.js (BIG rv d-ps-heir, 29/11): the «Y phục dự <tết>» gate, road «Mượn <trâm> của <nàng>», when the piece was already lent
   (jdc dcGateItem borrow go → dcBorrow false → «… đã có người mượn trước.»). REAL taps on the gate's option button (hit-tested).
   A  festival still on  → the gate opens AGAIN (a real dialog on top, roads still there), page never stuck.
   B  festival lapsed before her tap (the case that put dcGateK()=null into Q on LIVE) → no throw, no null in Q, «Sang ngày mới» not greyed,
      the failed loan is written in the Sổ ghi (law 6: honestly announced), and no Danh cut for a festival already gone (rv fix).
   Setup by game state only (festival day, no own trâm of the missing colour, the lender's piece taken away after the gate is drawn).
   usage: node dev/test/dc-borrow-fail.js <url> [shotDir]   (exit 0 = all pass) */
const {chromium}=require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const URL=process.argv[2];const SHOT=process.argv[3]||'';
const SETUP=`(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;
 for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;$('modal').hidden=true;
 for(const k in FEST){if(!BAL.dc.fest[k])continue;const f=FEST[k];S.month=f.m;S.tuan=f.t[0];S.buoi=0;
  for(let t=0;t<30;t++){const st=dcStat(S,k);if(!st||(!st.miss&&!st.refused))break;const need=st.missing.length?st.missing:st.code.need;
   /* she owns no trâm of the needed colour: the borrow road is the one shown */
   const own=dcOwnFit(S,need,"tram");if(own.length){for(const c of own){const i=S.inv.indexOf(c.e);if(i>=0)S.inv.splice(i,1);const w=wdOf(S);if(w.tram===c.e)w.tram=null}continue}
   let L=dcLenders(S,need);if(!L.length){/* one friend who owns a trâm of that colour (state only) */const v=rivals.find(v=>v&&v!==S&&v.alive&&!v.out&&!v.confined&&!v.coop);if(!v)break;v.rel=BAL.linkRange.rl[1];try{netMemo(v)&&(netMemo(v).v={})}catch(e){}
    const wk=Object.keys(WD_ITEMS).find(q=>{const w=WD_ITEMS[q];const c=dcPiece(q);return w&&w.sl==="tram"&&!w.nt&&c&&need.includes(c[0])});if(!wk)break;dcInv(v).push({k:wk});L=dcLenders(S,need)}if(!L.length)break;const g=dcGateK(k);if(!g)break;
   S.dcF={key:dcKey(dcFestNow()),ch:null};tab='act';Q.unshift(g);showModal();render();window.__dcL=L;window.__dcK=k;return {k,lend:L.map(x=>x.w.n+' / '+dcName(x.v)),opts:g.opts.map(o=>o.n)}}}
 return null})()`;
(async()=>{if(!URL){console.log('usage: node dev/test/dc-borrow-fail.js <url> [shotDir]');process.exit(2)}
 const b=await chromium.launch();let fails=0;
 for(const vp of [{width:755,height:1000,n:'fold'},{width:1180,height:820,n:'ipad'}])for(const cs of ['A','B']){
  const ctx=await b.newContext({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:SHOT?2:1,serviceWorkers:'block'});/* CDN host 403 on a test box: answer pictures with 1x1 at once so the scene veils do not wait (as d-ps-heir.js) */
  const PX=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==','base64');
  await ctx.route(/ctm-img\.victoria-tntt\.workers\.dev/,r=>/\.(mp3|m4a|ogg|opus|wav)(\?|$)/.test(r.request().url())?r.fulfill({status:404,body:''}):r.fulfill({status:200,contentType:'image/png',body:PX}));
  const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof dcGateK==='function',null,{timeout:180000});await p.waitForTimeout(1500);
  const s=await p.evaluate(SETUP);if(!s){console.log(`FAIL ${vp.n} ${cs} setup: no festival gate with a lender`);fails++;await ctx.close();continue}
  await p.waitForTimeout(700);
  /* CDN pictures blocked on a test box: the boot wait card «Vào cung ngay» covers the page — a person taps it */
  for(let i=0;i<3;i++){const w=p.getByText('Vào cung ngay',{exact:true});if(await w.count()&&await w.first().isVisible()){await w.first().click();await p.waitForTimeout(800)}}
  /* the new life's own opening layers (chest «Chạm để mở», cut-scenes): a person taps them away until the gate card is on screen */
  for(let i=0;i<25;i++){const st=await p.evaluate(()=>({m:!$('modal').hidden&&Q[0]&&/Y phục/.test(Q[0].t||''),q0:Q[0]&&Q[0].t}));if(st.m)break;
   const b=p.locator('button:visible',{hasText:/^\s*(Nhận|Đã hiểu|Tiếp|Tạ ơn|Vào cung ngay|Xong|Ta biết rồi)\s*▸?\s*$/}).first();
   if(await b.count()){try{await b.click({timeout:1500})}catch(e){await p.mouse.click(vp.width/2,vp.height*.6)}}else await p.mouse.click(vp.width/2,vp.height*.6);await p.waitForTimeout(700)}
  await p.evaluate(()=>{try{LIFE.go=true}catch(e){}});await p.waitForTimeout(1500);await p.evaluate(()=>{if(Q[0]&&$('modal').hidden){showModal();render()}});await p.waitForTimeout(1000);
  /* the lender's piece goes to someone else (as an NPC festival loan in dcWeek), and in B the festival day passes, before her tap */
  const danh0=await p.evaluate(()=>S.danh);
  await p.evaluate(cs=>{for(const L of window.__dcL){const inv=dcInv(L.v);const i=inv.indexOf(L.e);if(i>=0)inv.splice(i,1)}if(cs==='B'){S.tuan=(S.tuan%4)+1;if(festToday()&&festToday().k===window.__dcK)S.month=(S.month%12)+1}},cs);
  /* find the «Mượn …» road wherever the kit draws it (option board on iPad, card deck on Fold): the visible element whose text starts with
     «Mượn » and whose centre is really on top (hit-test) — then a real mouse tap there; a second tap if the first only marked it (✓) */
  const FIND=()=>{const all=[...document.querySelectorAll('body *')].filter(e=>{const t=(e.innerText||'').trim();if(!/^Mượn /.test(t))return false;const r=e.getBoundingClientRect();return r.width>20&&r.height>20&&r.bottom>0&&r.top<innerHeight});
   all.sort((x,y)=>x.getBoundingClientRect().width*x.getBoundingClientRect().height-y.getBoundingClientRect().width*y.getBoundingClientRect().height);
   for(const e of all){const c=e.closest('button,[role=button],.kopt,.opt,[data-i],.kcard,.kdeck-c')||e;const r=c.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const h=document.elementFromPoint(x,y);if(h&&(c===h||c.contains(h)||h.contains(c)))return {x,y}}return null};
  const gone=()=>p.evaluate(()=>!(Q[0]&&/Y phục/.test(Q[0].t||''))||S.logs.slice(0,3).some(x=>/đã có người mượn trước/.test(x)));
  let tapped=false;for(let k=0;k<3;k++){const at=await p.evaluate(FIND);if(!at)break;await p.mouse.click(at.x,at.y);tapped=true;await p.waitForTimeout(700);if(await gone())break;
   /* Fold card deck: the tap lifts a big preview with a ✓ — tapping the ✓ takes the road (hit-tested) */
   const ck=await p.evaluate(()=>{const c=[...document.querySelectorAll('button,[role=button],[aria-label],.kgo,.kchk,span,div')].filter(e=>{const t=((e.getAttribute('aria-label')||'')+' '+(e.textContent||'')).trim();if(!/^(✓|✔)$/.test((e.textContent||'').trim())&&!/^(Chọn|Xác nhận)/.test(e.getAttribute('aria-label')||''))return false;const r=e.getBoundingClientRect();return r.width>8&&r.height>8});
    for(const e of c){const r=e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const h=document.elementFromPoint(x,y);if(h&&(h===e||e.contains(h)||h.contains(e)))return {x,y}}return null});
   if(ck){await p.mouse.click(ck.x,ck.y);await p.waitForTimeout(800);if(await gone())break}
   const cf=p.locator('button:visible',{hasText:/^\s*(Chọn|Xác nhận|Quyết|Làm)\s*$/}).first();if(await cf.count()){await cf.click();await p.waitForTimeout(700);if(await gone())break}}
  await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{const M=document.getElementById('modal');const nx=document.getElementById('next');const t=M&&!M.hidden?(M.innerText||'').split('\n').filter(Boolean).slice(0,2).join(' | '):'';
   const lg=(S.logs||[]).slice(0,6).join(' ‖ ');
   return {modal:M&&!M.hidden,title:t.slice(0,120),q:Q.map(m=>m===null?'null':typeof m==='object'?m.t:String(m)),nextDis:!!(nx&&nx.disabled),
    logHit:/đã có người mượn trước/.test(lg)||/đã có người mượn trước/.test(document.body.innerText),nulls:(window.__nullCards||[]).length,danh:S.danh}});
  if(SHOT)await p.screenshot({path:`${SHOT}/dcbf-${vp.n}-${cs}.png`});
  let ok=tapped&&!errs.length&&r.q.every(x=>x!=='null');
  if(cs==='A')ok=ok&&r.modal&&/Y phục/.test(r.title)&&r.logHit;
  if(cs==='B')ok=ok&&(r.modal||!r.nextDis)&&r.logHit&&r.danh===danh0/* a lapsed festival: no mocking for a day already gone */;
  if(!ok)fails++;console.log((ok?'ok  ':'FAIL')+` ${vp.n} ${cs} fest=${s.k} tapped=${tapped} `+JSON.stringify(r)+(errs.length?' errs '+JSON.stringify(errs.slice(0,2)):''));
  await ctx.close()}
 await b.close();console.log('fails: '+fails);process.exit(fails?1:0)})();
