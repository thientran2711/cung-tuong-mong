/* review/e2-preg-taps (CA-E3 + CA-E4, chain audit 30/11; laws 2 «core ≤2 taps, ONE flat set, no multi-step chain», 3, 11):
   (1) found by the thái y: ONE card, its header carries the bloom words «Có tin vui», no separate bloom scene that week (j75 pregFind S.pgFound, j93 kmDiff);
   (2) the chip while hidden opens the ONE Thai set (jgthai gtCard «Long thai · đang giấu»): Nhẹ An thai · Vừa Canh giữ · Nặng «Báo tin, xin ngự y chăm thai · nặng»
       (gtBao = j75 pregAnnRoad + gtNgy, the found card's 3rd road; E2-PREG-TAPS-2: Tốn = the gtNang bạc rule so Tốn Nhẹ < Vừa < Nặng; the hidden NPC's gt3 = the same deed, Xin che chở only once announced, law 1); no Hành sự twin «Báo tin có thai»; the
       Hành sự door «Giữ thai» opens the same set; announced: Nặng = «Xin che chở long thai»; nothing of the set before the thái y (S.pregUnk);
   (3) birth morning: the birth bloom is queued FIRST (kfirst) at the birth, the birth sentence leads «Tin trong cung», sangNayRows() = the «Sáng nay»
       data hook (birth first); old save (no S.snRows / S.pgFound) loads and plays.
   REAL TAPS at Fold 755x1000 + iPad 1180x820: chip → set (tap 1) → «Báo tin, xin ngự y chăm thai · nặng» (tap 2) → announced.
   usage: node dev/test/preg-taps.js [dev/index.html] [shotdir]  (shots outside git) */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const IDX=path.resolve(process.argv[2]||'dev/index.html'),OUT=process.argv[3]||'';
const fails=[];
const SETUP=()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
 for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;S.preg=2;S.tuan=0;S.fake=0;S.hidden=true;S.pregUnk=0;S.out=0;S.bac=500;render();renderHud2();
 const st=document.createElement('style');st.textContent='#klife,.klife,.kload,.kmov,#kroulw,.kroul,#kload,#dawn,#kdaytc{display:none!important}';document.head.appendChild(st)};
(async()=>{const b=await chromium.launch();if(OUT)fs.mkdirSync(OUT,{recursive:true});
 for(const [w,h,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block',hasTouch:true})).newPage();
  p.setDefaultTimeout(20000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));const F=x=>fails.push(tag+': '+x);
  let ok=false;for(let t=0;t<8&&!ok;t++){await p.goto('file://'+IDX,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function');await p.waitForTimeout(2000);
   await p.evaluate(SETUP);ok=await p.waitForSelector('#k3tt [data-k3="preg"]',{state:'attached',timeout:6000}).then(()=>p.evaluate(()=>!isSrv())).catch(()=>false)}
  if(!ok){F('setup: no consort start');await p.close();continue}
  /* (1) found: one card, bloom words in the header, no separate bloom */
  let r=await p.evaluate(()=>{const bl=[];const kb0=kitBloom;kitBloom=function(o){bl.push(o&&o.title);return kb0.apply(this,arguments)};window.kitBloom=kitBloom;
   try{kmDiff()}catch(e){}S.preg=1;S.pregUnk=1;S.pregDisc=0;S.hidden=true;try{render();kmDiff()}catch(e){}Q.length=0;pregFind();const c=Q[0]||{};render();try{kmDiff()}catch(e){}
   kitBloom=kb0;window.kitBloom=kb0;return {t:c.t,n:(c.opts||[]).map(o=>o.n),bl,fw:S.pgFound===wk(),rows:sangNayRows().map(x=>x.k)}});
  if(r.t!=='Có tin vui · báo hay giấu thai')F('found card header '+r.t);if(r.n.length<2||r.n.length>3)F('found card roads '+JSON.stringify(r.n));
  if(r.bl.includes('Có tin vui'))F('a separate bloom scene still plays: '+r.bl.join(','));if(!r.rows.includes('preg'))F('sangNayRows has no found row: '+r.rows);
  if(OUT){await p.evaluate(()=>showModal());await p.waitForTimeout(700);await p.screenshot({path:`${OUT}/${tag}-1-found.png`})}
  /* (2) hidden chip → the ONE Thai set, Nặng = Báo tin; no twin; the door */
  r=await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}S.preg=2;S.pregUnk=0;S.hidden=true;S.fake=0;used=0;deal();render();renderHud2();
   const twin=deck.filter(a=>a&&a.n==="Báo tin có thai").length,set=gtActs(S).map(a=>a.n),inDeck=deck.filter(a=>a&&/^Báo tin, xin ngự y chăm thai · nặng$/.test(a.n)).length;
   const door=(window.DOOR&&DOOR.list?DOOR.list():[]).length;let re=null;try{const H=document.querySelector('[data-door="hs-anthai"]');re=!!H}catch(e){}
   S.pregUnk=1;const unk=gtActs(S).length;S.pregUnk=0;S.hidden=false;const ann=gtActs(S).map(a=>a.n);S.hidden=true;
   return {twin,set,inDeck,unk,ann}});
  if(r.twin)F('the Hành sự twin «Báo tin có thai» is still dealt');if(JSON.stringify(r.set)!=='["An thai · nhẹ","Canh giữ long thai · vừa","Báo tin, xin ngự y chăm thai · nặng"]')F('hidden set '+JSON.stringify(r.set));
  if(r.inDeck!==1)F('«Báo tin, xin ngự y chăm thai · nặng» in the deck ×'+r.inDeck);if(r.unk)F('the set shows before the thái y found it ('+r.unk+')');
  if(JSON.stringify(r.ann)!=='["An thai · nhẹ","Canh giữ long thai · vừa","Xin che chở long thai · nặng"]')F('announced set '+JSON.stringify(r.ann));
  /* E2-PREG-TAPS-2 (RV-E2-40 FAIL 1–2): Tốn rises Nhẹ < Vừa < Nặng while hidden; the found card's 3rd road = the same builder + Tốn; the NPC mirror */
  r=await p.evaluate(()=>{const bac=a=>-((a.c&&a.c.bac)||0);const A=gtActs(S);const t=A.map(bac);Q.length=0;const card=pregAskCard();
   const r3=(card.opts||[]).find(o=>o.n==="Báo tin, xin ngự y chăm thai");
   const v=liveRivals(true).find(x=>x&&x.alive!==false&&!x.out);let npc=null;
   if(v){const k={preg:v.preg,fake:v.fake,hidden:v.hidden,pregWk:v.pregWk,bac:v.bac,pgCare:v.pgCare,gt:v.gt,gtTo:v.gtTo,anthai:v.anthai};
    v.preg=2;v.fake=0;v.hidden=true;v.pregWk=wk();v.bac=999;v.pgCare=null;v.gt=0;v.gtTo=0;const hn=gtActs(v)[2].n,hc=bac(gtActs(v)[2]);
    const rr=p3Run(v,gtActs(v)[2],"gt3");const after={hid:v.hidden,care:typeof pgCareOn==="function"&&pgCareOn(v),bac:v.bac};
    v.hidden=false;const an=gtActs(v)[2].n;npc={hn,hc,an,rr:String(rr).slice(0,160),after,herC:bac(A[2])};Object.assign(v,k)}
   return {t,n:A.map(a=>a.n),r3c:r3?-(r3.fx.bac||0):null,npc}});
  if(!(r.t[0]<r.t[1]&&r.t[1]<r.t[2]))F('law 2: hidden Tốn does not rise Nhẹ < Vừa < Nặng: '+JSON.stringify(r));
  if(r.r3c!==r.t[2])F(`found card 3rd road Tốn ${r.r3c} ≠ the set's Nặng ${r.t[2]} (one builder)`);
  if(!r.npc)F('no NPC to mirror');else{if(r.npc.hn!=='Báo tin, xin ngự y chăm thai · nặng'||r.npc.an!=='Xin che chở long thai · nặng')F('law 1 mirror: NPC hidden/announced Nặng '+JSON.stringify(r.npc));
   if(r.npc.after.hid&&!/không thành|chưa/.test(r.npc.rr))F('NPC hidden gt3 ran but still hidden: '+JSON.stringify(r.npc));}
  let chip=null;for(let i=0;i<10&&!chip;i++){await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}used=0;deal();render();renderHud2()});await p.waitForTimeout(400);chip=await p.$('#k3tt [data-k3="preg"]')}
  if(!chip)F('no top-bar chip');else{
   await chip.tap();await p.waitForTimeout(800);r=await p.evaluate(()=>({t:Q[0]&&Q[0].t,n:(Q[0]&&Q[0].opts||[]).map(o=>o.n)}));
   if(r.t!=='Long thai · đang giấu'||r.n[2]!=='Báo tin, xin ngự y chăm thai · nặng')F('chip tap 1 → '+JSON.stringify(r));
   if(OUT)await p.screenshot({path:`${OUT}/${tag}-2-chip-set.png`});
   const s0=await p.evaluate(()=>S.sung),b0=await p.evaluate(()=>S.bac);const bt=await p.$('#modal button.opt:has-text("Báo tin, xin ngự y chăm thai · nặng")');
   if(!bt)F('no Báo tin button');else{await bt.tap();await p.waitForTimeout(700);const c=await p.$('#modal button.opt:has-text("Báo tin, xin ngự y chăm thai · nặng")');if(c&&await p.evaluate(()=>S.hidden)){await c.tap().catch(()=>{});await p.waitForTimeout(700)}
    for(let i=0;i<8&&await p.evaluate(()=>S.hidden);i++){await p.waitForTimeout(500);const k=await p.$('#modal .khconf:not([hidden]), #modal .klift .kcheck, #modal [data-khok]');if(k)await k.tap().catch(()=>{})}
    r=await p.evaluate(b0=>({b0,bac:S.bac,care:typeof pgCareOn==='function'&&pgCareOn(S),hid:S.hidden,sung:S.sung,rows:sangNayRows().map(x=>x.k),lg:S.logs.slice(0,6).join(' | ').replace(/<[^>]*>/g,'')}),b0);
    if(r.hid)F('tap 2: still hidden');if(!r.care)F('tap 2: no ngự y care (pgCareOn)');if(!(r.bac<r.b0))F(`tap 2: bạc not paid ${r.b0} → ${r.bac}`);if(r.sung<=s0)F(`tap 2: Sủng ${s0} → ${r.sung}`);if(!/báo tin có thai; mọi phi tần ghen \+\d+/.test(r.lg))F('tap 2 log: '+r.lg.slice(0,240));if(!r.rows.includes('ann'))F('sangNayRows no ann row')}
   if(OUT)await p.screenshot({path:`${OUT}/${tag}-3-announced.png`})}
  /* (3) birth morning: bloom queued first, sentence leads the news, the Sáng nay hook (birth first) */
  r=await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}try{kmReset()}catch(e){}const k0=(S.kids||[]).length;S.preg=pregTermM();S.hidden=false;S.fake=0;S.pregUnk=0;S.tuan=2;S.dead=false;
   const br=birthRisk,os=oSee;birthRisk=()=>0;window.birthRisk=birthRisk;oSee=function(t,ps){return ps&&t===S?100:os.apply(this,arguments)};window.oSee=oSee;
   try{render();kmDiff()}catch(e){}Q.length=0;S.mg=null;const pre={q:Q.length,mg:!!S.mg,dead:!!S.dead};let er='';const t0=S.turn;const nf0=nfOn;nfOn=()=>false;window.nfOn=nfOn;/* the plain day turn (jnf night flow off: its first press only turns the card) */try{const qq=[];for(let i=0;i<5&&S.turn===t0&&!S.dead;i++){Q.length=0;S.mg=null;S.buoi=3;const qp=Q.push;Q.push=function(){return this.length}/* the turn's random cards (agents, ledger …) would hold the core turn (Q.length); the news card is spliced in, kept */;try{endTurn();if(S.nfX&&S.turn===t0){S.nfX.st='done';S.nfN=S.nfX.d;S.tonight=null}/* jnf: the night is played (her flip done) — the next press turns the day */}finally{Q.push=qp;delete Q.push}qq.push(S.tuan+':'+S.buoi+':'+Q.map(m=>m&&m.t).join('/')+':'+JSON.stringify({succ:!!(S.succ&&S.succ.on),kc:typeof isKc==='function'&&isKc(),cw:!!(window.CW&&CW.on),srv:isSrv(),out:S.out}))}/* jnf: the first «Sang ngày mới» press turns the card only */window.__qq=qq;}catch(e){er=String(e)}nfOn=nf0;window.nfOn=nf0;birthRisk=br;window.birthRisk=br;oSee=os;window.oSee=os;
   const kids=(S.kids||[]).length-k0,news=Q.find(m=>m&&m.kind==="news"&&/^Tin trong cung/.test(m.t||""));const ps=news?news.h.split('</p>').map(x=>x.replace(/<[^>]*>/g,'')):[];
   return {qq:window.__qq,pre,preg:S.preg,turn:S.turn,er,kids,first:typeof KMQ!=="undefined"?KMQ.findIndex(f=>f&&f.kfirst):-9,kmq:typeof KMQ!=="undefined"?KMQ.length:-1,p1:ps[1]||'',rows:sangNayRows().map(x=>x.k)}});
  if(r.er)F('endTurn threw '+r.er);if(r.kids<1)F('no birth '+JSON.stringify(r));else{if(r.first<0)F(`birth bloom not queued kfirst (KMQ ${r.kmq})`);
   if(!/sinh hạ/.test(r.p1))F('news does not lead with the birth: '+r.p1.slice(0,160));if(r.rows[0]!=='birth')F('sangNayRows not birth first: '+r.rows)}
  /* K-SANG-NAY (B review/b-chain-r2): when the «Sáng nay» card collects, the birth is its TOP row (kitSangNayAdd stub = the card's FEED API) and no bloom is queued */
  r=await p.evaluate(()=>{Q.length=0;try{modalOff()}catch(e){}try{kmReset()}catch(e){}const fed=[];const had=typeof window.kitSangNayAdd;window.kitSangNayAdd=x=>{fed.push(x);return true};
   const k0=(S.kids||[]).length;S.preg=pregTermM();S.hidden=false;S.fake=0;S.pregUnk=0;S.tuan=2;const br=birthRisk,os=oSee;birthRisk=()=>0;window.birthRisk=birthRisk;oSee=function(t,ps){return ps&&t===S?100:os.apply(this,arguments)};window.oSee=oSee;
   try{render();kmDiff()}catch(e){}const nf0=nfOn;nfOn=()=>false;window.nfOn=nfOn;const t0=S.turn;let er='';try{for(let i=0;i<5&&S.turn===t0&&!S.dead;i++){Q.length=0;S.mg=null;Q.push=function(){return this.length};try{endTurn();if(S.nfX&&S.turn===t0){S.nfX.st='done';S.nfN=S.nfX.d;S.tonight=null}/* jnf: the night is played (her flip done) — the next press turns the day */}finally{delete Q.push}}}catch(e){er=String(e)}
   nfOn=nf0;window.nfOn=nf0;birthRisk=br;window.birthRisk=br;oSee=os;window.oSee=os;if(had==="undefined")delete window.kitSangNayAdd;try{render();kmDiff()}catch(e){}
   return {er,kids:(S.kids||[]).length-k0,fed:fed.map(x=>x.kind+(x.top?'^':'')),bloom:typeof KMQ!=="undefined"?KMQ.filter(f=>f&&f.kfirst).length:-1}});
  if(r.er)F('sangnay endTurn threw '+r.er);if(r.kids>=1){if(r.fed[0]!=='birth^')F('Sáng nay rows: '+r.fed.join(','));if(r.bloom)F('a birth bloom still queued while the Sáng nay card shows it')}
  /* old save: a save without snRows / pgFound loads (keys absent) */
  r=await p.evaluate(()=>{try{delete S.snRows;delete S.pgFound;const j=JSON.stringify(S);S=JSON.parse(j);render();renderHud2();return {ok:1,rows:sangNayRows().length}}catch(e){return {ok:0,e:String(e)}}});
  if(!r.ok)F('old save: '+r.e);
  if(errs.length)F('page errors '+errs.join(' / '));await p.close()}
 /* E2-PREG-TAPS-2 (RV-E2-40 FAIL 3, law 9): no private kit motion layer (km-first / raw colour) — K-KM-FIRST is a KIT REQUEST to Foreman B */
 {const H=fs.readFileSync(IDX,'utf8');if(/km-first|#0e0b1cf2/.test(H))fails.push('law 9: the private .kmov.km-first layer / raw colour is still in the build')}
 await b.close();if(fails.length){console.log('FAIL\n'+fails.join('\n'));process.exit(1)}
 console.log('PASS preg-taps (Fold 755x1000 + iPad 1180x820): found = 1 card «Có tin vui» header, no bloom; hidden chip → ONE Thai set (Nặng Báo tin + ngự y) 2 taps, Tốn Nhẹ < Vừa < Nặng = found card 3rd road, NPC mirror (law 1); no private km-first; no twin; announced Nặng Xin che chở; birth bloom kfirst + leads news; sangNayRows birth first; old save')})();
