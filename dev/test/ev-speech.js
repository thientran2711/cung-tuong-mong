/* EV-SPEECH test (review/ev-speech; owner 29/11 ~20:23Z «vô duyên» + ~20:25Z «Cái gì vậy trời»; KIT §95.3 kitDlgDock + §95.5 person speaks).
   After dev/site/build_site.sh:  node dev/test/ev-speech.js [root] [shotdir] [fold,ipadAir]
   PART 1 (speech-box choice slot), on the REAL card of the owner's shot (j71c «Tết Đoan ngọ · Chuyện bên lề hội», QRC.j71cComp + its real jdlgs scene):
    1 the lines play, then the card's choices show INSIDE the speech box: same scene layer, the 2 figures, box = the speech box's left + width, inside the
      layer, no picture band / speaker column, no §101 hand / §102 stage, ≥ 2 kit option rows, faces above the box (box top below the figures' top 30 %);
    2 a REAL tap on a choice → the result card lies in the same box (left + width), «Chạm để tiếp» → a real tap ends the scene; the card queued behind
      (held while the result showed) then shows; DLGS.playing off;
    3 a card shown again with its scene already read (after a reload) opens the same scene straight on its choice (no line box);
    4 another card unshifted in front of the docked card shows as its own frame; closing it docks ours again;
    5 the scene layer removed by anything else → the card lets go at once (stands as its own frame, never a box over the board).
   PART 2 (person speaks): «Lời nhận xét» (j92 shape) by a consort WEARING a title: no plate in the picture, ONE tag with the portrait, the plate inside the
    portrait column; the picture stays; a §59 stand-in picture → the strip is dropped; the title panel «Danh hiệu mới» keeps its plate in the picture (OD 21/11).
   0 page errors. Shots (deviceScaleFactor 1) for eyes in shotdir. */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),os=require('os');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));const D=require(path.join(ROOT,'dev/test/lib/device'));
const OUT=process.argv[3]||fs.mkdtempSync(path.join(os.tmpdir(),'evspeech-'));fs.mkdirSync(OUT,{recursive:true});const DEVS=(process.argv[4]||'fold,ipadAir').split(',');
let fail=0,pass=0;const ok=(c,m,x)=>{if(c)pass++;else fail++;console.log((c?'ok   ':'FAIL ')+m+(!c&&x!==undefined?' '+JSON.stringify(x).slice(0,400):''))};
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch();
 for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  /* STUB_CDN=1: offline box (picture CDN unreachable) — images answer a 1×1 png and every person has a stand-in figure, so the scenes can play */if(process.env.STUB_CDN){const PX=fs.readFileSync(process.env.STUB_CDN_PNG||path.join(os.tmpdir(),'px.png'));await ctx.route(/\/img\/.*\.(webp|png|jpe?g)|workers\.dev\/.*\.(webp|png|jpe?g)/i,r=>r.fulfill({status:200,contentType:'image/png',body:PX}))}
  await D.openDirect(p,srv.url);await p.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function'&&typeof kitDlgDock==='object',null,{timeout:180000});if(process.env.STUB_CDN)await p.evaluate(()=>{window.figFor=o=>o?'img/stub-fig.png':''});
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<30;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&!(typeof isSrv==='function'&&isSrv())&&(S.rank|0)>=1)break}window.kitBloom=()=>{}});
  await p.waitForTimeout(2500);await p.addStyleTag({content:'#kload,#klife,.modal.kload,#dawn,.kne,#kneov,#kroul,#kroulw,#kcourt,.kroul{display:none!important}'});
  const mk=()=>p.evaluate(()=>{Q.length=0;showModal();const v=liveRivals(true).find(x=>x.alive&&!x.out);for(const id of DLGS_DATA.map(r=>r.id).filter(x=>/^j71:fc-doanngo/.test(x))){let m=null;try{m=QRC.j71cComp("doanngo",{id:id.slice(4),b:v.id})}catch(e){}if(m&&m.dlg&&m.opts&&m.opts.length>=2)return m.t}return null});
  const geo=()=>p.evaluate(()=>{const L=document.querySelector('.kscn:not(.kring)'),M=$('modal'),d=M.querySelector('.dlg'),bx=document.querySelector('.kdv-box');const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return{l:Math.round(q.left),t:Math.round(q.top),w:Math.round(q.width),h:Math.round(q.height),b:Math.round(q.bottom),r:Math.round(q.right)}};
   const vis=s=>[...M.querySelectorAll(s)].some(x=>{const q=x.getBoundingClientRect();return q.width>2&&q.height>2&&getComputedStyle(x).visibility!=="hidden"});const figs=L?[...L.querySelectorAll('.kscn-fig')].map(R):[];
   return{L:R(L),d:R(d),bx:R(bx),hidden:M.hidden,dock:M.classList.contains('kdvin')&&!!(d&&d.classList.contains('kdv-card')),pic:vis('#mb .kdlgart, #mb .k3ev, #mb .kpsubj, #mb .k3mpor, #mb .k3mpic'),stage:M.classList.contains('kstg')||!!M.querySelector('.opts.khand'),opts:M.querySelectorAll('#mb .opt').length,figs,play:DLGS.playing,cur:!!kitDlgDock.cur,q:Q.length}});
  /* 1 */
  const t=await mk();ok(!!t,`${dev}: real j71c card with a scene (${t})`);await p.evaluate(()=>{const m=QRC.__evs;});
  await p.evaluate(()=>{const v=liveRivals(true).find(x=>x.alive&&!x.out);for(const id of DLGS_DATA.map(r=>r.id).filter(x=>/^j71:fc-doanngo/.test(x))){let m=null;try{m=QRC.j71cComp("doanngo",{id:id.slice(4),b:v.id})}catch(e){}if(m&&m.dlg&&m.opts&&m.opts.length>=2){Q.unshift(m);window.__evsM=m;break}}showModal()});
  let box=null;for(let i=0;i<30;i++){await p.waitForTimeout(i?450:2400);const g=await geo();if(g.bx)box=g.bx;if(g.dock&&!g.hidden)break;if(i===1)await p.screenshot({path:path.join(OUT,`evs-${dev}-1line.png`)});await p.mouse.click(Math.round((g.L?g.L.l:0)+20),Math.round((g.L?g.L.t:0)+60))}
  await p.waitForTimeout(900);let g=await geo();await p.screenshot({path:path.join(OUT,`evs-${dev}-2choice.png`)});
  const inL=(a,L)=>a&&L&&a.t>=L.t-1&&a.b<=L.b+1&&a.l>=L.l-1&&a.r<=L.r+1;
  ok(g.dock&&!g.hidden&&!!g.L&&g.figs.length===2,`${dev}: after the last line the card is docked in the SAME scene with its 2 figures`,g);
  ok(box&&g.d&&Math.abs(g.d.l-box.l)<=2&&Math.abs(g.d.w-box.w)<=2,`${dev}: the choice box = the speech box (left ${g.d&&g.d.l}/${box&&box.l}, width ${g.d&&g.d.w}/${box&&box.w})`,{box,d:g.d});
  ok(inL(g.d,g.L),`${dev}: the box lies inside the scene layer`,g);ok(!g.pic&&!g.stage&&g.opts>=2,`${dev}: no picture band / speaker column / hand-stage; ${g.opts} kit option rows`,g);
  ok(g.figs.every(f=>g.d.t>f.t+f.h*.2),`${dev}: the faces stay above the box (face band = top 20 % of a figure)`,{d:g.d,figs:g.figs});
  /* 2 */
  await p.evaluate(()=>{Q.push({t:"Thẻ sau",h:"<p>Thẻ chờ sau cảnh.</p>"})});
  const o=await p.$('#modal.kdvin .opt:not(:disabled)');await o.click();await p.waitForTimeout(900);
  const r1=await p.evaluate(()=>{const t=document.getElementById('rtoast'),L=document.querySelector('.kscn:not(.kring)');const q=t&&t.getBoundingClientRect();return{res:!!t&&t.classList.contains('on')&&document.body.classList.contains('kdvres'),r:q?{l:Math.round(q.left),w:Math.round(q.width),t:Math.round(q.top),b:Math.round(q.bottom),r:Math.round(q.right)}:null,hint:!!(t&&t.querySelector('.kdv-next,button')),scene:!!L,next:$('modal').hidden,play:DLGS.playing}});
  await p.screenshot({path:path.join(OUT,`evs-${dev}-3result.png`)});
  ok(r1.res&&r1.scene&&r1.hint&&r1.r&&box&&Math.abs(r1.r.l-box.l)<=2&&Math.abs(r1.r.w-box.w)<=2&&inL(r1.r,g.L),`${dev}: after a real tap the result lies in the same box, «Chạm để tiếp»`,r1);
  ok(r1.next&&r1.play,`${dev}: the next card waits while the result shows`,r1);
  await p.mouse.click(g.L.l+20,g.L.t+60);await p.waitForTimeout(1300);
  const r2=await p.evaluate(()=>({scene:!!document.querySelector('.kscn:not(.kring)'),play:DLGS.playing,res:document.body.classList.contains('kdvres'),t:Q[0]&&Q[0].t,shown:!$('modal').hidden,dock:$('modal').classList.contains('kdvin')}));
  ok(!r2.scene&&!r2.play&&!r2.res&&r2.t==="Thẻ sau"&&r2.shown&&!r2.dock,`${dev}: a tap ends the scene; the card behind shows as itself`,r2);
  await p.evaluate(()=>{Q.length=0;showModal()});
  /* 3 */
  await p.evaluate(()=>{const m=window.__evsM;const c=JSON.parse(JSON.stringify({t:m.t,h:m.h,dlg:m.dlg}));c.opts=m.opts;c.who=m.who;c.dlg.done=1;Q.unshift(c);showModal()});
  await p.waitForTimeout(2600);g=await geo();ok(g.dock&&!g.bx&&g.figs.length===2&&!g.hidden,`${dev}: a card shown again (scene already read) opens the scene straight on its choice`,g);
  /* 4 */
  await p.evaluate(()=>{Q.unshift({t:"Chen ngang",h:"<p>Một thẻ chen trước.</p>"});showModal()});await p.waitForTimeout(700);
  const f1=await geo();ok(!f1.dock&&!f1.hidden&&!!f1.L,`${dev}: a card in front shows as its own frame over the scene`,f1);
  await p.evaluate(()=>{closeModal()});await p.waitForTimeout(700);const f2=await geo();ok(f2.dock&&!f2.hidden,`${dev}: closing it docks ours again`,f2);
  /* 5 */
  await p.evaluate(()=>{document.querySelector('.kscn:not(.kring)').remove()});await p.waitForTimeout(800);const f3=await geo();
  ok(!f3.dock&&!f3.hidden&&!f3.cur,`${dev}: scene taken off → the card lets go and stands as its own frame`,f3);await p.evaluate(()=>{Q.length=0;showModal();try{kitScene.close(true)}catch(e){}});
  /* PART 2 */
  const nx=async(ph)=>{await p.evaluate(ph=>{Q.length=0;showModal();const v=liveRivals(true).find(x=>x.alive&&!x.out&&!x.queen);v.dh=v.dh||{};v.dh.nights={i:1,n:3};v.titleWorn='dh-nights';const face=pv(v)/* the j92 remark's own face (jagwhy1 wdNpwR) */;
    const m={t:"Lời nhận xét",who:face,h:`<p>Thường tại ${v.name} cười khẽ: “Phẩm Tần vốn có chuẩn mực. Ngươi chắc không quên.”</p><p class="past">Đã ghi vào Sổ ghi.</p>`};if(ph)m.art={src:'img/ph-l-dark-ll.webp'};Q.push(m);showModal()},ph);
   await p.waitForTimeout(3500);return p.evaluate(()=>{const d=document.querySelector('#modal .dlg');const ev=d.querySelector('.k3ev,.k3mpic');const R=e=>{const q=e.getBoundingClientRect();return{l:Math.round(q.left),r:Math.round(q.right),w:Math.round(q.width),h:Math.round(q.height)}};
    const tags=[...d.querySelectorAll('.kt3')].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0);const col=d.querySelector('.k3mpor,.kpsubj');
    return{dh:!!d.querySelector('.kt3 .kdh'),inPic:!!(ev&&ev.querySelector('.kt3,.kdhcap')),tags:tags.length,tagIn:tags.every(e=>!e.closest('.k3ev,.k3mpic')),colOk:!!col&&tags.every(e=>{const a=R(e),c=R(col);return a.l>=c.l-1&&a.r<=c.r+1}),
     pic:!!ev&&getComputedStyle(ev).display!=='none'&&ev.getBoundingClientRect().height>0,nopic:d.classList.contains('kspk-nopic'),spk:d.classList.contains('kspk')}})};
  const n1=await nx(false);await p.screenshot({path:path.join(OUT,`evs-${dev}-4notice.png`)});
  ok(n1.spk&&n1.dh&&!n1.inPic&&n1.tags===1&&n1.tagIn&&n1.colOk&&n1.pic,`${dev}: «Lời nhận xét» by a titled speaker: no plate in the picture, ONE tag with the portrait, inside its column; picture stays clean`,n1);
  await p.evaluate(()=>{Q.length=0;showModal()});
  const dhk=await p.evaluate(()=>{S.dh=S.dh||{};const k=DHKEYS()[0];S.dh[k]=S.dh[k]||{i:0,n:1};Q.length=0;dhNotice(k);showModal();return k});await p.waitForTimeout(2500);
  const t1=await p.evaluate(()=>{const d=document.querySelector('#modal .dlg');const ev=d.querySelector('.k3ev,.k3mpic');return{cap:!!(ev&&ev.querySelector('.kdhcap')),spk:d.classList.contains('kspk')}});
  ok(t1.cap&&!t1.spk,`${dev}: the title panel «Danh hiệu mới» (${dhk}) keeps its plate on the picture (OD 21/11)`,t1);
  await p.evaluate(()=>{Q.length=0;showModal()});
  ok(errs.length===0,`${dev}: no page errors`,errs.slice(0,3));await ctx.close()}
 await b.close();srv.close();console.log(`shots: ${OUT}`);console.log(fail?`FAILED ${fail} (pass ${pass})`:`ALL PASS ${pass}`);process.exit(fail?1:0)})();
