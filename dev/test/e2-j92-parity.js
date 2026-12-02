/* E2-J92-PARITY — her vs an NPC on the same wardrobe events (j92 + jwd92b), laws 1 / 4 / 11. Report: dev/handover/reports/e2-j92-parity.md.
   Each row runs the SAME event once for her and once for an NPC (or reads the one key) and compares what moves:
     nt-sung     a lost ngự tứ kept quiet comes out: Sủng + punishment level equal both sides; the NPC line names the Sủng change
     nt-dead     her «Giấu đi» road holding no other ngự tứ: the coming-out still happens (was dead behind «holds none»)
     plant-price the monthly NPC plant (jwd92b) pays the act's own price (actBac / econSchemePrice), as her act does
     verdict-key the theft verdict reads ONE key pair (perturbed BAL → both sides move)
     clear-odds  an NPC's defence odds = her card's best road with the same eyes + evidence (and spends a piece on road 1 like her)
     confess     with defence odds at Hiểm or worse the NPC takes her «Nhận lỗi» road (item back, Danh, no punishment)
     clear-fx    cleared: the framer's Danh / grudge / punishment level and the accused's evidence are the same both sides
     accuse-line an NPC accuser's «bỏ qua» line names her Danh as hers does
     typed       no typed numbers left in those spots (source scan)
   E2-J92-PARITY-2 (RV-E2-66 #1 / #3 / #4):
     nt-roads    an NPC's lost ngự tứ takes HER three roads (same keys, best for her): can pay → «Sai người tìm» (Bạc bacFx, found at the same
                 odds her card prints, else hidden for wdFindDue); can't pay → «Giấu đi» (hidden, no punishment yet); hide odds below
                 cut[wdConfessBand] → «Tự thú» (sungGo + danhGo, no punishment, the line names it)
     face-gain   her «Trình chứng cứ» / «Xin tra xét» faces name the evidence she gains when cleared, and the tap gives exactly that
   usage: node dev/test/e2-j92-parity.js [dev/index.html] [build dir]   (exit 1 on any FAIL; FAILS on LIVE 3edaeb16, PASSES on review/e2-j92-parity) */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');const fs=require('fs');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(240000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function');
 const R=await p.evaluate(()=>{
  let seed=7;const rng=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};Math.random=rng;
  SLOT=2;document.getElementById('title').hidden=true;start();Q.length=0;window.__agOff=1;window.__feelOff=1;window.render=function(){};
  S.rank=Math.max(S.rank,6);S.bac=5000;S.sung=60;S.danh=60;
  const base=JSON.stringify(ser());const restore=()=>{quiet=true;deser(JSON.parse(base));quiet=false;Q.length=0};
  const out=[];const row=(id,ok,info)=>out.push({id,ok:!!ok,info});
  const G={roll,npcWhy,npcTell,npwNm,eyes,punPlus,punish,apply,evA,relAdd,hostility,motiveOK:typeof motiveOK==='function'?motiveOK:null,aRoll};
  const reset=()=>{for(const k in G)if(G[k])window[k]=G[k]};
  let LOG=[];const spy=()=>{LOG=[];
   window.punPlus=function(pp,fx,f){LOG.push({k:'pp',who:pp,fx:Object.assign({},fx)});return G.punPlus.apply(this,arguments)};
   window.punish=function(pp,why,sev){LOG.push({k:'pun',who:pp,why,sev});return ''};
   window.apply=function(fx){LOG.push({k:'apply',fx:Object.assign({},fx)});return G.apply.apply(this,arguments)};
   window.evA=function(h,ab,n){LOG.push({k:'ev',h,ab,n});return G.evA.apply(this,arguments)};
   window.relAdd=function(x,y,n){LOG.push({k:'rel',x,y,n});return G.relAdd.apply(this,arguments)}};
  const V=()=>liveRivals(true).filter(v=>v.alive&&!v.out)[0],A2=()=>liveRivals(true).filter(v=>v.alive&&!v.out)[1];
  const ntK=Object.keys(WD_ITEMS).find(k=>WD_ITEMS[k].nt);
  try{
  /* ---- nt-sung / nt-dead ---- */
  restore();{const v=V();v.wdNtHide={n:WD_ITEMS[ntK].n,how:'bị mất',due:0}/* PARITY-2: the NPC hid it (her «Giấu đi»), it falls due */;spy();window.roll=()=>true;window.npcTell=()=>({who:S.maid});window.npwNm=()=>'Tiểu Thúy';
   let news='';const na=newsAdd;window.newsAdd=(pp,k,t)=>{news+=t;return na.apply(this,arguments)};
   try{wdNtMonth(v)}finally{window.newsAdd=na;reset()}
   const npc={sung:(LOG.find(x=>x.k==='pp'&&x.who===v)||{fx:{}}).fx.sung,sev:(LOG.find(x=>x.k==='pun'&&x.who===v)||{}).sev};
   restore();S.inv=(S.inv||[]).filter(e=>!(WD_ITEMS[e.k]&&WD_ITEMS[e.k].nt));const w=wdOf(S);for(const sl of ['tram','y'])if(w[sl]&&wdIsNt(w[sl]))w[sl]=null;
   S.wdNtHide={n:'Trâm',how:'bị mất',due:0};spy();window.roll=()=>true;try{wdNtMonth(S)}finally{reset()}
   const her={sung:(LOG.find(x=>x.k==='pp'&&x.who===S)||{fx:{}}).fx.sung,sev:(LOG.find(x=>x.k==='pun'&&x.who===S)||{}).sev};
   row('nt-dead',her.sung!=null&&!S.wdNtHide,`her hide road, no ngự tứ left: punPlus ${her.sung!=null?'ran':'NEVER ran'} (sung ${her.sung}, sev ${her.sev})`);
   restore();S.inv.push({k:ntK,own:wdKey(S)});S.wdNtHide={n:'Trâm',how:'bị mất',due:0};spy();let c=0;window.roll=()=>c++===0;try{wdNtMonth(S)}finally{reset()}
   const her2={sung:(LOG.find(x=>x.k==='pp'&&x.who===S)||{fx:{}}).fx.sung,sev:(LOG.find(x=>x.k==='pun'&&x.who===S)||{}).sev};
   const nameOk=/Sủng/.test(news)&&/bị phạt/.test(news);
   row('nt-sung',npc.sung===her2.sung&&npc.sev===her2.sev&&nameOk,`her sung ${her2.sung} sev ${her2.sev} · NPC sung ${npc.sung} sev ${npc.sev} · NPC line names Sủng+phạt: ${nameOk} «${news.replace(/<[^>]+>/g,'').slice(0,140)}»`)}
  /* ---- plant-price ---- */
  restore();{const v=V();v.bac=20000;v.malice=100;v.rank=1;v.confined=0;S.rank=Math.max(S.rank,8);S.wdFrame=null;delete v.frA92;delete S.frT92;
   let bac0=null,bac1=null,hit=0,price=null;const ERN=typeof econRoadNpc==='function'?econRoadNpc:null;if(ERN)window.econRoadNpc=()=>'';/* jtamco's hire / tâm cơ road off here: this row compares the act's own price (the road is the same for both, its own test econ-tamco-scan) */
   window.hostility=(a,t)=>a===v&&t===S?100:G.hostility(a,t);
   window.npcWhy=function(k,x){if(k==='wdFrame'){if(x&&x.v===v){hit++;bac0=v.bac;price=actBac('giahoa',v,S);return{tgt:S}}return null}return G.npcWhy.apply(this,arguments)};
   if(G.motiveOK)window.motiveOK=()=>({ok:true,why:'test'});window.aRoll=()=>false;
   const AP=ap;window.ap=function(q,fx){if(q===v&&fx&&fx.bac&&bac0!=null)window.__apTrace=(window.__apTrace||[]).concat([fx.bac+'@'+(new Error().stack.split('\n')[2]||'').trim().slice(0,60)]);return AP.apply(this,arguments)};const wf=wdFrame;window.wdFrame=function(a){const r=wf.apply(this,arguments);if(a===v)bac1=v.bac;return r};
   try{monthTick()}catch(e){out.push({id:'plant-price-err',ok:false,info:String(e&&e.stack||e).slice(0,300)})}finally{window.wdFrame=wf;window.ap=AP;if(ERN)window.econRoadNpc=ERN;reset()}
   const paid=bac0!=null&&bac1!=null?bac0-bac1:null;
   row('plant-price',hit>0&&paid===price&&price>BAL.actBac.giahoa,`monthly plant reached ${hit}× · paid ${paid} · act price at the plant (actBac giahoa v→her) ${price} · base ${BAL.actBac.giahoa} · bạc moves ${(window.__apTrace||[]).join(' ; ')}`)}
  /* ---- verdict-key + clear-odds + confess + clear-fx ---- */
  const itK=Object.keys(IT).find(k=>IT[k]&&IT[k].pr>=30&&!(WD_ITEMS[k]&&WD_ITEMS[k].nt));
  const plantOn=(t,a)=>{t.inv=t.inv||[];t.inv.push({k:itK,h:1,by:key(a),gh:key(a)})};
  const npcTrial=(rollRes,eye,ev)=>{const a=V(),t=A2();plantOn(t,a);if(ev){t.evm=t.evm||{};t.evm[key(a)]=ev}/* evA caps at the framer's real deeds (deedCap): set the held pieces directly */const ev0=evG(t,a);let o=null;spy();
   window.npcWhy=function(k){if(k==='wdSearch')return null;return G.npcWhy.apply(this,arguments)};window.eyes=()=>eye;
   window.roll=x=>{if(o==null)o=x;return rollRes};let line='';try{line=wdFrameResolve(a,t)}finally{reset()}
   return{a,t,o,line:String(line).replace(/<[^>]+>/g,''),ev0,ev1:evG(t,a),L:LOG.slice(),held:t.inv.some(e=>e&&e.gh===key(a)&&e.h)}};
  const herCard=(eye,ev)=>{const a=V();plantOn(S,a);if(ev)a.ev=ev;window.eyes=()=>eye;let d=null;try{d=PEND.wdframe({a:key(a),k:itK,lo:0})}finally{reset()}return{a,d}};
  const herGo=(n,rollRes,eye,ev)=>{const {a,d}=herCard(eye,ev);const op=d.o.find(x=>x.n===n);const ev0=evG(S,a);spy();window.eyes=()=>eye;window.roll=()=>rollRes;try{op.go()}finally{reset()}return{a,L:LOG.slice(),ev0,ev1:evG(S,a)}};
  /* verdict-key: perturb the NPC pair → her guilty card must move with it */
  restore();{BAL.rl.j92.danhWdFrameResolve_2=-13;BAL.eff.j92.sungWdFrameResolve=-7;
   const n=npcTrial(false,2,0);const nfx=(n.L.find(x=>x.k==='pp'&&x.who===n.t)||{fx:{}}).fx;
   restore();BAL.rl.j92.danhWdFrameResolve_2=-13;BAL.eff.j92.sungWdFrameResolve=-7;const h=herGo('Xin Cung Chính ti tra xét',false,2,0);const hfx=(h.L.find(x=>x.k==='apply')||{fx:{}}).fx;
   BAL.rl.j92.danhWdFrameResolve_2=-10;BAL.eff.j92.sungWdFrameResolve=-5;
   row('verdict-key',nfx.danh===hfx.danh&&nfx.sung===hfx.sung&&nfx.danh===-13,`perturbed pair −13/−7 · NPC ${nfx.danh}/${nfx.sung} · her ${hfx.danh}/${hfx.sung}`)}
  /* clear-odds: same eyes (2) and 2 pieces against the framer */
  restore();{const n=npcTrial(false,2,2);restore();const {d}=herCard(2,2);const ps=d.o.filter(x=>x.p!=null).map(x=>x.p);const best=Math.max(...ps);
   const spent=n.ev0-n.ev1;
   row('clear-odds',n.o===best&&spent===1,`her roads ${ps.join('/')} (best ${best}) · NPC rolled ${n.o} · NPC pieces spent ${spent} (her road 1 spends 1)`)}
  /* confess: eyes −10 → defence odds at Mong manh */
  restore();{const n=npcTrial(false,-10,0);const pun=n.L.filter(x=>x.k==='pun'&&x.who===n.t);
   restore();const {d}=herCard(-10,0);const ps=d.o.filter(x=>x.p!=null).map(x=>x.p);const low=Math.max(...ps)<BAL.odds.cut[1];
   row('confess',low&&pun.length===0&&!n.held&&/nhận lỗi/.test(n.line),`her best odds ${Math.max(...ps)} (< ${BAL.odds.cut[1]}: ${low}) · NPC punished ${pun.length}× · item still held ${n.held} · «${n.line.slice(0,120)}»`)}
  /* clear-fx: roll true, with 1 piece (road 1 for both) */
  restore();{const n=npcTrial(true,2,1);const sig=(L,acc,cu)=>{const ev=L.filter(x=>x.k==='ev'&&x.h===acc&&x.ab===cu&&x.n>0).map(x=>x.n);const rel=L.filter(x=>x.k==='rel'&&x.x===cu&&x.y===acc).map(x=>x.n);
     const pun=L.filter(x=>x.k==='pun'&&x.who===cu).map(x=>x.sev);return JSON.stringify({ev,rel,pun})};
   const ns=sig(n.L,n.t,n.a);restore();const h=herGo('Trình chứng cứ minh oan',true,2,1);const hs=sig(h.L,S,h.a);
   row('clear-fx',ns===hs&&ns!==JSON.stringify({ev:[],rel:[],pun:[]}),`NPC ${ns} · her ${hs}`)}
  /* nt-roads */
  {const pickNt=v=>{v.inv=v.inv||[];const e={k:ntK,own:wdKey(v)};v.inv.push(e);return e};const J=BAL.eff.j92;
   const run=(prep,rr)=>{restore();const v=V();prep(v);const e=pickNt(v);const b0=v.bac,s0=v.sung,d0=v.danh;spy();let news='';const na=newsAdd;window.newsAdd=(pp,k,t)=>{news+=t;return na.apply(this,arguments)};
    let ro=null;window.roll=x=>{if(x===J.ntLoss.base||x===J.ntLoss.clumsy)return true;if(ro==null)ro=x;return rr};window.pick=a=>a.find(x=>x.e===e)||a[0];
    try{wdNtMonth(v)}finally{window.newsAdd=na;window.pick=G0pick;reset()}
    return{v,held:(v.inv||[]).includes(e),bac:v.bac-b0,sung:v.sung-s0,danh:v.danh-d0,hide:v.wdNtHide,ro,pun:LOG.filter(x=>x.k==='pun'&&x.who===v).length,news:news.replace(/<[^>]+>/g,'')}};
   const G0pick=pick;const poor=BAL.ag.why.wd.poor;
   const f1=run(v=>{v.bac=poor-J.bacFx+500},true),f0=run(v=>{v.bac=poor-J.bacFx+500},false);
   const her=wdNtRoadOdds(S);restore();const herO=(()=>{const it=Object.values(WD_ITEMS).find(x=>x.nt);const d=PEND.wdnt({k:ntK,how:'bị mất',by:''});return d.o.map(x=>x.p)})();
   const h=run(v=>{v.bac=0},true);
   const hc=J.wdHideCatch;J.wdHideCatch=90;const c=run(v=>{v.bac=0},true);J.wdHideCatch=hc;
   const okF=f1.held&&f1.bac===J.bacFx&&!f1.hide&&f1.ro===wdNtFindOdds(V())&&!f0.held&&f0.hide&&f0.hide.due>=wk()+J.wdFindDue[0]&&f0.hide.due<wk()+J.wdFindDue[0]+J.wdFindDue[1]&&f0.pun===0;
   const okH=!h.held&&h.hide&&h.bac===0&&h.pun===0&&h.hide.due>=wk()+J.wdHideDue[0];
   const okC=!c.held&&!c.hide&&c.sung===J.sungGo&&c.danh===J.danhGo&&c.pun===0&&/tự thú/.test(c.news)&&/Sủng/.test(c.news)&&/Danh/.test(c.news);
   const okO=herO[1]===her.find&&herO[2]===her.hide;
   row('nt-roads',okF&&okH&&okC&&okO,`find(rich): kept ${f1.held} bạc ${f1.bac} odds ${f1.ro}=${wdNtFindOdds(V())} · find fails: hidden due ${f0.hide&&f0.hide.due-wk()} (wdFindDue ${J.wdFindDue}) pun ${f0.pun} · hide(poor): held ${h.held} due ${h.hide&&h.hide.due-wk()} pun ${h.pun} · confess(hide odds 10): sung ${c.sung} danh ${c.danh} pun ${c.pun} «${c.news.slice(0,110)}» · her card odds ${herO.join('/')} = ${her.find}/${her.hide}`)}
  /* face-gain: the face number = what the tap really gives (jcharge's per-charge evA, real deeds = old schemes), road 1 after its spend */
  {const R1='Trình chứng cứ minh oan',R2='Xin Cung Chính ti tra xét';
   const one=(n,ev,sch)=>{restore();const a=V();a.schemes=sch;a.dws=0;const {d}=herCard(2,ev);const op=d.o.find(x=>x.n===n);if(!op)return{face:-1,got:-2,j:'(no road)'};const m=/nắm thêm (\d+) chứng cứ/.exec(op.j67||'');
     restore();const a2=V();a2.schemes=sch;a2.dws=0;const g=herGo(n,true,2,ev);const spent=n===R1&&g.ev0>0?1:0;const wit=JSON.stringify(S.ewc||{});return{face:m?+m[1]:0,got:g.ev1-g.ev0+spent,j:op.j67}};
   const C=[[R2,0,0],[R2,2,1],[R1,2,1],[R2,1,3],[R1,1,3],[R2,4,3],[R1,6,3],[R2,30,1],[R1,30,1]].map(([n,ev,sch])=>Object.assign({n:n===R1?'r1':'r2',ev,sch},one(n,ev,sch)));
   const ok=C.every(c=>c.face===c.got)&&C.some(c=>c.got>0)&&C.filter(c=>c.got===0).length>=2;
   row('face-gain',ok,C.map(c=>`${c.n} ev${c.ev}/sch${c.sch}: face ${c.face} got ${c.got}`).join(' · ')+` «${C[4].j.replace(/<[^>]+>/g,'').slice(0,110)}»`)}
  /* accuse-line */
  restore();{const a=V(),t=A2();const g={wdCause,wdStatus};window.wdCause=()=>({st:'over'});window.wdStatus=()=>'over';window.aRoll=()=>false;let l='';
   try{l=String(wdAccuse(a,t)).replace(/<[^>]+>/g,'')}finally{window.wdCause=g.wdCause;window.wdStatus=g.wdStatus;reset()}
   row('accuse-line',/Danh/.test(l),`NPC accuser «bỏ qua» line: «${l.slice(0,140)}»`)}
  }catch(e){out.push({id:'ERR',ok:false,info:String(e&&e.stack||e).slice(0,500)})}
  return out});
 /* typed: source scan */
 const BD=process.argv[3]||path.join(__dirname,'../build');/* 2nd arg: the source dir that built the page (LIVE run) */const src=fs.readFileSync(path.join(BD,'j92.js'),'utf8'),wb=fs.readFileSync(path.join(BD,'jwd92b.js'),'utf8');
 const T=[['wdNtMonth NPC sung:-6',/sung:-6\b/],['wdNtMonth clumsy 2.5/.8',/clumsy\?2\.5:\.8/],['warn eyes·6 / watcher 15',/eyes\(S\)\*6\+\(watcher\(\)\?15:0\)/],
  ['defence typed 25',/clearBase\+25\+/],['defence typed 15/10',/\(tr\?15:0\)\+\(lo\?ev\*10:0\)/],['NPC defence ·10',/wdFrameEv\(t,a,e\)\*10/],['framer punish typed 2',/punish\(cu,"giá họa vu oan",2\)/],['hide punish typed 2',/tội bất kính",2\)/],
  ['monthly plant wdFrame direct',/const x=wdFrame\(v,t\)/],
  /* PARITY-2 (RV-E2-66 #4 + law 11 scan) */['wdnt odds 50+eyes·5',/oddsCl\(50\+eyes/],['quốc-tang hặc punish 2',/quốc tang",2\)/],['find due 3+R(4)',/wk\(\)\+3\+R\(4\)/],['frame due 1+R(2)',/wk\(\)\+1\+R\(2\)/],
  ['guess wit 35',/witOf\(obs\)<35/],['frame item pr 30',/pr>=30/],['mind malice 50',/malice\|\|0\)>=50/],['hặc ghen 70 / weights',/g>=70|\.4\+h\/100/],['sell loyalty 50/40/3',/ag\.loyal:50\)-40\)\/3/],
  ['NPC ngự tứ: no road (straight to npcTell)',/wdNtRemove\(p,x\.e,how\);const tl=npcTell/],
  /* RV-E2-74 */['seen window 12',/wk\(\)-r\.w<=12/],['vượt-phẩm hặc punish 0',/vượt phẩm",0/]];
 const hits=T.filter(([n,re])=>re.test(src)||re.test(wb)).map(x=>x[0]);R.push({id:'typed',ok:hits.length===0,info:hits.length?'still typed / one-sided: '+hits.join('; '):'none left'});
 if(errs.length)R.push({id:'pageerror',ok:false,info:errs.slice(0,3).join(' | ')});
 let fail=0;for(const r of R){console.log((r.ok?'PASS ':'FAIL ')+r.id.padEnd(12)+' '+r.info);if(!r.ok)fail++}
 console.log(fail?`e2-j92-parity: ${fail} FAIL of ${R.length}`:`e2-j92-parity: ALL ${R.length} PASS`);await b.close();process.exit(fail?1:0)})();
