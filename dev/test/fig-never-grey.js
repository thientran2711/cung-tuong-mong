/* dev/test/fig-never-grey.js — review/fig-never-grey (owner 29/11 ~16:45Z, Fold, after «Tải hết»: a KNOWN person stood as the grey silhouette with her name;
   «phải giải quyết cái vấn đề này triệt để ... người chơi là phải bấm thế này bấm thế nọ làm sao?»).
   The line to the picture CDN is DOWN while the stage is built (every fig-/por- picture aborts), then comes back. renderStage is FROZEN after the
   stage is up (nothing rebuilds it: only the fix may bring the pictures back). With 0 player action, within 30 s of the line working, every visible
   KNOWN person on the stage must stand with her own figure (img.figimg, not the j59 silhouette, loaded). Also: a figure file the CDN says is absent
   (404) still ends as the silhouette (no endless asking: at most a few requests). Devices: Fold 755x1000 + iPad 1180x820.
   Then (first size) BUOI=100 buổi of play: every buổi, once the stage settles (≤ 8 s), 0 known people with figure art stand grey or empty.
   usage: [BUOI=100] node dev/test/fig-never-grey.js <index.html> [WxH,...]   exit 1 on FAIL.  MUTATE: run on the LIVE 64444069 index.html → FAIL. */
const {chromium}=(require('./lib/bigpage'),require('./lib/dlgs-off').pw('tap')/* play bot: a side-line / road dialogue scene is tapped through like a player (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */);const path=require('path');const SRC=path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));
const SIZES=(process.argv[3]||'755x1000,1180x820').split(',');const BUOI=+(process.env.BUOI||100);
(async()=>{const b=await chromium.launch();let fails=0,skips=0;const chk=(n,ok,v)=>{console.log((ok?'ok  ':'FAIL')+' '+n+' '+JSON.stringify(v).slice(0,600));if(!ok)fails++};
 for(const wh of SIZES){const [W,H]=wh.split('x').map(Number);const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));let down=true,gone=null;const hits={};
  await p.route(/\/(fig|por)-[^/?]*\.webp/,async r=>{const u=r.request().url();const f=u.replace(/^.*\//,'').split('?')[0];hits[f]=(hits[f]||0)+1;
   if(gone&&f===gone)return r.fulfill({status:404,body:'gone'});if(down)return r.abort('failed');return r.continue()});
  await p.goto('file://'+SRC,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:240000});await p.waitForTimeout(1200);
  await p.evaluate(async()=>{quiet=true;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;await new Promise(r=>setTimeout(r,2500));Q.length=0;document.getElementById('modal').hidden=true});
  await p.evaluate(()=>{['kdaytc','klife','kmrew','kxcatch','rtoast'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()})});
  await p.waitForFunction(()=>typeof FIGS!=='undefined'&&FIGS.length>100,null,{timeout:60000});
  /* build the stage once more during the outage (the figures exist in FIGS now), then freeze every rebuild */
  await p.evaluate(()=>{try{renderStage()}catch(e){}window.__rs0=renderStage;renderStage=function(){window.__rsN=(window.__rsN||0)+1}});
  const state=()=>p.evaluate(()=>{const ppl=curPeople();const out=[];document.querySelectorAll('#tokens .tok').forEach(t=>{const P=ppl[+t.dataset.p];if(!P||P.kind==='chest'||P.kind==='kid'||P.kind==='task')return;
    const who=P.ref||(P.kind==='emp'?S.emp:P.kind==='th'?S.thO:P.kind==='maid'?S.maid:P);let known=true;/* f-pfig-test: a ledger descriptor (npc mm:/sid/c:) stands for its ENTITY (figWho); an unmet stranger's entity is unknown → her silhouette + «Người lạ ???» is right, not a bug */let w2=who;if(P.kind==='npc'&&!P.ref){try{w2=figWho(P)||who}catch(e){}}try{known=typeof kitIsKnown!=='function'||kitIsKnown(w2)}catch(e){}if(!known)return;
    let want='';try{want=figFor(P)||''}catch(e){}if(!want||/unknown-fig/.test(want))return;/* no figure art: the silhouette is right */
    const im=t.querySelector('img.figimg');const r=t.getBoundingClientRect();if(r.width<4)return;
    out.push({n:(t.querySelector('.tag')||{}).innerText?.replace(/\n/g,' ').slice(0,40),want:want.replace(/^.*\//,''),src:im?(im.getAttribute('src')||'').replace(/^.*\//,'').split('?')[0]:'NOIMG',sil:!!(im&&im.classList.contains('j59sil')),ok:!!(im&&im.complete&&im.naturalWidth>0&&!/unknown-fig/.test(im.getAttribute('src')||''))})});return out});
  await p.waitForTimeout(8000);let mid=await state();
  /* f-pfig-test: a random life can stand NO known person with figure art at outage start (only strangers / kids / titles) — the check would then be vacuous.
     Re-roll the life (outage stays on) up to 8 times; still none → SKIP with the reason (never PASS / FAIL on an empty stage). */
  let rolls=0;while(!mid.length&&rolls<8){rolls++;
   await p.evaluate(()=>{try{renderStage=window.__rs0}catch(e){}localStorage.clear();window.__nlInner=1;try{nlNew()}catch(e){}start();window.__nlInner=0;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true});
   await p.waitForTimeout(2500);await p.evaluate(()=>{['kdaytc','klife','kmrew','kxcatch','rtoast'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()})});
   await p.waitForFunction(()=>typeof FIGS!=='undefined'&&FIGS.length>100,null,{timeout:60000});
   await p.evaluate(()=>{try{renderStage()}catch(e){}window.__rs0=renderStage;renderStage=function(){window.__rsN=(window.__rsN||0)+1}});
   await p.waitForTimeout(8000);mid=await state()}
  const seed=await p.evaluate(()=>{try{return String(S.lid||S.id||S.seed||S.name||'?')+' / '+String(S.name||'')}catch(e){return'?'}});console.log(`     life ${seed} · re-rolls ${rolls}`);
  if(!mid.length){console.log(`SKIP ${wh} outage: no known person with figure art stood on the stage in ${rolls+1} lives — nothing to check (not a PASS, not a FAIL)`);skips++;await p.close();continue}
  chk(`${wh} outage: known people with figure art on the stage`,mid.length>0,mid.length);
  console.log('     during outage:',JSON.stringify(mid.map(x=>x.src+(x.sil?'[SIL]':'')).slice(0,8)));
  down=false;const t0=Date.now();let fin=mid;while(Date.now()-t0<30000){fin=await state();if(fin.length&&fin.every(x=>x.ok))break;await p.waitForTimeout(500)}
  const secs=((Date.now()-t0)/1000).toFixed(1);const bad=fin.filter(x=>!x.ok);
  chk(`${wh} line back: every known person shows HER figure within 30 s, 0 player action, no stage rebuild (${secs} s)`,!bad.length&&fin.length>0,bad.length?bad:fin.map(x=>x.src));
  chk(`${wh} no silhouette on a known person with figure art`,!fin.some(x=>x.sil),fin.filter(x=>x.sil));
  /* a figure the CDN says is absent: silhouette, and not asked for ever */
  const tgt=fin[0];if(tgt){gone=tgt.want;const h0=hits[gone]||0;await p.evaluate(g=>{document.querySelectorAll('#tokens img.figimg').forEach(im=>{if((im.getAttribute('src')||'').split('?')[0].endsWith(g))im.src=im.getAttribute('src').split('?')[0]+'?v=404'})},gone);
   await p.waitForTimeout(15000);const st=await state();const me=st.find(x=>x.want===tgt.want);const n=(hits[gone]||0)-h0;
   chk(`${wh} absent file (404): ends as the silhouette, asked a bounded number of times (${n})`,me&&!me.ok&&n<=8,{me,n});gone=null}
  /* 100 buổi of play (pictures answer as from a full «Tải hết» cache): a known person with figure art never stands grey / empty after the stage settles */
  if(BUOI&&wh===SIZES[0]){await p.evaluate(()=>{renderStage=window.__rs0});let grey=[],n=0,seen=0;
   for(let i=0;i<BUOI;i++){await p.evaluate(()=>{try{window.__bot=1;used=4;nextBuoi()}catch(e){}window.__bot=0;Q.length=0;try{if(typeof DIL!=='undefined'&&Array.isArray(DIL))DIL.length=0}catch(e){}const m=document.getElementById('modal');if(m)m.hidden=true;try{render()}catch(e){}});
    let st=[];const t0=Date.now();while(Date.now()-t0<8000){st=await state();if(st.every(x=>x.ok))break;await p.waitForTimeout(250)}
    n++;seen+=st.length;st.filter(x=>!x.ok).forEach(x=>grey.push([i,x.n,x.src,x.want]))}
   chk(`${wh} ${n} buổi: 0 known people with figure art left grey / empty (${seen} person-buổi seen)`,!grey.length&&seen>0,grey.slice(0,8))}
  chk(`${wh} no page errors`,!errs.length,errs.slice(0,3));await p.close()}
 await b.close();console.log(fails?'FIG-NEVER-GREY FAIL '+fails:skips>=SIZES.length?'FIG-NEVER-GREY SKIP (vacuous on every device: no known person with figure art on the stage)':skips?`FIG-NEVER-GREY PASS (${SIZES.length-skips} of ${SIZES.length} devices checked, ${skips} SKIP vacuous)`:'FIG-NEVER-GREY PASS');process.exit(fails?1:0)})();
