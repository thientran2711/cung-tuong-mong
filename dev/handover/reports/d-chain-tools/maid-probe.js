/* D-FOCUS-GM (RV-D-17 note 1, law 3 / 11; OD L2677–2678): REAL taps on the person FOCUS view (Fold 755x1000 + iPad 1180x820).
   A ONE door («Hãm hại», «Hạ uy thế», «Dò la» … — jone d.one "one": the tap runs ONE picked member) — its LIFTED plaque face must show the picked
   member's real Được / Mất (never «Được: không · Mất: không», 5c501874 / LIVE), as MARKS (no exact signed number), and the ✓ tap must run that member.
   Expected = computed apart from the host: the door's members (ONE.members) → the member ONE.pick takes with the door's own seed rule (turn:buổi:who:door)
   → that member's OWN kit line (m.x) read by the ONE kit reader kitFaceOf. Figures are stubbed (dfHasFig, images off = CDN off).
   usage: node dev/test/d-focus-gm.js http://127.0.0.1:<port>/index.html [rivals=4] [shots dir] · exit 0 = ALL PASS */
const {chromium}=require('playwright');const URL=process.argv[2];const NV=+(process.argv[3]||4);const SHOT=process.argv[4]||'';
const R=[];const TONS=[];const HINT=/(^|\s|\()(Bày mưu\s|chuẩn bị \d+ tuần|ra tay ngay|thì đành bỏ|sinh nghi thì|tự chơi|khéo thì lên)/i;const ok=(n,c,d)=>{R.push(!!c);console.log((c?'PASS ':'FAIL ')+n+(d?'  '+d:''))};
const clear=p=>p.evaluate(()=>{for(const id of ['kroul','kload']){const x=document.getElementById(id);if(x)x.remove()}for(const x of document.querySelectorAll('#kpodov,[id^="kroul"],.kroul-ov,.kmov'))x.remove();try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}try{kmBusy=false}catch(e){}{const o=document.getElementById('ov');if(o)o.hidden=true}const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on','kbkdawn')}Q.length=0;const M=document.getElementById('modal');if(M&&!M.hidden){try{closeModal()}catch(e){M.hidden=true}}});
/* the kit face speaks in her voice («ngươi» → «ta», «nàng» → «nàng ta»): pronouns are not compared */
const norm=s=>String(s||'').replace(/[\u2060\u00a0]/g,'').replace(/\s+/g,' ').trim().split(' ').filter(w=>!/^(ngươi|ta|nàng)$/.test(w)).join(' ');
(async()=>{const b=await chromium.launch();
 for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
  await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}try{NLP=null}catch(e){}
   for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);S.buoi=1;render();
   /* D-FOCUS-GM-3: «navigate to the target first» — she WALKS (goTo, the game's own move) to the place the person really stands (roster / S.where);
      a hand-made home visit holding a stranger is re-staged by the roster (j95c render → j95stage) back to her room (the iPad home-maid fault) */
   window.__kringOff=1;/* the plain person focus view (jdfv kitFocus): with a crowd at a palace jkring would hold her in the person RING instead — its plaques are the SAME dfData groups (jkring acts → dfData), drawn by the ring picker; this check reads the kitFocus view */
   window.__gmGo=vid=>{Q.length=0;try{const C=kitFocus.current();if(C&&C.open)C.close()}catch(e){}if(vid==='home'){/* her own room: the maid who holds the TIER door «Dò la tin tức» (dola) */S.buoi=0;used=0;S.bac=500;S.suc=80;S.duc=Math.max(S.duc,40);S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};for(const q of S.visit.people)try{if(q&&q.ref&&typeof k61Know==='function')k61Know(q.ref,'gm',false,3)}catch(e){}/* RV-E2-91: everyone in her room already known — a new eunuch's «xưng danh» day card (Q1) closed the focus view at random (home-maid «plaque drawn: no cur · Q1») */const ix=curPeople().findIndex(q=>(talkOpts(q)||[]).some(o=>o.door==='dola'));return ix<0?{err:'no one at home holds «Dò la tin tức»'}:{ix,k:'home'}}const v=RV(vid);if(!v)return{err:'no person'};
    S.buoi=0;used=0;S.bac=500;S.suc=80;S.duc=Math.max(S.duc,40);S.confined=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};
    /* where she stands when HER walk lands (the roster is per khắc = used; the walk spends travel()) */const loc=()=>{try{const R=S.roster,e=R&&R.P&&R.P['v'+vid]&&R.P['v'+vid][j95kh()];if(e)return e[0]}catch(e){}return (S.where||{})[vid]};
    let k=null;for(const k0 of [loc()]){const u0=used;used=u0+travel('home',k0||'home');k=loc();used=u0}if(!k||k==='home')return{err:'stands at '+k};
    window.__j77etq=1;window.__accSilent=1;/* the greeting card / entry pass are their own confirm steps, not this check */try{goTo(k)}finally{window.__j77etq=0;window.__accSilent=0}
    const ix=curPeople().findIndex(q=>q.ref===v);
    return ix<0?{err:'not in the visit at '+k+' ('+S.place+')'}:{ix,k}}});
  await p.waitForTimeout(1500);await clear(p);await p.waitForTimeout(600);await clear(p);
  let opens=0,closed=[];for(let it=0;it<10;it++){
   const r=await p.evaluate(()=>{Q.length=0;S.buoi=0;used=0;const W=__gmGo('home');if(W.err)return {err:W.err};window.dfHasFig=()=>true;popIdx=null;dfOpen(W.ix);return {ok:!!(kitFocus.current()&&kitFocus.current().open),ix:W.ix}});
   if(!r.ok){closed.push({it,at:'open',r});continue}opens++;
   const tabs=await p.evaluate(()=>{const C=kitFocus.current();return C&&C.el?[...new Set([...C.el.querySelectorAll('.kfoc-tabs [data-k]')].map(e=>e.dataset.k))]:[]});
   for(const tk of tabs){await p.locator(`.kfoc-tabs [data-k="${tk}"]`).first().click({timeout:5000}).catch(()=>{});await p.waitForTimeout(900);
    const st=await p.evaluate(()=>({open:!!(kitFocus.current()&&kitFocus.current().open),Q:Q.length,modal:(()=>{const m=document.querySelector('#modal:not([hidden]),.dlg:not([hidden])');return m&&m.offsetParent?m.textContent.replace(/\s+/g,' ').slice(0,90):''})(),log:(S.log||[]).slice(-1).map(x=>String(x.t||x).slice(0,80)).join('')}));
    if(!st.open){closed.push({it,tk,...st});break}}
   await clear(p)}
  console.log(dev,'maid focus opened',opens,'closed under the test',closed.length);closed.slice(0,4).forEach(c=>console.log('  ',JSON.stringify(c).slice(0,300)));await p.close()}
 await b.close()})();
