/* STORY-SPINE-D real-tap look test (RV-D-11 items 1+2): Fold 755x1000 + iPad 1180x820, HOST mode (built root index.html), CDN stubbed.
   A new life (ORIGIN, default tt) is played by the sens bot until the first «Việc tháng» opens; then the chapter's enemy move is put on that
   month (a real live framer with a motive; FULL=1 also gives her a Thái y so the costly Nặng road shows) and the «Bị vu oan» card is shown.
   Checks: the card = ONE flat set nhẹ · vừa (· nặng) in the hand, real numbers on every face; the HUD «Việc tháng» chip names «kẻ thù ra tay»
   and its odds word = the card's Vừa (or none); a REAL tap on a tier card (PICK=nhẹ|vừa|nặng) resolves the hồi («minh oan: thành|hỏng»);
   then a real tap on the chip opens kitGoalDetail whose «Kế tiếp» names the move. Shots go to OUT (never git).
   usage: [FULL=1] [PICK=vừa] [DEVS=fold,ipadAir] node dev/test/story-spine-emtap.js <outdir>   (PICK=nặng sets FULL itself) */
const {chromium}=require('playwright');const D=require('./lib/device');const BL=require('./lib/botlook');const fs=require('fs');const path=require('path');
const OUT=process.argv[2]||'/tmp/ss-emtap';fs.mkdirSync(OUT,{recursive:true});const ORIGIN=process.env.ORIGIN||'tt';const PICK=process.env.PICK||'vừa';/* STORY-SPINE-G (RV-D-24): the Nặng road needs a Thái y — PICK=nặng implies FULL=1 (no Thái y → no Nặng dealt = a false FAIL) */const FULL=!!process.env.FULL||PICK==='nặng';
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/axn1W0AAAAASUVORK5CYII=','base64');
const BOT=fs.readFileSync(path.join(__dirname,'..','measure','inpage6.js'),'utf8');
(async()=>{const srv=await D.serveRoot();const b=await chromium.launch();const res={};let bad=0;
 for(const dev of (process.env.DEVS||'fold,ipadAir').split(',')){const ctx=await D.newDeviceContext(b,dev);await ctx.route(/workers\.dev\//,r=>{const u=r.request().url();if(/\.json(\?|$)/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'{"files":[]}'});return r.fulfill({status:200,contentType:'image/png',body:PNG})});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  let g=await D.openHost(p,srv.url);await p.waitForTimeout(3000);
  await g.evaluate(()=>{try{localStorage.clear()}catch(e){}});await p.reload();await p.waitForTimeout(3000);g=D.gameFrame?await D.gameFrame(p):g;
  await g.evaluate(()=>{const n=document.querySelector('#slots button[data-new="1"]');if(n)n.click()});await p.waitForTimeout(1500);const settled=await BL.settleNew(g,p);
  await g.evaluate(BL.KEEP+`window.__origO=${JSON.stringify(ORIGIN)};`+BOT);await g.evaluate(o=>{window.__origO=o;try{Q=[];start()}catch(e){}},ORIGIN);
  const shot=async n=>{await p.waitForTimeout(1000);await p.screenshot({path:path.join(OUT,`${dev}-${n}.png`)})};
  let found=null;if(process.env.QUICK){/* QUICK=1: the life starts settled (selection done) instead of the bot's first months */found=await g.evaluate(o=>{try{SLOT=3;document.getElementById('title').hidden=true;window.__forceOrigin=o;window.__nlInner=1;try{start()}finally{window.__nlInner=0}
   S.selx={done:1,tier:1,kept:true};S.selx2={v:1,done:1,days:0};['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});return 'quick'}catch(e){return null}},ORIGIN)}
  for(let i=0;i<4000&&!found;i++){found=await g.evaluate(()=>{try{if(typeof S==='undefined'||!S||!S.origin){const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Tiếp|Bỏ qua|Bắt đầu|Vào cung)/.test(x.textContent.trim()));if(B[0])B[0].click();return null}
   /* STORY-SPINE-E: stop only where a story month can really open (jss canOpen via window.__ssHome: not her home, Tú nữ / selection days, pre-selection intro) — a month seen at turn 0 in the Tú nữ days is played on */const ok=()=>{try{return !(window.__ssHome&&window.__ssHome())}catch(e){return true}};const m=Q[0];if(m&&m.pid==='ss1'&&ok())return 'ss1';window.__bot.step('sens',1);const n=Q[0];return n&&n.pid==='ss1'&&ok()?'ss1':null}catch(e){return null}});if(i%50===0)await p.waitForTimeout(50)}
  const r=res[dev]={found,settled};if(!found){bad++;continue}

  const skip=()=>g.evaluate(()=>{for(let k=0;k<8;k++){const B=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^(Bỏ qua|Tạ ơn|Chơi luôn ở đây|Đóng)$/.test(x.textContent.trim())&&!x.closest("#modal .dlg"));if(!B[0])break;B[0].click()}});
  for(let k=0;k<4;k++){await skip();await p.waitForTimeout(300)}
  /* offline box: the first-entry picture download notice / roulette / dawn covers never finish without the CDN (test artefact, as in story-spine-oldsave) */
  const uncover=()=>g.evaluate(()=>{['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});document.querySelectorAll('.kmov').forEach(e=>e.style.display='none')});await uncover();
  /* the enemy move on this month: a real live framer with a motive (the chapter foe), the same way ssOpen opens it */
  /* STORY-SPINE-E: the deal is the game's (emPick may find no framer past the j95 gate this draw; Nặng is dealt only with a better odds word than Vừa):
     re-deal up to 8 times until the month is an enemy month AND the picked tier is in the hand — a missing deal is logged (r.deals), never a tap failure */
  for(let dl=0;dl<8;dl++){Object.assign(r,await g.evaluate(full=>{const A=S.st.M;Q=Q.filter(m=>m.pid!=='ss1'&&m.pid!=='j67'&&m.pid!=='vuoan');A.ms=null;A.cur=null;A.due=0;A.ssEm=A.i;A.ssEmDone=0;
   const R=liveRivals(false);for(const x of R)if(!x.queen){x.ghen=90;try{if(typeof oanSet==='function')oanSet(x,S,90)}catch(e){}}/* every live rival has the motive: emPick takes the chapter foe or the first who passes the j95 gate */if(full){S.doctor=S.doctor||1;S.bac=Math.max(S.bac||0,999)}
   ssOpen(A);if(!(A.ms&&A.ms.em)){/* nobody passed the j95 «frame» gate this draw: the reason is logged, the run is not a tap failure */try{const x=R.find(y=>!y.queen);window.__emWhy=x&&typeof motiveOK==='function'?JSON.stringify(motiveOK(x,S,'frame')).slice(0,160):''}catch(e){}}const c=Q.find(m=>m.pid==='vuoan');if(c){Q=Q.filter(m=>m!==c);Q.unshift(c)}try{showModal();render()}catch(e){}
   let cw=null;try{cw={f14Home:(()=>{try{return typeof f14Home==='function'?!!f14Home():'-'}catch(e){return 'E'}})(),stage:(()=>{try{return typeof rankStage==='function'?rankStage(S):'-'}catch(e){return 'E'}})(),selx:JSON.stringify(S.selx||null).slice(0,80),out:!!S.out,turn:S.turn,due:A.due,done:!!A.done,nb:A.nb||null,ms:!!A.ms,msx:!!(A.ms&&A.ms.x),pend:!!(window.PEND&&PEND.vuoan||typeof PEND!=='undefined'&&PEND.vuoan),q:Q.map(m=>m.pid||'').slice(0,5)}}catch(e){cw=String(e).slice(0,80)}
   return{cw,why:window.__emWhy||'',em:!!(A.ms&&A.ms.em),card:!!c,opts:c?c.opts.map(o=>o.n+' | '+plain(String(o.j67||''))):[],vw:(()=>{const o=c&&c.opts.find(o=>o.tsw==='vừa');return o&&o.p!=null&&o.p<100?word(o.p):''})()}},FULL));r.deals=(r.deals||0)+1;if(r.em&&r.card&&r.opts.some(o=>new RegExp('· '+PICK+' \\|').test(o)))break}
  /* STORY-SPINE-E: the bot keeps the screen writers off (inpage6), so the top bar is redrawn once through the game's own renderHUD before any look (lib/botlook.js) */
  await uncover();r.hud1=await BL.hud(g);await p.waitForTimeout(800);await shot('1-vuoan');
  r.vis=await g.evaluate(()=>[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>30&&q.height>30&&/· vừa/.test(x.textContent)&&x.textContent.length<400}).map(x=>{const q=x.getBoundingClientRect();return x.tagName+'.'+String(x.className).slice(0,40)+' '+Math.round(q.x)+','+Math.round(q.y)+' '+Math.round(q.width)+'x'+Math.round(q.height)+' vis='+getComputedStyle(x).visibility+' op='+getComputedStyle(x).opacity}).slice(0,15));
  r.hud=await g.evaluate(()=>[...document.querySelectorAll('#hud-slots *')].filter(x=>/Việc tháng/.test(x.textContent)).map(x=>{const q=x.getBoundingClientRect();return x.tagName+'.'+x.className+' '+Math.round(q.width)+'x'+Math.round(q.height)}).slice(0,5));
  /* STATE first (game data: ssSlot = what the kit chip is given), then LOOK (the chip element shows exactly that slot, waited for and timed) */
  r.chipState=await g.evaluate(()=>{const d=ssSlot();return d?{v:d.v,odds:d.odds||''}:null});
  r.chip=r.chipState?`Việc tháng ${r.chipState.v}${r.chipState.odds?' · '+r.chipState.odds:''}`:'';
  {const t0=Date.now();let L=null;for(let k=0;k<30;k++){L=await g.evaluate(()=>{const e=document.querySelector('header.hud .khslot[data-khs="ss"]');const d=ssSlot();return{ok:!!(e&&d&&e.dataset.h===kitHudSlot(d,'ss')),t:e?e.textContent.replace(/\s+/g,' ').trim():''}});if(L.ok)break;await p.waitForTimeout(100)}r.chipLook=L;r.chipLookMs=Date.now()-t0}
  r.chipOk=!!r.chipState&&/ · kẻ thù ra tay · còn \d+ tuần$/.test(r.chipState.v)&&(r.vw?r.chipState.odds===r.vw:!r.chipState.odds)&&r.chipLook.ok;
  /* the hand: every tier card on screen */
  r.hand=await g.evaluate(()=>[...document.querySelectorAll('#modal *')].filter(x=>x.offsetParent&&x.children.length<=6&&/· (nhẹ|vừa|nặng)\b/.test(x.textContent)&&!/· (nhẹ|vừa|nặng)[^]*· (nhẹ|vừa|nặng)/.test(x.textContent)).map(x=>({tag:x.tagName,cls:x.className,t:x.textContent.replace(/\s+/g,' ').trim().slice(0,90)})).slice(0,12));
  r.ovf=await g.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);
  /* a REAL tap on the picked tier (dice her way for a proving road) */
  await g.evaluate(pk=>{if(pk!=='nhẹ'){window.__mr=Math.random;Math.random=()=>0}},PICK);
  const L0=await g.evaluate(()=>(S.st.f14.ss.log||[]).length);
  /* the tier card she sees (the Bàn bài hand in host mode, the kit option in direct mode): the smallest VISIBLE clickable that holds «· <tier>» */
  r.target=await g.evaluate(pk=>{document.querySelectorAll('[data-emt]').forEach(x=>x.removeAttribute('data-emt'));const re=new RegExp('· '+pk+'(\\s|$)');
   const C=[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();return q.width>20&&q.height>20&&getComputedStyle(x).visibility!=='hidden'&&!x.closest('#panel')&&x.textContent.length<300&&re.test(x.textContent.replace(/\s+/g,' '))&&document.elementFromPoint(q.x+q.width/2,q.y+q.height/2)&&x.contains(document.elementFromPoint(q.x+q.width/2,q.y+q.height/2))});
   C.sort((a,b)=>{const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();return A.width*A.height-B.width*B.height});const e=C[0];if(!e)return'';e.setAttribute('data-emt','1');return e.tagName+'.'+e.className},PICK);
  const loc=g.locator('[data-emt="1"]').first();
  try{await loc.click({timeout:5000});await p.waitForTimeout(600);r.tap1=1;await shot('2-picked');
   /* a hand card may need its play button (Bàn bài: select, then «Chọn»/«Làm»): a real tap on it when shown */
   const done0=await g.evaluate(L0=>(S.st.f14.ss.log||[]).slice(L0).some(x=>x.o==='done'),L0);
   if(!done0){/* the Bàn bài hand: the first tap lifts the card and opens its detail; a second tap on the lifted card plays it */try{await loc.click({timeout:3000});r.tap2=1}catch(e){r.tap2err=e.message.slice(0,80)}await p.waitForTimeout(500);
    const done1=await g.evaluate(L0=>(S.st.f14.ss.log||[]).slice(L0).some(x=>x.o==='done'),L0);if(!done1){const ok=g.locator('#modal').getByText('✓').first();try{await ok.click({timeout:3000});r.tap3=1}catch(e){r.tap3err=e.message.slice(0,80)}}}}catch(e){r.taperr=e.message.slice(0,120)}
  await g.evaluate(()=>{if(window.__mr){Math.random=window.__mr;window.__mr=null}});await p.waitForTimeout(800);
  const L=await g.evaluate(L0=>(S.st.f14.ss.log||[]).slice(L0),L0);const last=L.filter(x=>x.o==='done').pop();r.res=last?last.ti:'(none)';
  r.resOk=!!last&&(PICK==='nhẹ'?last.ti==='minh oan: hỏng':last.ti==='minh oan: thành');
  await shot('3-result');for(let k=0;k<10;k++){/* the cards left (the month's talk «Nhận việc», result notes): real taps on their first option, as she would */const any=await g.evaluate(()=>{document.querySelectorAll('[data-emq]').forEach(x=>x.removeAttribute('data-emq'));const B=[...document.querySelectorAll('#modal button.opt,#modal button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>20&&q.height>20&&getComputedStyle(x).visibility!=='hidden'});if(!B.length||!Q.length)return false;B[0].setAttribute('data-emq','1');return true});
   if(!any)break;try{await g.locator('[data-emq="1"]').first().click({timeout:3000})}catch(e){}await p.waitForTimeout(500)}
  await skip();await uncover();r.qLeft=await g.evaluate(()=>Q.map(m=>m.t));await g.evaluate(()=>{try{render()}catch(e){}});await p.waitForTimeout(600);r.hud=await g.evaluate(()=>[...document.querySelectorAll('[id*=hud] *,header *')].filter(x=>/Việc tháng/.test(x.textContent)&&x.children.length<4).map(x=>x.textContent.replace(/\s+/g,' ').trim()).slice(0,5));
  /* the chip after: real tap → kitGoalDetail */
  r.hud2=await BL.hud(g);
  r.chip2=await g.evaluate(()=>window.__ssChip?window.__ssChip():'');
  /* the month after the Minh oan: STATE = «đã xong, chờ tháng sau» (or a new month opened by the game), LOOK = the chip shows that state */
  r.chip2State=await g.evaluate(()=>{const d=ssSlot();return d?d.v:null});{let L=null;for(let k=0;k<30;k++){L=await g.evaluate(()=>{const e=document.querySelector('header.hud .khslot[data-khs="ss"]');const d=ssSlot();return{ok:d?!!(e&&e.dataset.h===kitHudSlot(d,'ss')):!e,t:e?e.textContent.replace(/\s+/g,' ').trim():''}});if(L.ok)break;await p.waitForTimeout(100)}r.chip2Look=L}
  r.chip2Ok=r.chip2Look.ok&&!/kẻ thù ra tay/.test(r.chip2State||'');
  r.dbg=await g.evaluate(()=>({keys:typeof KIT_HUD_SLOTS==='object'?Object.keys(KIT_HUD_SLOTS):null,ss:(()=>{try{const d=ssSlot();return d&&[d.l,d.v]}catch(e){return String(e)}})(),mood:!!document.getElementById('hud-mood'),slots:(document.getElementById('hud-slots')||{}).outerHTML&&document.getElementById('hud-slots').outerHTML.slice(0,300),kst:[...document.querySelectorAll('.kst-chip,.khslot')].map(x=>x.textContent.trim().slice(0,40))}));
  r.slot=await g.evaluate(()=>{try{kitHudSlotMount()}catch(e){}const e=document.querySelector('.khslot[data-khs="ss"]');if(!e)return null;const q=e.getBoundingClientRect();return{t:e.textContent.replace(/\s+/g,' ').trim(),x:Math.round(q.x),y:Math.round(q.y),w:Math.round(q.width),h:Math.round(q.height),row:e.parentElement.id,disp:getComputedStyle(e.parentElement).display}});
  const ch=g.locator('.khslot[data-khs="ss"]').first();try{await ch.click({timeout:4000});await p.waitForTimeout(700);r.chipTap=1;await shot('4-chip-detail');r.detail=await g.evaluate(()=>{const d=[...document.querySelectorAll('.kpanel,.kpop,#modal,.kgoal')].filter(x=>x.offsetParent).map(x=>x.textContent.replace(/\s+/g,' ').trim()).join(' | ');return d.slice(0,300)})}catch(e){r.chipErr=e.message.slice(0,100)}
  r.errs=errs;r.ok=r.em&&r.card&&r.opts.length<=3&&r.chipOk&&r.chip2Ok&&r.resOk&&!r.ovf&&!errs.length;if(!r.ok)bad++;await ctx.close()}
 await b.close();srv.close();fs.writeFileSync(path.join(OUT,`res-${PICK}${FULL?"-full":""}.json`),JSON.stringify(res,null,1));for(const d in res)console.log(d,JSON.stringify(res[d]).slice(0,2500));console.log(`STORY-SPINE EMTAP ${bad?'FAIL':'PASS'} pick=${PICK} full=${FULL?1:0}`);process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
