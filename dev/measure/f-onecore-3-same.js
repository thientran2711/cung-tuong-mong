/* F-ONECORE-3 same-proof (law 4 ONE CORE, numbers UNCHANGED): BEFORE / AFTER of moving the private rule tables into BAL.tbl,
   the typed khắc into BAL.btn / BAL.actK / BAL.artLes.k and the bare Math.random game rolls into roll(BAL.odb.*).
   One run of a built page writes a JSON fingerprint:
     tables  = every moved table, read by its old name (JSON, functions as source text), and BAL itself minus BAL.tbl
               (so a key that moved INTO BAL.tbl is compared by its old name, the rest of BAL must be byte-equal);
     life    = L lives × M months of real endTurn() under a seeded Math.random + frozen clock (f-law1-gaps-b harness),
               cards answered with their last option; per month a hash of the whole save S (any changed roll, gain or cost
               changes a hash);
     boards  = the jsgame «Truyền lời» graph under fixed seeds (a routed roll; jlant's roll sits inside the canvas game k92Lamp: its x<.7 → x*100<70 equality is proven by node over 1e7 draws in the report).
   usage: node dev/measure/f-onecore-3-same.js <index.html> <out.json> [lives=6] [months=36]
          node dev/measure/f-onecore-3-same.js --cmp <before.json> <after.json>     (exit 1 on any difference)
          node dev/measure/f-onecore-3-same.js --static [ref]                          (moved literals byte-equal to ref) */
const fs=require('fs'),path=require('path');
if(process.argv[2]==='--cmp'){const A=JSON.parse(fs.readFileSync(process.argv[3],'utf8')),B=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));const d=[];
 /* BAL itself: every key it had must hold the same value; keys this branch ADDS (BAL.btn.scout …, BAL.odb.jlant …) are listed, not failed */
 const added=[];const cmpB=(x,y,p)=>{if(JSON.stringify(x)===JSON.stringify(y))return;if(x===undefined){added.push(p);return}if(x&&y&&typeof x==='object'&&typeof y==='object'){for(const k of new Set([...Object.keys(x),...Object.keys(y)]))cmpB(x[k],y[k],p+'.'+k);return}d.push('BAL value '+p+': '+JSON.stringify(x)+' → '+JSON.stringify(y))};
 for(const k of new Set([...Object.keys(A.tables),...Object.keys(B.tables)])){if(k==='BAL(-tbl)'){cmpB(JSON.parse(A.tables[k]),JSON.parse(B.tables[k]),'BAL');continue}if(A.tables[k]!==B.tables[k])d.push('table '+k+(A.tables[k]==null?' missing before':B.tables[k]==null?' missing after':' differs'))}
 const n=Math.max(A.life.length,B.life.length);for(let i=0;i<n;i++){const a=A.life[i]||[],b=B.life[i]||[];for(let m=0;m<Math.max(a.length,b.length);m++)if(a[m]!==b[m]){d.push(`life ${i} month ${m}: ${a[m]} ≠ ${b[m]}`);break}}
 for(const k of new Set([...Object.keys(A.boards),...Object.keys(B.boards)]))if(A.boards[k]!==B.boards[k])d.push('board '+k+' differs');
 const nm=A.life.reduce((n,x)=>n+x.length,0);
 console.log(JSON.stringify({tables:Object.keys(A.tables).length,lives:A.life.length,monthHashes:nm,boards:Object.keys(A.boards).length,balAdded:added,errsBefore:A.errs.length,errsAfter:B.errs.length,diff:d.slice(0,40)},null,1));
 console.log(d.length?`F-ONECORE-3 SAME FAIL (${d.length} differences)`:'F-ONECORE-3 SAME PASS: tables, '+nm+' month hashes and boards identical');process.exit(d.length?1:0)}
/* --static [ref]: every Object.assign(BAL.tbl,{NAME:<literal>}) of the working tree must carry, byte for byte, the literal the module typed at
   ref (default origin/review/f-law1-bundle-r2) as `const NAME=<literal>` (KG82_R0: the three R0 arrays of j82; TR_MW: the second const of jtrong) */
if(process.argv[2]==='--static'){const cp=require('child_process');const REF=process.argv[3]||'origin/review/f-law1-bundle-r2';const B='dev/build/';
 const old=f=>cp.execSync(`git show ${REF}:dev/build/${f}`,{encoding:'utf8',maxBuffer:1<<26});
 const lit=(s,i)=>{let d=0,q=null;for(let j=i;j<s.length;j++){const c=s[j];if(q){if(c==='\\'){j++;continue}if(c===q)q=null;continue}if(s.startsWith('/*',j)){j=s.indexOf('*/',j)+1;continue}if('"\'`'.includes(c)){q=c;continue}if('{[('.includes(c))d++;else if('}])'.includes(c)){d--;if(!d)return s.slice(i,j+1)}}return null};
 const rows=[];let bad=0;
 for(const f of fs.readdirSync(B).filter(x=>/^j\w*\.js$/.test(x)&&!/^jbal/.test(x))){const s=fs.readFileSync(B+f,'utf8');const re=/Object\.assign\(BAL\.tbl,\{([A-Z][A-Z0-9_]*):/g;let m;
  while((m=re.exec(s))){const n=m[1],now=lit(s,m.index+m[0].length);let o=old(f),was;
   if(n==='KG82_R0'){const v=Function('return '+now)();was=[...o.matchAll(/const R0=(\[[\d,]+\])/g)].map(x=>x[1]);const ok=was.join('|')===[v.go,v.pattern,v.steps].map(a=>JSON.stringify(a)).join('|');rows.push([f,n,ok?'same':'DIFF']);if(!ok)bad++;continue}
   const k=n==='TR_MW'?o.search(/,TR_MW=(?=\{)/):o.search(new RegExp('\\bconst\\s+'+n+'\\s*=\\s*(?=[\\[{])'));if(k<0){rows.push([f,n,'NOT FOUND at '+REF]);bad++;continue}
   const a=o.indexOf('=',k)+1;was=lit(o,a);const ok=was===now;rows.push([f,n,ok?'same':'DIFF']);if(!ok)bad++}}
 rows.sort((a,b)=>(a[0]+a[1]).localeCompare(b[0]+b[1]));for(const r of rows)console.log(r.join('\t'));
 console.log(bad?`F-ONECORE-3 STATIC FAIL (${bad})`:`F-ONECORE-3 STATIC PASS: ${rows.length} tables carry the very literal they had at ${REF}`);process.exit(bad?1:0)}
const NAMES=(process.env.OC3_NAMES||'H54,H54G,TD,TDAMB,E68CFG,E68S,OHARD69,OBON69,J70CFG,SCAR70,HDR70,J71,Q72CFG,R97CFG,PD_V,PD_END,KCGTU,KC2CD,TRW,LO,WK,WFAT,CRAFT,KV,KVT,KVACT,KT,KTG,WD,WD_GMIN,WD_PR,KIEP,TM96_W,SUCC,VL,VL_CRAFT,MEN,RTC,HT,TR_MH,TR_MW,BOUNDS,BD,EFF,LUX_W,LUX_V,TSB_THU_W,WKR_LV,K91VE_BASE,ACC_ETQ').split(',');
const {chromium}=require('playwright');
(async()=>{const LV=+(process.argv[4]||6),MO=+(process.argv[5]||36);const b=await chromium.launch();const errs=[];
 const open=async()=>{const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'});const pg=await ctx.newPage();
  pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));await pg.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());
  await pg.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'domcontentloaded'});await pg.waitForFunction(()=>typeof start==='function');await pg.waitForTimeout(1500);
  await pg.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;const t=document.getElementById('title');if(t)t.hidden=true;window.__nlInner=1;
   /* crypto too (nlSeed draws a new life's seed from crypto.getRandomValues): seeded, so two runs of one build are identical */try{const gr=a=>{const m=a.BYTES_PER_ELEMENT===1?256:a.BYTES_PER_ELEMENT===2?65536:4294967296;for(let i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*m);return a};Object.defineProperty(crypto,'getRandomValues',{value:gr,configurable:true});Object.defineProperty(crypto,'randomUUID',{value:()=>'u'+Math.floor(Math.random()*1e15).toString(36),configurable:true})}catch(e){}
   let a=0x9e3779b9;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
   window.__seed=s=>{a=s>>>0};return true});return {ctx,pg}};
 let {ctx,pg}=await open();
 /* tables: read by their old names (a const of the module), functions printed as source; BAL without its new tbl branch */
 const tables=await pg.evaluate(NAMES=>{const J=v=>JSON.stringify(v,(k,x)=>typeof x==='function'?'fn:'+String(x):x instanceof Set?['Set',...x]:x);const o={};
  for(const n of NAMES){try{o[n]=J(Function('return '+n)())}catch(e){o[n]=null}}
  const bal=Object.assign({},BAL);delete bal.tbl;o['BAL(-tbl)']=J(bal);return o},NAMES);
 /* boards: the two routed rolls, fixed seeds */
 const boards=await pg.evaluate(()=>{const o={};const J=v=>JSON.stringify(v);
  try{if(typeof sgGraph==='function'){const r=[];for(let s=1;s<=40;s++){__seed(s*2654435761);r.push(sgGraph())}o.sgGraph=J(r)}}catch(e){o.sgGraph='err '+e.message}
  return o});
 const life=[];
 for(let L=0;L<LV;L++){if(L){await ctx.close();({ctx,pg}=await open())}
  const h=await pg.evaluate(([L,MO])=>{__seed(0x1234567+L*7919);let tk=1.8e12+L*1e9;Date.now=()=>(tk+=1);{let pk=1e6;performance.now=()=>(pk+=0.25)}/* a frozen clock for time-sliced work (agent ticks) too */for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;quiet=true;
   const H=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16)};
   const snap=()=>{try{return H(JSON.stringify(S,(k,x)=>typeof x==='function'?undefined:x instanceof Set?[...x]:x))}catch(e){return 'err'}};
   const ans=()=>{for(let k=0;k<8&&Q.length;k++){const q=Q.shift();try{if(q&&Array.isArray(q.opts)&&q.opts.length){const op=q.opts[q.opts.length-1];if(op.fx&&Object.keys(op.fx).length)apply(op.fx);if(typeof op.go==='function')op.go()}}catch(e){}}Q.length=0};
   const out=[snap()];
   for(let m=0;m<MO&&!S.dead;m++){const t0=S.turn;for(let w=0;w<40&&!S.dead&&S.turn===t0;w++){tk+=6e4;ans();S.mg=null;S.buoi=0;try{endTurn()}catch(e){out.push('ex:'+String(e&&e.message).slice(0,60))}}out.push(snap())}
   return out},[L,MO]);life.push(h);console.error('life',L,h.length,h[h.length-1])}
 fs.writeFileSync(process.argv[3],JSON.stringify({page:process.argv[2],lives:LV,months:MO,tables,boards,life,errs}));
 console.log(JSON.stringify({tables:Object.keys(tables).length,missing:Object.keys(tables).filter(k=>tables[k]==null),boards:Object.keys(boards).map(k=>k+':'+String(boards[k]).slice(0,20)),lives:life.length,errs:errs.slice(0,5)}));
 await b.close()})();
