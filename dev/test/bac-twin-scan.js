/* E-TIER-B14b bạc-twin gate (law 2 «a bạc road always has another road of matching tier», owner OD 27/11 ~00:46Z; Foreman E C11 ruling Q4 (a)):
   ONE jstory hook (twin6 / altOf67 / twinNpc). On the built game (index.html) every card of the families is made from a real roster and checked:
   - j7c (every J7SEEDS seed), j68c (every composed E68 card), j71c (every festival comp), jworldc (every WC seed): each way that costs Bạc has its
     twin «<way>, không dùng bạc» (jstory twinN) on the SAME card: no Bạc in its cost, more Sức than the bạc way (the Bạc priced by altCost), the same Được line;
     the card keeps BAL.<fam>.tier.length real ways (twins are not a 4th tier);
   - j67 (every ARC67 hồi, wrapped opts67): a hồi with k bạc ways carries ≥ k routes «không dùng bạc» (alt67), each without Bạc; the kept ways
     come first in their own order (S.pl67.i of a kept way never moves);
   - jworldc NPC round (law 1): an NPC with 0 bạc under a bạc stance pays Sức (the twin), never goes below 0 bạc.
   - TIER LADDER (law 2 «cost rises together by tier», Foreman E C13 ruling 28/11 14:48Z): on every card / hồi with ≥2 bạc ways, the twin's Sức
     (the Bạc priced by altCost in the Sức band of the way's tier, BAL.altK.sucMax) rises STRICTLY by tier at EVERY rank 0..BAL.bacTuan.length-1;
     the built twin's Sức at her rank = its own Sức + that price, and carries the tier of its way.
   MUTANTS (must FAIL): MUT=twinoff → BAL.twin.on=false; MUT=flatcap → BAL.altK.sucMax=[20] (the old flat cap).
   usage: node dev/test/bac-twin-scan.js   (from the worktree root, after dev/site/build_site.sh) */
const {chromium}=require('./lib/dlgs-off').pw('off')/* side-line + road dialogue scenes off: this test checks the card (lib/dlgs-off; LC44 restack of road-dialogue r1, law 11) */;const D=require('./lib/device');const path=require('path');
const ROOT=path.resolve(__dirname,'../..');const MUT=process.env.MUT||'';
let fail=0;const ok=(c,m,x)=>{if(!c)fail++;if(!c||process.env.V)console.log((c?'ok   ':'FAIL ')+m+(x!==undefined&&!c?' '+JSON.stringify(x).slice(0,500):''));return c};
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch();const ctx=await D.newDeviceContext(b,'fold',{deviceScaleFactor:1,reducedMotion:'reduce'});
 await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>typeof start==='function'&&document.getElementById('title')&&window.__ctmBuilt===1,null,{timeout:120000});
 const CAP=require('fs').readFileSync(path.join(__dirname,'data/e-tier-b14-twincap.tsv'),'utf8').trim().split('\n').map(l=>l.split('\t')).map(([r,n,ids])=>[+r.replace('rank',''),(ids||'').split(' ').filter(Boolean)]);
 const R=await g.evaluate(([MUT,CAP])=>{try{store.set(NL_KEY,null)}catch(e){}document.getElementById('title').hidden=true;SLOT=3;start();['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
  window.__bot=1;window.quiet=1;S.srv=null;S.rank=Math.max(S.rank||0,3);S.bac=Math.max(S.bac||0,999);if(!S.maid)S.maid=newMaid(nmNew('maid'),50);if((S.staff||[]).length<4)fillStaff(S,true);
  if(MUT==='twinoff')BAL.twin.on=false;if(MUT==='flatcap')BAL.altK.sucMax=[20];
  const NET=[...new Set([].concat(...[J7SEEDS,J68SEEDS,J71SEEDS].flat().map(r=>Object.values(r.roles||{}).flatMap(x=>[].concat(x['nết']||[],x['lòng']||[])))))];const tr0=tr6;tr6=o=>NET;
  const out={card:{},bad:[],lad:{sets:0,bad:[],L:{}},j67:{hoi:0,bac:0,ok:0},npc:null,err:[]};const RK=BAL.bacTuan.length;out.RK=RK;
  const ladder=(fam,id,L)=>{/* L = [[bạc paid (>0), tier]] of one card / hồi: the twin's Sức must rise strictly by tier at every rank */if(new Set(L.map(x=>x[1])).size<2)return;out.lad.sets++;out.lad.L[id]=L;
   for(let rk=0;rk<RK;rk++){const v=L.map(([b,t])=>[t,twinSuc(-b,rk,t)]).sort((a,b)=>a[0]-b[0]);for(let j=1;j<v.length;j++)if(v[j][0]>v[j-1][0]&&!(v[j][1]>v[j-1][1])){out.lad.bad.push([fam,id,'rank '+rk,JSON.stringify(L),JSON.stringify(v)]);return}}};const T=f=>out.card[f]=out.card[f]||{cards:0,bacWays:0,twins:0};
  const sucOf=o=>(o.fx||{}).suc||0;const wOf=o=>String(o.x||'').split(' · kèm')[0];
  const chk=(fam,id,opts,tiers)=>{const t=T(fam);t.cards++;const real=opts.filter(o=>!o.twin);if(real.length!==tiers)out.bad.push([fam,id,'real ways '+real.length]);
   const L=[];real.forEach((o,ti)=>{if((o.fx||{}).bac<0)L.push([-(o.fx||{}).bac,ti])});
   for(const o of real){if(!((o.fx||{}).bac<0))continue;t.bacWays++;const n0=o.n.replace(/ \(mệt\)$/,'');const tw=opts.find(x=>x.twin&&x.n.replace(/ \(mệt\)$/,'')===twinN(n0));
    if(!tw){out.bad.push([fam,id,'no twin «'+n0+'»']);continue}
    if((tw.fx||{}).bac)out.bad.push([fam,id,'twin pays bạc «'+n0+'»']);else if(!(sucOf(tw)<sucOf(o)))out.bad.push([fam,id,'twin Sức not dearer «'+n0+'»']);
    else if(wOf(tw)!==wOf(o))out.bad.push([fam,id,'twin result differs «'+n0+'»',wOf(o),wOf(tw)]);
    else if(tw.tier!==real.indexOf(o)||sucOf(tw)!==sucOf(o)-twinSuc((o.fx||{}).bac,S.rank,tw.tier))out.bad.push([fam,id,'twin Sức ≠ own + altCost of its tier «'+n0+'»',tw.tier,sucOf(o),sucOf(tw)]);else t.twins++}
   if(twinOn())ladder(fam,id,L)};
  try{for(const sd of j7cSeeds()){let C=null;try{C=j7cCast(sd)}catch(e){}if(!C)continue;const d=mkP("j7c",{sid:sd.id,c:C});if(d)chk('j7c',sd.id,d.o,BAL.j7c.tier.length)}}catch(e){out.err.push('j7c '+e.message)}
  try{for(const s of E68){if(!s.cs)continue;let pp=null;for(let k=0;k<12&&!pp;k++)try{pp=s.pp&&s.pp()}catch(e){}/* a card's people are cast at random: retry so every listed set is built */if(!pp)continue;const d=mkP("e68"+s.id,Object.assign({vi:0},pp));if(d)chk('j68c',s.cs,d.o,BAL.j68c.tier.length)}}catch(e){out.err.push('j68c '+e.message)}
  try{const X_=window.J71C_X,SD=window.J71C_SEEDS,L=liveRivals(true);let n=0;for(const id in SD.CI){const sd=SD.CI[id];const fest=sd.fest==="*"?Object.keys(FV7)[0]:sd.fest;
   const m=X_.compCard(fest,{id,b:(sd.roles||{}).B?L[n++%L.length].id:null});if(m)chk('j71c',id,m.opts,BAL.j71c.tier.length)}}catch(e){out.err.push('j71c '+e.message)}
  try{const X_=window.WC_X;const L=liveRivals(true).filter(v=>v&&v.alive);for(const [id,sd] of Object.entries(window.WC_SEEDS)){
   let O=null;const w0={id:-1,k:sd.k,x:{}};let c=null;for(let i=0;i<6&&!c;i++){try{c=X_.wcCast(sd,w0)}catch(e){}}
   if(c){const w={id:-1,k:sd.k,x:{wc:c}};try{O=X_.wcCard(w)}catch(e){O=null}}if(O)chk('wc',id,O.opts,BAL.wc.tier.length);else T('wc').skip=(T('wc').skip||0)+1}}catch(e){out.err.push('wc '+e.message)}
  /* j67: every hồi of every arc, through the wrapped opts67 */
  try{const ok67=typeof v267==='function'&&v267();for(const aid of Object.keys(ARC67)){const a=ARC67[aid];for(const bid of Object.keys(a.B||{})){const A={a:aid,kind:'x',act:{},f:{},sc:0,used:[],hist:[],cur:bid,nb:null,done:0,tag:'',end:'',i:0};
    let L=null;try{L=opts67(A,beatDef67(A,bid))}catch(e){continue}if(!Array.isArray(L))continue;const sil=L.filter(o=>o&&!o.alt67&&o.c&&o.c.bac<0);if(!sil.length)continue;out.j67.hoi++;out.j67.bac+=sil.length;
    const alts=L.filter(o=>o&&o.alt67),first=L.findIndex(o=>o&&o.alt67);const tail=first<0||L.slice(first).every(o=>o.alt67);
    if(twinOn()&&!(ALT67[aid+'.'+bid]||[]).length){const tr=tier67(sil);ladder('j67',aid+'.'+bid,sil.map((o,j)=>[-o.c.bac,tr[j]]).filter(x=>x[1]!=null))}
    if(alts.length>=sil.length&&alts.every(o=>!(o.c&&o.c.bac<0))&&tail)out.j67.ok++;else out.bad.push(['j67',aid+'.'+bid,'bạc ways '+sil.length+' twins '+alts.length+(tail?'':' (alts not last)')])}}if(!ok67)out.err.push('j67 v267 off')}catch(e){out.err.push('j67 '+e.message)}
  /* kỳ ngộ (jky, E-TIER-B14d): every BAL.kyngo.E choice option with its own Bạc cost has a twin (kyTwOk) whose cost carries no Bạc and more Sức
     (own Sức + twinSuc of its tier, kyTier = the NHẸ / VỪA rule of kyngo-eq); encounters with 2 bạc options are laddered like the cards */
  /* «buy» encounters (Foreman E C14 ruling): the piece's runtime price (KY.buyOf: cuPr of a dead consort's piece in the box, nguPr of the Nội vụ phủ rare)
     is Bạc too → the option has its twin (all its Bạc as Sức, no Bạc, the piece still moves); the scan builds each card with a real piece (box / rr) */
  const IK=Object.keys(IT).find(k=>(IT[k].pr|0)>0&&!IT[k].nt);out.buy=[];
  try{const {sc,kyTier,kyTwOk,kyTw,optBac,buyOf}=KY;const t=T('ky');for(const [id,E] of Object.entries(BAL.kyngo.E)){if(!E.o)continue;const b=+String(E.b)[0];
   const buy=E.o.some(O=>O.buy);const X=!buy?{}:E.o.some(O=>O.s==='give')?{box:{e:{k:IK},at:'nvp',why:'dead'}}:{rr:{k:IK,w:0}};const c={id,E,b,F:S,X,W:null};t.cards++;const L=[];
   E.o.forEach((O,i)=>{const C=sc(O.c||{},b),B=optBac(c,i,0);if(buy)out.buy.push({id,opt:i,s:O.s||'buy',own:C.bac||0,price:buyOf(c,i),twin:kyTwOk(c,i)?twinN('opt'+i):'',tier:kyTier(E,i)});if(!(B>0))return;t.bacWays++;if(!kyTwOk(c,i)){out.bad.push(['ky',id,'no twin opt'+i]);return}
    const T2=kyTw(Object.assign({},C),c,i);if(T2.bac||optBac(c,i,1)||!((T2.suc||0)===(C.suc||0)+twinSuc(B,S.rank,kyTier(E,i))&&T2.suc>(C.suc||0)))out.bad.push(['ky',id,'twin cost',C,T2]);else t.twins++;L.push([B,kyTier(E,i)])});
   if(twinOn())ladder('ky',id,L.map(([bb,ti])=>[bb,ti]))}
   /* law 1: an NPC with 0 bạc on a bạc option pays Sức, never Bạc */
   const id=Object.keys(BAL.kyngo.E).find(k=>{const E=BAL.kyngo.E[k];return E.o&&E.o.some(O=>(O.c||{}).bac&&!O.buy&&!O.s)});const E=BAL.kyngo.E[id];const i=E.o.findIndex(O=>(O.c||{}).bac&&!O.buy&&!O.s);
   const v=liveRivals(true).find(x=>x&&x.alive);if(v){v.bac=0;v.suc=60;const E1={w:1,b:'0',o:[E.o[i],E.o[1-i]]};const c1={id,E:E1,b:0,F:v,X:{},W:null};const tw=kyTwOk(c1,0)&&(v.bac||0)<(sc(E1.o[0].c||{},0).bac||0);KY.runOpt(c1,0,tw);out.kyNpc={id,bac:v.bac,suc:v.suc,tw}}}catch(e){out.err.push('ky '+e.message)}
  /* jworldc NPC round: an NPC with no bạc picks only bạc stances → pays the twin's Sức */
  try{const X_=window.WC_X;const sd=Object.values(window.WC_SEEDS).find(s=>s.scope!=='srv'&&Object.values(s.stances).some(st=>(st.loss||{}).bac));
   if(sd){const L=liveRivals(true).filter(v=>v&&v.alive&&!v.confined&&!v.out);L.forEach(v=>{v.bac=0;v.suc=Math.max(v.suc||0,60)});const s0=L.map(v=>v.suc);
    const bk=Object.entries(sd.stances).find(([k,st])=>(st.loss||{}).bac)[0];const sd1=Object.assign({},sd,{stances:{[bk]:sd.stances[bk]}});/* the round can only pick the bạc stance */
    const r=X_.wcRound(sd1,{id:-1,k:sd.k,x:{wc:{id:sd.id}}},{id:sd.id})
    const who=(r&&r[bk])||[];const P=L.filter(v=>who.includes(window.WORLD_X.pid(v)));out.npc={sd:sd.id,n:P.length,neg:P.filter(v=>(v.bac||0)<0).length,paidSuc:P.filter(v=>v.suc<s0[L.indexOf(v)]).length}}}catch(e){out.err.push('npc '+e.message)}
  /* FIX 1 (E-TIER-B14-RV (3)): every set the reviewer listed (dev/test/data/e-tier-b14-twincap.tsv: twins flat at ranks 0/1/2 under the old cap 20)
     is laddered here and its twins rise strictly by tier at THAT rank (built twinSuc of each bạc way's tier) */
  /* a listed j68 set whose card the harness cannot cast (its people are not on the roster: j68c-day-010, j68c-kid-011) is laddered from its seed by the
     same rule the card uses (stance i = tier i, Bạc = loss.bac × BAL.j68c.fx[size].bac) and marked «seed» */
  const seedL=id=>{const r=J68SEEDS.find(x=>x.id===id);if(!r)return null;const L=Object.values(r.stances).map((st,i)=>[((st.loss||{}).bac||0)*j68cStep(r.tier||'m','bac'),i]).filter(x=>x[0]>0);return L.length>1?L:null};
  out.cap={rows:[],miss:[],flat:[],seed:[]};for(const [rk,ids] of CAP)for(const id of ids){let L=out.lad.L[id];if(!L&&(L=seedL(id)))out.cap.seed.push(rk+':'+id);if(!L){out.cap.miss.push(rk+':'+id);continue}
   const v=L.map(([bb,t])=>[t,bb,twinSuc(-bb,rk,t)]).sort((a,b)=>a[0]-b[0]);out.cap.rows.push([rk,id,v.map(x=>'T'+x[0]+' Bạc '+x[1]+'→Sức '+x[2]).join(' · ')]);
   for(let j=1;j<v.length;j++)if(v[j][0]>v[j-1][0]&&!(v[j][2]>v[j-1][2])){out.cap.flat.push([rk,id,JSON.stringify(v)]);break}}
  tr6=tr0;return out},[MUT,CAP]);
 for(const [f,t] of Object.entries(R.card))console.log(`${f}: cards ${t.cards} · bạc ways ${t.bacWays} · with twin ${t.twins}${t.skip?' · not castable '+t.skip:''}`);
 console.log(`j67: hồi with bạc ${R.j67.hoi} · bạc ways ${R.j67.bac} · hồi with a twin per bạc way ${R.j67.ok}`);console.log('npc round: '+JSON.stringify(R.npc));console.log('kỳ ngộ NPC: '+JSON.stringify(R.kyNpc));ok(R.kyNpc&&R.kyNpc.tw&&R.kyNpc.bac===0&&R.kyNpc.suc<60,'kỳ ngộ: an NPC with 0 bạc takes the twin (Sức), keeps 0 bạc',R.kyNpc);console.log(`tier ladder: sets with ≥2 bạc tiers ${R.lad.sets} · not rising ${R.lad.bad.length}`);
 console.log('buy encounters (id · opt · special · own Bạc · buy price · twin · tier):');for(const r of R.buy)console.log(`  ${r.id} · opt${r.opt} · ${r.s} · ${r.own} · ${r.price} · ${r.twin?'twin':'—'} · ${['NHẸ','VỪA'][r.tier]}`);
 const BID=[...new Set(R.buy.map(r=>r.id))];ok(BID.length===8,'8 buy encounters found ('+BID.join(' ')+')',BID);ok(R.buy.every(r=>!(r.own+r.price>0)||r.twin),'every buy option that costs Bạc (own or price) has its twin',R.buy.filter(r=>r.own+r.price>0&&!r.twin));
 if(process.env.CAPV)for(const r of R.cap.rows)console.log('  cap',r.join(' · '));
 const NCAP=CAP.reduce((a,[,ids])=>a+ids.length,0);console.log(`twincap.tsv (reviewer): ${NCAP} set×rank rows · laddered ${R.cap.rows.length} · from seed (not castable) ${R.cap.seed.length} ${R.cap.seed.join(' ')} · not found ${R.cap.miss.length} · not rising ${R.cap.flat.length}`);
 ok(R.cap.miss.length===0&&R.cap.flat.length===0&&R.cap.rows.length===NCAP,'reviewer twincap sets (55/45/45 at ranks 0/1/2) rise by tier',{miss:R.cap.miss.slice(0,8),flat:R.cap.flat.slice(0,6)});
 ok(R.err.length===0,'harness errors',R.err);for(const f of ['j7c','j68c','j71c','wc','ky'])ok(R.card[f]&&R.card[f].cards>0&&R.card[f].bacWays>0,f+' has cards with bạc ways',R.card[f]);
 ok(R.j67.hoi>0,'j67 hồi with bạc found');ok(R.lad.sets>0&&R.lad.bad.length===0,'twin Sức rises strictly by tier at every rank 0..'+(R.RK-1)+' ('+R.lad.bad.length+' sets not rising)',R.lad.bad.slice(0,6));ok(R.bad.length===0,'every bạc way has its twin ('+R.bad.length+' bad)',R.bad.slice(0,12));
 ok(R.npc&&R.npc.n>0&&R.npc.neg===0&&R.npc.paidSuc===R.npc.n,'NPC who cannot pay bạc takes the twin (Sức), none below 0 bạc',R.npc);
 ok(errs.length===0,'page errors '+errs.length+' '+(errs[0]||''));
 console.log(fail?`BAC-TWIN${MUT?' [MUT '+MUT+']':''}: ${fail} FAIL`:`BAC-TWIN${MUT?' [MUT '+MUT+']':''}: ALL PASS`);await b.close();srv.close&&srv.close();process.exit(fail?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
