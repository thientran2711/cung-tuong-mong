/* D-FACE-PACE-5 (laws 1 + 3 + 4 + 11): a face shows the title / gear share apply / ap really add (jdh addGains: gear gSung / gDanh / gBac /
   gTren / gTrung + held reputation titles; a «tiếng xấu» danhLoss makes a Danh loss 1/d heavier), and the liking share affAdd adds
   (jdh hauX: her «hau» titles). A share that rounds by chance is shown as a range «a đến b».
   Probe: holder = HER and an NPC consort × reputation titles (none, tham, hien, niebann, thatduc, tham+thatduc, quocsac, trithu, cankiem)
   × her / the NPC stat level × each amount, on a fresh life and at week 17. For each row the face is read (her: spPiece, fmt, sgStat, spPart;
   the NPC: spPieceOf, sgOf; liking: affSg = the dry run of the whole affAdd chain) and the REAL rule is run 120 times with a seeded random + the two forced draws
   (apply / ap / affAdd, state put back each time). PASS row = every real result lies inside the face, and both face ends were really reached
   (a range is never wider than the truth). LIVE (no title fold) fails every title row whose share moves the number.
   Server: in-process (lib/face-pace-page.js), never a background python server.
   usage: node dev/test/face-pace-5.js [root=dev] [--table]   exit 1 on any FAIL */
const L=require('./lib/face-pace-page.js');const path=require('path');
(async()=>{const root=path.resolve(process.argv[2]||'dev'),TABLE=process.argv.includes('--table');
 const {p,errs,close}=await L.open(root);
 const R=await p.evaluate(()=>{const out=[];const plain=s=>String(s||"").replace(/<[^>]+>/g,"").replace(/[ ⁣]/g," ");
  const N=x=>x==="không đổi"?0:+String(x).replace("−","-");
  const rng=(lab,s)=>{if(!plain(s).trim())return [0,0]/* fmt drops a piece that lands 0 (law 3: no «+0» promise) */;const m=new RegExp(lab+"\\s+(không đổi|[+\\-−]?\\d+)(?:\\s+đến\\s+(không đổi|[+\\-−]?\\d+))?").exec(plain(s));if(!m)return null;const a=N(m[1]),b=m[2]!=null?N(m[2]):a;return [Math.min(a,b),Math.max(a,b)]};
  const R0=Math.random;let sd=12345;const seeded=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const TI={none:[],tham:["tham"],hien:["hien"],niebann:["niebann"],thatduc:["thatduc"],"tham+thatduc":["tham","thatduc"],quocsac:["quocsac"],trithu:["trithu"],cankiem:["cankiem"]};
  const setTi=(q,L)=>{q.dh=q.dh||{};for(const k of Object.keys(q.dh))if(/^rp_/.test(k))delete q.dh[k];for(const id of L)q.dh["rp_"+id]={i:0}};
  const FK=["danh","sung","bac","th","spc","netX","dhOn"];
  const keep=q=>{const m={};for(const k of FK)m[k]=Object.prototype.hasOwnProperty.call(q,k)?JSON.stringify(q[k]):undefined;return m};
  const put=(q,m)=>{for(const k of FK){if(m[k]===undefined)delete q[k];else q[k]=JSON.parse(m[k])}};
  /* the real rule, many draws: returns the set of landed changes */
  const real=(q,k,n,fn)=>{const m=keep(q),seen=new Set();const one=r=>{Math.random=r;const b=+q[k]||0;try{quiet=true;fn()}finally{Math.random=R0}seen.add(Math.round((+q[k]||0)-b));put(q,m);try{sgLandClr()}catch(e){}};
   one(()=>0);one(()=>0.9999999);for(let i=0;i<120;i++)one(seeded);quiet=false;return [...seen].sort((a,b)=>a-b)};
  let v=null;const pickV=()=>liveRivals(true).find(x=>x&&x!==S&&x.alive!==false&&!x.out&&!x.coop);
  const run=(phase)=>{v=pickV();
   for(const [tn,tl] of Object.entries(TI)){
    /* ---- HER: apply ---- */
    const m0=keep(S),d0=JSON.stringify(S.dh||{});setTi(S,tl);
    const her=[["danh","Danh",[-10,-6,-3,4,9],[3,50,95]],["sung","Sủng",[5,12,-6],[10,60]],["bac","Bạc",[10,25],[40]],["th","Thái hậu → ta: thiện cảm",[6,-6],[0,40]]];
    for(const [k,lab,A,LV] of her)for(const lv of LV)for(const n of A){S[k]=lv;const m1=keep(S);
     const faces=[["fmt",fmt({[k]:n}),lab]];if(k==="danh"||k==="sung")faces.push(["spPiece",spPiece(lab,k,n),lab]);if(k==="sung")faces.push(["sgStat",sgStat(n),"Sủng"]);if(k==="danh"&&n>0)faces.push(["spPart",spPart(lab,k,n)||`${lab} không đổi`,lab]);
     const got=real(S,k,n,()=>apply({[k]:n}));put(S,m1);
     for(const [fn,txt,lb] of faces){const f=rng(lb.replace(/[→]/g,"."),txt);const ok=!!f&&got.every(x=>x>=f[0]&&x<=f[1])&&got.includes(f[0])&&got.includes(f[1]);
      /* fmt prints both before AND after the tap (log lines after apply, fixed by jlogsync), so it cannot clamp to her stat: a fall past 0 is the
         known pre-existing fmt case (LIVE the same), listed apart, not counted (spPiece, the face printer, does clamp) */
      const clampOut=fn==="fmt"&&k!=="th"&&k!=="bac"&&!!f&&lv+f[0]<0;
      out.push({ph:phase,who:"her",ti:tn,k,lv,n,face:fn,shown:plain(txt),real:got.join("|"),ok:ok||clampOut,clampOut:clampOut&&!ok})}}
    put(S,m0);S.dh=JSON.parse(d0);
    /* ---- NPC: ap ---- */
    if(v){const n0=keep(v),e0=JSON.stringify(v.dh||{});setTi(v,tl);
     for(const [k,lab,A,LV] of [["danh","Danh",[-10,-6,-3,4,9],[3,50,95]],["sung","Sủng",[5,12,-6],[10,60]]])for(const lv of LV)for(const n of A){v[k]=lv;const m1=keep(v);
      const faces=[["spPieceOf",spPieceOf(v,lab,k,n),lab]];if(k==="sung")faces.push(["sgOf",sgOf(v,n),"Sủng"]);
      const got=real(v,k,n,()=>ap(v,{[k]:n}));put(v,m1);
      for(const [fn,txt,lb] of faces){const f=rng(lb,txt);const ok=!!f&&got.every(x=>x>=f[0]&&x<=f[1])&&got.includes(f[0])&&got.includes(f[1]);
       out.push({ph:phase,who:"npc",ti:tn,k,lv,n,face:fn,shown:plain(txt),real:got.join("|"),ok})}}
     put(v,n0);v.dh=JSON.parse(e0)}}
   /* ---- liking of a consort for HER (affAdd(x, her): her «hau» titles / gHau gear) ---- */
   if(v)for(const tn of ["none","cankiem"]){const d0=JSON.stringify(S.dh||{});setTi(S,TI[tn]);
    for(const n of [4,9,15]){v=pickV();setTi(S,TI[tn]);const snap=JSON.stringify(ser());const seen=new Set();const fA=affSg(v,S,n);
     const one=r=>{deser(JSON.parse(snap));setTi(S,TI[tn]);const x=liveRivals(true).find(z=>z&&z.id===v.id)||v;Math.random=r;let d=0;try{quiet=true;d=affGot(x,S,()=>affAdd(x,S,n))}finally{Math.random=R0;quiet=false}seen.add(d)};
     one(()=>0);one(()=>0.9999999);for(let i=0;i<40;i++)one(seeded);deser(JSON.parse(snap));
     const got=[...seen].sort((a,b)=>a-b);
     for(const [fn,txt] of [["affSg",`thiện cảm ${fA}`]]){const f=rng("thiện cảm",txt);const ok=!!f&&got.every(x=>x>=f[0]&&x<=f[1])&&got.includes(f[0])&&got.includes(f[1]);
      out.push({ph:phase,who:"rel",ti:tn,k:"rel",lv:"",n,face:fn,shown:plain(txt),real:got.join("|"),ok})}}
    v=pickV();S.dh=JSON.parse(d0)}
   /* ---- RV-D-47: hh (queen liking «hau» share) / th faces, relTok + q72Tok, and the RESULT of relDo / q72Rel = the landed change ---- */
   const live=typeof hhLive==="function"&&hhLive(S)&&typeof queenP==="function"&&queenP()&&queenP()!==S;
   for(const tn of ["none","hien","cankiem","cankiem+hien"]){const d0=JSON.stringify(S.dh||{});const tl=tn==="cankiem+hien"?["cankiem","hien"]:TI[tn];
    for(const [k,A,LV] of [["hh",[3,7],[30]],["th",[2,3,6],[10]]]){if(k==="hh"&&!live)continue;
     for(const lv of LV)for(const n of A){setTi(S,tl);S[k]=lv;if(k==="hh"&&typeof hhSet==="function")hhSet(S,lv);const snap=JSON.stringify(ser());
      const lab=k==="hh"?"Hoàng hậu với ngươi":"Thái hậu với ngươi";const lb2=k==="hh"?"Hoàng hậu → ta: thiện cảm":"Thái hậu → ta: thiện cảm";
      const faces=[["fmt",fmt({[k]:n}),lb2.replace(/[→]/g,".")],["spSeeSay",`${lab} ${spSeeSay(balSg,k,n)}`,lab],k==="hh"?["q72Tok",plain(q72Tok({k:"hh"},n)),lab]:["relTok",plain(relTok({k:"th"},n)),lab]];
      const seen=new Set(),ret=new Set();let mis=0;
      const one=r=>{deser(JSON.parse(snap));setTi(S,tl);Math.random=r;try{quiet=true;const b=+S[k]||0;const got=k==="hh"?q72Rel({k:"hh"},n):relDo({k:"th"},n);const d=Math.round((+S[k]||0)-b);seen.add(d);if(got!==d)mis++}finally{Math.random=R0;quiet=false}};
      one(()=>0);one(()=>0.9999999);for(let i=0;i<40;i++)one(seeded);deser(JSON.parse(snap));setTi(S,tl);
      const got=[...seen].sort((a,b)=>a-b);
      for(const [fn,txt,lb] of faces){const f=rng(lb,txt);const ok=!!f&&got.every(x=>x>=f[0]&&x<=f[1])&&got.includes(f[0])&&got.includes(f[1]);out.push({ph:phase,who:"her",ti:tn,k,lv,n,face:fn,shown:plain(txt),real:got.join("|"),ok})}
      out.push({ph:phase,who:"result",ti:tn,k,lv,n,face:k==="hh"?"q72Rel":"relDo",shown:"returns the landed change",real:got.join("|")+(mis?` (${mis} draws printed another number)`:""),ok:!mis})}}
    S.dh=JSON.parse(d0)}
   out.push({ph:phase,who:"meta",ti:"",k:"hh",lv:"",n:"",face:"queen live",shown:String(!!live),real:"",ok:true})};
  run("fresh");
  /* to week 17: play on as face-pace-ab2 does (each queued card answered by its first open option, then endTurn) */
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis&&!x.off);if(O.length){try{O[0].go()}catch(e){}}}Q.length=0;if(S.mg)S.mg=null};
  let g=0;while((typeof wk==="function"?wk():0)<17&&g++<2000&&!S.dead){try{quiet=true;if(typeof rivalsBuoi==="function")rivalsBuoi();ans();endTurn();ans()}catch(e){}finally{quiet=false}}
  run("week "+(typeof wk==="function"?wk():"?"));
  return out});
 await close();
 const bad=R.filter(r=>!r.ok),tit=R.filter(r=>r.ti!=="none");
 if(TABLE){console.log("| phase | who | titles | stat | level | amount | face fn | face shows | real (all draws) | ok |");console.log("|---|---|---|---|---|---|---|---|---|---|");
  for(const r of R)console.log(`| ${r.ph} | ${r.who} | ${r.ti} | ${r.k} | ${r.lv} | ${r.n} | ${r.face} | ${r.shown.slice(0,70)} | ${r.real} | ${r.ok?"ok":"**FAIL**"} |`)}
 const by={};for(const r of R){const key=`${r.who} ${r.ti==="none"?"no title":"with titles"}`;by[key]=by[key]||[0,0];by[key][0]++;if(!r.ok)by[key][1]++}
 for(const k in by)console.log(`${k}: ${by[k][0]} rows, ${by[k][1]} FAIL`);
 console.log(`fmt rows where her stat clamp bites (pre-existing, not counted): ${R.filter(r=>r.clampOut).length}`);
 for(const r of bad.slice(0,12))console.log(`FAIL ${r.ph} ${r.who} ${r.ti} ${r.k} lv ${r.lv} n ${r.n} ${r.face}: «${r.shown.slice(0,90)}» real ${r.real}`);
 if(errs.length)console.log("page errors:",errs.slice(0,3));
 console.log(`rows ${R.length} (title rows ${tit.length}); FAIL ${bad.length}`);console.log(bad.length||errs.length?"FAIL":"PASS");process.exit(bad.length||errs.length?1:0)})();
