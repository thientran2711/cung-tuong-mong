/* ACCUSE-PLAQUE test (review/accuse-plaque, KIT §98.1h K-PLAQUE-FACT; owner 29/11 ~20:31Z «Không báo là tội nào bao nhiêu chứng cứ thì sao tố cáo»).
   A consort at her palace, she meets her: the «Tố cáo» door (jdoor P11) → every accuse plaque names the crime + «Chứng cứ M/N» on the CLOSED plaque, the lifted
   plaque shows odds · Tốn · Mất; with NO proof the plaque says «Chưa có chứng cứ» (closed) and a «Dò la tìm chứng cứ» plaque opens the Dò la door.
   usage: node dev/test/accuse-plaque.js <url> [W] [H] [outdir] [tag] → JSON; exit 1 on a FAIL. KMUT=1 = the old build must FAIL. */
const {chromium}=require('playwright');const [,,URL,W='1180',H='820',OUT='.',TAG='ap']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}}:{});const ctx=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));await p.goto(URL,{waitUntil:'domcontentloaded'});
 for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;window.__bot=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;window.__bot=0});await sleep(1500);
 const clean=async()=>{for(let k=0;k<3;k++){await p.evaluate(()=>{Q.length=0;closeModal();document.querySelectorAll('#kroul,#kroulw,#kload,#kboot,#klife,.kroul,.kmov').forEach(e=>e.remove())});await sleep(300)}};
 const su=await p.evaluate(()=>{S.bac=500;const L=liveRivals(true).filter(x=>!x.queen&&!x.out&&!sameHouse(S,x)&&x.rank<5);let v=null;for(const x of L){try{goTo(palaceOf(x))}catch(e){continue}Q.length=0;closeModal();if(curPeople().some(q=>q&&q.ref===x)){v=x;break}}if(!v)v=L[0];const w=L.find(x=>x!==v);S.met=S.met||{};S.met[v.id]=S.turn;try{k61Know(v,"",true,2)}catch(e){}
  return {v:v.id,vn:v.name,i:rivals.indexOf(v),w:w.id,pal:palaceOf(v)}});
 await clean();
 const R={su,cases:{}};
 /* the door rows straight from the ONE card source */
 const rows=()=>p.evaluate(i=>{const d=PEND.door({r:i,k:"P11"});return d?d.o.map(o=>({n:String(o.n).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),off:o.off?o.off.why:"",nav:!!o.nav})):null},su.i);
 /* the plaques: at her palace, she in front, open the door the way her tap does (the person pop-up → door) and hang the answers as thẻ lụa */
 const board=async(tag)=>{await clean();
  const ok=await p.evaluate(i=>{Q.length=0;closeModal();const d=PEND.door({r:i,k:"P11"});if(!d)return 'no door';const acts=dfChoiceActs(d.o);try{window.__pk&&window.__pk.destroy()}catch(e){}
   const host=document.getElementById('stage');window.__pk=kitPick.open({host,acts,dismiss:false,onPick:()=>{}});return 'ok '+acts.length},su.i);const fo=null;
  await sleep(1800);
  const pl=await p.evaluate(()=>[...document.querySelectorAll('.kpk .kfoc-b.kpk-b')].filter(e=>e.getClientRects().length).map(e=>{/* act-card3 ONE RENDER: the accuse facts = the act card's .kac-pf chips (row 1), or the .kfoc-tag line on a plaque with no proof data */const F=[...e.querySelectorAll('.kac-pf,.kfoc-tag')];const vis=F.filter(x=>x.getClientRects().length&&getComputedStyle(x).display!=='none'&&getComputedStyle(x).visibility!=='hidden');return {n:(e.querySelector('.kfoc-t b')||{}).textContent||'',tag:F.map(x=>x.textContent.replace(/^·\s*/,'')).join(' · '),tagShown:vis.length>0,twice:e.querySelectorAll('.kac-pf').length>0&&e.querySelectorAll('.kfoc-tag').length>0,off:e.classList.contains('kfoc-off')}}));
  await p.screenshot({path:`${OUT}/${TAG}-${W}x${H}-${tag}-closed.png`});
  /* lift the Tố giác plaque */
  const t=p.locator('.kpk .kfoc-b.kpk-b',{hasText:'Tố giác'}).first();let lift=null;
  if(await t.count()){await t.click({force:true});await sleep(700);lift=await p.evaluate(()=>{const u=document.querySelector('.kpk-n.kpk-up .kfoc-t small');return u?u.textContent.replace(/\s+/g,' ').trim():null});
   const pop=await p.evaluate(()=>{const k=document.getElementById('kpop');return k&&!k.hidden&&k.getClientRects().length?k.textContent.replace(/\s+/g,' ').trim().slice(0,160):''});
   await sleep(1800);/* LC51-B-2 (B-RV-6 FAIL 1, law 10): settled lift → every text leaf of the lifted plaque inside its box and below the rail */
   const face=await p.evaluate(()=>{const n=document.querySelector('.kpk .kpk-n.kpk-up');if(!n)return null;const k=n.querySelector('.kpk-b'),B=k.getBoundingClientRect(),rl=document.querySelector('.kpk .kpk-rail'),rb=rl?rl.getBoundingClientRect().bottom:-1e9;const abs=e=>{for(let x=e;x&&x!==k;x=x.parentElement)if(getComputedStyle(x).position==='absolute')return true;return false};const bad=[];
    k.querySelectorAll('*').forEach(e=>{if(e.children.length||!e.textContent.trim()||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden'||abs(e))return;const r=e.getBoundingClientRect();if(r.top<B.top-1||r.bottom>B.bottom+1||r.top<rb-1)bad.push(e.textContent.trim().slice(0,24)+' '+Math.round(r.top)+'–'+Math.round(r.bottom))});
    const cover=[...document.querySelectorAll('.kpk .kpk-n')].filter(o=>o!==n&&getComputedStyle(o).visibility!=='hidden').filter(o=>{const r=o.getBoundingClientRect();return Math.min(r.right,B.right)-Math.max(r.left,B.left)>1&&Math.min(r.bottom,B.bottom)-Math.max(r.top,B.top)>1}).map(o=>o.textContent.trim().slice(0,20));
    return {box:Math.round(B.top)+'–'+Math.round(B.bottom),rail:Math.round(rb),bad,cover}});
   await p.screenshot({path:`${OUT}/${TAG}-${W}x${H}-${tag}-lift.png`});lift={line:lift,pop,face}}
  /* overflow: no tag text cut on a closed plaque */
  const cut=await p.evaluate(()=>[...document.querySelectorAll('.kpk .kfoc-tag,.kpk .kac-pf')].filter(e=>e.getClientRects().length&&(e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().bottom>e.closest('.kfoc-b').getBoundingClientRect().bottom+1)).map(e=>e.textContent));
  return {open:ok,focus:fo,plaques:pl,lift,cut}};
 /* case A: no proof at all */
 await p.evaluate(id=>{const v=RV(id);v.wrongs=[];try{S.ev&&delete S.ev[v.id]}catch(e){}},su.v);
 R.cases.none={rows:await rows(),board:await board('none')};
 /* route: tap the «Dò la tìm chứng cứ» row → the Dò la door card */
 R.cases.none.route=await p.evaluate(i=>{const d=PEND.door({r:i,k:"P11"});const o=d&&d.o.find(x=>x.nav);if(!o)return 'no route';Q.length=0;closeModal();o.go();const q=Q[0];return q?String(q.t||q.h||'').replace(/<[^>]+>/g,'').slice(0,80)+' | '+(q.opts||[]).map(x=>String(x.n).replace(/<[^>]+>/g,'')).join(' / '):'no card'},su.i);
 /* case B: one piece of a crime (poison deed, 1 proof) */
 await p.evaluate(s=>{const v=RV(s.v),w=RV(s.w);v.wrongs=[];deedAdd(v,"poison",w,2,`bỏ độc vào điểm tâm của ${w.name}`);evA(S,v,1)},su);
 R.cases.one={rows:await rows(),board:await board('one')};
 /* case C: full charge */
 await p.evaluate(id=>{const v=RV(id);for(let i=0;i<8&&!accOK(S,v);i++)evA(S,v,1)},su.v);
 R.cases.full={rows:await rows(),board:await board('full')};
 R.errs=errs;
 /* verdict */
 const F=[];const tg=(c)=>R.cases[c].board.plaques.find(x=>/^Tố giác/.test(x.n));
 for(const c of ['none','one','full']){const x=tg(c);if(!x){F.push(c+': no Tố giác plaque');continue}if(!x.tagShown)F.push(c+': facts not shown on closed plaque');if(x.twice)F.push(c+': facts drawn twice (chip + tag)');}
 if(tg('none')&&!/Chưa có chứng cứ/.test(tg('none').tag))F.push('none: no «Chưa có chứng cứ»');
 if(!R.cases.none.board.plaques.some(x=>/Dò la tìm chứng cứ/.test(x.n)))F.push('none: no route plaque');
 if(!/Dò la/.test(R.cases.none.route))F.push('route did not open Dò la: '+R.cases.none.route);
 if(tg('one')&&!/Chứng cứ\s1\/\d/.test(tg('one').tag))F.push('one: tag '+tg('one').tag);
 if(tg('one')&&!/tội /.test(tg('one').n))F.push('one: no crime in name');
 if(tg('full')){const m=tg('full').tag.match(/Chứng cứ\s(\d+)\/(\d+)/);if(!m||+m[1]<+m[2])F.push('full: tag '+tg('full').tag)}
 for(const c of ['one','full']){const l=R.cases[c].board.lift;if(!l||!l.line||!/(Mất|Bại)/.test(l.line))F.push(c+': lifted line has no Mất / Bại: '+JSON.stringify(l));/* act-card3: a failed accusation costs Đức / Danh (OD 29/11 ~20:31Z), never «… 0»; facts drawn ONCE */if(l&&l.line&&!/Đức/.test(l.line))F.push(c+': failed accusation shows no Đức loss: '+l.line);if(l&&l.line&&/(Mất|Bại)[^·]*\s0(\s|,|$)/.test(l.line))F.push(c+': «Mất … 0» shown: '+l.line);const pc=(l&&l.line||'').match(/Chứng cứ \d+\/\d+/g)||[];if(pc.length>1)F.push(c+': proof count drawn twice: '+l.line)}
 for(const c of ['none','one','full']){const fa=R.cases[c].board.lift&&R.cases[c].board.lift.face;if(fa&&(fa.bad.length||fa.cover.length))F.push(c+': lifted face not whole / covers (box '+fa.box+', rail '+fa.rail+'): '+JSON.stringify(fa.bad.slice(0,3))+' covers '+JSON.stringify(fa.cover))}
 for(const c of ['none','one','full'])if(R.cases[c].board.cut.length)F.push(c+': tag cut '+R.cases[c].board.cut);
 if(errs.length)F.push('page errors');
 R.fails=F;console.log(JSON.stringify(R,null,1));await b.close();process.exit(F.length?1:0)})();
