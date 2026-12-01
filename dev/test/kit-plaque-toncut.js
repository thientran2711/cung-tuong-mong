/* K-PLAQUE-TONCUT scan (B-KIT-D; FOREMAN D 01/12 D-FOCUS-GM-3/5 (d); law 10 «never hidden, never cut»; LUẬT SỬA CẢ NHÓM): every LIFTED focus plaque
   (jkpick §98.20b — the one-line «odds · Tốn» plaque AND the face plaque) whose Tốn carries a long piece with its condition note in brackets
   («Lấy của · nặng: Bạc 40 (chưa làm được: cần …)», PROGRESS_word-clear: a locked way keeps its price + «(chưa làm được: <why>)») shows the WHOLE text:
   no element of the lifted plaque clips its text (scrollWidth > clientWidth under overflow hidden/clip). Real taps on up to N plaques of the person focus view
   of each person she meets (goTo), Fold 755x1000 + iPad 1180x820; the long Tốn is given to every act (dfActs) so every plaque kind is tried.
   usage: node dev/test/kit-plaque-toncut.js http://127.0.0.1:<port>/index.html [N=4] [shots dir]   (REPORT_ONLY=1 → exit 0)   exit 0 = ALL PASS */
const {chromium}=require('playwright');const clear=p=>p.evaluate(()=>{for(const id of ['kroul','kload']){const x=document.getElementById(id);if(x)x.remove()}for(const x of document.querySelectorAll('#kpodov,[id^="kroul"],.kroul-ov,.kmov'))x.remove();try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}try{kmBusy=false}catch(e){}{const o=document.getElementById('ov');if(o)o.hidden=true}const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on','kbkdawn')}Q.length=0;const M=document.getElementById('modal');if(M&&!M.hidden){try{closeModal()}catch(e){M.hidden=true}}});

(async()=>{const URL=process.argv[2],N=+(process.argv[3]||4),SHOT=process.argv[4]||'';const b=await chromium.launch();let bad=0,tot=0;const TAB=[];
const LONG=["1 khắc","Bạc 0 đến 61","Lấy của · nặng: Bạc 40 (chưa làm được: cần Tâm cơ 30, đang 12)"];
for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
 await p.addInitScript(L=>{window.__LONGTON=L},LONG);
 await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);S.buoi=0;render();window.__kringOff=1;window.dfHasFig=()=>true;
  const o0=dfActs;window.dfActs=function(){const G=o0.apply(this,arguments);for(const g of G||[])for(const a of g.acts)a.ton=window.__LONGTON.join(" · ");return G}});
 const nv=await p.evaluate(()=>liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x)).length);let lifted=0;
 for(let vi=0;vi<nv&&lifted<N;vi++){
  const ok0=await p.evaluate(vi=>{Q.length=0;try{const C=kitFocus.current();if(C&&C.open)C.close()}catch(e){}const v=liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x))[vi];S.buoi=0;used=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};S.met=S.met||{};S.met[v.id]=1;
   const loc=(S.where||{})[v.id];if(!loc||loc==='home')return false;window.__j77etq=1;window.__accSilent=1;try{goTo(loc)}catch(e){}window.__j77etq=0;window.__accSilent=0;Q.length=0;const ix=curPeople().findIndex(q=>q.ref===v);if(ix<0)return false;window.__ix=ix;dfOpen(ix);return true},vi);
  if(!ok0)continue;await p.waitForTimeout(900);await clear(p);await p.waitForTimeout(400);await clear(p);
  const ids=await p.evaluate(()=>[...document.querySelectorAll('.kpk-n .kfoc-b[data-id]')].filter(b=>b.getBoundingClientRect().width>0).map(b=>b.dataset.id).slice(0,3));
  for(const id of ids){if(lifted>=N)break;await clear(p);
   const bb=await p.evaluate(id=>{const P=document.querySelector(`.kpk-n .kfoc-b[data-id="${CSS.escape(id)}"]`);if(!P)return null;const q=P.getBoundingClientRect();return {x:q.x+q.width/2,y:q.y+Math.min(q.height/2,24)}},id);if(!bb)continue;
   await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(1100);
   const m=await p.evaluate(()=>{const U=document.querySelector('.kpk-n.kpk-up');if(!U)return null;const cut=[];U.querySelectorAll('*').forEach(e=>{const cs=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+1&&/hidden|clip/.test(cs.overflow+cs.overflowX)&&e.clientWidth>0&&e.textContent.trim())cut.push((e.className||e.tagName)+' '+e.scrollWidth+'>'+e.clientWidth)});
    const tonT=((U.querySelector('.kr-ton .krv')||U.querySelector('.kfoc-t small')||{}).textContent||'').replace(/\s+/g,' ').trim();return {n:((U.querySelector('.kfoc-t>b')||{}).textContent||'').trim(),face:!!U.querySelector('.kfoc-face'),w:Math.round(U.getBoundingClientRect().width),tonT,cut}});
   if(!m)continue;lifted++;tot++;const okk=!m.cut.length&&/chưa làm được: cần Tâm cơ 30, đang 12\)/.test(m.tonT);if(!okk)bad++;
   TAB.push(`| ${dev} | ${m.n.slice(0,28)} | ${m.face?'face':'one-line'} | ${m.w} | ${okk?'whole':'CUT '+m.cut.join(', ')} |`);
   if(SHOT&&lifted===1)await p.screenshot({path:`${SHOT}/toncut-${dev}.png`});
   await p.mouse.click(5,vp.height-5).catch(()=>{});await p.waitForTimeout(400)}}
 if(lifted<2){bad++;TAB.push(`| ${dev} | (only ${lifted} plaques lifted) | | | FAIL |`)}if(errs.length){bad++;TAB.push(`| ${dev} | page errors ${errs.slice(0,2).join(' / ')} | | | FAIL |`)}await p.close()}
await b.close();console.log('| device | plaque | kind | width | Tốn |\n|---|---|---|---|---|\n'+TAB.join('\n'));console.log(bad?`FAIL ${bad} / ${tot}`:`ALL PASS ${tot}/${tot}`);process.exit(bad&&!process.env.REPORT_ONLY?1:0)})();
