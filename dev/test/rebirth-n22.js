/* rebirth-n22 (N22 D, review/e2-n22-rebirth, jrebirth.js): usage node dev/test/rebirth-n22.js [index.html] [fold,ipadAir] [shotdir] → exit 1 on FAIL
   A milestone: a TRỌN life ending on 4 trọn lives → +BAL.rb lives[0] Phúc duyên once, the end card shows «Mốc luân hồi», a 2nd ending does not pay it again
   B dở dang: a life that is not trọn counts in «Đã gặp» but not toward a milestone, the jkiep −30 still applies (KIEP.pen unchanged)
   C old book: no ctm-rbtally + 12 lives in Sổ luân hồi → seeded t=12, milestones 5/10 marked reached, Phúc duyên unchanged (no back pay)
   D fast rebirth: end card «Chuyển kiếp» (start() with the life over, title hidden) → identity card with NO roulette (#kroul) once seen; title «Bắt đầu kiếp mới» keeps it
   E seen intro: a 2nd life of the same origin keeps only the last Tiền truyện panel
   F the Sổ luân hồi title page shows the «Đã gặp» section (kit rows .kb) — shot per device when shotdir is given */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs'),path=require('path');
const [,,PAGE='index.html',DEVS='fold,ipadAir',SHOT='']=process.argv;
const SBR=fs.readFileSync(__dirname+'/save-boundary-reload.js','utf8');const H=eval(SBR.match(/const H=(`[\s\S]*?`);\n/)[1]);
(async()=>{const srv=await D.serveRoot(path.resolve(__dirname,'../..'));const b=await chromium.launch();let bad=0;
 const ok=(c,l,x)=>{if(!c)bad++;console.log(c?'PASS':'FAIL',l,x!==undefined?JSON.stringify(x):'')};
 for(const dev of DEVS.split(',')){const ctx=await D.newDeviceContext(b,dev);await ctx.route(/\.(mp3|mp4|webm)(\?|$)/,r=>r.abort());const p=await ctx.newPage();const pe=[];p.on('pageerror',e=>pe.push(e.message.slice(0,140)));
  const open=async()=>{await D.openDirect(p,srv.url.replace(/\/$/,'')+'/'+PAGE);await p.waitForFunction(()=>typeof rbGet==='function'&&document.querySelector('#slots button'));await p.waitForTimeout(1000);await p.evaluate(H)};
  await open();
  /* C old book */
  await p.evaluate(()=>{localStorage.removeItem('ctm-rbtally');localStorage.setItem('ctm-phucduyen','40');const L=[];for(let i=0;i<12;i++)L.push({n:'Thử '+i,o:ORIGINS[i%ORIGINS.length].n,r:'Quý nhân',age:20,y:2,kids:0,fc:'',f:'Bệnh nặng',foes:[]});localStorage.setItem('cung-luanhoi',JSON.stringify(L))});
  await open();
  const c=await p.evaluate(()=>{const T=rbGet();return{n:T.n,t:T.t,ms:T.ms,oi:Object.keys(T.oi).length,rs:T.rs,pd:pdGet()}});
  ok(c.n===12&&c.t===12&&c.ms.lives5&&c.ms.lives10&&!c.ms.lives25&&c.pd===40&&c.oi>0&&c.rs===1,dev+' C old book seeded, no back pay',c);
  /* A milestone: 24 trọn → the 25th trọn ending pays lives25 once */
  const a=await p.evaluate(async()=>{const T=rbGet();T.t=24;store.set('ctm-rbtally',T);__sbr.newLife();await __sbr.settle();S.kpTron=1;const pd0=pdGet();die('Bệnh nặng không qua khỏi');
   const m=Q.find(x=>x&&x.kend);const pd1=pdGet();const T2=rbGet();return{pd0,pd1,lifePd:S.pdLife,line:/Mốc luân hồi(<\/span><span class="krv">[\s\S]{0,80})?«Hai mươi lăm kiếp trọn»/.test(m?m.h:'')/* E2-N22-ENDCARD-3: the milestone is a kit row (label · value) */,ms:!!T2.ms.lives25,t:T2.t,want:BAL.rb.ms.lives[2][1]}});
  ok(a.line&&a.ms&&a.t===25&&a.pd1-a.pd0>=a.want,dev+' A milestone paid + end-card line',a);
  const a2=await p.evaluate(async()=>{__sbr.newLife();await __sbr.settle();S.kpTron=1;const pd0=pdGet();die('Bệnh nặng không qua khỏi');const m=Q.find(x=>x&&x.kend);return{again:/Mốc luân hồi/.test(m?m.h:''),t:rbGet().t}});
  ok(!a2.again&&a2.t===26,dev+' A milestone not paid twice',a2);
  /* B dở dang */
  const bb=await p.evaluate(async()=>{const T=rbGet();T.t=49;store.set('ctm-rbtally',T);__sbr.newLife();await __sbr.settle();S.kpTron=0;S.turn=0;const n0=rbGet().n;localStorage.setItem('ctm-phucduyen','100');S.pdLife=0;
   die('Bệnh nặng không qua khỏi');const m=Q.find(x=>x&&x.kend);const T2=rbGet();return{n:T2.n-n0,t:T2.t,ms50:!!T2.ms.lives50,doDang:/Kiếp dở dang/.test(m?m.h:''),pd:pdGet(),pen:KIEP.pen}});
  /* the «Kiếp dở dang» end-card line itself is not on the LIVE card either (pre-existing, reported); the rule is checked by its numbers */
  ok(bb.n===1&&bb.t===49&&!bb.ms50&&bb.pen===30&&bb.pd===70,dev+' B dở dang: counted, no milestone, −30 unchanged',bb);
  /* D fast rebirth + E seen intro (a whole life from the end card: start() as «Chuyển kiếp» calls it) */
  const d=await p.evaluate(async()=>{const sl=t=>new Promise(r=>setTimeout(r,t));const k0=S.origin.k;const T=rbGet();T.oi[k0]=1;store.set('ctm-rbtally',T);
   /* the test's own newLife() roulettes (title path, picture preload ≤8 s) are cleared first: only the one «Chuyển kiếp» may open counts */for(let i=0;i<100&&document.querySelector('#kroul,#kroulw');i++){document.querySelectorAll('#kroul,#kroulw').forEach(x=>x.remove());await sl(100)}await sl(8500);document.querySelectorAll('#kroul,#kroulw').forEach(x=>x.remove());
   window.__forceOrigin=k0;document.getElementById('title').hidden=true;closeModal();for(let i=0;i<40&&!(typeof NLP!=='undefined'&&NLP&&S&&!S.dead);i++)await sl(100);await sl(600);
   const roul=!!document.querySelector('#kroul,#kroulw');const nl=!!(typeof NLP!=='undefined'&&NLP);window.__forceOrigin=null;const same=S.origin.k===k0;
   nlAccept(false);await sl(800);const P=Q.filter(m=>m.oiP);return{roul,nl,same,k:S.origin.k,panels:P.length,last:P[0]&&P[0].t,home:!!S.kc}});
  ok(d.nl&&!d.roul,dev+' D «Chuyển kiếp» → identity card, no roulette',d);
  ok(!d.same||d.panels<=1,dev+' E seen origin → only the last Tiền truyện panel',d);
  /* D title path keeps the roulette */
  const t=await p.evaluate(()=>{window.__rbFast=0;const T=document.getElementById('title');T.hidden=false;S.dead=true;start();return window.__rbFast});
  ok(t===0,dev+' D title «Bắt đầu kiếp mới» keeps the roulette (no fast flag)',t);
  /* F the page */
  await open();await p.evaluate(()=>{const b=document.querySelector('[data-tgo="past"]');if(b)b.click()});await p.waitForTimeout(1200);
  const f=await p.evaluate(()=>{const h=[...document.querySelectorAll('h3')].find(x=>/^Đã gặp$/.test(x.textContent.trim())&&x.offsetParent);if(h)h.scrollIntoView({block:'start'});const sec=h&&h.nextElementSibling;return{h:!!h,kit:!!(sec&&(sec.matches('.kb,.kpkb')||sec.querySelector('.kb,.kpkb'))),txt:sec?sec.textContent.replace(/\s+/g,' ').slice(0,160):'',ox:document.documentElement.scrollWidth>innerWidth+1}});
  ok(f.h&&f.kit&&!f.ox,dev+' F Sổ luân hồi «Đã gặp» section (kit rows, no overflow)',f);
  if(SHOT){await p.waitForTimeout(500);await p.screenshot({path:`${SHOT}/${dev}-dagap.png`})}
  ok(!pe.length,dev+' no pageerror',pe);await ctx.close()}
 await b.close();srv.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
