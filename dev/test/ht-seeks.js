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
  if(SHOTS&&!(q.want!=null&&q.d===q.want)&&!(q.d===0&&q.want==null)){await p.screenshot({path:`${SHOTS}/fail-${dev}-${i}-${win}.png`});q.lg+=' Q='+JSON.stringify(await p.evaluate(()=>({q:Q.map(x=>x&&x.t),h:document.getElementById('modal').hidden,dl:typeof DLGS!=='undefined'&&DLGS.playing})))}
  /* RV-E2-30 item 3: a Sủng that really lands 0 is printed nowhere (card + result); any other change is named = applied */
  ok((q.card&&q.want!=null&&q.d===q.want)||(q.d===0&&q.want==null&&!/Sủng 0/.test(x+' '+q.lg)),`${dev}: tier ${i} ${win?'thành':'bại'} (real tap): result named, Sủng ${q.d} applied = ${q.want} named (0 = not printed)`,q.lg.slice(0,220)+' ‖ '+lbl.slice(0,160))}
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
 /* (8) RV-E2-30 item 1 (law 6c, OD 30/11 ~18:50Z): the Nhẹ spends 1 REAL tea (jhguest hgTeaUse, best grade first), named before (Tốn) and after;
    Quân Sơn > Long Tĩnh in Ân tình (BAL.htSeek.tea); no tea → «Hầu chuyện» still works; Trà mốc never served; NPC at her palace pours her own */
 const te=await p.evaluate(()=>{const run=keys=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=50;S.an=20;S.suc=80;for(const v of rivals)v.ghen=0;
   S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));S.invS=(S.invS||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));for(const k of keys)S.inv.push({k,from:'test',d:S.turn});
   S.htsPl={k:'ky',at:'home',w:wk()};const c=htsCard();const o=c.opts[0];const a0=S.an,n0=S.inv.length,l0=S.logSeq||0;apply(o.fx);o.go();
   const lg=S.logs.slice(0,(S.logSeq||0)-l0).join(' ¦ ').replace(/<[^>]*>/g,'');return{n:o.n,x:o.x,an:S.an-a0,used:n0-S.inv.length,left:S.inv.filter(e=>e&&IT[e.k]&&IT[e.k].kd==='Trà').map(e=>e.k),lg}};
  const lt=run(['tragoi']),qs=run(['tragoi','trahop']),no=run([]),mo=run(['tramoc']);
  /* RV-E2-34 family (shared helper): tea that sits only in the jstack stack (p.invS) counts and is spent; a 2nd tap on the same last tea finds none (checked at tap) */
  const st=(()=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=50;S.suc=80;for(const v of rivals)v.ghen=0;S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));S.invS=[{k:'tragoi',from:'test',n:1}];
   S.htsPl={k:'ky',at:'home',w:wk()};const c1=htsCard();S.htsPl={k:'ky',at:'home',w:wk()};const c2=htsCard();const x1=c1.opts[0].x,x2=c2.opts[0].x;const l0=S.logSeq||0;c1.opts[0].go();c2.opts[0].go();
   const lg=S.logs.slice(0,(S.logSeq||0)-l0).join(' ¦ ').replace(/<[^>]*>/g,'');return{x1,x2,left:invCount(S,e=>IT[e.k]&&IT[e.k].kd==='Trà'),lg}})();
  __clean();S=JSON.parse(__snap);const v=liveRivals(true)[0];v.inv=(v.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));v.invS=[];v.inv.push({k:'trahop',from:'test'});v.htsPl={k:'cam',at:palaceOf(v),w:wk()};
  const R=Math.random;Math.random=()=>0.999;const s=htsNpc(v);Math.random=R;Q.length=0;
  return{lt,qs,no,mo,st,npc:{s,left:v.inv.filter(e=>e.k==='trahop').length}}});
 ok(/^tốn: 1 gói Trà Long Tĩnh/.test(te.lt.x)&&te.lt.used===1&&/pha Trà Long Tĩnh/.test(te.lt.lg)&&/rương còn 0 món trà/.test(te.lt.lg),`${dev}: Hầu trà spends 1 real tea, Tốn before + named after`,te.lt.x.slice(0,90)+' ‖ '+te.lt.lg.slice(0,200));
 ok(te.qs.used===1&&te.qs.left.join()==='tragoi'&&te.qs.an>te.lt.an,`${dev}: best grade first, Quân Sơn gives more Ân tình than Long Tĩnh (BAL.htSeek.tea)`,`QS +${te.qs.an} LT +${te.lt.an} left ${te.qs.left}`);
 ok(/^Hầu chuyện/.test(te.no.n)&&!/tốn:/.test(te.no.x)&&te.no.an>0&&te.mo.used===0&&/^Hầu chuyện/.test(te.mo.n),`${dev}: no tea (or only Trà mốc) → plain «Hầu chuyện», never blocked, nothing spent`,te.no.x.slice(0,120));
 ok(/^tốn: 1 gói Trà Long Tĩnh/.test(te.st.x1)&&te.st.left===0&&/pha Trà Long Tĩnh/.test(te.st.lg)&&/không còn trà ngon/.test(te.st.lg),`${dev}: stacked tea (jstack) counts + is spent; a 2nd tap on the same last tea finds none (tap-time check, no phantom tea)`,te.st.lg.slice(0,220));
 ok(te.npc.left===0&&/pha Trà Quân Sơn/.test(te.npc.s),`${dev}: NPC at her own palace pours from her own chest (law 1)`,te.npc.s);
 /* (9) RV-E2-30 item 4: the garden line follows the season */
 const se=await p.evaluate(()=>{const o={};for(const m of [1,4,7,10]){__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.month=m;S.htsPl={k:'cam',at:'vuon',w:wk()};const c=htsCard();o[SEASON[m-1]]=(c.h.match(/“([^”]*)”/)||[])[1]||''}return o});
 ok(!/hoa đang nở|hoa xuân/.test(se['Đông']||'')&&/mai/.test(se['Đông']||'')&&/hoa xuân/.test(se['Xuân']||''),`${dev}: garden line is season-true`,JSON.stringify(se).slice(0,250));
 /* (10) RV-E2-38 (law 3 + law 1 + law 11): her rumour set «Tin đồn trong cung» — every number printed = the number applied (her Sủng thành / bại, the rival's
    Sủng cut, the rival's thiện cảm, Đức of «Mặc kệ»), a part that lands 0 is printed nowhere, and her thành REALLY cuts the rival's gain from his seek
    (× BAL.htSeek.cut.k, as a rival's cut-in cuts hers): traits none / nồng nàn / lạnh lùng × her Sủng 40 / 85 × the rival's Sủng 30 / 60 */
 const hr=await p.evaluate(()=>{const rows=[],R=Math.random;const num=(seg,re)=>{const m=seg.match(re);return m?+m[1].replace('−','-'):0};
  for(const tr of ['none','nongnay','lanhlung'])for(const sung of [40,85])for(const vs of [30,60,95])for(const oi of [0,1])for(const win of oi?[1,0]:[1]){__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;
   S.emp.traits=(S.emp.traits||[]).filter(t=>t!=='nongnay'&&t!=='lanhlung');if(tr!=='none')S.emp.traits.push(tr);S.sung=sung;S.duc=sung;S.suc=80;for(const x of rivals)x.ghen=0;
   const v=liveRivals(true)[1];v.sung=vs;v.opa={};v.agw={};v.htsPl={k:'cam',at:'vuon',w:wk()};const g0=v.sung;Math.random=()=>0.001;htsNpc(v);Math.random=R;const g=Math.round(v.sung-g0);
   const hc=Q.find(q=>q&&q.t==='Tin đồn trong cung');if(!hc){rows.push({tr,sung,vs,oi,win,g,none:1,cut:typeof htsHearCut==='function'?htsHearCut(g):-1});continue}const o=hc.opts[oi];
   const s0=S.sung,v0=v.sung,d0=S.duc,a0=aff(v,S),l0=S.logSeq||0;Math.random=()=>win?0.001:0.999;apply(o.fx);o.go();Math.random=R;
   const seg=(o.x.match(win?/thành: ([^·]*)/:/hỏng: ([^·]*)/)||[])[1]||'';const lg=S.logs.slice(0,(S.logSeq||0)-l0).join(' ¦ ').replace(/<[^>]*>/g,'');
   rows.push({tr,sung,vs,oi,win,g,x:o.x,lg,p:[num(seg,/(?:^|, )Sủng\s([+\-−]\d+)/),-num(seg,/Sủng(?: nàng)? -(\d+) \(/),-num(seg,/thiện cảm -(\d+)/),num(seg,/Đức \+(\d+)/)],
    d:[Math.round(S.sung-s0),Math.round(v.sung-v0),Math.round(aff(v,S)-a0),Math.round(S.duc-d0)],cut:typeof htsHearCut==='function'?htsHearCut(g):-1})}
  Q.length=0;return rows});
 const hb=hr.filter(r=>!r.none&&(r.p.join()!==r.d.join()||/Sủng 0|Đức 0|thiện cảm 0/.test(r.x+' '+r.lg)));
 ok(hr.filter(r=>!r.none).length>=24&&!hb.length,`${dev}: rumour set — printed = applied for every part (Sủng / rival Sủng / thiện cảm / Đức), 0 parts never printed (${hr.filter(r=>!r.none).length} states)`,hb.slice(0,2).map(r=>JSON.stringify({p:r.p,d:r.d,x:r.x.slice(0,140),lg:r.lg.slice(0,140)})).join(' ‖ '));
 const hw=hr.filter(r=>!r.none&&r.oi===1&&r.win);
 ok(hw.length&&hw.every(r=>r.d[1]===-r.cut&&r.cut>0&&r.d[1]<0&&/Sủng của .+ -\d/.test(r.lg)),`${dev}: her cut-in REALLY cuts the rival's gain × BAL.htSeek.cut.k (two-way), named after`,hw.slice(0,2).map(r=>`g=${r.g} cut=${r.cut} dV=${r.d[1]} ${r.lg.slice(0,120)}`).join(' ‖ '));
 ok(hr.filter(r=>r.none).every(r=>r.cut===0),`${dev}: no rumour set when the rival got nothing to cut (no cost-only Vừa)`,JSON.stringify(hr.filter(r=>r.none).map(r=>r.g)));
 const km=await p.evaluate(()=>{__clean();S=JSON.parse(__snap);S.sung=40;for(const x of rivals)x.ghen=0;const v=liveRivals(true)[1];v.sung=30;v.htsPl={k:'cam',at:'vuon',w:wk()};const R=Math.random;Math.random=()=>0.001;htsNpc(v);Math.random=R;
  const hc=Q.find(q=>q&&q.t==='Tin đồn trong cung');S.htsPl={k:'ky',at:'home',w:wk()};const c=htsCard();Q.length=0;if(!hc)return{no:1};const M=kitOptModel(hc.opts[1]),Mc=[1,2].map(i=>kitOptModel(c.opts[i]));
  const riv=M.items.find(i=>/^Sủng nàng -/.test(i.p)||(i.p.startsWith(v.name)&&/Sủng -\d/.test(i.p)));return{fail:M.items.filter(i=>i.l==='hỏng').map(i=>i.p),cfail:Mc.map(m=>m.items.filter(i=>i.l==='hỏng').map(i=>i.p).join('|')),riv:riv?riv.p:'',rivSign:riv?kitHintSign(riv.p,riv.l):0}});
 ok(km.fail&&km.fail.some(x=>/phật ý/.test(x))&&km.cfail.every(x=>/ngài/.test(x))&&km.rivSign===1,`${dev}: kit card face reads the Hỏng row of the rumour + her Vừa / Nặng, and the rival's cut as HER gain (KK56 «Sủng nàng −N»)`,JSON.stringify(km).slice(0,240));
 /* (12) RV-E2-44 law 1 mirror: a rival who cuts in on HER seek gains BAL.htSeek.cut.me.sung (as she does when she cuts in), printed «<tên> Sủng +N» = applied = named after; the kit face reads it as the RIVAL's rise (her loss, K-FACE-RCV), apart from her Sủng; the NPC cutter gains too; a cut that leaves her 0 is never «Sủng 0» */
 const cg=await p.evaluate(()=>{const R=Math.random,rows=[];for(const tr of [[],['nongnay'],['lanhlung']])for(const cs of [10,60,95,100])for(const ti of [1,2]){__clean();try{sgLandClr()}catch(e){}S=JSON.parse(__snap);BAL.dlgs.on=false;S.emp.traits=tr.slice();S.sung=50;S.suc=90;for(const x of rivals)x.ghen=0;
   const cv=liveRivals(true)[0];cv.ghen=95;cv.sung=cs;S.htsPl={k:'ky',at:palaceOf(S),w:wk()};const c=htsCard();const o=c.opts[ti];const re=new RegExp('Sủng của '+cv.name+' ([+\\-]\\d+)'),rc=new RegExp(cv.name+' có thể chen ngang thì nàng Sủng ([+\\-]\\d+)');const pc=+((o.x.match(rc)||[])[1]||0);
   const M=kitOptModel(o),it=M.items.find(i=>rc.test(i.p));const c0=cv.sung,l0=S.logSeq||0;Math.random=()=>0.001;o.go();Math.random=R;const lg=S.logs.slice(0,(S.logSeq||0)-l0).join(' ¦ ').replace(/<[^>]*>/g,'');
   rows.push({cs,ti,pc,dc:Math.round(cv.sung-c0),lc:+((lg.match(re)||[])[1]||0),sign:it?kitHintSign(it.p,it.l):(pc?9:-1),own:it?it.p:'',z:/Sủng[\s\u00a0][+\-]?0\b/.test(o.x+' '+lg)})}
  __clean();try{sgLandClr()}catch(e){}S=JSON.parse(__snap);const t=liveRivals(true)[1],cv=liveRivals(true)[0];for(const x of rivals)x.ghen=0;cv.ghen=95;cv.sung=40;t.htsPl={k:'cam',at:palaceOf(t),w:wk()};const c0=cv.sung;Math.random=()=>0.001;htsNpc(t);Math.random=R;Q.length=0;
  return{rows,npc:Math.round(cv.sung-c0)}});
 ok(cg.rows.every(r=>r.pc===r.dc&&r.lc===r.dc&&r.sign===-1&&!r.z)&&cg.rows.some(r=>r.dc>0)&&cg.npc>0,`${dev}: a rival cutting in on her seek gains Sủng (law 1 mirror) — printed = applied = named after, kit face = the rival's rise (her loss); NPC cutter gains too; never «Sủng 0»`,JSON.stringify(cg.rows.filter(r=>!(r.pc===r.dc&&r.lc===r.dc&&r.sign===-1&&!r.z)).slice(0,3))+' npc '+cg.npc);
 /* (11) one REAL tap on the rumour Vừa (thành): the result line names the same numbers the card showed */
 await p.evaluate(()=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=40;S.suc=80;for(const x of rivals)x.ghen=0;const v=liveRivals(true)[1];v.sung=30;v.opa={};v.agw={};v.htsPl={k:'cam',at:'vuon',w:wk()};
  const R=Math.random;Math.random=()=>0.001;htsNpc(v);Math.random=R;const hc=Q.find(q=>q&&q.t==='Tin đồn trong cung');Q.length=0;if(hc)Q.push(hc);showModal();window.__hv={v,s0:S.sung,v0:v.sung,l0:S.logSeq||0,x:hc&&hc.opts[1].x}});
 await p.waitForTimeout(1500);if(SHOTS){await p.locator('#modal .opts > button').nth(1).hover({timeout:3000}).catch(()=>{});await p.waitForTimeout(700);await p.screenshot({path:`${SHOTS}/hts-${dev}-hear.png`})}
 await p.evaluate(()=>{window.__R=Math.random;Math.random=()=>0.001});
 const hbtn=p.locator('#modal .opts > button:not([disabled])').nth(1);for(let t=0;t<5;t++){const still=await p.evaluate(()=>!!(Q[0]&&Q[0].t==='Tin đồn trong cung'));if(!still)break;const cf=p.locator('#modal .khconf:visible').first();if(t>0&&await cf.count())await cf.click({timeout:4000,force:true}).catch(e=>{});else await hbtn.click({timeout:6000,force:true}).catch(e=>{});await p.waitForTimeout(1300);if(SHOTS&&t===0)await p.screenshot({path:`${SHOTS}/hts-${dev}-hear-lift.png`})}
 const ht=await p.evaluate(()=>{Math.random=window.__R;const H=window.__hv;const lg=S.logs.slice(0,(S.logSeq||0)-H.l0).join(' ¦ ').replace(/<[^>]*>/g,'');return{x:H.x,dS:Math.round(S.sung-H.s0),dV:Math.round(H.v.sung-H.v0),lg:lg.split(' ¦ ').find(l=>/chen ngang/.test(l))||lg}});
 const htS=+((ht.lg.match(/: Sủng ([+\-]\d+)/)||[])[1]||0),htV=+((ht.lg.match(/Sủng của .+? (-\d+)/)||[])[1]||0),htC=+((String(ht.x).match(/Sủng(?: nàng)? -(\d+) \(/)||[])[1]||0);
 ok(ht.dV<0&&htV===ht.dV&&-htC===ht.dV&&htS===ht.dS,`${dev}: real tap on «Ghé qua chen ngang · vừa»: card = result line = applied (her Sủng ${ht.dS}, rival ${ht.dV})`,`${String(ht.x).slice(0,140)} ‖ ${ht.lg.slice(0,160)}`);
 /* shot of the card (scene off, the card itself) */
 if(SHOTS){await p.evaluate(()=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=60;S.arts.ky=2;const v=liveRivals(true)[0];v.ghen=90;S.htsPl={k:'ky',at:'home',w:wk()};Q.push(htsCard());showModal()});await p.waitForTimeout(800);
  await p.screenshot({path:`${SHOTS}/hts-${dev}-home.png`});await p.evaluate(()=>{__clean();S.htsPl={k:'thi',at:'thu',w:wk()};S.arts.thi=4;Q.push(htsCard());showModal()});await p.waitForTimeout(800);await p.screenshot({path:`${SHOTS}/hts-${dev}-fetch.png`});
  /* RV-E2-30 item 1: the Nhẹ card with tea (Tốn «1 hộp Trà Quân Sơn ngân châm») and without (plain «Hầu chuyện») */
  for(const [nm,keys] of [['tea',['trahop']],['notea',[]]]){await p.evaluate(keys=>{__clean();S=JSON.parse(__snap);BAL.dlgs.on=false;S.sung=60;S.arts.ky=2;for(const v of rivals)v.ghen=0;
   S.inv=(S.inv||[]).filter(e=>!(e&&IT[e.k]&&IT[e.k].kd==='Trà'));S.invS=[];for(const k of keys)S.inv.push({k,from:'test',d:S.turn});S.htsPl={k:'ky',at:'home',w:wk()};Q.push(htsCard());showModal()},keys);
   await p.waitForTimeout(2200);await p.locator('#modal .opts > button').first().hover({timeout:3000}).catch(()=>{});await p.waitForTimeout(600);await p.screenshot({path:`${SHOTS}/hts-${dev}-${nm}.png`})}
  await p.evaluate(()=>{__clean();BAL.dlgs.on=true;S.htsPl={k:'cam',at:'vuon',w:wk()};Q.push(htsCard());showModal()});await p.waitForTimeout(2500);await p.screenshot({path:`${SHOTS}/hts-${dev}-scene.png`})}
 ok(!errs.length,`${dev}: no page errors`,errs.join(' | '));await ctx.close()}
 await b.close();for(const t of T)console.log(t.join('  '));const f=T.filter(t=>t[0]==='FAIL').length;console.log(`ht-seeks: ${T.length-f}/${T.length} PASS`);process.exit(f?1:0)})();
