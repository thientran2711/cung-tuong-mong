/* B-MAID-ACCUSE shots (r2, self-contained; RV B-RV-2 FAIL «no card» in a fresh container): the two cards an NPC maid's accusation brings to HER as the
   Hoàng hậu — «Cung nữ tố chủ» (jmaidacc PEND.maidAccMe, T1) and «Trình chứng cứ» with a maid asker (jrcv PEND.rcvJudge, «s<sid>» key) — Fold 755x1000 +
   iPad 1180x820, the BUILT root index.html served locally (lib/device serveRoot), opened DIRECT (?khost=0) with the side-line scenes off (lib/dlgs-off).
   Boot = dev/test/cb-shot.js (clear save, start() until not a maid life, hide #title), then every full-screen fixed layer (intro podium «Điện tuyển»,
   roulette, dawn, boot cover) is removed before and after the card is pushed (pushDil(mkP(...))).
   It checks: the card is open, a speaker face (K-SPK-FACE / kitWhoPerson, OD L2429), the option face row Được (law 3; Mất where the option has a loss — «Xét tội theo lời khai» is gain-only), no horizontal overflow,
   no page error. usage: bash dev/site/build_site.sh && node dev/test/maid-accuse-shots.js <outdir>   Look at every picture. */
const {chromium}=require('./lib/dlgs-off').pw('off');const D=require('./lib/device');const fs=require('fs');
const OUT=process.argv[2]||'shots';fs.mkdirSync(OUT,{recursive:true});let bad=0;
const CLEAR=()=>{['kroul','kroulw','dawn','kload','kpodov'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});document.querySelectorAll('.kmov,.kmfls,.kroul').forEach(e=>e.remove());
 for(const e of [...document.body.children]){if(e.id==='modal'||e.querySelector('#tabs')||e.tagName==='SCRIPT'||e.tagName==='STYLE')continue;if(e.id==='title'){e.hidden=true;continue}
  const cs=getComputedStyle(e),r=e.getBoundingClientRect();if(cs.position==='fixed'&&cs.display!=='none'&&r.width*r.height>=innerWidth*innerHeight*.5)e.remove()}};
(async()=>{const srv=await D.serveRoot(process.env.CTM_ROOT||undefined);const b=await chromium.launch();
 for(const [W,H] of [[755,1000],[1180,820]]){const tag=W+'x'+H;
  const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'});
  await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/'});const p=await ctx.newPage();p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await D.openDirect(p,srv.url+'index.html');const g=p;
  await g.waitForFunction(()=>typeof showModal==='function'&&typeof pushDil==='function');await p.waitForTimeout(2500);
  await g.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;try{kitRoulette=o=>{try{o&&o.done&&o.done()}catch(e){}}}catch(e){}
   const t=document.getElementById('title');if(t)t.hidden=true;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}
   Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true;try{NLP=null}catch(e){}const s=document.createElement('style');s.textContent='.kroul{display:none!important}';document.head.appendChild(s);tab='go';render()});
  for(let i=0;i<15;i++){await p.waitForTimeout(400);if(!await g.evaluate(()=>{const s=isSrv();if(s){Q.length=0;try{nlNew()}catch(e){}start()}return s}))break}
  await g.evaluate(()=>{S.rank=7;for(const x of rivals)x.queen=false;try{render()}catch(e){}});await p.waitForTimeout(800);await g.evaluate(()=>{Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true});await g.evaluate(CLEAR);
  for(const k of ['maidAccMe','rcvJudge']){
   const r=await g.evaluate(k=>{Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true;S.rank=7;for(const x of rivals)x.queen=false;
    const cons=liveRivals(true).filter(x=>x&&x!==S&&!x.out&&x.alive!==false&&rkOf(x)>0&&rkOf(x)<6);
    const maidOf=o=>{if(!(o.staff||[]).some(s=>s&&s.role==='maid'))fillStaff(o,true);return (o.staff||[]).find(s=>s&&s.role==='maid')};
    for(const v of cons)try{const K=k61S();const kk=kOf61(v);if(K&&kk)K[kk]=3}catch(e){}/* she knows them (names shown) */
    let d=null,why='';try{if(k==='maidAccMe'){const o=cons[0];const m=maidOf(o);m.sec=Math.max(2,SRVA.accuse.sec);d=mkP(k,{s:m.sid,m:key(o)});if(d)pushDil(d,'Cung nữ tố chủ')}
    else{const o=cons[1];const m=maidOf(o);const t=cons.find(x=>x!==o);d=mkP(k,{k:'trinhhh',a:'s'+m.sid,t:key(t)});if(d)pushDil(d,'Trình chứng cứ')}}catch(e){why=String(e)}
    try{if(Q.length>1)Q.unshift(Q.pop());showModal()}catch(e){why+=String(e)}return d?1:('no pend '+why)},k);
   await p.waitForTimeout(1500);await g.evaluate(CLEAR);await p.waitForTimeout(300);
   await p.screenshot({path:`${OUT}/${tag}-${k}.jpg`,type:'jpeg',quality:72});
   /* a hand too tight for full faces (.opts.khand.khton, KIT §101 CARD FACE): Tốn only on the face, every row on the enlarged card → tap the first card, shoot + read it */
   const tight=await g.evaluate(()=>{const h=document.querySelector('#modal .opts.khand.khton');if(!h)return null;const c=h.querySelector('button');if(!c)return null;const r=c.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
   if(tight){await p.mouse.click(tight[0],tight[1]);await p.waitForTimeout(900);await p.screenshot({path:`${OUT}/${tag}-${k}-big.jpg`,type:'jpeg',quality:72})}
   const m=await g.evaluate(()=>{const M=document.getElementById('modal');if(!M||M.hidden)return null;const tx=M.innerText.replace(/\s+/g,' ');
    const face=[...M.querySelectorAll('img')].some(i=>i.getBoundingClientRect().width>=40);return{tx:tx.slice(0,700),face,duoc:/Được/.test(tx),mat:/Mất/.test(tx)}});
   const o=await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
   console.log(tag,k,r,JSON.stringify(m));if(r!==1||!m){bad++;console.log('FAIL no card')}else{if(!m.face){bad++;console.log('FAIL no speaker face')}if(!m.duoc){bad++;console.log('FAIL face row Được')}}
   if(o>0){bad++;console.log('FAIL overflow',o)}}
  if(errs.length){bad++;console.log('page errors',errs.slice(0,3))}
  await ctx.close()}
 await b.close();srv.close&&srv.close();console.log(bad?`FAIL ${bad}`:'PASS');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
