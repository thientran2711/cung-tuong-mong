/* button-crawl-fix-2 gate (owner OD 25/11 ~05:10Z: every button works and does the RIGHT thing; flight2 co-op save BGMQ held 1998 copies of an
   EMPTY «Tâm trạng · Cung nữ tam đẳng Tố Nguyệt» card): Fold 755x1000 + iPad 1180x820, real taps (dev/test/realtap.js) for every press.
   1) real tap on her mood seal opens «Tâm trạng · Ngươi»; the same look-up opened again (20×) and «Đã biết về X» twice → ONE card per title
   2) ONE real tap on its ✕ closes it and nothing of it is left in the queue
   3) a look-up panel is never saved (serQ); a kit notice (body in m.kit) comes back from the save WITH its body
   4) the real poisoned save shape (BGMQ: 1998× empty Tâm trạng + Kỳ ngộ + empty «Xong việc») loads as Kỳ ngộ only; repeats dropped
   usage: node dev/test/look-dedupe.js [index.html | http URL] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const {keepNotesSeen}=require('./lib/notes-seen');/* rv27: a wiped storage keeps the «Điều mới trong cung» record */
const RT=require('./realtap.js');
const GAME=process.argv[2]||path.join(__dirname,'../../index.html');const DEVS={fold:[755,1000],ipad:[1180,820]};
function serve(file){const root=path.dirname(path.resolve(file)),idx=path.basename(file);const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css'};
 return new Promise(res=>{const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/'+idx;const f=path.join(root,u);if(!f.startsWith(root)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});sv.listen(0,'127.0.0.1',()=>{sv.unref();res('http://127.0.0.1:'+sv.address().port+'/'+idx)})})}
const POISON=[];for(let i=0;i<1998;i++)POISON.push({t:'Tâm trạng · Cung nữ tam đẳng Tố Nguyệt',h:'',btn:'Đã rõ'});
POISON.splice(7,0,{t:'Kỳ ngộ',h:'<p>Danh +2; Tố Nguyệt thiện cảm +34</p>'},{t:'Xong việc: Đi một nơi trong cung',h:'',btn:'Đã hiểu'},{t:'Kỳ ngộ',h:'<p>Danh +2; Tố Nguyệt thiện cảm +34</p>'});
let fails=0;const ok=(c,msg)=>{console.log((c?'PASS ':'FAIL ')+msg);if(!c)fails++};
(async()=>{const URL=/^https?:/.test(GAME)?GAME:await serve(GAME);const b=await chromium.launch();
 for(const dev of ['fold','ipad']){const [w,h]=DEVS[dev];const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:dev==='fold',serviceWorkers:'block'});await keepNotesSeen(ctx);
  const p=await ctx.newPage();await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav)(\?|$)/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof showTitle==='function',null,{timeout:180000});await p.waitForTimeout(1500);
  /* harness setup only (not a press): a fresh solo life on its home screen */
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;try{REC.tour='done';REC.asked=1;saveRec()}catch(e){}
   for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}/* save-unseen-lists r3: «Nhận thân phận» as a player (as save-boundary-reload newLife) — the identity card is unseen and comes back from the sổ while NLP is open *//* look-dedupe fix rv22: accepting a tú nữ life starts the 3 selection days (jselxday nlAccept wrap), whose day card selxRefill puts back after every render — the
      look-ups below would meet «Ngày thứ nhất — Nhập cung» instead of the home screen (LC26 hold: FAIL 6 on rv21 AND on LIVE with this harness). Harness setup: this life is past its selection. */
   try{if(typeof nlAccept==='function')nlAccept(false)}catch(e){}try{if(S.selx2&&S.selx2.days){S.selx2.days=0;S.selx2.done=1}}catch(e){}try{S.tutTour=1;coachOff&&coachOff()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());render()});
  /* LOOK-DEDUPE fix (MAIN 209, G4 «opens «undefined»» · «✕ tap false» · «body:false» under quickcheck load): ROOT = a life-start REWARD STAGE (j93 kmPush
     reward, #kmrew «Chạm để mở», manual, holds the dialogs: kmFree) that a slow page queues AFTER this setup — it covers the home row (the seal tap hits
     #kmrew, nothing opens, Q stays empty = the old «undefined» title), holds #modal hidden (✕ not tappable) and the hidden modal reads innerText '' (body:false).
     Harness setup only: the motion queue + stages are cleared with the game's own kmReset (as dialog-fixed.js), here and before every press below. */
  const clearLayers=()=>p.evaluate(()=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife,.kroul,#dawn').forEach(e=>e.remove());const mv=document.querySelector('.kmov,#kmrew')||(typeof KMQ!=='undefined'&&KMQ.length)||(typeof kmBusy!=='undefined'&&kmBusy);if(mv){try{kmReset()}catch(e){}}
   if(mv||Q.length||!document.getElementById('modal').hidden){Q.length=0;document.getElementById('modal').hidden=true;render()}});
  for(let i=0;i<8;i++){await p.waitForTimeout(800);await clearLayers()}
  /* KK36 (look-dedupe flake, kit-stage 1/4): portrait preloads (PORK / kidPre onload → kitRenderSoon 250 → render) can land after the setup and
     rebuild the home row, so a seal handle taken earlier is detached («gone»). Harness setup only: wait until the page is quiet (no render for
     1.5 s, no portrait preload pending, at most 12 s), then take the seal. */
  await p.evaluate(()=>{window.__ldR=performance.now();const r0=render;render=function(){window.__ldR=performance.now();return r0.apply(this,arguments)}});
  await p.waitForFunction(()=>{const busy=o=>{try{return o&&Object.values(o).some(v=>v===2)}catch(e){return false}};const pend=(typeof PORK!=='undefined'&&busy(PORK))||(typeof KPORK!=='undefined'&&busy(KPORK));
   const mv=!!document.querySelector('.kmov,#kmrew')||(typeof KMQ!=='undefined'&&KMQ.length>0)||(typeof kmBusy!=='undefined'&&kmBusy);
   return !pend&&!mv&&performance.now()-window.__ldR>1500},null,{timeout:12000,polling:250}).catch(()=>{});await clearLayers();
  const findSeal=()=>p.evaluateHandle(()=>[...document.querySelectorAll('img.kemo[data-emo="me"],[data-emo-open="me"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>3&&!e.closest('[hidden]')})||null);
  const rt=RT.make(p,{dev,log:x=>{if(x.k!=='tap')console.log('  realtap',JSON.stringify(x))}});let hit=false;
  /* a late render may still rebuild the row between taking the handle and the tap: the SAME seal (re-found, a real finger hits the new node) is tapped again, at most 3 times; a seal that is not there at all still fails */
  for(let k=0;k<3&&!hit;k++){await clearLayers();/* LD_MUTATE=stage: the reward box comes AFTER the clearing (the load race, made sure) — must FAIL «NOTHING opened … kmrew» */if(process.env.LD_MUTATE==='stage'){await p.evaluate(()=>{try{kitReward({kind:'chest',title:'Thử thưởng',items:[{n:'Bạc',v:5}]})}catch(e){}});await p.waitForTimeout(1200)}const live=await p.evaluate(()=>Q.length===0&&document.getElementById('modal').hidden);if(!live)break;hit=await rt.tap(await findSeal(),{label:'mood seal',screen:'home'});if(!hit)await p.waitForTimeout(600)}await p.waitForTimeout(800);
  let st=await p.evaluate(()=>{const se=[...document.querySelectorAll('img.kemo[data-emo="me"],[data-emo-open="me"]')].find(e=>e.getBoundingClientRect().width>3);let top='';if(se){const r=se.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);top=h?(h.closest('[id]')||h).id||h.tagName:''}
   return{q:Q.length,t:Q[0]&&Q[0].t,top,body:(document.querySelector('#modal .dlg')||{}).innerText||''}});
  ok(hit&&st.q===1&&/^Tâm trạng · /.test(st.t||'')&&st.body.replace(/\s+/g,'').length>40,`${dev}: real tap on the mood seal opens «Tâm trạng · …» with a body — ${st.q?`opened «${st.t}» (${st.body.length} chars)`:`NOTHING opened (tap ${hit}, top layer at the seal: ${st.top||'none'})`}`);
  st=await p.evaluate(()=>{for(let i=0;i<20;i++)emoBox('me');const v=rivals.find(x=>x.alive);let k=0;if(v&&typeof kitIntelPanel==='function'){try{kitIntelPanel(v);kitIntelPanel(v);k=1}catch(e){}}
   const by={};for(const m of Q)by[m.t]=(by[m.t]||0)+1;return{q:Q.length,by,k}});
  ok(Object.values(st.by).every(n=>n===1),`${dev}: 20× the same look-up (+ «Đã biết về» ×2: ${st.k?'run':'n/a'}) → one card per title ${JSON.stringify(st.by)}`);
  await p.evaluate(()=>{if(document.querySelector('.kmov,#kmrew')){try{kmReset()}catch(e){}}Q=Q.filter(m=>/^Tâm trạng · /.test(m.t));showModal()});await p.waitForTimeout(400);
  const P=await p.evaluate(()=>serQ().map(e=>e.t));ok(P.length===0,`${dev}: look-up panels are not saved (serQ ${JSON.stringify(P)})`);
  /* a person waits while the dialog shows its picture-wait ring (jload #modal.klifewait, the portrait still loading, cap 3 s) — the ✕ is not tappable under it */
  await p.waitForFunction(()=>!document.getElementById('modal').classList.contains('klifewait'),null,{timeout:4500,polling:50}).catch(()=>{});
  const close=await p.evaluateHandle(()=>[...document.querySelectorAll('#modal button.kit-x,#modal #mclose')].find(b=>b.getBoundingClientRect().width>3)||null);
  const ch=await rt.tap(close,{label:'✕',screen:'Tâm trạng'});await p.waitForTimeout(600);
  st=await p.evaluate(()=>({q:Q.length,t:JSON.stringify(Q.map(m=>m.t)),hid:document.getElementById('modal').hidden}));ok(ch&&st.q===0&&st.hid,`${dev}: ONE real tap on its ✕ closes it (tap ${ch}, Q ${st.q} ${st.t}, modal hidden ${st.hid})`);
  /* 3) a kit notice comes back whole */
  /* rv22: the save round trip runs on its own queue (whatever else is waiting stays aside), every notice shape a restore reads: a kit notice about her,
     a kit notice about another person (@p id), a plain text notice; each must come back once, with its body. LD_MUTATE=kit drops the kit spec on save (must FAIL). */
  await clearLayers();
  st=await p.evaluate(MU=>{const Q0=Q;Q=[];if(MU==='kit'){window.__kq0=kqKit;kqKit=()=>undefined}const v=rivals.find(x=>x.alive&&x.id!=null);const out=[];
   try{kitModal({kind:'info',title:'Thử sổ',sub:'phụ',subject:S,sections:[{h:'Mục',rows:[['Điều','giá trị thử 123']]}],btn:'Đã rõ'});
    if(v)kitModal({kind:'info',title:'Thử sổ hai',sub:'phụ',subject:v,sections:[{h:'Mục',rows:[['Người',v.name],['Điều','giá trị thử 456']]}],btn:'Đã rõ'});
    pushModal({t:'Thử tin',h:'<p>giá trị thử 789</p>',btn:'Đã rõ'});
    const L=serQ();const kits=L.filter(x=>x.kit).map(x=>x.t);Q=deserQ(JSON.parse(JSON.stringify(L)));
    for(const want of [['Thử sổ','giá trị thử 123'],v?['Thử sổ hai','giá trị thử 456']:null,['Thử tin','giá trị thử 789']].filter(Boolean)){const m=Q.find(x=>x.t===want[0]);let body='';
     if(m){Q=[m].concat(Q.filter(x=>x!==m));showModal();body=(document.querySelector('#modal .dlg')||{}).innerText||''}out.push({t:want[0],n:Q.filter(x=>x.t===want[0]).length,body:new RegExp(want[1],'i').test(body)})}
    return{kits,out,v:!!v}}finally{if(MU==='kit')kqKit=window.__kq0;Q=Q0;document.getElementById('modal').hidden=true;render()}},process.env.LD_MUTATE||'');
  ok(st.kits.includes('Thử sổ')&&(!st.v||st.kits.includes('Thử sổ hai'))&&st.out.every(o=>o.n===1&&o.body),`${dev}: kit notices (her + another person) and a text notice are saved with their spec and come back once with their body ${JSON.stringify(st)}`);
  await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;render()});
  /* 4) the real poisoned save shape */
  st=await p.evaluate(L=>{const out=deserQ(L);return out.map(m=>m.t)},POISON);
  ok(st.length===1&&st[0]==='Kỳ ngộ',`${dev}: poisoned save (2001 entries) loads as ${JSON.stringify(st)}`);
  /* full save → load round trip with the look-up open */
  st=await p.evaluate(()=>{emoBox('me');const d=ser();const n=(d.P||[]).length;Q.length=0;deser(JSON.parse(JSON.stringify(d)));return{n,q:Q.length}});
  ok(st.n===0&&st.q===0,`${dev}: save + load with «Tâm trạng» open → nothing comes back (P ${st.n}, Q ${st.q})`);
  /* rv22 save-restore with the new-life panel still open (save-unseen-lists): her identity card «Thân phận kiếp này» is unseen → it comes back from the save
     exactly once, the look-up never (LIVE lost it: base FAIL) */
  st=await p.evaluate(()=>{Q.length=0;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}const nlp=typeof NLP!=='undefined'&&!!NLP;Q.length=0;document.getElementById('modal').hidden=true;render();
   emoBox('me');const d=ser();Q.length=0;deser(JSON.parse(JSON.stringify(d)));const t=Q.map(m=>m.t);try{if(typeof nlAccept==='function'&&nlp){nlAccept(false);if(S.selx2&&S.selx2.days){S.selx2.days=0;S.selx2.done=1}}}catch(e){}
   Q.length=0;document.getElementById('modal').hidden=true;render();return{nlp,t}});
  ok(!st.nlp||(st.t.filter(x=>x==='Thân phận kiếp này').length===1&&!st.t.some(x=>/^Tâm trạng · /.test(x))),`${dev}: save + load with the new-life panel open → her identity card back once, no look-up ${JSON.stringify(st)}`);
  ok(errs.length===0,`${dev}: no page errors ${JSON.stringify(errs.slice(0,3))}`);await ctx.close()}
 await b.close();console.log(fails?`LOOK-DEDUPE FAIL ${fails}`:'LOOK-DEDUPE PASS');process.exit(fails?1:0)})();
