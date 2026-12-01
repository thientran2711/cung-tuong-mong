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
const KIT_ODDS_W=['Mong manh','Hiểm','Khó lường','Tùy duyên','Có cơ','Vững','Rất vững'];/* law 7: the 7 equal bands (j0 KIT_ODDS) */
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
   /* STORY-SPINE-F: notes that came with the state («Ta … Tạ ơn») are tapped away as she would, so the shot and the tap see her open screen */
   for(let k=0;k<8;k++){const n=await g.evaluate(()=>{/* a fixed frame's button has no offsetParent: visible = has a box */const B=[...document.querySelectorAll('button')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden'&&/^(Bỏ qua|Tạ ơn|Chơi luôn ở đây|Đóng|Tiếp)$/.test(x.textContent.trim()));if(B[0]){B[0].click();return 1}return 0});if(!n)break;await p.waitForTimeout(600)}
   for(let k=0;k<4;k++){const L=g.locator('text=/^\\s*(Tạ ơn|Bỏ qua)\\s*$/').filter({visible:true});if(!(await L.count()))break;await L.first().click({timeout:3000}).catch(()=>{});await p.waitForTimeout(700)}
   await clear();await g.evaluate(()=>{try{window.__botKeep.renderHUD()}catch(e){}});
   await p.waitForTimeout(300);await p.screenshot({path:path.join(OUT,`${dev}-${kind}.png`)});
   /* STORY-SPINE-F (Foreman D LOOK order): PLACE = the chip in the mood row, LEFT of «Sắc phong», inside the top-bar frame (both devices);
      TAP = the detail the tap opens names the FULL matter («<việc>», with «kẻ thù ra tay» in an enemy month) and the odds as one of the 7 words (KIT_ODDS) when the state has odds */
   if(st.look&&st.look.has){st.place=await g.evaluate(()=>{const e=document.querySelector('header.hud .khslot[data-khs="ss"]'),sp=document.querySelector('header.hud .khslot[data-khs="sp"]'),hd=document.querySelector('header.hud');
     const q=e.getBoundingClientRect(),s=sp?sp.getBoundingClientRect():null,h=hd.getBoundingClientRect();const tr=[...e.classList].find(c=>/^kh?t\d|tier/.test(c))||e.getAttribute('data-t')||'';
     return{row:e.parentElement.id,leftOfSp:!!s&&e.parentElement===sp.parentElement&&q.right<=s.left+1&&Math.abs(q.top-s.top)<6,inFrame:q.left>=h.left-0.5&&q.right<=h.right+0.5&&q.bottom<=h.bottom+0.5,w:Math.round(q.width),gap:s?Math.round(s.left-q.right):null,tier:tr,text:e.textContent.replace(/\s+/g,' ').trim()}});
    st.placeOk=st.place.row==='hud-mood'&&st.place.leftOfSp&&st.place.inFrame;if(!st.placeOk){st.ok=false;bad++}
    const want=await g.evaluate(()=>{const c=ssChip(),d=ssSlot();return{full:c?c.t.replace(/^Việc tháng: /,''):'',em:!!(c&&c.em),odds:(d&&d.odds)||'',next:c&&c.next||'',title:(document.querySelector('header.hud .khslot[data-khs="ss"]')||{}).title||''}});
    await g.evaluate(()=>{Q=[];showModal();try{render()}catch(e){}});await clear();await g.evaluate(()=>{try{window.__botKeep.renderHUD()}catch(e){}});await p.waitForTimeout(500);st.hit=await g.evaluate(()=>{const e=document.querySelector('header.hud .khslot[data-khs="ss"]');const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);const P=x=>{const o=[];for(let n=x;n&&o.length<6;n=n.parentElement)o.push((n.id?'#'+n.id:n.tagName.toLowerCase())+(n.className&&typeof n.className==='string'?'.'+n.className.split(' ').slice(0,2).join('.'):''));return o.join('<')};const gm=document.getElementById('game');const cs=x=>{const s=getComputedStyle(x);return s.position+' z'+s.zIndex+' pe'+s.pointerEvents};const hd=document.querySelector('header.hud');
 return{cm:(()=>{try{const M=chapModel();return M?M.mode+':'+JSON.stringify(M.risks).slice(0,200):'null'}catch(x){return 'err'}})(),lockWhy:(()=>{try{const o=[];for(const s of KTB.roots)for(const e of document.querySelectorAll(s)){if(e.hidden||!e.getClientRects().length)continue;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')continue;o.push(s+'#'+e.id+'.'+String(e.className).slice(0,40)+' «'+e.textContent.replace(/\s+/g,' ').trim().slice(0,80)+'» btn:'+[...e.querySelectorAll('button,[role=button]')].map(b=>b.tagName+':'+b.textContent.trim().slice(0,12)).slice(0,4).join('|'))}return o.join(' ;; ')}catch(x){return 'err '+x}})(),onChip:!!h&&e.contains(h),hit:h?P(h):null,game:gm?cs(gm)+' '+gm.className:'',hud:cs(hd),hudPar:P(hd.parentElement||hd),body:document.body.className,html:document.documentElement.className}});
   if(!st.hit.onChip){st.tapBlocked=true}
   await g.evaluate(()=>document.querySelector('header.hud .khslot[data-khs="ss"]').click());await p.waitForTimeout(700);
    const tap=await g.evaluate(()=>{const M=document.getElementById('modal');const open=M&&!M.hidden;return{open,text:open?M.innerText.replace(/\s+/g,' ').trim():'',odds:open?[...M.querySelectorAll('*')].map(x=>x.childNodes.length===1&&x.firstChild.nodeType===3?x.textContent.trim():'').filter(s=>KIT_ODDS.includes(s)):[]}});
    await p.screenshot({path:path.join(OUT,`${dev}-${kind}-tap.png`)});
    /* the «Việc tháng» row of the detail (lower in the panel: «Kéo xuống») scrolled into view for the LOOK */
    if(kind==='open'||kind==='enemy'){st.rowY=await g.evaluate(()=>{const M=document.getElementById('modal');const e=[...M.querySelectorAll('*')].find(x=>x.childNodes.length===1&&x.firstChild.nodeType===3&&x.textContent.trim().toLowerCase()==='việc tháng');if(!e)return null;e.scrollIntoView({block:'center'});return Math.round(e.getBoundingClientRect().y)}).catch(()=>null);await p.waitForTimeout(300);await p.screenshot({path:path.join(OUT,`${dev}-${kind}-tap-row.png`)})}
    const T=tap.text;st.tap={open:tap.open,len:T.length,full:want.full,hasFull:!!want.full&&want.full!=='chờ tháng sau'?T.includes(want.full):(!want.next||T.includes(want.next.replace(/<[^>]+>/g,''))),
     em:want.em,hasEm:!want.em||/kẻ thù ra tay/i.test(T),odds:want.odds,hasOdds:!want.odds||T.includes(want.odds),oddsIs7:!want.odds||KIT_ODDS_W.includes(want.odds),title:want.title,titleFull:!!want.title&&(!want.full||want.full==='chờ tháng sau'||want.title.includes(want.full))&&(!want.odds||want.title.includes(want.odds)),head:T.slice(0,240)};
    st.tapOk=!st.tapBlocked&&st.tap.open&&st.tap.hasFull&&st.tap.hasEm&&st.tap.hasOdds&&st.tap.oddsIs7&&st.tap.titleFull;if(!st.tapOk){st.ok=false;bad++}
    await g.evaluate(()=>{Q=[];showModal()});await p.waitForTimeout(200)}
   if(kind==='none'){await g.evaluate(k=>{S.st.M.done=k.done},st.keep||{done:0})}}
  R.ovf=await g.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);R.errs=errs;if(R.ovf||errs.length)bad++;await ctx.close()}
 await b.close();srv.close();fs.writeFileSync(path.join(OUT,'res-chipstate.json'),JSON.stringify(res,null,1));
 for(const d in res){console.log(d,"found",res[d].found,"settled",res[d].settled,'ovf',res[d].ovf,'errs',JSON.stringify(res[d].errs||[]));for(const k in res[d].st){const s=res[d].st[k];console.log(` ${d} ${k.padEnd(6)} state=${s.stateOk?'ok':'BAD'} look=${s.look&&s.look.ok?'ok':'BAD'} (${s.lookMs} ms) v=«${s.slot?s.slot.v:'—'}» odds=«${s.slot?s.slot.odds:''}» dom=«${s.look&&s.look.t||'—'}» row=${s.look&&s.look.row||'-'} n=${s.look&&s.look.nSs}${s.err?' err='+s.err:''}${s.stateOk&&s.look&&s.look.ok?'':' why='+JSON.stringify(s.why)}`)}}
 for(const d in res)for(const k in res[d].st){const s=res[d].st[k];if(s.place)console.log(` ${d} ${k.padEnd(6)} PLACE=${s.placeOk?'ok':'BAD'} row=${s.place.row} leftOfSp=${s.place.leftOfSp} inFrame=${s.place.inFrame} w=${s.place.w} gap=${s.place.gap} «${s.place.text}» | TAP=${s.tapOk?'ok':'BAD'} hit=${JSON.stringify(s.hit)} open=${s.tap.open} full=${s.tap.hasFull} em=${s.tap.hasEm} odds=«${s.tap.odds}» inTap=${s.tap.hasOdds} 7band=${s.tap.oddsIs7} titleFull=${s.tap.titleFull} title=«${s.tap.title}» head=«${s.tap.head.slice(0,160)}»`)}
 console.log(`STORY-SPINE CHIPSTATE ${bad?'FAIL':'PASS'}`);process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
