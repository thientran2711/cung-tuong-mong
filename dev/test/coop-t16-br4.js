/* coop-t16-br4 (T16 F4 br-4, RV-E2-87; E2-COOP-4): CLASSIFY the br-4 STUCK — HOST weeks 0–2 on «Việc khó xử» (Q ["j7c", …]) drawn in a scene with
   ✕ ‹ › and plaques kfoc-b kfoc-face kpk-b «Nhờ Cung nữ thân tín …» / «Nhờ ma ma Thái hậu …»; clear() never took them.
   The picture = the PLACE RING (jkring person mode, KIT §104: ‹ › + ✕ «Lui») with a person focused, and a j7c card whose who = that person: jdfv plays
   it IN the ring (DF.F = the ring's adapter): the ring's say box (.kring-say, reads pointerup), then the card's choices as ring plaques + ✓ (.kpk-gob).
   Seat-local game code only (jkring / jdfv / jdlgs: no co-op path touches them) → forced in one page, the HOST's build (= LIVE: T16 has no game diff).
   Forced state (boot-life + the ring at a place + focus a rival + push her j7c card, must:1 so the day pacing does not hold it; KIT_RING.min 2 so a place
   with 2 ringable people opens the ring — the ring code is the same at 2 or 5).
   CASE B = her side-line dialogue already played (m.__dlgk, as after a first show): the ring stays → (1) the bot with LIVE's lib (COOP_LIB_LIVE=<copy of
   origin/main dev/test/lib/coop-clear.js>, info), (2) the bot with THIS lib (must answer), (3) REAL taps (page.mouse at the on-top element: say box →
   plaque → ✓; must answer). Class rule (FOREMAN): real taps exit + old bot loops = HARNESS (fix in T16: lib 0b ✓ / first enabled plaque + 1r ring).
   CASE A = the dialogue plays now (jdlgs kitDialogue = a kitScene: it REPLACES the ring's scene layer, kitRing.cur keeps the detached ring) → after the
   dialogue the encounter plays into the detached ring: nothing on screen, REAL taps cannot answer = GAME (ticket K-RING-DLG-DETACH). Info by default;
   T16B_STRICT=1 makes it a check (FAILs on LIVE e38698cd — the ticket's twin).
   The harness legs (case B) never use a consort's residence (r<n>): there the ring encounter itself breaks (ticket K-RING-ENC: G1 choices never drawn /
   G2 the pick made and the card still waits, bot AND real taps) — 4 extra real-tap legs at residences count it (info).
   usage: node dev/test/coop-t16-br4.js [outdir]   env: COOP_LIB_LIVE=<path> T16B_STRICT=1 */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const {serve,BASE}=require('./coop-serve.js');const {bootLife}=require('./lib/boot-life.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../../.tmp/coop-t16-br4'));fs.mkdirSync(OUT,{recursive:true});
const LIB=require('./lib/coop-clear.js');const LIVE=process.env.COOP_LIB_LIVE?require(path.resolve(process.env.COOP_LIB_LIVE)):null;
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const info=(m,x)=>console.log('   info '+m+(x!==undefined?' '+JSON.stringify(x):''));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DUMP=()=>{const R=typeof kitRing!=='undefined'&&kitRing.cur;const V=x=>!!x&&(x.offsetParent!==null||getComputedStyle(x).position==='fixed');
 return {ring:!!R,con:!!(R&&R.L&&R.L.isConnected),sel:R?R.sel:null,saying:!!(R&&R.saying),Q:Q.map(m=>m&&(m.pid||m.t)),dfSeen:!!(Q[0]&&Q[0].dfSeen),same:!!(R&&typeof DF==='object'&&DF.F===R.F),
  pl:[...document.querySelectorAll('.kpk-b')].filter(V).map(b=>b.textContent.trim().slice(0,22)+(b.getAttribute('aria-pressed')==='true'?'^':'')),gob:[...document.querySelectorAll('.kpk-gob')].filter(V).length,
  scn:typeof kitScene==='object'&&kitScene.cur?String(kitScene.cur.L.className).slice(0,30):null,
  N:{say:window.__kringSayN|0,pk:window.__kringPkN|0,go:window.__kringGoN|0,x:window.__kringXN|0,kpk:window.__kpkN|0,kfoc:window.__kfocN|0}}};
/* the forced state; returns {id,who,place,…} or {tried} when this life has no fitting place (the caller re-rolls the life) */
const SETUP=async([dlgDone,res])=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));delete window.__bot;const hide=()=>{Q.length=0;try{document.getElementById('modal').hidden=true}catch(e){}};hide();try{render()}catch(e){}
 const out={tried:[]};KIT_RING.min=2;
 const ringVis=()=>{const R=kitRing.cur;if(!R||!R.L||!R.L.isConnected)return null;const r=R.L.getBoundingClientRect();return r.width>50&&document.body.classList.contains('kring-on')?R:null};
 for(const pl of places()){if(res!=null&&/^r\d+$/.test(pl.k)!==!!res){continue}/* res true = a consort's residence only (K-RING-ENC), false = never one */S.buoi=0;hide();if(kitRing.cur){try{kitRing.close()}catch(e){}await sl(800)}try{goTo('home')}catch(e){}await sl(600);hide();try{goTo(pl.k)}catch(e){continue}await sl(300);
  if(!S.visit||S.visit.k!==pl.k||(S.visit.people||[]).filter(kitRing.ringable).length<KIT_RING.min){out.tried.push(pl.k+':-');continue}
  let R=null;for(let k=0;k<32&&!(R=ringVis());k++){if(Q.length){hide();try{closeModal()}catch(e){}}await sl(250)}
  if(!R&&kitRing.wants()){try{kitRing.open({mode:KIT_RING.mode0||'person'})}catch(e){}for(let k=0;k<16&&!(R=ringVis());k++)await sl(250)}
  out.tried.push(pl.k+':'+(R?'ring':'no ring'));if(!R||R.o.modal)continue;await sl(1000);
  const n=(R.slots||[]).length||4;for(let t=0;t<n;t++){try{kitRing.focus()}catch(e){}await sl(1600);const x=R.who;if(x&&x.p&&x.p.ref&&typeof x.p.ref.id==='number'&&dfWhoIdx({who:{w:['r',x.p.ref.id]}})>=0)break;try{kitRing.back()}catch(e){}await sl(1000);try{kitRing.turnBy(1)}catch(e){}await sl(1000)}
  const x=R.who;if(!x||!x.p||!x.p.ref||typeof x.p.ref.id!=='number'||R.sel<0)continue;
  /* the focused person's view must BE the ring's (DF.F = the ring adapter, as a player's front-tap leaves it) — a programmatic focus that left another view is not her state */
  await sl(800);if(!(typeof DF==='object'&&DF.F&&DF.F===R.F&&R.pk&&R.L.querySelector('.kpk .kpk-b'))){out.tried.push(pl.k+':view not the ring');continue}out.place=S.visit.k;out.who=x.p.ref.name;out.id=x.p.ref.id;break}
 if(out.id==null)return out;
 j7cSeeds();let d=null;for(const sid of Object.keys(J7I)){const sd=J7I[sid];if(!JSON.stringify(sd.stances||{}).includes('Nhờ'))continue;const C=j7cCast(sd);if(!C)continue;d=mkP('j7c',{sid,c:C});if(d){out.sid=sid;break}}
 if(!d){out.id=null;out.why='no j7c card';return out}d.who=Object.assign({},d.who||{},{w:['r',out.id],name:out.who});
 hide();Q.push({t:'Việc khó xử',h:d.t,opts:d.o,who:d.who,pid:'j7c',pp:d.pp,must:1});if(dlgDone)Q[0].__dlgk=1;
 showModal();out.dlg=typeof DLGS!=='undefined'&&!!DLGS.playing;await sl(3000);out.con=!!(kitRing.cur&&kitRing.cur.L.isConnected);return out};
const answered=p=>p.evaluate(()=>!Q.some(m=>m&&m.pid==='j7c'));
/* a GAME fault seen in the ring encounter (ticket K-RING-ENC, not this lib's verdict): (G1) after the say box the encounter's view is no longer the ring's
   (DF.F ≠ ring adapter, DF.encM = the card) and her choices are never drawn; (G2) a pick on the card's plaque (✓) is made and the card is STILL waiting
   (put back unseen with her person's acts in the ring, or replayed in another view) */
const GAME={G1:0,G2:0,lost:0,at:[]};
function gameVoid(r,mode){if(r.ans||!r.d1||!r.d1.Q.includes('j7c'))return '';
 if(!r.d1.same&&!r.d1.saying&&r.x&&r.x.encM==='j7c'&&!r.d1.pl.length)return 'G1';
 if(mode==='real'?r.taps.some(t=>t.startsWith('.kpk-gob')):(r.d1.N.pk>=2||r.d1.N.go>=1))return 'G2';/* her pick on the card's plaque was made (✓), the card is still waiting */return ''}
async function leg(b,vp,dlgDone,mode,lib,res=false){let r=null;for(let k=0;k<(res?1:5);k++){r=await leg1(b,vp,dlgDone,mode,lib,res);if(!r.setup&&k<1){info(`${r.tag}: forced state not reached in this page's lives — one more page`,r.set);continue}/* run 6: 1 leg in 15 missed it (24 lives, no non-residence ring with a rival) */if(!r.setup||r.ans||!dlgDone||lib===LIVE&&lib)break;/* LIVE's lib: one try, info only */
  /* the forced state LOST before an answer (the ring closed / detached by something else — a place event, the buổi clock) is a void try, not a verdict */
  if(!(r.d1.ring&&r.d1.con&&r.d1.Q.includes('j7c'))){GAME.lost++;info(`${r.tag}: forced state lost (void try ${k+1})`,r.d1);continue}
  const g=gameVoid(r,mode);if(!g)break;GAME[g]++;GAME.at.push(`${r.tag} ${g} @${r.set.place}`);info(`${r.tag}: GAME fault ${g} in this try (ticket K-RING-ENC; void try ${k+1})`,{taps:r.taps,d1:r.d1,x:r.x})}return r}
async function leg1(b,vp,dlgDone,mode,lib,res){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:1,hasTouch:true,isMobile:vp[0]<1100,reducedMotion:'reduce'});
 await serve(ctx);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await require('./lib/kopts').install(p);
 await p.goto(BASE,{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
 let set=null;for(let at=0;at<(res===false?24:8);at++){/* a place that is not a residence holds a rival less often: more lives */const bl=await bootLife(p,{});if(!bl.ok)continue;set=await p.evaluate(SETUP,[dlgDone,res]);if(set.id!=null)break}
 const tag=`${vp[0]}x${vp[1]} case ${dlgDone?'B':'A'} ${mode}${res?' @residence':''}`;
 if(!set||set.id==null){await ctx.close();return {tag,setup:false,set}}
 const d0=await p.evaluate(DUMP);let ans=false,n=0;const taps=[];
 if(mode==='real'){for(;n<16&&!ans;n++){const t=await p.evaluate(()=>{const top=sel=>{for(const e of document.querySelectorAll(sel)){if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed')continue;if(e.disabled||e.classList.contains('kfoc-off'))continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;/* the centre, else any point of a 5×3 grid inside it that is on top (a player taps where she sees it) */for(const [fx,fy] of [[.5,.5],[.3,.5],[.7,.5],[.5,.3],[.5,.7],[.15,.5],[.85,.5],[.3,.3],[.7,.3],[.3,.7],[.7,.7]]){const x=r.x+r.width*fx,y=r.y+r.height*fy,h=document.elementFromPoint(x,y);if(h&&(h===e||e.contains(h)))return {x,y,w:sel,t:e.textContent.trim().slice(0,18)}}}return null};
    return top('.kring-say')||top('.kfoc-next')/* RV-E2-94 N1: the person view's say box «Tiếp ▸» (jfocus) — with the K-RING fix her card plays in the focus view after the dialogue */||top('.kpk-gob')||top('.kpk-b')||top('#modal button')||top('body.kscn-on .kscn:not(.kring)')/* a dialogue scene (never the ring layer itself) */});
   if(!t){await sleep(700);continue}await p.mouse.click(t.x,t.y);taps.push(t.w+':'+t.t);if(process.env.T16B_DBG)console.log('   dbg tap',t.w,JSON.stringify(await p.evaluate(()=>({scn:kitScene.cur&&String(kitScene.cur.L.className).slice(0,40),txt:kitScene.cur&&kitScene.cur.L.innerText.slice(0,80),Q:Q.map(m=>m.pid||m.t),dl:typeof DLGS!=='undefined'&&DLGS.playing,d:Q[0]&&Q[0].dlg?1:0,k:Q[0]&&Q[0].__dlgk}))));await sleep(1200);ans=await answered(p)}}
 else{for(;n<40&&!ans;n++){await lib.first({p},()=>{const m=document.getElementById('modal');if(!m||m.hidden)return'';const b=[...m.querySelectorAll('button:not([disabled])')].find(x=>x.offsetParent!==null);if(b){b.click();return'x'}return''});await sleep(300);ans=await answered(p)}}
 const d1=await p.evaluate(DUMP);const x=await p.evaluate(()=>{const R=kitRing.cur;return R?{who:R.who&&R.who.p&&R.who.p.name,pk:!!R.pk,say:!!R.say,saying:R.saying,F:!!R.F,DFF:typeof DF==='object'&&!!DF.F,encM:typeof DF==='object'&&DF.encM&&(DF.encM.pid||DF.encM.t),kpk:document.querySelectorAll('.kpk').length,kpkOpen:document.body.classList.contains('kpk-open'),modalH:document.getElementById('modal').hidden,busy:R.busy,stage:(document.querySelector('.kring-say')||{}).innerText}:null}).catch(e=>String(e));try{await p.screenshot({path:`${OUT}/${tag.replace(/\W+/g,'-')}.png`})}catch(e){}
 await ctx.close();return {tag,setup:true,set:{place:set.place,who:set.who,sid:set.sid,dlg:set.dlg,con:set.con},ans,n,taps,d0,d1,x,errs:errs.slice(0,3)}}
(async()=>{const b=await chromium.launch();const FOLD=[755,1000],IPAD=[1180,820];
 /* CASE B (dialogue already played): the reviewer's picture */
 for(const vp of (process.env.T16B_ONLY==='Breal'?[FOLD]:[FOLD,IPAD])){if(process.env.T16B_ONLY==='Breal'){for(let z=0;z<3;z++){const r=await leg(b,vp,true,'real',null);ok(r.ans,'dbg real',{set:r.set,taps:r.taps,d1:r.d1,x:r.x})}continue}
  if(LIVE&&vp===FOLD){const r=await leg(b,vp,true,'bot',LIVE);if(!r.setup){ok(false,r.tag+' setup',r.set);}else info(`${r.tag}: the bot with LIVE's lib ${r.ans?'answers':'does NOT answer'} the card in ${r.n} rounds`,{d0:r.d0,d1:r.d1})}
  {const r=await leg(b,vp,true,'bot',LIB);if(!r.setup)ok(false,r.tag+' setup',r.set);else ok(r.ans,`${r.tag}: the bot with THIS lib (0b ✓ + 1r ring) answers her person's card played in the ring in ${r.n} rounds`,{set:r.set,d1:r.ans?r.d1.N:r.d1,x:r.ans?undefined:r.x,errs:r.errs})}
  {const r=await leg(b,vp,true,'real',null);if(!r.setup)ok(false,r.tag+' setup',r.set);else ok(r.ans,`${r.tag}: REAL taps (say box → plaque → ✓) answer the card`,{set:r.set,taps:r.taps,errs:r.errs})}}
 /* K-RING-ENC count: the same case B at a consort's residence (r<n>), real taps, info only (the harness legs above never use a residence) */
 for(const vp of [FOLD,IPAD])for(let z=0;z<2;z++){const r=await leg(b,vp,true,'real',null,true);if(r.setup)info(`${r.tag}: ${r.ans?'answered':'NOT answered (K-RING-ENC '+(gameVoid(r,'real')||'?')+')'} @${r.set.place}`,{taps:r.taps})}
 /* CASE A (her side-line dialogue plays now, while the ring holds her person) — GAME ticket K-RING-DLG-DETACH */
 {const r=await leg(b,FOLD,false,'real',null,null);
  if(!r.setup)ok(false,r.tag+' setup',r.set);
  else{const m=`${r.tag}: REAL taps answer the card after her dialogue scene (ring layer ${r.set.con?'attached':'DETACHED'} after the dialogue opened, dialogue ${r.set.dlg?'played':'none'})`;
   if(process.env.T16B_STRICT)ok(r.ans,m,{taps:r.taps,d1:r.d1});else info((r.ans?'':'GAME TICKET K-RING-DLG-DETACH: NOT — ')+m,{taps:r.taps,d1:r.d1})}}
 info('ring-encounter GAME faults over the case-B tries (ticket K-RING-ENC)',GAME);
 const f=res.filter(r=>!r[0]).length;console.log(f?`FAIL ${f}`:`ALL PASS (${res.length})`);await b.close();process.exit(f?1:0)
})().catch(e=>{console.error(e);process.exit(2)});
