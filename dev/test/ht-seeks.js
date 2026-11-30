/* review/e2-ht-seeks (owner OD 30/11 ~18:10Z, MAIN 217 «HT-SEEKS»): the Emperor comes because he misses her.
   Checks (Fold 755x1000 + iPad 1180x820): (1) the old flat tea card is gone (empTeaCard, BAL.visit.tea); (2) the «nhớ» weight follows BAL.htSeek
   (Sủng gate, tuần since last seen, art bậc) and both doors (approach pool AP_MK.empTea, agent day AGRUN emp:tea) build the card;
   (3) ONE set of 3 (nhẹ · vừa · nặng), each tier's result named in the Sổ ghi and the Sủng change = the card's number (thành + bại);
   (4) rival cut-in (law 1) halves the gain and is named; (5) NPC path + her «Tin đồn» set (two-way); (6) STORY-SPINE event ctm:htseek;
   (7) old save (with a queued old ap.empTea card, no htsN / htsPl) loads and plays. Shots go to $SHOTS (scratch, never git).
   usage: node dev/test/ht-seeks.js   (build first: python3 dev/build/assemble.py) */
const {chromium}=require('playwright');const SV=require('./coop-serve.js');const T=[];const ok=(c,n,x)=>T.push([c?'PASS':'FAIL',n,x==null?'':String(x).slice(0,260)]);
const SHOTS=process.env.SHOTS||'';
(async()=>{const b=await chromium.launch();
 for(const [dev,w,h] of [['fold',755,1000],['ipad',1180,820]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block',reducedMotion:'reduce'});await SV.serve(ctx);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.goto(SV.BASE+'dev/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof htsCard==='function',null,{timeout:120000});await p.waitForTimeout(2500);
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__forceOrigin='tt';start()});
 await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.name,null,{timeout:90000});await p.waitForTimeout(2500);
 for(let j=0;j<8;j++){const t=await p.evaluate(()=>{const M=document.getElementById('modal');if(!M||M.hidden)return '';const b=[...M.querySelectorAll('.opt:not([disabled])')].find(b=>/Nhận thân phận|Vào cung ngay/.test(b.innerText))||M.querySelector('.opt:not([disabled])')||M.querySelector('#mclose');if(!b)return '';const x=b.innerText.slice(0,30);b.click();return x});if(!t)break;await p.waitForTimeout(1200)}
 await p.evaluate(()=>{window.__clean=()=>{try{if(typeof kmReset==='function')kmReset()}catch(e){}Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('[id^=kroul],.kroul,#dawn,#kload,.kmov,.kfoc').forEach(e=>e.remove())};__clean();window.__snap=JSON.stringify(S)});
 const r=await p.evaluate(()=>{__clean();BAL.dlgs.on=false;
  const H=BAL.htSeek,o={};o.gone=typeof empTeaCard==='undefined'&&!(BAL.visit&&BAL.visit.tea);
  S.sung=H.minSung-1;o.gate=htsMiss(S)===0;S.turn=Math.max(S.turn||0,6);S.sung=50;S.arts.ky=3;S.htsW=wk();delete S.htsPl;const m0=htsMiss(S);S.htsW=wk()-4;const m4=htsMiss(S);
  o.w={m0,m4,exp0:Math.round(H.wS*50+H.wA*3),exp4:Math.round(H.wS*50+H.wG*4+H.wA*3)};o.wOk=m0===o.w.exp0&&m4===o.w.exp4;
  const a=AP_MK.empTea({});o.pool=!!(a&&a.opts&&a.opts.length===3);const c=(()=>{const q0=Q.length;AGRUN["emp:tea"](S.emp,S);return Q.length>q0?Q[Q.length-1]:null})();
  o.day=!!(c&&c.opts&&c.opts.length===3);o.names=(c&&c.opts||[]).map(x=>x.n);o.tiers=o.names.map(n=>(n.match(/· (nhẹ|vừa|nặng)$/)||[])[1]).join(',');Q.length=0;return o});
 ok(r.gone,`${dev}: old flat tea card + BAL.visit.tea gone (law 14)`);ok(r.gate,`${dev}: under BAL.htSeek.minSung he does not miss her`);
 ok(r.wOk,`${dev}: «nhớ» weight = BAL.htSeek (Sủng + tuần unseen + art bậc)`,JSON.stringify(r.w));
 ok(r.pool&&r.day,`${dev}: both doors build the 3-option card (approach pool + agent day)`);ok(r.tiers==='nhẹ,vừa,nặng',`${dev}: ONE set nhẹ · vừa · nặng`,r.names.join(' | '));
 /* (3) each tier × thành/bại: Sủng change = shown number, result named in the log */
 for(const [i,win,warm] of [[0,1,1],[0,1],[1,1],[1,0],[2,1],[2,0]]){
  
  const x=await p.evaluate(([i])=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=50;S.arts.ky=3;S.arts.cam=0;S.arts.thi=0;S.arts.hoa=0;S.suc=80;for(const v of rivals)v.ghen=0;S.htsPl={k:'ky',at:'home',w:wk()};
   const c=htsCard();Q.push(c);showModal();window.__hs={s0:S.sung,q0:S.logSeq||0};return c.opts[i].x},[i]);
  await p.evaluate(win=>{window.__R=Math.random;Math.random=()=>win?0.001:0.999},win);
  let vis=false;for(let t=0;t<6&&!vis;t++){await p.waitForTimeout(900);vis=await p.evaluate(()=>{const M=document.getElementById('modal');const ok=!M.hidden&&Q[0]&&/^Hoàng thượng/.test(Q[0].t)&&!!M.querySelector('.opts > button');
   if(!ok){/* another card / panel came first (week start notices): put ours back on top */const c=Q.find(q=>q&&/^Hoàng thượng/.test(q.t));document.querySelectorAll('#dawn,.kmov,.kfoc').forEach(e=>e.remove());Q.length=0;if(c)Q.push(c);showModal()}return ok})}
  const btn=p.locator('#modal .opts > button:not([disabled])').nth(i);const lbl=((await btn.innerText({timeout:4000}).catch(()=>''))||'').replace(/\s+/g,' ');
  await p.waitForTimeout(1500);/* the hand deals in (kit §101 animation): a player taps after it lands */for(let t=0;t<5;t++){const still=await p.evaluate(()=>!!(Q[0]&&/^Hoàng thượng/.test(Q[0].t)&&Q[0].opts&&Q[0].opts.length===3));if(!still)break;const cf=p.locator('#modal .khconf:visible').first();if(t>0&&await cf.count())await cf.click({timeout:4000,force:true}).catch(e=>{});else await btn.click({timeout:6000,force:true}).catch(e=>{});await p.waitForTimeout(1300)}
  if(!vis&&!warm)ok(false,`${dev}: card visible before tap`);
  const q=await p.evaluate(([x,win])=>{Math.random=window.__R;const n=(S.logSeq||0)-window.__hs.q0;const lg=S.logs.slice(0,Math.max(0,n)).join(' ¦ ').replace(/<[^>]*>/g,'');
   const mine=lg.split(' ¦ ').find(l=>/Hoàng thượng (đến|cho người)/.test(l))||'';const want=mine.match(/Sủng ([+\-−]?[\d.]+)/);return{d:S.sung-window.__hs.s0,want:want?+want[1].replace('−','-'):null,lg:mine,card:/Sủng/.test(x)}},[x,win]);
  if(warm)continue;
  if(SHOTS&&!(q.want!=null&&q.d===q.want)){await p.screenshot({path:`${SHOTS}/fail-${dev}-${i}-${win}.png`});q.lg+=' Q='+JSON.stringify(await p.evaluate(()=>({q:Q.map(x=>x&&x.t),h:document.getElementById('modal').hidden,dl:typeof DLGS!=='undefined'&&DLGS.playing})))}
  ok(q.card&&q.want!=null&&q.d===q.want,`${dev}: tier ${i} ${win?'thành':'bại'} (real tap): result named, Sủng ${q.d} applied = ${q.want} named`,q.lg.slice(0,220)+' ‖ '+lbl.slice(0,160))}
 /* (4) cut-in */
 const k=await p.evaluate(()=>{const run=jeal=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=BAL.htSeek.minSung+1;S.arts.ky=3;S.suc=80;const v=liveRivals(true)[0];for(const x of rivals)x.ghen=0;if(jeal){v.ghen=95;v.confined=0}S.htsPl={k:'ky',at:'home',w:wk()};
  const c=htsCard();const R=Math.random;Math.random=()=>0.001;const s0=S.sung,l0=S.logSeq||0;apply(c.opts[1].fx);c.opts[1].go();Math.random=R;const lg=S.logs.slice(0,(S.logSeq||0)-l0).join(' ¦ ').replace(/<[^>]*>/g,'');Q.length=0;return{x:c.opts[1].x,d:S.sung-s0,lg,name:v.name}};
  const a=run(0),b=run(1);return{x:b.x,d:b.d,full:a.d,lg:b.lg,name:b.name}});
 ok(k.x.includes(k.name+' có thể chen ngang')&&k.d<k.full&&k.lg.includes(k.name)&&/chen ngang/.test(k.lg),`${dev}: rival cut-in shown before (Mất) + named after, gain cut`,`d=${k.d} full=${k.full} ${k.lg.slice(0,160)}`);
 /* (5) NPC + her rumour set; (6) story hook */
 const n=await p.evaluate(()=>{__clean();S=JSON.parse(__snap);const v=liveRivals(true)[0];v.sung=60;v.htsPl={k:'cam',at:'vuon',w:wk()};const R=Math.random;Math.random=()=>0.001;const s=htsNpc(v);Math.random=R;
  const hc=Q.find(q=>q&&q.t==='Tin đồn trong cung');const ev=[];addEventListener('ctm:htseek',e=>ev.push(e.detail));Q.length=0;BAL.dlgs.on=false;S.sung=50;S.htsN=0;S.htsPl={k:'ky',at:'home',w:wk()};const f0=htsFirst();const c=htsCard();c.opts[0].go();
  return{s,hc:!!(hc&&hc.opts.length===2),ev,f0,f1:htsFirst()}});
 ok(/Hoàng thượng/.test(n.s),`${dev}: NPC path returns a named line`,n.s);ok(n.hc,`${dev}: she hears (public place) → ONE set Mặc kệ · Ghé qua chen ngang`);
 ok(n.ev.length===1&&n.ev[0].first===true&&n.f0===true&&n.f1===false,`${dev}: STORY-SPINE hook ctm:htseek {first} + htsFirst()`,JSON.stringify(n.ev));
 /* (2b) his day pick follows the «nhớ» weight: she (high Sủng + bậc 5 + long unseen) is picked far more than rivals at the gate */
 const w2=await p.evaluate(()=>{__clean();S=JSON.parse(__snap);S.turn=Math.max(S.turn||0,6);S.sung=85;S.arts.ky=5;S.htsW=wk()-8;for(const v of liveRivals(true)){v.sung=BAL.htSeek.minSung+1;v.htsW=wk();v.teaW=null}S.teaW=null;
  const C=consorts().filter(htsOk);let me=0,n=0;for(let i=0;i<300;i++){const t=mindPickBy(C,x=>htsMiss(x)*empMemF(x),S.emp);if(t){n++;if(t===S)me++}}return{me,n,c:C.length,mS:htsMiss(S),mR:liveRivals(true).map(htsMiss).slice(0,3)}});
 ok(w2.n>0&&w2.me/w2.n>1/Math.max(2,w2.c),`${dev}: his pick follows the BAL «nhớ» weight (she, missed most, picked above an even share)`,JSON.stringify(w2));
 /* (7) old save: a queued old-style ap.empTea card + no HT-SEEKS fields */
 const o=await p.evaluate(()=>{__clean();S=JSON.parse(__snap);const d=JSON.parse(JSON.stringify(ser()));delete d.S.htsN;delete d.S.htsW;delete d.S.htsPl;deser(d);S.sung=55;S.arts.thi=2;
  let card=null,err='';try{card=QRC["ap.empTea"]({})}catch(e){err=String(e)}return{ok:!!(card&&card.opts&&card.opts.length===3),err,miss:htsMiss(S)}});
 ok(o.ok&&!o.err,`${dev}: old save loads; the carried key ap.empTea rebuilds the new card`,JSON.stringify(o));
 /* shot of the card (scene off, the card itself) */
 if(SHOTS){await p.evaluate(()=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=60;S.arts.ky=2;const v=liveRivals(true)[0];v.ghen=90;S.htsPl={k:'ky',at:'home',w:wk()};Q.push(htsCard());showModal()});await p.waitForTimeout(800);
  await p.screenshot({path:`${SHOTS}/hts-${dev}-home.png`});await p.evaluate(()=>{__clean();S.htsPl={k:'thi',at:'thu',w:wk()};S.arts.thi=4;Q.push(htsCard());showModal()});await p.waitForTimeout(800);await p.screenshot({path:`${SHOTS}/hts-${dev}-fetch.png`});
  await p.evaluate(()=>{__clean();BAL.dlgs.on=true;S.htsPl={k:'cam',at:'vuon',w:wk()};Q.push(htsCard());showModal()});await p.waitForTimeout(2500);await p.screenshot({path:`${SHOTS}/hts-${dev}-scene.png`})}
 ok(!errs.length,`${dev}: no page errors`,errs.join(' | '));await ctx.close()}
 await b.close();for(const t of T)console.log(t.join('  '));const f=T.filter(t=>t[0]==='FAIL').length;console.log(`ht-seeks: ${T.length-f}/${T.length} PASS`);process.exit(f?1:0)})();
