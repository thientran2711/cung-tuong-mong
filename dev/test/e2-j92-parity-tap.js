/* E2-J92-PARITY real taps (law 12: Fold 755x1000 + iPad 1180x820, host mode, built root) — the named line on BOTH sides of the same event:
     A  an NPC's lost ngự tứ comes out → the notice she reads names «Sủng -N, bị phạt» (was: no number)
     B  her hidden ngự tứ comes out (she holds no other) → «Tội bất kính» card names the same Sủng (was: never came out) → tap it closed
     C  she is framed, holds a piece → card «Bị tố ăn cắp» → TAP «Trình chứng cứ minh oan» → «Minh oan» card names the framer's Danh + her new evidence
     D  an NPC is framed (same roads) → the Sổ line names the framer's Danh + the NPC's new evidence
   E2-J92-PARITY-2: A = the NPC HID it (her «Giấu đi»), it comes out at due by a real witness; A2 = an NPC whose best road is below Hiểm
     confesses (her «Tự thú»): the Sổ line names Sủng + Danh, no punishment; C1 = her card face names «nắm thêm N chứng cứ về kẻ giá họa» (law 3 before)
   usage: SHOTS=<dir> node dev/test/e2-j92-parity-tap.js   (serves the built root; exit 1 on a fault) */
const {chromium}=require('playwright');const D=require('./lib/device');const fs=require('fs');const path=require('path');
const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const out=process.env.SHOTS||'';if(out)fs.mkdirSync(out,{recursive:true});const res=[];const ok=(c,m)=>{res.push(!!c);console.log((c?'ok   ':'FAIL ')+m)};
 const srv=await D.serveRoot(path.resolve(__dirname,'../..'));const b=await chromium.launch();
 for(const dev of ['fold','ipadAir']){const ctx=await D.newDeviceContext(b,dev);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(240000);
  await p.addInitScript(()=>{window.__toastKeep=1;let a=424242;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
  const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function');await sleep(1500);
  await g.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true;
   const s=document.createElement('style');s.textContent='#kroul,#kload,#klife,.kmov,.kmfls,#kpodov,#dawn,.krbox{display:none!important}';document.head.appendChild(s);S.rank=Math.max(S.rank,6)});
  await sleep(1200);const shot=async n=>{if(out)await p.screenshot({path:path.join(out,`${dev}-${n}.png`)})};
  const vis=()=>g.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));
  /* tap the open card closed (its ✕ / first button, a real tap) until the named card shows: the punishment card of the same event comes first */
  const tapUntil=async re=>{for(let i=0;i<10;i++){await sleep(900);const m=await g.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));if(process.env.DBG)console.log('   seen:',(m.match(/(BÁO|VIỆC|KẾT QUẢ)[^.]{0,70}/g)||[]).join(' / ').slice(0,200));if(re.test(m))return m;
    /* the next card: a real tap on «Tiếp» (result panel) or the kit ✕ of the card on top */
    const nx=g.locator('button:visible',{hasText:/^\s*Tiếp/}).first();if(await nx.count()){await nx.click().catch(()=>{});continue}
    const x=g.locator('button.kit-x:visible, #popx:visible').last();if(await x.count())await x.click().catch(()=>{})}return ''};
  /* A: NPC ngự tứ */
  const A=await g.evaluate(()=>{Q.length=0;try{NT.list.length=0}catch(e){}document.getElementById('modal').hidden=true;const v=liveRivals(true).filter(x=>x.alive&&!x.out)[0];const k=Object.keys(WD_ITEMS).find(k=>WD_ITEMS[k].nt);v.wdNtHide={n:WD_ITEMS[k].n,how:'bị mất',due:0};/* PARITY-2: the NPC took her «Giấu đi» road; it falls due */
   const G={roll,npcTell,npwNm};window.roll=()=>true;window.npcTell=()=>({who:S.maid});window.npwNm=()=>'Tiểu Thúy';try{wdNtMonth(v)}finally{Object.assign(window,G)}
   return{name:v.name,sg:sgOf(v,BAL.eff.j92.sungWdNtMonth).replace(/<[^>]+>/g,''),news:((S.news||[])[0]||{}).t||''}});
  await sleep(600);let t='';const recA=await g.evaluate(()=>(S.hrec||[]).map(r=>r.t).join(' | '));
  ok(A.news.includes(A.sg)&&/bị phạt/.test(A.news),`${dev} A NPC ngự tứ line names «${A.sg}» + bị phạt: «${A.news.replace(/<[^>]+>/g,'').slice(0,110)}»`);
  ok(recA.includes('giấu đi')&&recA.includes(A.sg),`${dev} A the line goes to her Sổ ghi record (news sieve OD 26/11: NPC↔NPC → Sổ ghi, not Tin báo)`);
  /* A2: an NPC confesses (her «Tự thú»): hide odds pushed below Hiểm, she cannot pay a search */
  const A2=await g.evaluate(()=>{const v=liveRivals(true).filter(x=>x.alive&&!x.out)[2];const k=Object.keys(WD_ITEMS).find(k=>WD_ITEMS[k].nt);v.inv=v.inv||[];v.inv.push({k,own:wdKey(v)});v.bac=0;
   const J=BAL.eff.j92,hc=J.wdHideCatch;J.wdHideCatch=90;const r0=roll;window.roll=()=>true;const pk=pick;window.pick=a=>a.find(x=>x.e&&x.e.k===k)||a[0];try{wdNtMonth(v)}finally{window.roll=r0;window.pick=pk;J.wdHideCatch=hc}
   return{sg:sgOf(v,J.sungGo).replace(/<[^>]+>/g,''),dn:balSg(J.danhGo),news:((S.news||[])[0]||{}).t||''}});
  ok(/tự thú/.test(A2.news)&&A2.news.includes(A2.sg)&&A2.news.includes(`Danh ${A2.dn}`)&&/không bị phạt/.test(A2.news),`${dev} A2 NPC «Tự thú» line names «${A2.sg}», Danh ${A2.dn}, không bị phạt: «${A2.news.replace(/<[^>]+>/g,'').slice(0,120)}»`);
  /* B: her hidden ngự tứ comes out */
  await g.evaluate(()=>{document.querySelectorAll('.kntg,.kntrh').forEach(e=>e.remove());S.inv=(S.inv||[]).filter(e=>!(WD_ITEMS[e.k]&&WD_ITEMS[e.k].nt));const w=wdOf(S);for(const sl of ['tram','y'])if(w[sl]&&wdIsNt(w[sl]))w[sl]=null;
   Q.length=0;S.sung=40;S.wdNtHide={n:'Trâm ngọc như ý',how:'bị mất',due:0};const r0=roll;let c=0;window.roll=x=>c++===0?true:r0(x);try{wdNtMonth(S)}finally{window.roll=r0}showModal()});
  await sleep(900);t=await tapUntil(/Tội bất kính/);await shot('B-her-ngutu');const sgB=await g.evaluate(()=>sgStat(BAL.eff.j92.sungWdNtMonth).replace(/<[^>]+>/g,''));
  ok(/Tội bất kính/.test(t)&&/Sủng [−-]\d+, bị phạt/.test(t),`${dev} B her card «Tội bất kính» names the real Sủng change, bị phạt («${(t.match(/Sủng [−-]\d+, bị phạt/)||[''])[0]}»; key ${sgB}, clamped at her Sủng)`);
  await g.locator('button.kit-x:visible, #popx:visible').last().click().catch(()=>{});await sleep(1000);
  ok(!/Tội bất kính/.test(await vis()),`${dev} B tapped closed (kit ✕)`);
  /* C: her trial — tap «Trình chứng cứ minh oan» */
  await g.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true;const a=liveRivals(true).filter(x=>x.alive&&!x.out)[1];window.__fa=a;const k=Object.keys(IT).find(k=>IT[k]&&IT[k].pr>=30&&!(WD_ITEMS[k]&&WD_ITEMS[k].nt));
   S.inv.push({k,h:1,by:key(a),gh:key(a)});a.ev=1;a.schemes=(a.schemes||0)+3;pushDil(mkP('wdframe',{a:key(a),k,lo:0}),'Bị tố ăn cắp');showModal()});
  await sleep(900);await shot('C1-her-trial-card');t=await vis();ok(/Trình chứng cứ minh oan/.test(t),`${dev} C card shows «Trình chứng cứ minh oan»`);

  await g.evaluate(()=>{window.__r0=roll;window.roll=()=>true;window.__mr=Math.random;Math.random=()=>0.001});
  await sleep(800);for(let k=0;k<3;k++){const bt=g.locator('#modal button:visible',{hasText:'Trình chứng cứ minh oan'}).first();if(!(await bt.count()))break;await bt.click().catch(()=>{});await sleep(1500);if(k===0){await shot('C1b-her-card-forward');t=await vis();
    const gainC=await g.evaluate(()=>{const r=window.roll;window.roll=window.__r0;try{return wdClearGain(S,window.__fa,BAL.eff.j92.evSpendEv)}finally{window.roll=r}});const NW=['không','một','hai','ba','bốn','năm'];/* the kit prints small counts as words (VANPHONG) */ok(gainC>0&&(t.includes(`nắm thêm ${gainC} chứng cứ về kẻ giá họa`)||t.includes(`nắm thêm ${NW[gainC]} chứng cứ về kẻ giá họa`)),`${dev} C1 the card brought forward names the evidence she gains when cleared («nắm thêm ${gainC} chứng cứ về kẻ giá họa»)`)}}/* the card fan: a tap brings the card forward, the next chooses it */
  await g.evaluate(()=>{window.roll=window.__r0;Math.random=window.__mr;try{showModal()}catch(e){}});await sleep(700);await shot('C2-her-result');t=(await tapUntil(/Minh oan/))||await vis();await shot('C2-her-minh-oan');
  const C=await g.evaluate(()=>({nm:wdNm(window.__fa),ev:balAb(BAL.eff.j92.evWdFrameResolve),dn:balSg(BAL.rl.j92.danhWdFrameResolve)}));
  ok(/Minh oan/.test(t)&&t.includes(`nắm thêm ${C.ev} chứng cứ`)&&/Danh [−-]\d+/.test(t),`${dev} C after the tap: «Minh oan» names framer Danh ${C.dn} + «nắm thêm ${C.ev} chứng cứ»`);
  await g.locator('#modal button:visible').first().click().catch(()=>{});await sleep(500);
  /* D: an NPC framed, same roads */
  const Dd=await g.evaluate(()=>{const L=liveRivals(true).filter(x=>x.alive&&!x.out);const a=L[1],t2=L[2];const k=Object.keys(IT).find(k=>IT[k]&&IT[k].pr>=30&&!(WD_ITEMS[k]&&WD_ITEMS[k].nt));
   t2.inv=t2.inv||[];t2.inv.push({k,h:1,by:key(a),gh:key(a)});t2.evm=t2.evm||{};t2.evm[key(a)]=1;a.schemes=(a.schemes||0)+3;const G={roll,npcWhy,punish};window.roll=()=>true;window.npcWhy=function(q){if(q==='wdSearch')return null;return G.npcWhy.apply(this,arguments)};
   let l='';try{l=wdFrameResolve(a,t2);log(l)}finally{Object.assign(window,G)}return{l:l.replace(/<[^>]+>/g,''),ev:balAb(BAL.eff.j92.evWdFrameResolve),dn:balSg(BAL.rl.j92.danhWdFrameResolve)}});
  ok(Dd.l.includes(`Danh ${Dd.dn}`)&&Dd.l.includes(`nắm thêm ${Dd.ev} chứng cứ`),`${dev} D NPC trial line names framer Danh ${Dd.dn} + «nắm thêm ${Dd.ev} chứng cứ»: «${Dd.l.slice(0,150)}»`);
  /* E: real tap «Xem đủ trong Sổ ghi» (or the Sổ ghi tab) → both NPC lines are there to read */
  await g.evaluate(()=>{try{showModal()}catch(e){}});await sleep(500);for(let i=0;i<4;i++){const m=await g.evaluate(()=>{const e=document.getElementById('modal');return e&&!e.hidden});if(!m)break;await g.locator('#modal button:visible').first().click().catch(()=>{});await sleep(500)}
  const lk=g.locator('[data-tab="log"]:visible').first();if(await lk.count())await lk.click();else await g.evaluate(()=>{const b=document.querySelector('[data-tab="log"]');if(b)b.click()});await sleep(1200);t=await vis();await shot('E-so-ghi');
  ok(t.includes('giấu đi')&&t.includes(A.sg),`${dev} E Sổ ghi shows the NPC ngự tứ line with «${A.sg}»`);
  ok(t.includes('trình chứng cứ, minh oan được'),`${dev} E Sổ ghi shows the NPC trial line`);
  ok(t.includes('tự thú với Hoàng thượng')&&t.includes(A2.sg),`${dev} E Sổ ghi shows the NPC «Tự thú» line with «${A2.sg}»`);
  ok(errs.length===0,`${dev} no page errors ${errs.slice(0,2).join(' | ')}`);await ctx.close()}
 await b.close();srv.close&&srv.close();const f=res.filter(x=>!x).length;console.log(f?`e2-j92-parity-tap: FAIL ${f}/${res.length}`:`e2-j92-parity-tap: PASS ${res.length}`);process.exit(f?1:0)})();
