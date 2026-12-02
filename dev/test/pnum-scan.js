/* F-PNUM family scan (C-PLAY-1 B13 / B21 / B25 / B41 / B44; laws 3 + 4 + 11): «a result card's numbers = what really changed on the top bar».
   Every option she can tap in three lives runs on a fresh copy of the save (real path: act(i) for the Hành sự deck / the ONE door tiers, chooseM(i) for a
   dialog option): the top-bar value of every RKEYS stat is read before the tap and right after (rkVal when the build has it, else the bar's own reader:
   Sắc = sacShow's number, others S[k]) and compared with the result card the tap made (window.kaLastResult, j63; the selx kitResultCard path too).
   Fault per tap (count must be 0 after the fix):
     missing  a top-bar stat moved but the card does not name it with that number («Bạc −40» / «Sắc −5»), e.g. the price paid before the snapshot (B13)
     wrong    the card names a stat with a number that is not the real move (shown ≠ real)
     phantom  the card names a stat change the bar did not make (B21 «mặc: Sắc +2» with the bar still 55)
   Lives: tú nữ selection days (tt, the selx options: Dò hỏi ma ma roads, Tiền sảnh, Đông sở, Sân chờ), cung nữ (cnv: deck + every queue option met), phi tần (deck + direct acts).
   Static part: every `rsnap()` taken AFTER a price written in the same arrow (S.bac / S.suc / ap(S,… / apply(…) before it) = «snapAfterPay».
   usage: node dev/test/pnum-scan.js <index.html> [WxH]   → prints per-life counts and «PNUM-SCAN faults N» */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,,FILE,SIZE,SEEDS]=process.argv;/* SEEDS: comma list (default 1,2,3) — Math.random is seeded so LIVE and the branch play the SAME lives */
/* ---- static: snapshot after a price, in dev/build (same root as the file) ---- */
function staticScan(dir){const out=[];for(const f of fs.readdirSync(dir)){if(!/^j.*\.js$/.test(f)||f==='all.js')continue;const s=fs.readFileSync(path.join(dir,f),'utf8');
  let i=-1;while((i=s.indexOf('rsnap()',i+1))>=0){const head=s.slice(Math.max(0,i-400),i);let a=-1;for(const m of head.matchAll(/=>\{|function\s*[\w$]*\s*\(/g))a=m.index;if(a<0)continue;const seg=head.slice(a);
   if(/S\.(bac|suc|sung|danh|duc|tin|sac)\s*(=|\+=|-=)(?!=)|\bap\(S,|\bapply\(\{|\bapply\([a-z]\.c\)/.test(seg))out.push(`${f}:${s.slice(0,i).split('\n').length}`)}}return out}
(async()=>{const [W,H]=(SIZE||"755x1000").split("x").map(Number);const b=await chromium.launch();
 const st=staticScan(path.resolve(path.dirname(path.resolve(FILE)),'build'));
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:W<1100,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const ALL={};const errs=[];for(const seed of (SEEDS||'1,2,3').split(',').map(Number)){const p=await ctx.newPage();p.setDefaultTimeout(600000);p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 if(process.env.PNUM_KY)await p.addInitScript(()=>{window.__PNUM_KY=1});if(process.env.PNUM_LOOKS)await p.addInitScript(()=>{window.__PNUM_LOOKS=1});
 await p.addInitScript(sd=>{let a=sd>>>0;Math.random=function(){a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}},seed*7919);
 await p.goto('file://'+path.resolve(FILE),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof runOpt==='function'&&typeof nextBuoi==='function');await p.waitForTimeout(2500);
 const R=await p.evaluate(async()=>{const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__selxNoSc=1;
  const W=()=>new Promise(r=>setTimeout(r,0));/* timers between taps (selxResHold clears on a 0 ms timer, as between her real taps) */const T=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  const bar=k=>{if(typeof rkVal==="function")return rkVal(k);if(k==="sac"&&typeof sacShow==="function"){const v=sacShow(S);return +String(v).split(" ")[0]}return S[k]||0};/* LIVE: Sắc as the bar shows it */
  const snapBar=()=>{const o={};for(const [k] of RKEYS)if(k!=="th"&&k!=="hh")o[k]=bar(k);return o};
  const NM={};for(const [k,n] of RKEYS)NM[k]=n;
  const life=og=>{for(let i=0;i<600;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&S.origin.k===og)break}S.kcPick="cung";nlAccept();return S.origin.k===og};
  const drain=()=>{let g=0;window.__bot=1;while(Q.length&&g++<60){const m=Q[0];try{if(m&&m.opts&&m.opts.length){if(m.pid==="kc2Sel"){Q.shift();S.selx.done=1;S.selx.art="";selxSelDo(8);continue}chooseM(0)}else closeModal();if(Q[0]===m)Q.shift()}catch(e){Q.shift()}}window.__bot=0;Q.length=0;S.mg=0;const M=document.getElementById('modal');if(M)M.hidden=true};
  /* the card the tap made: j63 kaLastResult, or a kit result card (selx §93.8 path) caught here */
  let KRC=null;if(typeof kitResultCard==="function"){const k0=kitResultCard;window.kitResultCard=kitResultCard=function(o){try{KRC={rows:(o.rows||[]).map(r=>({k:r.k,items:(r.items||[]).map(T)}))}}catch(e){}return k0.apply(this,arguments)}}
  /* every card the tap made (the act card + a «Trong cung vừa qua» time card when a turn passed inside it) — summed */
  let CARDS=[];{let _k=null;Object.defineProperty(window,"kaLastResult",{configurable:true,get(){return _k},set(v){_k=v;try{if(v&&v.rows)CARDS.push(v.rows)}catch(e){}}})}/* every j63 card, also one an arrival hold (jaudit aaDefer) replays later through the inner resultShow */
  /* a kit notice of the same tap (jtq14 «Xong việc: … · Bạc +15», KIT §42.2) tells its numbers too: its pieces count as told */
  const NID=new Set();let NOTES=[];const noteTold=h=>{const t=T(String(h).replace(/<\/span>/g,"</span> "));for(const [k,n] of RKEYS){const re=new RegExp("(?:^|[\\s:·,(;])("+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s*[+−-]\\s?\\d+)","gu");for(const m of t.matchAll(re))NOTES.push(m[1].replace(/\s+(?=[+−-])/," ").replace(/([+−-])\s+/,"$1"))}};
  /* a no-choice Kỳ ngộ (jky fireMe, CA-B2: «a no-choice kỳ ngộ stays one read card, its result is on it») tells its result on the read card itself:
     its «past» line («… Danh +2.», the real rise from jky runOpt) counts as told, like a result notice */
  const readTold=m=>{try{if(m&&m.ky&&!(m.opts&&m.opts.length)){const x=String(m.h||"").match(/<p class="past">([\s\S]*?)<\/p>/);if(x)noteTold(x[1])}}catch(e){}};if(typeof kitNotice==="function"){const n0=kitNotice;window.kitNotice=kitNotice=function(o){try{const id=o&&o.id;if(o&&(o.kind==="result"||/^pt:back/.test(String(id||"")))&&!(id&&NID.has(id)))for(const h of (id&&NID.add(id),[o&&o.line,o&&o.text]))if(h){/* result notices only (a warning «… Danh −8 nếu …» is not a told change), once per id */noteTold(h)}}catch(e){}/* the tin card text (jptime «Được · mất: <chips>») */return n0.apply(this,arguments)}}
  const cardItems=()=>{try{if(window.__aaNote&&typeof aaNoteFlush==="function"){const M=document.getElementById("modal");if(M)M.hidden=true;Q.length=0;aaNoteFlush()}}catch(e){}
   const L=CARDS.slice();if(KRC)L.push(KRC.rows);const N=NOTES.slice();CARDS=[];NOTES=[];if(!L.length&&!N.length)return null;return [].concat(...L.map(rows=>[].concat(...rows.filter(r=>r.k==="duoc"||r.k==="mat").map(r=>r.items.map(T)))),N)};
  /* «<Name> ±N» (kaN / kaNT «+5 (67)», ring «Sắc -1») → {k, n} */
  const parse=items=>{const o={};for(const it of items){for(const [k,n] of RKEYS){if(k==="th"||k==="hh")continue;const re=new RegExp("^"+n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s*([+−-])\\s?(\\d+)(?:\\s|$|\\()","u");const m=it.match(re);if(m)(o[k]=o[k]||[]).push((m[1]==="+"?1:-1)*+m[2])}}return o};
  /* told right = the real move equals the sum of what the cards / notices said for it, or that sum with a repeated piece counted once (a notice repeating its card) */
  const told=(d,L)=>{if(!L)return false;/* the card + a notice / the tin card may repeat the same piece: told right when some of the pieces said add up to the real move */let S0=new Set([0]);for(const x of L.slice(0,12)){const n=new Set(S0);for(const v of S0)n.add(v+x);S0=n}return S0.has(d)};
  const TAPS=[];const judge=(src,n,b0,a0,items)=>{const out=[];TAPS.push(src+" · "+n+(items?"":" (no card)"));if(!items)return out;const said=parse(items);for(const k in b0){const d=Math.round(a0[k]-b0[k]);const s=said[k];
    if(d&&s==null)out.push({src,n,f:"missing",k,real:d,card:items.join(" | ").slice(0,160)});else if(d&&s!=null&&!told(d,s))out.push({src,n,f:"wrong",k,real:d,said:s.join(",")});else if(!d&&s&&s.reduce((x,y)=>x+y,0))out.push({src,n,f:"phantom",k,said:s.join(","),card:items.join(" | ").slice(0,160)})}return out};
  /* the Sổ ghi lines the tap wrote (j2 logReal / jlogsync «Sắc 56 → 50»): a «<Name> a → b» there must be a real move of that bar stat (logWrong = the
     book names a change the bar did not make; LIVE wrote «Sắc 56 → 50» under acts that never touched Sắc once a worn piece raised the bar) */
  let LS=0;const logMark=()=>{LS=S.logSeq||0};const logJudge=(src,n,b0,a0)=>{const out=[];const L=S.logs.slice(0,Math.max(0,Math.min(S.logs.length,(S.logSeq||0)-LS))).map(T);
   for(const [k,nm] of RKEYS){if(k==="th"||k==="hh"||!(k in b0))continue;const re=new RegExp("(?:^|[,.;:—(]\\s*|\\s)"+nm.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s(\\d+)\\s?→\\s?(\\d+)","gu");let said=0,any=false;
    for(const x of L)for(const m of x.matchAll(re)){said+=(+m[2])-(+m[1]);any=true}const d=Math.round(a0[k]-b0[k]);if(any&&said&&!d)out.push({src,n,f:"logWrong",k,said,real:d})}return out};
  const res={};const KYALL=!!window.__PNUM_KY;if(window.__PNUM_LOOKS)try{const L=BAL.looks;Object.assign(L.env,{canh:100,khoi:100,bun:100});for(const k in L.wx)for(const r of L.wx[k])r[1]=[0,100,100,100]}catch(e){}/* PNUM_LOOKS=1: every looks roll hits (kitchen smoke, garden branches, weather) — covers the act → looks → Sắc path */if(KYALL)try{Object.assign(BAL.kyngo,{p0:100,pMax:100,cd:[0,0,0,0]})}catch(e){}/* PNUM_KY=1: every arrival rolls a Kỳ ngộ (covers the act → place → arrival encounter path, e.g. «Cầu tự · nhẹ» → Đức Thọ cung → a no-choice Kỳ ngộ) */
  /* ---- 1. tú nữ selection: every selx option met over the three days, each tapped on a fresh copy (real chooseM), and the options of the dialog it
     opens (two levels: Dò hỏi ma ma → who → how «Dúi bạc …»). The save does not keep the selection's plain dialogs, so the queue is put back by hand and
     a deeper option is reached by replaying the path (the steps before the measured tap run silently) ---- */
  {life("tt");S.bac=Math.max(S.bac||0,400);/* every road open (Dúi bạc needs bạc) */const F=[];let taps=0;const seen=new Set();
   for(let step=0;step<40&&Q.length&&!S.dead;step++){const m=Q[0];if(m.pid==="kc2Sel"){Q.shift();break}const base=ser(),Qc=Q.slice();
    const go=async(path)=>{deser(base);Q.length=0;Q.push(...Qc);window.__bot=1;try{for(const x of path.slice(0,-1)){const mm=Q[0];if(!mm||!mm.opts||!mm.opts[x])return null;chooseM(x)}}catch(e){window.__bot=0;return null}window.__bot=0;await W();
      const mm=Q[0],x=path[path.length-1];if(!mm||!mm.opts||!mm.opts[x]||mm.opts[x].off||mm.opts[x].lock)return null;const key=path.length+"|"+mm.t+"|"+mm.opts[x].n;if(seen.has(key))return null;seen.add(key);
      window.kaLastResult=null;KRC=null;CARDS=[];NOTES=[];NID.clear();window.__aaNote=null;logMark();const b0=snapBar();try{chooseM(x)}catch(e){}const a0=snapBar();taps++;F.push(...judge("selx:"+mm.t+(path.length>1?" "+"›".repeat(path.length-1):""),mm.opts[x].n,b0,a0,cardItems()),...logJudge("selx:"+mm.t,mm.opts[x].n,b0,a0));
      const nx=Q[0];const sub=nx&&nx!==mm&&nx.opts&&nx.opts.length?nx.opts.length:0;await W();return sub};
    const n1=(m.opts||[]).length;for(let a=0;a<n1;a++){const s1=await go([a]);if(!s1)continue;for(let c=0;c<Math.min(s1,6);c++){const s2=await go([a,c]);if(!s2)continue;for(let d=0;d<Math.min(s2,4);d++)await go([a,c,d])}}
    deser(base);Q.length=0;Q.push(...Qc);try{const mm=Q[0];window.__bot=1;const j=mm.opts?Math.max(0,mm.opts.findIndex(o=>/^Tập thật|Cất đồ|^Theo|^Ngồi trước gương|Quỳ|Làm quen/.test(o.n))):0;if(mm.opts)chooseM(j);else closeModal();window.__bot=0;document.querySelectorAll('.kmov,#kprevov,#kg82,#kpod,.kpod').forEach(x=>x.remove())}catch(e){window.__bot=0;Q.shift()}await W()}
   res.selx={taps,F}}
  /* ---- 2. the deck (+ direct acts) of a cung nữ and of a phi tần: act(i) on a fresh copy ---- */
  for(const og of ["cnv",null]){if(og)life(og);else{for(let i=0;i<200;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&!isSrv()&&!(S.selx2&&!S.selx2.done))break}try{nlAccept()}catch(e){}}
   drain();const base=ser();const F=[];let taps=0;const fresh=()=>{deser(base);Q.length=0;S.bac=Math.max(S.bac,600);S.suc=Math.max(S.suc,80);S.dead=false;S.buoi=0;used=0;if(KYALL&&S.ky&&typeof S.ky==="object")Object.assign(S.ky,{m:0,cd:-1,last:-1,seen:{}})};
   fresh();let L=[];try{deal();L=(deck||[]).map(a=>a.n)}catch(e){}
   for(const n of L){fresh();try{deal()}catch(e){}const i=(deck||[]).findIndex(a=>a.n===n);if(i<0)continue;const a=deck[i];if(a.lock||a.done)continue;
    window.kaLastResult=null;KRC=null;CARDS=[];NOTES=[];NID.clear();window.__aaNote=null;logMark();const b0=snapBar();try{act(i)}catch(e){}/* the act's own dialog is part of it */
    let g=0;while(Q.length&&g++<10){try{const m=Q[0];if(m.opts&&m.opts.length)chooseM(0);else{readTold(m);closeModal()}if(Q[0]===m)Q.shift()}catch(e){Q.shift()}await W()}/* its own dialog's choice makes its own card (summed) */
    const a0=snapBar();taps++;F.push(...judge((og||"phi")+":deck",n,b0,a0,cardItems()),...logJudge((og||"phi")+":deck",n,b0,a0));await W()}
   res[og||"phi"]={taps,F}}
  res.taps=TAPS;return res});
 if(process.env.PNUM_DEBUG)console.log(R.taps.join('\n'));delete R.taps;for(const [lf,o] of Object.entries(R)){const A=ALL[lf]||(ALL[lf]={taps:0,F:[]});A.taps+=o.taps;A.F.push(...o.F.map(f=>Object.assign(f,{seed})))}await p.close()}
 let tot=0;const by={};for(const [lf,o] of Object.entries(ALL)){const main=o.F.filter(f=>f.f!=="logWrong"&&!(f.f==="missing"&&f.card===""));const info=o.F.length-main.length;for(const f of o.F){by[f.f+(f.f==="missing"&&f.card===""?"(nocard)":"")]=(by[f.f+(f.f==="missing"&&f.card===""?"(nocard)":"")]||0)+1}tot+=main.length;
  console.log(`${lf}: ${o.taps} taps · ${main.length} faults (+${info} info: Sổ ghi / no card caught)`);o.F.slice(0,40).forEach(f=>console.log("  "+JSON.stringify(f)))}
 console.log(`static snapAfterPay: ${st.length}${st.length?" · "+st.join(", "):""}`);tot+=st.length;
 console.log(`by kind: ${JSON.stringify(by)} · page errors ${errs.length}${errs.length?" · "+errs.slice(0,3).join(" | "):""}`);
 console.log(`PNUM-SCAN faults ${tot}`);await b.close();process.exit(tot?1:0)})();
