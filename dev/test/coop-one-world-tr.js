/* coop-one-world: CI guard for the co-op ONE WORLD rule (owner OD:L96 + one-core OD:L1267; review/coop-one-world).
   Two seats on one page, no server: the SAME base week is run as the host (seat a) and as the guest (seat b) with different RNG seeds,
   through the real co-op code paths (COOPW.on, seat, toCanon, the guest's week-end guestNet), then the REAL server merge3.
   Checks, over several weeks AND month ticks (one forced year end):
     1. guards: what the guest's raw endTurn still rolls in the world (table only, for the report: the safety net must take it back);
     2. safety net: the guest's sent week (guestNet) changes NO world path outside her own rows (rl/ro/gp/ep/evm[902]) and the date;
     3. merge: merge3(base, host, guest) == host on every world path (no double count, no guest roll);
     4. her own act after the week end (a dawn dialog that lowers an NPC's Sủng by 5) still lands: merged = host − 5;
     5. old rooms: thIll / cm / men are world keys; a guest whose room base lacks them never writes them, her own ties (menP) stay personal;
     6. single player: worldOn() is true when co-op is off.
   usage: node dev/test/coop-one-world.js   (env W = warm-up weeks, RUNS = base weeks, SEED, QC_WT = worktree to test; ~15 s)
   Go-live gate: dev/tools/quickcheck.d/50-coop-one-world.sh (2 seeds). */
const {chromium}=require('./lib/dlgs-off').pw('tap');/* play bot: a side-line dialogue scene is tapped through like a player (lib/dlgs-off.js) */const path=require('path');
/* env QC_WT (go-live gate): test that worktree's build + server merge; default = this repo */
const ROOT=path.resolve(process.env.QC_WT||path.join(__dirname,'../..'));const {serve,BASE}=require('./coop-serve.js');
(async()=>{const {merge3}=await import(path.join(ROOT,'coop/worker/src/merge.js'));
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820}});await serve(ctx,ROOT);
await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9';});if(process.env.NOFIGS)await ctx.addInitScript(()=>{window.__noFigs=1});
const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message));if(process.env.DBGID){p.on('console',m=>{if(m.text().startsWith('DBG'))console.log(m.text().slice(0,600))});await ctx.addInitScript(([id,k])=>{window.__DBG={id,k}},[process.env.DBGID,process.env.DBGK])}
await p.goto(BASE+'index.html',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>typeof start==='function'&&typeof endTurn==='function'&&window.COOPW&&window.COOP_ONE);
/* B-SEED3-TQ-DRIFT (B-COOP-N14-2): the seeded run must start from the SAME page state on any CPU. The figure lists arrive by fetch after boot (j39 FIGS,
   jfigx FIGXR, jkcg KCHY): f88Draw (an NPC consort's face, jf88) draws from the seeded stream only once FIGS is loaded — on a loaded box the run began before
   the lists came, skipped those draws, and every later roll shifted (seed 3: the Tổng quản died on some runs only). Wait for the lists and a quiet network. */
await p.waitForFunction(()=>typeof FIGS!=='undefined'&&FIGS.length>0&&(typeof figxLoad==='undefined'||figxLoad.ok),null,{timeout:120000}).catch(()=>{});
await p.waitForLoadState('networkidle',{timeout:60000}).catch(()=>{});
const WEEKS=+process.env.W||8,RUNS=+process.env.RUNS||8,SEED=+process.env.SEED||7;
const out=await p.evaluate(([WEEKS,RUNS,SEED])=>{
 let seed=SEED;const TR=window.__TR=[];const who=()=>{const st=(new Error().stack||'').split('\n').slice(3,6).map(x=>x.trim().replace(/^at /,'').replace(/\(.*?:(\d+):\d+\)/,'@$1').replace(/https?:\S+:(\d+):\d+/,'@$1')).join('<');return st};
 const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;if(TR.length<400000)TR.push('R '+who());return seed/2147483648};
 {const pn=performance.now.bind(performance),dn=Date.now;performance.now=()=>{if(window.__TRON&&TR.length<400000)TR.push('P '+who());return pn()};Date.now=()=>{if(window.__TRON&&TR.length<400000)TR.push('D '+who());return dn()};window.__TRON=1}const nat=Math.random;
 if(window.__TRLOG!==0){const l0=log;log=function(h){if(TR.length<400000)TR.push('L '+String(h).replace(/<[^>]+>/g,'').slice(0,90)+' <'+who());return l0.apply(this,arguments)}}/* env TRLOG: every log line too (a state split that draws nothing shows here first) */
 if(window.__noFigs){FIGS=[];FIGIX={};try{FIGXR=[]}catch(e){}try{KCHY=[]}catch(e){}for(const k in FAV)FAV[k]=0}/* env NOFIGS: the run as on a seat whose figure lists never came (B-SEED3-TQ-DRIFT proof: same world draws) */
 const solo=worldOn();Math.random=rnd;/* one seeded run (env SEED): a failure can be replayed */
 /* B-SEED3-TQ-DRIFT: the story rolls outside a rolled life (j67 rnd67: her road → her start arts → her deck) draw crypto by design; a replayable
    run needs them seeded too: crypto.getRandomValues reads its own seeded stream here (never the world's rnd) */
 {let cs=(SEED*2654435761)>>>0;const cg=crypto.getRandomValues.bind(crypto);crypto.getRandomValues=a=>{if(!a||!a.length)return cg(a);for(let i=0;i<a.length;i++){cs=(Math.imul(cs,1664525)+1013904223)>>>0;a[i]=a.BYTES_PER_ELEMENT===1?cs>>>24:a.BYTES_PER_ELEMENT===2?cs>>>16:cs}return a}}
 /* coop-one-world-flake 22/11: the NPC agents (jagent agSlice / jagday agLzRun) decide in 3 ms wall-clock slices (BAL.ag.perf.slice) and leave the
    rest for a setTimeout(0) frame this one sync evaluate never yields: on a loaded CPU fewer NPCs decide, the seeded stream shifts, the run is
    not replayable. window.__agAll (the game's own switch, as the jagent tests use) runs every slice at once: same run on any CPU */
 const ag0=window.__agAll;window.__agAll=1;
 window.__nlInner=1;document.getElementById('title').hidden=true;for(let i=0;i<20&&!(typeof S!=='undefined'&&S&&S.name);i++)start();Q.length=0;
 const drain=()=>{for(let i=0;i<80&&Q.length;i++)Q.shift();S.mg=null};
 /* the night-final step (jnf) holds tối's week end until tonight's flip choice is settled; this probe has no host / no player to answer it:
    mark tonight settled before each week end (a no-op without jnf's nfOn) */
 const nfDone=()=>{if(typeof nfOn==='function'&&typeof wk==='function'){const d=wk();S.nfC=d;S.nfN=d;S.nfX={d,st:'done'};S.nfFin=d}};
 for(let w=0;w<WEEKS;w++){drain();S.buoi=B4L;nfDone();try{endTurn()}catch(e){}drain()}
 const fake=seat=>{COOPW.on=true;COOPW.seat=seat;COOPW.base={P:{},W:{S:{}}};COOPW.sent=-1;COOPW.pend=false;COOPW.p2=false;COOPW.net=null;
  COOP.state.status='open';COOP.state.peerOnline=true;COOP.state.week=0;COOP.state.ended={};COOP.state.you=seat};
 const res=[];
 for(let r=0;r<RUNS;r++){drain();S.buoi=B4L;nfDone();try{endTurn()}catch(e){}drain();
  if(r%2)S.tuan=2;if(r===RUNS-1){S.month=12;S.tuan=2}
  const base=JSON.stringify(ser());
  const runSeat=(seat,sd)=>{quiet=true;try{deser(JSON.parse(base))}finally{quiet=false}Q.length=0;S.mg=null;fake(seat);
   /* the room base holds the world as the host wrote it (HOST_ONLY keys: thIll/cm/men/menG2) */
   if(seat==='b'){const h=JSON.parse(JSON.stringify(res.length?res[res.length-1].hostBaseW:null));COOPW.base.W={S:h||{}}}
   const c0=COOPW.toCanon();seed=sd;Math.random=rnd;let err=null;
   try{S.buoi=B4L;nfDone();endTurn()}catch(e){err=String(e&&e.stack||e)}seed=sd+1;drain();
   const c1=COOPW.toCanon();
   /* her own act after the week end (a dawn dialog): an NPC loses 5 Sủng */
   let act=null;if(seat==='b'){const v=rivals.find(x=>!x.coop&&x.alive&&!x.out&&(x.sung||0)>=10);if(v){v.sung-=5;act=v.id}}
   const pre=COOPW.toCanon();const sent=COOPW.guestNet(JSON.parse(JSON.stringify(pre)));if(window.__DBG){const f=c=>{const v=c.W.R.find(x=>x.id==window.__DBG.id);return v?JSON.stringify(v[window.__DBG.k]):'-'};console.log('DBG',seat,'c0',f(c0),'c1',f(c1),'pre',f(pre),'sent',f(sent),'net0',COOPW.net&&f(COOPW.net.c0),'net1',COOPW.net&&f(COOPW.net.c1))}COOPW.on=false;COOPW.pend=false;COOPW.net=null;return {c0,c1,sent,err,act}};
  const H=runSeat('a',1000+r*7);
  res.push({hostBaseW:H.c0.W.S});
  const G=runSeat('b',5000+r*13);
  res[res.length-1]={H,G,month:r%2||r===RUNS-1};
 }
 /* 5: old room → the guest never writes HOST_ONLY keys when the base lacks them; her ties to the men stay in P */
 quiet=true;try{deser(JSON.parse(JSON.stringify(ser())))}finally{quiet=false}fake('b');COOPW.base={P:{},W:{S:{}}};
 if(!S.men&&typeof menInit==='function'){COOPW.on=false;menInit();COOPW.on=true}
 if(S.men&&S.men[0])S.men[0].tinh=33;
 const old=COOPW.toCanon();COOPW.on=false;
 const mig={hasMenW:'men' in old.W.S,hasCmW:'cm' in old.W.S,hasThIllW:'thIll' in old.W.S,menP:old.P.b.S.menP&&old.P.b.S.menP.m0,menInP:'men' in old.P.b.S};
 /* round trip: the host's men (world part, other names) + her own ties → her local S.men */
 let rt=null;try{const C2=JSON.parse(JSON.stringify(old));const hm=JSON.parse(JSON.stringify(S.men||[])).map(m=>{for(const f of ['tinh','letters','trysts','knowsMe','af'])delete m[f];m.name='Host '+m.id;return m});
  C2.W.S.men=hm;C2.W.S.cm={th:{lv:3,why:'x'},hh:{lv:0,why:''}};COOPW.on=true;COOPW.seat='b';COOPW.fromCanon(C2);COOPW.on=false;
  rt={name:S.men&&S.men[0]&&S.men[0].name,tinh:S.men&&S.men[0]&&S.men[0].tinh,cmTh:S.cm&&S.cm.th&&S.cm.th.lv,seen:!!(S.cm&&S.cm.seen)}}catch(e){rt={err:String(e)}}
 mig.rt=rt;
 Math.random=nat;window.__agAll=ag0;window.__TRON=0;return {res,mig,solo,after:worldOn(),TR}},[WEEKS,RUNS,SEED]);
/* ---- analysis in node ---- */
/* her own rows on each NPC: rl/ro/gp/ep/evm[her pid] (PID below). coop-one-world-flake 22/11: these maps were skipped WHOLE, so an NPC's
   proof on another NPC (evm[npc id], world) went unchecked, while flat() writes an EMPTY map as one '{}' leaf: evm {} at base -> {902:n} in
   her week (an NPC found proof on HER: her own row) read as "R.evm changed" (the seed-3 flake). Now: every key inside is checked (her pid
   keys skipped by PID), and the empty-map leaf of these five maps is not a value (its keys, when any, are compared one by one). */
const OWN=/^\.R\[#\d+\]\.(rl|ro|gp|ep|evm)$/;const DATE=/^\.S\.(year|month|tuan|turn|cnews)\b/;
function flat(o,pre,acc){if(o&&typeof o==='object'){if(Array.isArray(o)&&o.length&&o.every(e=>e&&typeof e==='object'&&e.id!=null)){for(const e of o)flat(e,pre+'[#'+e.id+']',acc);return acc}
 /* B-COOP-N14-2 (quickcheck 50 flake «merge differs», S.court.tq, 2/20 under load): a map keyed by people holds the viewer's own key ("me" → 901 on the
    host, 902 on the guest: PID, skipped); when the host's Tổng quản died that week (jmort kill: a NEW officer, af = {}) the merge kept the guest's relabelled
    902 copy of the SAME "me" entry → af {902:n} vs the host's {} = one '{}' leaf, while every PID leaf is skipped. In a real room both seats map "me" to the
    same pids and the merge gives {} (rule eq(b, base) → a). So the empty-map leaf counts only the NON-viewer keys: a map with only PID keys is '{}' too. */
 const ks=Object.keys(o);if(!ks.filter(k=>!/^90[12]$/.test(k)).length)acc[pre]=Array.isArray(o)?'[]':'{}';for(const k of ks)flat(o[k],pre+'.'+k,acc);return acc}acc[pre]=JSON.stringify(o);return acc}
const fl=W=>flat({S:W.S,R:W.R},'',{});
/* per-viewer keys: her rows and any "me" key / value mapped to a pid (jcoopworld mapMe) differ by seat in this one-page probe */
const PID=/\.90[12](\.|$)/;
const skip=(k,v)=>OWN.test(k)||DATE.test(k)||PID.test(k);
const top=k=>{let m=k.match(/^\.R\[#\d+\]\.([^.\[]+)/);if(m)return 'R.'+m[1];m=k.match(/^\.S\.([^.\[]+)(\.[^.\[]+)?/);if(m)return 'S.'+m[1]+(m[1]==='emp'||m[1]==='court'?m[2]||'':'');return k.slice(0,30)};
/* self-check of the compare (coop-one-world-flake): an empty own map that fills with HER row is no world change; an NPC key in it is */
{const d=(a,b)=>{const x=fl({S:{},R:[{id:5,evm:a}]}),y=fl({S:{},R:[{id:5,evm:b}]});return [...new Set([...Object.keys(x),...Object.keys(y)])].filter(k=>!skip(k)&&x[k]!==y[k])};
 const own=d({},{902:2}),npc=d({},{41:1}),gone=d({902:1},{});
 {/* B-COOP-N14-2: a people-keyed world map with only the viewer's key equals an empty one; an NPC key still counts */const f=(a,b)=>{const x=fl({S:{c:{af:a}},R:[]}),y=fl({S:{c:{af:b}},R:[]});return [...new Set([...Object.keys(x),...Object.keys(y)])].filter(k=>!skip(k)&&x[k]!==y[k])};const pv=f({},{902:-4}),nk=f({},{8:1});if(pv.length||nk.join()!=='.S.c.af,.S.c.af.8'){console.log('FAIL: compare self-check (pid map)',JSON.stringify({pv,nk}));process.exit(1)}}
 if(own.length||gone.length||npc.join()!=='.R[#5].evm.41'){console.log('FAIL: compare self-check',JSON.stringify({own,npc,gone}));process.exit(1)}}
const raw={},netBad={},mergeBad={};let actOk=0,actN=0,errN=0;
for(const r of out.res){if(r.H.err||r.G.err){errN++;console.log('ERR',r.H.err||r.G.err)}
 const b0=fl(r.H.c0.W),h1=fl(r.H.c1.W),g0=fl(r.G.c0.W),g1=fl(r.G.c1.W),gs=fl(r.G.sent.W);
 for(const k of new Set([...Object.keys(g0),...Object.keys(g1)])){if(skip(k))continue;if(g0[k]===g1[k])continue;const t=top(k);const c=h1[k]===g1[k]?'same':(h1[k]!==b0[k]?'DIFF':'G');if(c!=='same')raw[t]=(raw[t]||0)+1}
 for(const k of new Set([...Object.keys(g0),...Object.keys(gs)])){if(skip(k))continue;if(g0[k]===gs[k])continue;
  if(r.G.act!=null&&k==='.R[#'+r.G.act+'].sung')continue;netBad[top(k)]=(netBad[top(k)]||0)+1;if(process.env.DBG)console.log('net',k,'g0',g0[k],'g1',g1[k],'sent',gs[k])}
 const M=merge3(r.H.c0.W,r.H.c1.W,r.G.sent.W),mf=fl(M);
 for(const k of new Set([...Object.keys(h1),...Object.keys(mf)])){if(skip(k)||b0[k]!==g0[k])continue;/* a value naming the viewer (who:"me" → pid) differs by seat already at base */if(r.G.act!=null&&k==='.R[#'+r.G.act+'].sung')continue;if(h1[k]!==mf[k])mergeBad[top(k)]=(mergeBad[top(k)]||0)+1}
 if(r.G.act!=null){const id=r.G.act,hv=r.H.c1.W.R.find(x=>x.id===id),mv=M.R.find(x=>x.id===id),bv=r.H.c0.W.R.find(x=>x.id===id);
  /* merge3 rule 1 (A deep-equals B) takes one value when the host's own change happens to equal hers: not a loss of this branch */
  if(hv&&bv&&hv.sung===bv.sung-5){}else{actN++;if(hv&&mv&&mv.sung===hv.sung-5)actOk++;else console.log('act lost',id,hv&&hv.sung,mv&&mv.sung)}}}
const tbl=o=>Object.entries(o).sort().map(([k,v])=>'  '+k.padEnd(26)+v).join('\n')||'  (none)';
require('fs').writeFileSync(process.env.TRF||'/tmp/tr.txt',out.TR.join('\n'));console.log('seed',SEED,'runs',out.res.length,'month runs',out.res.filter(r=>r.month).length);
console.log('1. guest raw endTurn: world paths moved only on the guest / differently (the safety net takes these back):\n'+tbl(raw));
console.log('2. guest sent week, world paths changed vs base:\n'+tbl(netBad));
console.log('3. merged vs host, world paths differing:\n'+tbl(mergeBad));
console.log('4. her act after the week end kept:',actOk+'/'+actN);
console.log('5. old room:',JSON.stringify(out.mig));
console.log('6. worldOn single player:',out.solo,out.after);
const fails=[];
if(errs.length)fails.push('page errors: '+errs.slice(0,3).join(' | '));
if(errN)fails.push('endTurn threw on a seat');
if(Object.keys(netBad).length)fails.push('guest week changes the world');
if(Object.keys(mergeBad).length)fails.push('merge differs from the host');
if(actN&&actOk!==actN)fails.push('guest act lost');
if(!out.mig.rt||out.mig.rt.name!=='Host m0'||out.mig.rt.tinh!==33||out.mig.rt.cmTh!==3)fails.push('men/cm round trip');
if(out.mig.hasMenW||out.mig.hasCmW||out.mig.hasThIllW||out.mig.menInP||(out.mig.menP&&out.mig.menP.tinh!==33))fails.push('old-room migration');
if(!out.solo||!out.after)fails.push('worldOn false in single player');
await b.close();
if(fails.length){console.log('FAIL: '+fails.join('; '));process.exit(1)}console.log('PASS coop-one-world');})();
