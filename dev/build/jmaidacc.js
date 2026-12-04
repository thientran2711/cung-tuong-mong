/* ================= jmaidacc: B-MAID-ACCUSE (law 1 two-way, TASKS_OPEN N7, tickets T5 + T1 of dev/handover/reports/row11-law1.md) =================
   (1) T5 «maid:P-ONLY:harm:accuse»: the player maid holds «Tố giác» (ACT accuse; the jaccr Hành sự card / her evidence panel) on a consort she holds a full
       charge on; an NPC maid had no such road. Now an NPC maid's day plan (jagstaff asOpts) offers the SAME act on the SAME gate: ACT.accuse.ok(s, v)
       (jcharge chOK on her OWN proof s.evm + the rank rule), its odds ACT.accuse.o(s, v), its run ACT.accuse.f(s, v) — the listener by jcharge chTo
       (Trình Hoàng hậu when a Hoàng hậu can hear it, else tâu Hoàng thượng), the numbers BAL.eff.j8 accuseDanh / accuseFailDanh (law 4, nothing typed here).
       Plan key «maid:chAcc» (every «harm:» pend lands as a consort deed in jagharm, so a staff plan cannot carry that key); role-parity-scan reads it
       as harm:accuse (NALIAS). No 2-buổi prepare (jaccw): the player maid's accusation has none (jaccw awOn: isSrv), so neither has an NPC maid's.
       Visible to her: the line goes to her log when it touches her (the accused is her, the maid is hers, her tai mắt see it — asSee — or she knows the
       accused); a Hoàng hậu player hears the «Trình Hoàng hậu» road as her own judge card (jrcv RCVJ.trinhhh, the staff asker keyed «s<sid>»).
   (2) T1 «jagstaff hh!==S»: an NPC maid could tell her master's secrets to an NPC Hoàng hậu only. With the player as Hoàng hậu the maid now comes to HER:
       the receiver choice (as jrcv): her card «Cung nữ tố chủ» — «Xét tội theo lời khai» (the NPC queen's yes: the master falls, the maid comes to
       serve her, the maid's own SRVA.accuse gain) or «Gạt đi» (the NPC queen's no: the maid's SRVA.accuse loss, her master may find the betrayal monthly).
       The same gate as the NPC Hoàng hậu road (s.sec ≥ SRVA.accuse.sec). Words: VANPHONG (no %, odds in words). ================ */
(function(){if(typeof asOpts!=="function"||typeof ACT!=="object"||!ACT.accuse||typeof SRVA!=="object")return;
/* (1) the consort or her (consort life) the maid holds a full charge on — her own proof only (s.evm), the same gate as the player maid's road */
function maTgt(s){const E=s&&s.evm;if(!E)return null;const m=ownerOf(s);const L=[S].concat(typeof liveRivals==="function"?liveRivals(true):[]);const seen=new Set();
 for(const v of L){if(!v||seen.has(v)||v===s)continue;seen.add(v);if(v===S?(S.dead||(typeof isSrv==="function"&&isSrv())):(v.alive===false||v.out))continue;
  if(!((+E[key(v)])>0))continue;try{if(ACT.accuse.ok(s,v))return v}catch(e){}}return null}
function maSee(s,m,v){try{if(v===S||m===S||asSee(m,v))return true;return typeof k61St==="function"&&k61St(v)>=1}catch(e){return false}}
function maRun(s,v){if(!v||!ACT.accuse.ok(s,v))return"";asC(s,"chAcc");const m=ownerOf(s);let r="";try{r=ACT.accuse.f(s,v)||""}catch(e){console.error("jmaidacc run",e);return""}
 return r&&maSee(s,m,v)?maWho(s,r):""}
/* she may not know the maid by name: the line names her as «<tên>, cung nữ của <chủ>,» (the act's own sentence, one core) */
function maWho(s,r){const m=ownerOf(s);if(!r||!s||!s.name||!m)return r;const i=r.indexOf(s.name);return i<0?r:r.slice(0,i)+`${s.name}, cung nữ của ${NM(m)},`+r.slice(i+s.name.length)}
try{if(typeof RCVJ==="object"&&RCVJ.trinhhh){const l0=RCVJ.trinhhh.line;RCVJ.trinhhh.line=function(a,t){const h=l0.apply(this,arguments);return a&&a.sid!=null?maWho(a,h):h}}}catch(e){}
/* (2) her card as the Hoàng hậu: the NPC maid denounces her master to HER */
/* her maid seats are full (j10 capOf / hhHas, the same count capTrim uses): the newcomer stays, another of hers is moved */
function maFull(){try{return hhHas(S)[0]>=capOf(S)[0]}catch(e){return false}}
function maMeOk(s,m){try{return !!s&&!s.out&&!!m&&ownerOf(s)===m&&m!==S&&m.alive!==false&&!m.out&&queenP()===S&&!S.dead&&(s.sec||0)>=SRVA.accuse.sec}catch(e){return false}}
function maMeRun(s,o){const m=ownerOf(s);if(!maMeOk(s,m))return"";asC(s,"accuse");asAp(s,o.c||{});
 if(typeof rcvCard==="function")rcvCard("maidAccMe",{s:s.sid,m:key(m)},"Cung nữ tố chủ",m);return""}
PEND.maidAccMe=pp=>{const s=servById(pp.s),m=byKey(pp.m);if(!maMeOk(s,m))return null;const A=SRVA.accuse,wa=srvWa("accuse",s,m);
 return{who:pServ(s),t:`<p>${s.name}, cung nữ của ${m.name}, quỳ trước ngươi: “Nô tỳ biết chuyện của chủ, không dám giấu nương nương.”</p><p>Nàng kể ${typeof kitNumVi==="function"?kitNumVi(s.sec):s.sec} chuyện ${m.name} làm trong cung.</p>`,
  o:[{n:"Xét tội theo lời khai",fx:{},x:`được: ${m.name} ${punResTxt(m,"vua")}; ${s.name} về hầu ngươi · kèm: ${m.name} ${spPieceOf(m,"Sủng","sung",-BAL.pun.fallSung)}${maFull()?"; chỗ cung nữ đã đủ, Nội vụ phủ điều một cung nữ khác của ngươi đi":""}`,/* law 3: the real result of fall(m,…,"vua") (jpun punResTxt + BAL.pun.fallSung); a named clause stays that person's (K-FACE-RCV) */
      go:()=>{if(!maMeOk(s,m))return;asAp(s,wa);s.sec=0;const a0=ACTX.a;ACTX.a=S;try{fall(m,"bị cung nữ tố giác, chứng cứ rành rành")}finally{ACTX.a=a0}
       asOut(s,"hh");try{(S.staff=S.staff||[]).push(s);s.out=0;/* she stays (j10 capTrim stay): when the maid seats are full Nội vụ phủ moves another and tells her (capTell) — real taps r2: without it the newcomer was sent away at once */if(typeof capTrim==="function")capTrim(S,s)}catch(e){}log(`Ngươi xét tội ${m.name} theo lời khai của ${s.name}; ${s.name} về hầu ngươi.`)}},
     {n:"Gạt đi, không tin",fx:{},x:`được: ${m.name} không bị xét tội · kèm: ${s.name} Sức ${balSg((A.l||{}).suc||0)}; chủ nàng mỗi tháng có thể biết nàng phản: ${chanceW(nv(m,"betrayFind"))}`,
      go:()=>{if(!maMeOk(s,m))return;asAp(s,A.l||{});s.betray={by:"me"};log(`Ngươi không tin lời ${s.name}, cho nàng lui.`)}}]}};
/* the options: her «Tố giác» (1) and, with her as the Hoàng hậu, the master's secrets told to her (2) — on top of jagstaff's own list */
const o0=asOpts;asOpts=function(s,N){const L=o0.apply(this,arguments);try{if(!s||s.role!=="maid"||!ownerOf(s))return L;N=N||asNeeds(s);const add=[];const m=ownerOf(s);
 const v=maTgt(s);if(v){const pl=chTo(s,v)==="trinhhh"?"kn":"dtd";add.push({k:"maid:chAcc",sk:"chAcc",g:"maid",p:odA(s,ACT.accuse.o(s,v)),c:{},w:{danh:BAL.eff.j8.accuseDanh},l:{danh:BAL.eff.j8.accuseFailDanh},
  t:v,ev:1,at:()=>pl,pl,tag:"staff",run:p=>maRun(p||s,v)})}
 if(maMeOk(s,m)&&!L.some(o=>o.k==="maid:accuse"&&o.t===S)){const o=asOpt(s,"accuse",SRVA.accuse.o(s,m),{t:S,at:"kn"});o.run=p=>maMeRun(p||s,o);add.push(o)}
 for(const o of add){o.u=asU(N,o)*asB().uMul;if(o.u>0)L.push(o)}}catch(e){console.error("jmaidacc opts",e)}return L};
/* the planned deed lands through the same pend / ledger path as every staff deed (jagstaff agRunReg) */
try{if(typeof agRunReg==="function")agRunReg("maid:chAcc",(d,t,pd)=>{if(!d||d.sid==null||d.out)return"";const c=asOpts(d).find(o=>o.k==="maid:chAcc"&&(!t||o.t===t));if(!c){ASN.miss=(ASN.miss||0)+1;return""}return c.run(d)||""})}catch(e){console.error("jmaidacc reg",e)}
window.maTgt=maTgt;})();
