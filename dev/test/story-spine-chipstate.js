/* STORY-SPINE-E: the HUD «Việc tháng» chip, STATE first then look (MAIN 219 LOOK 01/12 07:55Z (b): "D checks the state, not only the look").
   Fold 755x1000 + iPad 1180x820, HOST mode (built root index.html), CDN stubbed. A new life is played by the sens bot until the first «Việc tháng»;
   then every chip state of every month kind is put on the live game through the game's own functions and the HUD is refreshed through the game's
   own kept renderHUD (renderHUD → mbHud → kitHudSlotMount; lib/botlook.js — the bot's no-op writers were the cause of the
   MAIN 219 / RV-D-15 Fold reading — the top bar was never redrawn after the bot, so the chip kept old words while the state was the enemy month):
     open   = a story month open, no enemy          → value «<việc> · còn N tuần» (+ odds word = ssChip odds), no «kẻ thù ra tay»
     enemy  = the chapter's enemy month (ssOpen + emPick, a real framer) → value «<việc> · kẻ thù ra tay · còn N tuần», odds = the Minh oan Vừa or none
     done   = the enemy month resolved by the game (ssEmDone → res67)    → «đã xong, chờ tháng sau»
     missed = an open month that runs out (ssMiss)                       → «đã xong, chờ tháng sau»
     none   = no story month (life's spine finished)                      → no chip at all
   For each: STATE = ssChip()/ssSlot() (game data) must match the kind; LOOK = the chip element's text must equal the state's slot (waited up to 3 s,
   the time it took is printed). Shots to OUT (never git).
   usage: [DEVS=fold,ipadAir] node dev/test/story-spine-chipstate.js <outdir> */
const {chromium}=require('playwright');const D=require('./lib/device');const BL=require('./lib/botlook');const fs=require('fs');const path=require('path');
const OUT=process.argv[2]||'/tmp/ss-chipstate';fs.mkdirSync(OUT,{recursive:true});const ORIGIN=process.env.ORIGIN||'tt';
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/axn1W0AAAAASUVORK5CYII=','base64');
const BOT=fs.readFileSync(path.join(__dirname,'..','measure','inpage6.js'),'utf8');
(async()=>{const srv=await D.serveRoot();const b=await chromium.launch();const res={};let bad=0;
 for(const dev of (process.env.DEVS||'fold,ipadAir').split(',')){const ctx=await D.newDeviceContext(b,dev);await ctx.route(/workers\.dev\//,r=>{const u=r.request().url();if(/\.json(\?|$)/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'{"files":[]}'});return r.fulfill({status:200,contentType:'image/png',body:PNG})});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  let g=await D.openHost(p,srv.url);await p.waitForTimeout(3000);
  await g.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(3000);g=D.gameFrame?await D.gameFrame(p):g;
  await g.evaluate(()=>{const n=document.querySelector('#slots button[data-new="1"]');if(n)n.click()});await p.waitForTimeout(1500);const settled=await BL.settleNew(g,p);
  await g.evaluate(BL.KEEP+`window.__origO=${JSON.stringify(ORIGIN)};`+BOT);await g.evaluate(o=>{window.__origO=o;try{Q=[];start()}catch(e){}},ORIGIN);
  let found=null;for(let i=0;i<4000&&!found;i++){found=await g.evaluate(()=>{try{if(typeof S==='undefined'||!S||!S.origin){const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Tiếp|Bỏ qua|Bắt đầu|Vào cung)/.test(x.textContent.trim()));if(B[0])B[0].click();return null}
   /* STORY-SPINE-E: stop only where a story month can really open (jss canOpen via window.__ssHome: not her home, Tú nữ / selection days, pre-selection intro) — a month seen at turn 0 in the Tú nữ days is played on */const ok=()=>{try{return !(window.__ssHome&&window.__ssHome())}catch(e){return true}};const m=Q[0];if(m&&m.pid==='ss1'&&ok())return 'ss1';window.__bot.step('sens',1);const n=Q[0];return n&&n.pid==='ss1'&&ok()?'ss1':null}catch(e){return null}});if(i%50===0)await p.waitForTimeout(50)}
  const R=res[dev]={found,settled,st:{}};if(!found){bad++;continue}

  /* the HUD on screen: the event covers off (the chip lives in the fixed top bar), offline covers removed (test artefact, as in story-spine-emtap) */
  const clear=()=>g.evaluate(()=>{Q=Q.filter(m=>m.pid!=='ss1'&&m.pid!=='j67'&&m.pid!=='vuoan');['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
   document.querySelectorAll('.kmov').forEach(e=>e.style.display='none');try{showModal();render()}catch(e){}});
  /* the life's first-entry notes («Ta … Tạ ơn», «Bỏ qua») are tapped away as she would, so the fixed top bar is the live one */
  for(let k=0;k<12;k++){const n=await g.evaluate(()=>{const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Bỏ qua|Tạ ơn|Chơi luôn ở đây|Đóng|Tiếp)$/.test(x.textContent.trim()));if(B[0]){B[0].click();return 1}return 0});if(!n)break;await p.waitForTimeout(400)}
  await clear();
  const KINDS=['open','enemy','done','missed','none'];
  for(const kind of KINDS){
   const st=await g.evaluate(kind=>{const A=S.st.M;const r={kind};try{
     if(kind==='open'||kind==='enemy'||kind==='missed'){if(A.done)return{kind,err:'spine already done'};A.ms=null;A.cur=null;A.due=0;A.ssEmDone=0;A.ssEm=kind==='enemy'?A.i:null;
      if(kind==='enemy')for(const x of liveRivals(false))if(!x.queen){x.ghen=90;try{if(typeof oanSet==='function')oanSet(x,S,90)}catch(e){}}
      Q=Q.filter(m=>m.pid!=='ss1'&&m.pid!=='j67'&&m.pid!=='vuoan');r.opened=ssOpen(A);if(kind==='missed'&&r.opened)ssMiss(A)}
     else if(kind==='done'){/* the enemy month of the step before, resolved the game's way (a proving road won) */r.wasEm=!!(A.ms&&A.ms.em);ssEmDone(true)}
     else if(kind==='none'){r.keep={done:A.done};A.done=1}
     Q=Q.filter(m=>m.pid!=='ss1'&&m.pid!=='j67'&&m.pid!=='vuoan');try{showModal()}catch(e){}/* the top bar redrawn through the game's own kept renderHUD (the bot keeps the writers off: lib/botlook.js) */try{window.__botKeep.renderHUD()}catch(e){r.err='renderHUD: '+String(e).slice(0,120)}
    }catch(e){r.err=String(e).slice(0,160)}
    try{r.why={home:typeof home==='function'?!!home():null,out:!!S.out,turn:S.turn,due:A.due,done:!!A.done,cur:A.cur||null,nb:A.nb||null,ms:!!A.ms,q:Q.map(m=>m.pid||m.t).slice(0,6),srv:typeof srvNow==='function'?!!srvNow():null,tab:typeof tab!=='undefined'?tab:null}}catch(e){}
    const c=ssChip();const d=ssSlot();r.chip=c?{t:c.t,left:c.left,em:!!c.em,odds:c.odds}:null;r.slot=d?{v:d.v,odds:d.odds||''}:null;r.emO=(A.ms&&A.ms.emO!=null)?A.ms.emO:null;
    const O=(()=>{try{return d&&d.odds}catch(e){return''}})();
    /* STATE checks per kind (game data, not the look) */
    const v=d&&d.v||'';
    r.stateOk=kind==='open'?!!(r.opened&&c&&!c.em&&/ · còn \d+ tuần$/.test(v)&&!/kẻ thù/.test(v))
     :kind==='enemy'?!!(r.opened&&c&&c.em&&/ · kẻ thù ra tay · còn \d+ tuần$/.test(v)&&(r.emO!=null&&r.emO<100?O===word(r.emO):!O))
     :kind==='done'?!!(r.wasEm&&c&&!c.left&&v==='đã xong, chờ tháng sau')
     :kind==='missed'?!!(r.opened&&c&&!c.left&&v==='đã xong, chờ tháng sau')
     :kind==='none'?!c&&!d:false;
    return r},kind);
   /* LOOK: the chip element must show exactly the state's slot (the kit's own markup of it), waited for, the wait printed */
   const t0=Date.now();let look=null;for(let k=0;k<30;k++){look=await g.evaluate(()=>{const e=document.querySelector('header.hud .khslot[data-khs="ss"]');const d=ssSlot();
     const want=d?kitHudSlot(d,'ss'):'';const nSs=document.querySelectorAll('.khslot[data-khs="ss"]').length;if(!e)return{has:0,want:!!want,ok:!want,nSs};const q=e.getBoundingClientRect();const hd=document.querySelector('header.hud').getBoundingClientRect();const sp=document.querySelector('header.hud .khslot[data-khs="sp"]');const s=sp&&sp.getBoundingClientRect();
     return{has:1,nSs,par:e.parentElement.id+'/'+(e.parentElement.parentElement||{}).tagName,ok:!!want&&e.dataset.h===want,t:e.textContent.replace(/\s+/g,' ').trim(),row:e.parentElement.id,x:Math.round(q.x),y:Math.round(q.y),w:Math.round(q.width),r:Math.round(q.right),hdR:Math.round(hd.right),sp:s?{x:Math.round(s.x),y:Math.round(s.y),w:Math.round(s.width)}:null}});if(look.ok)break;await p.waitForTimeout(100)}
   st.look=look;st.lookMs=Date.now()-t0;
   /* Fold layout numbers for the kit keeper (K-HUD-SLOT2 at 755): the header frame, the mood row, the slot widths the kit measured from the samples */
   st.m=await g.evaluate(()=>{const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return[Math.round(q.x),Math.round(q.y),Math.round(q.width),Math.round(q.height)]};const hd=document.querySelector('header.hud');const cs=getComputedStyle(document.documentElement);
    const mood=document.getElementById('hud-mood');const kids=mood?[...mood.children].map(e=>(e.className||e.tagName).toString().split(' ')[0]+':'+Math.round(e.getBoundingClientRect().width)):[];
    return{hd:R(hd),hdOvf:hd?getComputedStyle(hd).overflow:'',mood:R(mood),moodKids:kids,line:R(document.getElementById('hud-slots')),ss:R(document.querySelector('.khslot[data-khs="ss"]')),sp:R(document.querySelector('.khslot[data-khs="sp"]')),wSs:cs.getPropertyValue('--khslot-w-ss').trim(),wSp:cs.getPropertyValue('--khslot-w').trim(),barMin:(window.KIT_HUD_SLOT||{}).barMin,
     samples:(()=>{try{return ssSamples().map(x=>x[1]+(x[2]?' '+x[2]:''))}catch(e){return null}})()}});st.ok=st.stateOk&&look.ok&&!st.err;R.st[kind]=st;if(!st.ok)bad++;
   await p.waitForTimeout(300);await p.screenshot({path:path.join(OUT,`${dev}-${kind}.png`)});
   if(kind==='none'){await g.evaluate(k=>{S.st.M.done=k.done},st.keep||{done:0})}}
  R.ovf=await g.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);R.errs=errs;if(R.ovf||errs.length)bad++;await ctx.close()}
 await b.close();srv.close();fs.writeFileSync(path.join(OUT,'res-chipstate.json'),JSON.stringify(res,null,1));
 for(const d in res){console.log(d,"found",res[d].found,"settled",res[d].settled,'ovf',res[d].ovf,'errs',JSON.stringify(res[d].errs||[]));for(const k in res[d].st){const s=res[d].st[k];console.log(` ${d} ${k.padEnd(6)} state=${s.stateOk?'ok':'BAD'} look=${s.look&&s.look.ok?'ok':'BAD'} (${s.lookMs} ms) v=«${s.slot?s.slot.v:'—'}» odds=«${s.slot?s.slot.odds:''}» dom=«${s.look&&s.look.t||'—'}» row=${s.look&&s.look.row||'-'} n=${s.look&&s.look.nSs}${s.err?' err='+s.err:''}${s.stateOk&&s.look&&s.look.ok?'':' why='+JSON.stringify(s.why)}`)}}
 console.log(`STORY-SPINE CHIPSTATE ${bad?'FAIL':'PASS'}`);process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
