/* kit-talk-api.js — KIT §95.7 K-TALK-API / HOLD / CARD / TAG (EV-TALK kit request 30/11 ~15:30Z; B-KIT-TALK-2). Fold 755x1000 + iPad 1180x820, the kit page sample
   ktalkSceneSample (a REAL rival + her in a kitScene, kitTalk.play, then kitTalk.hold under the REAL «Lời nhờ» card with evTalk:1).
   Checks: two boxes on the scene (left TOP / right BOTTOM), exactly one lit while a person speaks, labels = the KIT 48.6 entry, no tag on a scene figure,
   onDone after the last line; hold: the scene stays under the card, the card is a Bàn bài hand (kitKind "hand", no thẻ gỗ, no second talk), its stage ground steps
   aside, the two boxes sit above the cards; release when the card leaves Q[0]. usage: node dev/test/kit-talk-api.js <index.html> [outdir]. Shots never go in git. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs');const [,,SRC,OUT]=process.argv;const SZ=process.env.SZ?JSON.parse(process.env.SZ):[[755,1000],[1180,820]];
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);let fails=0;const log=s=>console.log(s);if(OUT)fs.mkdirSync(OUT,{recursive:true});
 for(const [W,H] of SZ){const dev=W<H?'fold':'ipad';const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',ignoreHTTPSErrors:true});await ctx.addInitScript(()=>{window.__bot=1});
  await ctx.route('http://ctm.test/**',r=>r.fulfill({status:404,body:''}));await ctx.route(/^http:\/\/ctm\.test\/index\.html([?#].*)?$/,r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/Unexpected token '<'/.test(String(e)))errs.push(String(e))});await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&typeof ktalkSceneSample==='function',null,{timeout:120000});
  await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;for(const e of [...document.body.querySelectorAll('*')]){const cs=getComputedStyle(e);if(cs.position==='fixed'&&/Luân hồi/.test(e.textContent||''))e.remove()}document.getElementById('modal').hidden=true});
  await p.waitForFunction(()=>!/Sửa soạn nhập cung/.test(document.body.innerText),null,{timeout:90000}).catch(()=>{});await p.waitForTimeout(2500);
  await p.addStyleTag({content:'#dawn,.kroul,.kmbox,.kne,[class*=kmrew],#kxcatch{display:none!important}'});
  const chk=(n,ok,info)=>{if(!ok){fails++;log(`FAIL ${dev} ${n} ${info||''}`)}else log(`ok   ${dev} ${n}`)};const shot=async n=>{if(OUT)await p.screenshot({path:`${OUT}/${dev}-${n}.png`})};
  const tapXY=async q=>{await p.touchscreen.tap(q[0],q[1]);await p.waitForTimeout(450)};
  await p.evaluate(()=>{try{while(Q.length){const n=Q.length;closeModal();if(Q.length>=n)break}}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;ktalkSceneSample()});await p.waitForTimeout(2600);
  const st=()=>p.evaluate(()=>{const L=document.querySelector('.kscn');const T=L&&L.__ktalk;const M=document.getElementById('modal');const bx=L?[...L.querySelectorAll('.ktalk>.ktalk-sb')].filter(e=>!e.hidden).map(e=>{const r=e.getBoundingClientRect();return{s:e.classList.contains('ktk-r')?'r':'l',off:e.classList.contains('ktoff'),t:r.top,b:r.bottom}}):[];
   const lab=L?[...L.querySelectorAll('.ktalk-sb:not([hidden])>.ktalk-who:not([hidden])')].map(w=>!!w.querySelector(':scope>.knr')):[];
   return{scene:!!(L&&L.isConnected),n:L?L.querySelectorAll('.ktalk>.ktalk-sb').length:0,boxes:bx,i:T?T.i:-1,ended:!!(T&&T.ended),lab,figTags:L?L.querySelectorAll('.kt3,.kscn-tag,.knr:not(.ktalk-who .knr)').length:-1,up:!!(M&&!M.hidden),q:!!Q[0],held:document.body.classList.contains('ktalk-held')}});
  let s0=await st();await shot('scene-line1');
  chk('scene open: exactly two speech boxes, the first line shown, no card yet',s0.scene&&s0.n===2&&s0.boxes.length===1&&!s0.up,JSON.stringify(s0));
  chk('no name tag on a scene figure (K-TALK-TAG)',s0.figTags===0,'tags '+s0.figTags);
  const mid=await p.evaluate(()=>{const r=document.querySelector('.kscn').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.12]});
  let s1=s0;for(let k=0;k<4&&(s1=await st()).i<1;k++)await tapXY(mid);s1=await st();await shot('scene-line2');
  chk('a person speaks: one box lit, the other dimmed',s1.i>=1&&(s1.boxes.length<2||s1.boxes.filter(x=>!x.off).length===1),JSON.stringify(s1));
  chk('speaker label = KIT 48.6 entry (.knr)',s1.lab.length>0&&s1.lab.every(Boolean),JSON.stringify(s1.lab));
  /* K-TALK-LOG-Z (FOREMAN D RV-D-4, 30/11 21:15Z): with «Xem thêm» open the log sits OVER the speech boxes — every visible box centre inside the log rect and every log entry centre hit the log (elementFromPoint) */
  for(let k=0;k<6&&(await st()).i<2;k++)await tapXY(mid);
  const xt=await p.evaluate(()=>{const L=document.querySelector('.kscn');const T=L&&L.__ktalk;if(!T)return{err:'no talk'};T.full();return{on:!!T.fullOn}});await p.waitForTimeout(500);await shot('log-open');
  const lz=await p.evaluate(()=>{const L=document.querySelector('.kscn');const g=L&&L.querySelector('.ktalk-full');if(!g)return{err:'no log'};const r=g.getBoundingClientRect();const bad=[];let nb=0,ne=0;
   for(const b of L.querySelectorAll('.ktalk>.ktalk-sb')){if(b.hidden)continue;const q=b.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+q.height/2;if(x<r.left||x>r.right||y<r.top||y>r.bottom)continue;nb++;const h=document.elementFromPoint(x,y);if(!h||!h.closest('.ktalk-full'))bad.push('box '+b.className+' over log')}
   for(const e of g.querySelectorAll('.ktalk-b')){const q=e.getBoundingClientRect();if(q.bottom<r.top||q.top>r.bottom)continue;const y=Math.min(Math.max(q.top+q.height/2,r.top+2),r.bottom-2);const h=document.elementFromPoint(q.left+q.width/2,y);ne++;if(!h||!h.closest('.ktalk-full'))bad.push('entry hit '+(h?h.className:'none'))}
   return{nb,ne,bad,z:getComputedStyle(g).zIndex}});
  chk('«Xem thêm» log on top of the speech boxes (K-TALK-LOG-Z)',xt.on&&lz.ne>0&&lz.bad.length===0,JSON.stringify(lz));
  await p.evaluate(()=>{const x=document.querySelector('.ktalk-full [data-kitx="talklog"]');x&&x.click()});await p.waitForTimeout(400);
  for(let k=0;k<14&&!(await st()).ended;k++)await tapXY(mid);let s2=await st();
  chk('after the last line: left person TOP, right person BOTTOM',s2.ended&&s2.boxes.length===2&&s2.boxes.find(x=>x.s==='l').t<s2.boxes.find(x=>x.s==='r').t,JSON.stringify(s2));
  chk('no card before the tap after the last line (onDone waits)',!s2.up,JSON.stringify(s2));
  await tapXY(mid);await p.waitForTimeout(2600);
  const h=await p.evaluate(()=>{const L=document.querySelector('.kscn');const M=document.getElementById('modal');const dl=M&&M.querySelector('.dlg');const g=M&&M.querySelector('.opts.khand');const m=Q[0];
   const cards=g?[...g.querySelectorAll(':scope>button.kopt')].filter(c=>c.getClientRects().length):[];const ct=cards.reduce((a,c)=>Math.min(a,c.getBoundingClientRect().top),1e9);
   const bx=L?[...L.querySelectorAll('.ktalk>.ktalk-sb')].filter(e=>!e.hidden).map(e=>e.getBoundingClientRect().bottom):[];const bg=dl&&dl.querySelector(':scope>.kstg-bg');const c0=cards[0]&&cards[0].getBoundingClientRect();const top=c0?document.elementFromPoint(c0.left+c0.width/2,c0.top+c0.height/2):null;
   return{scene:!!(L&&L.isConnected),held:document.body.classList.contains('ktalk-held'),up:!!(M&&!M.hidden),ev:!!(m&&m.evTalk===1),kind:m?kitKind(m):'',hand:g?getComputedStyle(g).visibility:'',cards:cards.length,plaques:document.querySelectorAll('.kpk .kpk-n').length,talk2:!!(dl&&dl.classList.contains('kstalk')),stage:!!(dl&&dl.classList.contains('kstage')),bg:bg?getComputedStyle(bg).display:'none',boxBot:Math.max(0,...bx),cardTop:ct,cardOnTop:!!(top&&cards[0]&&cards[0].contains(top))}});
  await shot('held-hand');
  chk('hold: the scene stays under the card',h.scene&&h.held&&h.up&&h.ev,JSON.stringify(h));
  chk('evTalk card = Bàn bài hand (kitKind hand, cards dealt, no thẻ gỗ, no second talk)',h.kind==='hand'&&h.cards>=2&&h.plaques===0&&!h.talk2&&h.hand==='visible',JSON.stringify(h));
  chk('the card\'s own stage ground steps aside',!h.stage||h.bg==='none',JSON.stringify(h));
  chk('the cards are on top of the held scene (tappable)',h.cardOnTop,JSON.stringify(h));
  chk('the two boxes sit above the cards',h.boxBot<=h.cardTop+1,JSON.stringify(h));
  await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>({scene:!!document.querySelector('.kscn'),held:document.body.classList.contains('ktalk-held')}));
  chk('release when the card leaves Q[0]',!r.scene&&!r.held,JSON.stringify(r));
  chk('no page errors',!errs.length,errs.slice(0,3).join(' | '));await ctx.close()}
 await b.close();log(fails?`KIT-TALK-API FAIL ${fails}`:'KIT-TALK-API PASS');process.exit(fails?1:0)})();
