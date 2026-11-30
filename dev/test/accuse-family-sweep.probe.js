const {chromium}=require('playwright');const sleep=t=>new Promise(r=>setTimeout(r,t));const [,,W,H]=process.argv;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:+W||755,height:+H||1000},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:8731/index.html',{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});
const R=await p.evaluate(async()=>{const T=h=>String(h||"").replace(/<[^>]+>/g,"");const out=[];const r0=Math.random;
 const Q0=queenP();const L=liveRivals(true).filter(x=>!x.queen&&!x.out);const A=L[0],B=L[1];
 const cl=x=>{x.evc={};x.ewc={};x.punWk=null;x.preg=0;x.confined=0;x.punDefer=null};
 const reset=()=>{try{CHM.clear()}catch(e){}[S,A,B,Q0].filter(Boolean).forEach(cl);S.out=0;S.rank=4;A.rank=3;B.rank=3;A.out=false;Q.length=0;S.accw={};S.bac=500;A.bac=300;B.bac=300;S.queen=false;if(Q0){Q0.queen=true;Q0.out=false}};
 const give=(h,t,n)=>{deedAdd(t,"vp",null,n,"vp");try{CHM.clear()}catch(e){}evA(h,t,n,"vp");try{CHM.clear()}catch(e){}};
 const snap=(t)=>{const q=queenP();const o={S:{danh:S.danh,duc:S.duc,bac:S.bac,sung:S.sung,th:S.th,rank:S.rank,conf:S.confined|0,out:!!S.out},t:t?{danh:t.danh,rank:rkOf(t),conf:t.confined|0,out:!!t.out,bac:t.bac,queen:!!t.queen}:null};try{if(q&&q!==S)o.hhS=Math.round(aff(q,S))}catch(e){}try{if(t&&t!==S)o.tS=Math.round(aff(t,S))}catch(e){};try{if(t&&t!==S)o.oan=Math.round((typeof oanOf==="function"?oanOf(t,S):0))}catch(e){};return o};
 const diff=(a,b)=>{const d={};const walk=(x,y,pre)=>{for(const k in x){if(typeof x[k]==="object"&&x[k]){walk(x[k],y[k],pre+k+".")}else if(x[k]!==y[k])d[pre+k]=`${x[k]}→${y[k]}`}};walk(a,b,"");return d};
 const run=async(name,t,fn,win)=>{const s0=snap(t);const seq=S.logSeq|0;ACCT.last="";Math.random=win?()=>0:()=>0.999;let r="";try{r=T(fn())}catch(e){r="ERR "+e.message}finally{Math.random=r0}await new Promise(z=>setTimeout(z,30));const n=(S.logSeq|0)-seq;out.push({name,ret:r.slice(0,300),logs:S.logs.slice(0,Math.min(n,6)).map(T).map(s=>s.replace(/^T\d+\/\d+ \S+ tuần/,"")).reverse(),d:diff(s0,snap(t))})};
 // A: no queen, S accuses rival (Hoàng thượng)
 for(const w of [1,0]){reset();if(Q0)Q0.queen=false;give(S,A,5);await run(`A accuse rival, no HH, ${w?"win":"miss"}`,A,()=>ACT.accuse.f(S,A),w)}
 // B: HH sits, S Trình HH rival
 for(const w of [1,0]){reset();give(S,A,5);await run(`B trinhhh rival, ${w?"win":"miss"}`,A,()=>ACT.trinhhh.f(S,A),w)}
 // C: S accuses the HH
 if(Q0)for(const w of [1,0]){reset();S.rank=5;give(S,Q0,4);await run(`C accuse HH, ${w?"win":"miss"}`,Q0,()=>ACT.accuse.f(S,Q0),w)}
 // D: NPC accuses her (no HH / HH sits)
 for(const hh of [0,1])for(const w of [1,0]){reset();if(!hh&&Q0)Q0.queen=false;give(B,S,5);await run(`D NPC accuses her, ${hh?"HH sits":"no HH"}, ${w?"win":"miss"}`,B,()=>ACT.accuse.f(B,S),w)}
 // E: Uy hiếp / Bán / Tố cáo / Trình Thái hậu
 for(const w of [1,0]){reset();give(S,A,3);J78.cardV=A;await run(`E uyhiep, ${w?"win":"miss"}`,A,()=>ACT.uyhiep.f(S,A),w)}
 reset();give(S,A,3);J78.cardV=A;await run(`E banphe`,A,()=>ACT.banphe.f(S,A),1);
 for(const w of [1,0]){reset();give(S,A,4);await run(`E tocao, ${w?"win":"miss"}`,A,()=>ACT.tocao.f(S,A),w)}
 for(const w of [1,0]){reset();give(S,A,4);S.th=80;await run(`E trinhth, ${w?"win":"miss"}`,A,()=>ACT.trinhth.f(S,A),w)}
 // F: S is HH: Xử tội (judge) and her own «Bác chứng cứ» card (NPC B presents on A)
 if(Q0){reset();Q0.queen=false;S.queen=true;S.rank=7;give(S,A,5);await run(`F judge (she is HH)`,A,()=>judge(S,A),1);
  reset();Q0.queen=false;S.queen=true;S.rank=7;give(B,A,5);const O=RCVJ.trinhhh.opts(B,A,S);const no=O.find(o=>o.id==="no"),yes=O.find(o=>o.id!=="no");
  await run(`F her Bác chứng cứ (B on A)`,B,()=>no.go(),1);
  reset();Q0.queen=false;S.queen=true;S.rank=7;give(B,A,5);const O2=RCVJ.trinhhh.opts(B,A,S);const yes2=O2.find(o=>o.id!=="no");await run(`F her accept «${yes2&&yes2.n}» (B on A)`,A,()=>yes2.go(),1)}
 return out});
for(const c of R){console.log("### "+c.name);console.log("  Δ "+JSON.stringify(c.d));console.log("  ret: "+c.ret);for(const l of c.logs)console.log("  log: "+l.slice(0,330))}
console.log('errs',errs);await b.close()})();
