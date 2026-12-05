/* kit-talk-ring.js — KIT §95.7 K-TALK-AT + K-TALK-RING (FOREMAN D EV-TALK-2 KIT REQUEST 30/11 ~17:55Z; keeper B-KIT-ROWS-6). Real life (kit-ring-boot), ring WIRED
   (no __bot), Fold 755x1000 + iPad 1180x820. AT: kitTalk.play(Sc,{at:2}) → the first 2 lines stand read in their boxes, typing starts at line 2.
   RING: after the talk an EVENT card of faces (spyPick's options, own-act keys + kind «ring» dropped, 3 cards: all-face options = the card jkring modalRing would turn into the people ring) is dealt with evTalk:1 under
   kitTalk.hold → no modal ring opens, the held scene stays, #modal is not kring-held, the hand shows, a real tap at a card's centre lands on that card (not .kring-band).
   usage: node dev/test/kit-talk-ring.js <url> [shotdir]   (shots outside the repo). The old build (no K-TALK-AT / K-TALK-RING) FAILs. */
const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');const boot=require('./kit-ring-boot.js');const [,,URL,OUT]=process.argv;if(OUT)fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{});let fail=0;
 for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);const dev=W<H?'fold':'ipad';
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  const chk=(n,ok,info)=>{if(!ok){fail++;console.log(`FAIL ${dev} ${n} ${info||''}`)}else console.log(`ok   ${dev} ${n}`)};const sh=async n=>{if(OUT)await p.screenshot({path:`${OUT}/${dev}-${n}.jpg`,type:'jpeg',quality:70})};
  await boot(p,{url:URL});
  await p.evaluate(()=>{try{kitRing.close(true)}catch(e){}Q.length=0;const m=document.getElementById('modal');m.hidden=true;m.classList.remove('kring-held')});await p.waitForTimeout(900);
  /* the scene: a real rival LEFT, her RIGHT, 4 lines, at:2 */
  await p.evaluate(()=>{const v=liveRivals().find(r=>r.alive&&!r.out);window.__kt={v,done:0};const Sc=kitScene.open({intro:0}),g=Sc.L.g,fh=Math.round(g.H*.86);window.__kt.Sc=Sc;
   Promise.all([Sc.fig(v,{cx:g.w*.2,top:g.H-fh,fh,z:2}),Sc.fig(S,{cx:g.w*.8,top:g.H-fh,fh,z:3})]).then(()=>{Sc.show();
    window.__kt.P=kitTalk.play(Sc,{people:[{name:v.name,person:v,side:"L",box:"top"},{name:S.name,person:S,side:"R",box:"bottom"}],log:true,at:2,
     lines:[{side:0,text:"Câu thứ nhất của nàng ta đã nói xong từ trước."},{side:1,text:"Câu thứ hai của ngươi cũng đã nói xong."},{side:0,text:"Câu thứ ba bây giờ mới chạy chữ."},{side:1,text:"Câu thứ tư là câu cuối cùng."}],
     onDone:()=>{window.__kt.done=1;try{Q.length=0;spyPick();const q=Q[0];if(!q)return;/* an EVENT card of faces (as j68c-sea-034 …): not her own-act picker (R14 keeps those off the hand), 3 face options */["pid","act","entp","ownAct","shop","kind"].forEach(k=>delete q[k]);q.opts=q.opts.slice(0,3);q.evTalk=1;window.__kt.H=kitTalk.hold(Sc,{card:Q[0]});showModal()}catch(e){window.__kt.err=String(e)}}})})});
  await p.waitForTimeout(1800);
  const a=await p.evaluate(()=>{const L=window.__kt.Sc.L,T=L.__ktalk;const tx=[...L.querySelectorAll('.ktalk>.ktalk-sb:not([hidden])')].map(e=>e.textContent);return{i:T?T.i:-1,tx}});
  chk('K-TALK-AT: typing starts at line 2 (the first 2 read)',a.i===2,JSON.stringify(a));
  chk('K-TALK-AT: both read lines stand in their boxes',a.tx.some(t=>/Câu thứ hai/.test(t))&&a.tx.length===2,JSON.stringify(a.tx));
  await sh('1-at');
  const mid=await p.evaluate(()=>{const r=window.__kt.Sc.L.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.12]});
  for(let k=0;k<16&&!(await p.evaluate(()=>window.__kt.done));k++){await p.touchscreen.tap(mid[0],mid[1]);await p.waitForTimeout(500)}
  await p.waitForTimeout(2200);
  const r=await p.evaluate(()=>{const M=document.getElementById('modal'),L=window.__kt.Sc.L;const cs=[...M.querySelectorAll('.opts.khand>button.kopt')].filter(c=>c.getClientRects().length);
   let hit='';if(cs[0]){const q=cs[0].getBoundingClientRect();const e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);hit=e?(e.closest('#modal')?'modal':e.closest('.kring-band')?'kring-band':(e.className||e.tagName)+''):'none'}
   return{done:window.__kt.done,err:window.__kt.err||'',q:!!Q[0],ev:Q[0]&&Q[0].evTalk,ring:!!(window.kitRing&&kitRing.cur),rmodal:!!(kitRing.cur&&kitRing.cur.o&&kitRing.cur.o.modal),scene:L.isConnected,held:document.body.classList.contains('ktalk-held'),kh:M.classList.contains('kring-held'),up:!M.hidden,cards:cs.length,hit,faces:kitRing.modalPeople?!!kitRing.modalPeople():null}});
  await sh('2-card');
  chk('fixture: the talk ended and a person-picker card is up (evTalk:1)',r.done&&r.q&&r.ev===1&&r.up,JSON.stringify(r));
  chk('fixture: the card IS a ring-able person picker (modalPeople)',r.faces===true,JSON.stringify(r));
  chk('K-TALK-RING: no people ring opens over the held talk',!r.rmodal&&!r.kh,JSON.stringify(r));
  chk('K-TALK-RING: the held scene stays (same scene)',r.scene&&r.held,JSON.stringify(r));
  chk('K-TALK-RING: the hand is dealt and a tap on a card lands on the card',r.cards>=2&&r.hit==='modal',JSON.stringify(r));
  chk('no page error',!errs.length,errs.join(' | '));
  await ctx.close()}
 await b.close();console.log(fail?`KIT-TALK-RING FAIL ${fail}`:'KIT-TALK-RING ALL PASS');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
