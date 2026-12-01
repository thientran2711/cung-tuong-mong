/* ================= jkharm: CHILD HARM ROAD (CONC-UP4, owner OD 30/11 ~13:25Z) =================
   Owner (verbatim): «… mày đã quên mất cái vấn đề bị hãm hại nữa hả? Tức là thường hoàng tử sẽ có khả năng bị hãm hại nhiều hơn công chúa chẳng hạn,
   hoặc là khi mà người công chúa đó được yêu thương nhiều vẫn có khả năng bị hãm hại chẳng hạn. Đó, kiểu như tư chất cao là vẫn có thể bị hãm hại bình thường …»
   RULING (1): NPC consorts plot against the Emperor's children with the REAL acts already in code (j8 ACT kpoison / pond / kframe / ksab, musk for the
   unborn): the act runs through the NPC's own mind road (j40 v.plan → prep tell mindTell → rivalsBuoi → mindRun → runAct → ACT[k].f: the player's own
   odds, caught() guard, evidence evA into the 3 pools, deathSentence / convict when caught, seenNPC news) — no new act, no fake result (law 6).
   Law 1 two-way: her children are targets like every other mother's; she harms others' children by the same acts (door P9 «Hại hoàng tự», jdoor).
   WHO IS TARGETED (BAL.kidHarm.w): threat of a child to the schemer = son base × eldest living son × Thái tử × mother's rank × high aptitude (by what
   the palace can know: the rumoured tư chất tcR, else tc) — a much-loved (fond) or high-aptitude công chúa above an ordinary one; per mother the
   threats add up and × (1 + perKid × (children − 1)): a mother of many is a bigger target (the natural brake).
   WHO PLOTS: every living consort (not in the cold palace, not confined, no plan in hand) each month: motive = Σ threat × her stake (own sons /
   only daughters / childless) × her grudge (oán) × her nết (BAL.kidHarm.trait) × friendship (thân → friendW); chance = rate × motive, capped (pMax).
   Numbers: BAL.kidHarm (jbal2.js). No UI: the deeds speak through the existing news / evidence / witness cards (kit). */
function kdhB(){return BAL.kidHarm}
function kdhOn(){try{return !!(kdhB()&&kdhB().on)&&!window.__kdhOff}catch(e){return false}}
/* the mother of a child: S (her) or a consort */
function kdhMoms(){const L=[];if(S&&!S.dead&&!(typeof isSrv==="function"&&isSrv())&&(S.kids||[]).some(k=>k.alive))L.push(S);for(const v of rivals||[])if(v&&v.alive!==false&&(v.kids||[]).some(k=>k.alive))L.push(v);return L}
function kdhApt(k){const t=k.tcR!=null?k.tcR:k.tc;return t==null?50:t}
function kdhEldest(){let e=null;for(const [k] of allKids())if(k.alive&&k.sex==="m"&&(!e||(k.bt!=null&&e.bt!=null?k.bt<e.bt:k.age>e.age)))e=k;return e}
/* threat of one child (BAL.kidHarm.w) */
function kdhThreat(k,mom,eld){const W=kdhB().w;if(!k||!k.alive)return 0;let w;
 if(k.sex==="m"){w=W.son;if(k===eld)w*=W.eldest;if(k.heir)w*=W.heir;w*=1+W.momRank*(momRank(mom===S?null:mom)/7);if(kdhApt(k)>=W.aptHi)w*=W.apt}
 else{w=W.dau;if((k.fond||0)>=W.fondHi)w*=W.loved;if(kdhApt(k)>=W.aptHi)w*=W.apt}
 if(k.age<W.ageMin)w*=W.young;return w}
/* what the schemer v can do to child k of mother t (the acts' own ok() still decides when it lands) */
function kdhActs(v,t,k){const A=kdhB().act,O=[];const add=(n,ok)=>{if(ok&&ACT[n]&&A[n]>0){let w=A[n];try{w*=persW(v,n)}catch(e){}if(w>0)O.push([n,w])}};
 add("pond",k.age>=BAL.eff.j8.pondAge);add("kpoison",k.age>=kdhB().ageAct);add("ksab",k.age>=kdhB().ageAct);add("kframe",k.sex==="m"&&k.age>=BAL.eff.j8.kframeAge);return O}
function kdhStake(v){const S2=kdhB().stake;const ks=(v.kids||[]).filter(k=>k.alive);return ks.some(k=>k.sex==="m")?S2.son:ks.length?S2.dau:S2.none}
function kdhTraitW(v){let m=1;const T=kdhB().trait;try{for(const tr of traitsOf(v))if(T[tr]!=null)m*=T[tr]}catch(e){}return m}
/* every target (mother, child, weight) of schemer v */
function kdhTargets(v,eld){const B=kdhB(),L=[];for(const t of kdhMoms()){if(t===v)continue;if(t!==S&&(t.alive===false||t.out))continue;try{if(typeof sameHouse==="function"&&sameHouse(v,t))continue}catch(e){}
  try{if(typeof npcKnows==="function"&&!npcKnows(v,t))continue}catch(e){}/* j61: nobody plots against a mother she does not know yet (law 6) */
  const ks=(t===S?S.kids:t.kids).filter(k=>k.alive);if(!ks.length)continue;
  let rel=1;try{if(aff(v,t)>=netTh(v,"than"))rel*=B.friendW}catch(e){}try{rel*=1+Math.max(0,oan(v,t))/B.oanDiv}catch(e){}
  const many=1+B.perKid*(ks.length-1);
  for(const k of ks){const w=kdhThreat(k,t,eld)*rel*many;if(w>0)L.push({t,k,w})}
  /* the unborn: a known pregnancy of a rival mother (musk) */
  if(t.preg&&!t.hidden&&!t.fake&&B.act.musk>0&&ACT.musk){let ok=false;try{ok=ACT.musk.ok(v,t)}catch(e){}if(ok)L.push({t,k:null,w:B.w.unborn*rel*many})}}
 return L}
function kdhPickW(L,f){let s=0;for(const x of L)s+=f(x);if(!(s>0))return null;let r=Math.random()*s;for(const x of L){r-=f(x);if(r<=0)return x}return L[L.length-1]}
const KDH={stat:{try:0,plan:0,run:0,by:{},skip:{}}};const kdhSk=w=>{KDH.stat.skip[w]=(KDH.stat.skip[w]||0)+1};
/* the month: each consort may set one child-harm scheme in motion (the ONE roll per consort per month: chance = rate × motive, ≤ pMax) */
function kdhMonth(){if(!kdhOn()||!S||S.dead)return"";const B=kdhB();let ev="";const eld=kdhEldest();
 for(const v of liveRivals(true)){if(!v||v.coop||v.confined||v.out||v.alive===false)continue;if(v.plan){kdhSk("plan");continue}
  if(v.__kdh){if(wk()-(v.__kdh.w||0)<B.hold){kdhSk("hold");continue}v.__kdh=null}/* a scheme still on its way (a sent servant's khắc) */
  const T=kdhTargets(v,eld);if(!T.length){kdhSk("noT");continue}const M=T.reduce((a,x)=>a+x.w,0)*kdhStake(v)*kdhTraitW(v);
  const p=Math.min(B.pMax,B.rate*M);if(!roll(p)){kdhSk("roll");continue}KDH.stat.try++;
  /* the scheme falls on a child some act can reach (a baby adds to the motive, no act reaches it) */
  const TA=T.map(y=>Object.assign(y,{A:y.k?kdhActs(v,y.t,y.k):[["musk",1]]})).filter(y=>y.A.length);
  const x=kdhPickW(TA,y=>y.w);if(!x){kdhSk("noAct");continue}const k=x.k?kdhPickW(x.A,y=>y[1])[0]:"musk";
  let ok=false;try{v.__kdh={k,t:key(x.t),kn:x.k?x.k.name:"",w:wk()};window.__kdhK=x.k;ok=ACT[k].ok(v,x.t)}catch(e){ok=false}finally{window.__kdhK=null}
  if(!ok){v.__kdh=null;kdhSk("okF");continue}
  KDH.stat.by[k]=(KDH.stat.by[k]||0)+1;
  if(BIG.includes(k)){/* a big scheme is prepared first, as every NPC scheme (j40 / jagharm): the plan falls due a few buổi later; the preparation may leave a tell */
   const tc=witOf(v);const H=BAL.ag&&BAL.ag.harm;const pat=H?(tc>=H.pat[1]?2:tc>=H.pat[0]?1:0):0;v.plan={k,t:key(x.t),due:bq()+(H?H.due:1)+pat,err:0,ag:1,kdh:1};KDH.stat.plan++;
   try{persCount(v,k)}catch(e){}/* the tell (j40 / j43) or a j70 plot that takes the plan over (newPlot70 reads the child through tKid70 → tKid): the chosen child rides along */
   const s0=window.__kdhK,o0=window.__j70off,r0=window.__kdhRun;window.__kdhK=x.k;window.__kdhRun=v/* RV-E2-27: the j95 gate on newPlot70 (kind «plot») reads the child-harm motive too, else no plot on HER child ever passed it (probe: 0 of 24) */;if(x.t!==S&&B.j70her)window.__j70off=1;try{mindTell(v,x.t,k)}catch(e){}finally{window.__kdhK=s0;window.__j70off=o0;window.__kdhRun=r0}
   try{if(v.plan&&v.plan.j70){const pl=(j70().pl||[]).find(q=>q.id===v.plan.j70);if(pl)pl.kdh=1}}catch(e){}}
  else{KDH.stat.run++;let r="";try{persCount(v,k)}catch(e){}try{r=mindRun(v,x.t,k,0)||""}catch(e){}if(r){const s=seenNPC(v,x.t,r);if(s)ev+=s}}
  if(S.dead)break}
 return ev}
/* the target child rides with the scheme: when the plan lands (mindRun), the acts read THAT child (tKid / kidsOf / sonsOf of its mother) */
(function(){if(typeof mindRun!=="function")return;const r0=mindRun;mindRun=function(v,t,k,err){const P=v&&v.__kdh;if(!P||P.k!==k||P.t!==key(t))return r0.apply(this,arguments);
 /* v.__kdh stays until the act itself runs (the ACT wrap below): a deed done by a sent servant is put off to its khắc (jptime ptNpcDeed) and comes back here */
 const kid=P.kn?((t===S?S.kids:t.kids)||[]).find(z=>z.name===P.kn&&z.alive):null;if(P.kn&&!kid){v.__kdh=null;return r0.apply(this,arguments)}
 const s0=window.__kdhK,r1=window.__kdhRun;window.__kdhK=kid;window.__kdhRun=v;try{return r0.apply(this,arguments)}finally{window.__kdhK=s0;window.__kdhRun=r1}}})();
/* the scheme is spent once the act really runs (ACT[k].f) */
(function(){for(const n of ["kpoison","pond","kframe","ksab","musk"]){const A0=ACT[n];if(!A0||typeof A0.f!=="function")continue;const f0=A0.f;A0.f=function(a){try{if(a&&a.__kdh&&a.__kdh.k===n)a.__kdh=null}catch(e){}return f0.apply(this,arguments)}}})();
(function(){const t0=tKid;tKid=function(t){const K=window.__kdhK;if(K&&K.alive&&((t===S?S.kids:(t&&t.kids))||[]).includes(K)&&K.age>=kdhB().ageAct)return K;return t0.apply(this,arguments)}})();
(function(){const k0=kidsOf;kidsOf=function(p){const K=window.__kdhK;if(K&&K.alive&&p&&(p.kids||[]).includes(K))return [K];return k0.apply(this,arguments)}})();
(function(){const s0=sonsOf;sonsOf=function(p){const K=window.__kdhK;if(K&&K.alive&&K.sex==="m"&&p&&(p.kids||[]).includes(K))return [K];return s0.apply(this,arguments)}})();
/* monthly: with the heir month (j3 month, j42 servant month, jkc) — the palace lives on in every mode */
(function(){const h0=heirMonth;heirMonth=function(){let ev=h0.apply(this,arguments)||"";try{ev+=kdhMonth()||""}catch(e){console.error("kdhMonth",e)}return ev}})();
/* a j70 plot that names a child (p.kid, newPlot70) strikes THAT child when it falls due (law 6: the child the plot was laid for is the one hit) */
(function(){if(typeof exec70!=="function")return;const e0=exec70;exec70=function(p){let K=null;try{const t=pt70(p);if(p&&p.kid&&t)K=((t===S?S.kids:t.kids)||[]).find(k=>k.alive&&k.name===p.kid)||null}catch(e){}
 const kh=p&&p.kdh?pa70(p):null;if(!K&&!kh)return e0.apply(this,arguments);const s0=window.__kdhK,r1=window.__kdhRun;window.__kdhK=K||s0;if(kh)window.__kdhRun=kh;try{return e0.apply(this,arguments)}finally{window.__kdhK=s0;window.__kdhRun=r1}}})();
/* the motive of the child-harm road is the threat itself (her own child's road to the throne / the Emperor's love): a scheme set by kdhMonth passes the j95 motive gate
   (motiveOK) with that reason — the reason shows wherever the game prints why she acted (j95 log, «vì sao» rows) */
const KDH_ACTS=new Set(["kpoison","pond","kframe","ksab","musk"]);
function kdhWhy(a,t,K){const mine=(a.kids||[]).filter(k=>k.alive);return K?(mine.some(k=>k.sex==="m")&&K.sex==="m"?`thấy ${K.name} chắn đường con trai mình`:K.sex==="m"?`sợ ${K.name} được lập Thái tử`:`ghen vì ${K.name} được Hoàng thượng thương`):`sợ ${t===S?"ngươi":t.name} sinh hoàng tử`}
(function(){if(typeof motiveOK!=="function")return;const g0=motiveOK;motiveOK=function(a,t,kind){const R=window.__kdhRun;if(R&&a===R&&(KDH_ACTS.has(kind)||kind==="plot")){/* «plot»: the j70 Mưu kế a child-harm scheme on HER child becomes (RV-E2-27) */
 return{ok:true,why:kdhWhy(a,t,window.__kdhK),ex:1}}return g0.apply(this,arguments)}})();
/* RV-E2-27 (law 3): the j70 notice of a child-harm deed on HER child says the real reason («Vì sao: nàng sợ X được lập Thái tử»), not her grudge toward her */
(function(){if(typeof motNow70!=="function")return;const m0=motNow70;motNow70=function(a){const R=window.__kdhRun;if(R&&a===R)return{k:"khac",v:0,t:kdhWhy(a,S,window.__kdhK)};return m0.apply(this,arguments)}})();
