/* e2-end-reveal (worker E2-END-REVEAL, review/e2-end-reveal; owner OD 02/12 ~13:35Z + OD 03/12 ~03:05Z «LOOK OK K-END-REVEAL»): the kit ending reveal (kitEndReveal,
   K-END-REVEAL) is wired to EVERY ending of the game through over() (jendrevw.js).
   (A) COVERAGE (law 11, code-built like n22-endcard-scan): 176 grand endings (exit → the reveal of its fork's direction; stay → the life later dies → tu) · every rare ending
       (j97 RARE97.defs) · every literal head of over() / kcEndDo() / kc2End() / kcMarry / kcEnd in dev/build/*.js through its REAL caller · every SUCC_END head · spec heads ·
       plain deaths. Per ending: the reveal is called EXACTLY ONCE, its dir = S.endDir (BAL.endc.dir key), title «<kick> · <name>» both parts non-empty (kick from
       BAL.endc.rev.kick: «Mệnh tận» only on a death, «Đại kết cục» on a grand exit), ONE non-empty epilogue line (no %, no tag, no {placeholder}); a second over() on the
       dead life calls nothing; the first picture of every direction is a REAL image (CDN or local, loads with naturalWidth > 0) — which ones are C END-DIR-ART is listed.
   (B) REAL SCREEN Fold 755x1000 + iPad 1180x820: one real ending per direction (giu · quyen · roi · theo · ht · tu): the reveal opens over the queued end card (card hidden),
       the painting covers the area under the top bar, the gold title + the line are whole and inside, a REAL tap on the kit button → the summary card «Một kiếp nhìn lại» is
       visible; shots (reveal final frame + summary card) when a shot dir is given.
   (C) OLD SAVES (LIVE build html given): a LIVE save on an open end card reloads with NO reveal and no error; a LIVE in-play save loads, ends → the reveal plays once.
   usage: node dev/test/e2-end-reveal.js [--url NEW.html|http url] [--live LIVE.html|http url] [--shots DIR] [--sizes 755x1000,1180x820] [--skip-a] [--skip-b]   exit 1 on FAIL */
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const AR=process.argv.slice(2);const opt=k=>{const i=AR.indexOf(k);return i>=0?AR[i+1]:''};
const U=x=>/^https?:/.test(x)?x:'file://'+path.resolve(x);/* E2-END-REVEAL-3: an http url is taken as is (served build: real network, the life-start cover really runs) */
const NEW=opt('--url')?U(opt('--url')):'file://'+path.resolve(__dirname,'../../index.html');const LIVE=opt('--live')?U(opt('--live')):'';const SHOT=opt('--shots');
const SIZES=(opt('--sizes')||'755x1000,1180x820').split(',').map(s=>s.split('x').map(Number));
if(SHOT)fs.mkdirSync(SHOT,{recursive:true});
let bad=0;const log=(ok,n,x)=>{if(!ok)bad++;console.log(ok?'PASS':'FAIL',n,ok||x===undefined?'':JSON.stringify(x).slice(0,400))};
/* ---- the call sites, built from the code (same parser as n22-endcard-scan) ---- */
const BD=path.resolve(__dirname,'../build');
function callArgs(src,i){let dep=0,q=null,cur='',out=[];for(let j=i;j<src.length;j++){const c=src[j];
 if(q){cur+=c;if(c==='\\'){cur+=src[++j];continue}if(q==='`'&&c==='$'&&src[j+1]==='{'){let d=0;for(;j<src.length;j++){const cc=src[j+1];cur+=cc;if(cc==='{')d++;if(cc==='}'){d--;if(d===0){j++;break}}}continue}if(c===q)q=null;continue}
 if(c==='"'||c==="'"||c==='`'){q=c;cur+=c;continue}if('([{'.includes(c)){dep++;cur+=c;continue}
 if(')]}'.includes(c)){if(dep===0){out.push(cur.trim());return out}dep--;cur+=c;continue}if(c===','&&dep===0){out.push(cur.trim());cur='';continue}cur+=c}return out}
const CODE=[];
for(const f of fs.readdirSync(BD).filter(x=>/^j.*\.js$/.test(x))){const s=fs.readFileSync(path.join(BD,f),'utf8');const re=/(?<![\w.])(over|kcEndDo|kc2End)\(/g;let m;
 while((m=re.exec(s))){const a=callArgs(s,m.index+m[0].length);if(!a.length||!/^["\w]/.test(a[0])||/^(h|e\.h|d\.exit)\b/.test(a[0]))continue;
  const hs=[...a[0].matchAll(/"([^"]+)"/g)].map(x=>x[1]);const f2=a[2]||'';const fl=/^"([^"]*)"$/.exec(f2)||/^`([^`]*)`$/.exec(f2);
  for(const h of hs)CODE.push({src:f,fn:m[1],h,tx:a[1]||'',fate:fl?fl[1].replace(/\$\{[^}]*\}/g,'X'):h,alive:a[3]==='true'?true:a[3]==='false'?false:undefined})}
 if(f==='jkc.js'){const km=s.slice(s.indexOf('function kcMarry('),s.indexOf('function kcElopeLive'));for(const x of km.matchAll(/h="([^"]+)";t=(`[^`]*`)/g))CODE.push({src:f,fn:'kcMarry',h:x[1],tx:x[2],fate:x[1]});
  const ke=s.slice(s.indexOf('function kcEnd(id)'),s.indexOf('function kcEndDo('));for(const x of ke.matchAll(/(\w+):\["([^"]+)",/g))CODE.push({src:f,fn:'kcEnd',id:x[1],h:x[2]})}}
/* every over() call site in the code, dynamic ones too (the before/after list of law 11) */
const SITES=[];for(const f of fs.readdirSync(BD).filter(x=>/^j.*\.js$/.test(x))){const L=fs.readFileSync(path.join(BD,f),'utf8').split('\n');
 L.forEach((l,i)=>{const re=/(?<![\w.])(over|die|kcEndDo|kc2End|kcEnd|succEnd)\(/g;let m;while((m=re.exec(l)))if(!/function\s+$/.test(l.slice(0,m.index)))SITES.push(`${f}:${i+1} ${m[1]}`)})}
const SPEC=[['Tuổi xuân tàn trong lãnh cung','Tuổi xuân qua đi trong lãnh cung',true],['Thái phi theo con ra phủ','Thái phi theo con ra phủ',true],
 ['Cùng người du ngoạn thiên hạ','Theo Hoàng thượng du ngoạn thiên hạ',true],['Một đời nơi lãnh cung','Sống trọn đời nơi lãnh cung',true],
 ['Xin dời ra biệt cung','Dời ra biệt cung sau quốc tang',true],['Theo Hoàng thượng · Song phi tiêu dao','Cùng Thái thượng hoàng du ngoạn: Song phi tiêu dao',true]];
/* plain deaths, each through its REAL caller with the real text (E2-END-REVEAL-2: no t="x" anywhere): die() · jpq pqDoom (Ban chết, its real txt from jpq) ·
   j30 «Tư thông bị phát giác» (its literal text, read from the code) · j8 deathSentence («Bị ban chết vì tư thông», jroute's real argument) · jkc kcElope (Bỏ trốn, drowned) */
const SRCT=(f,re)=>{const m=re.exec(fs.readFileSync(path.join(BD,f),'utf8'));return m?m[1]:''};
const DEATHS=[['die','Bệnh nặng'],['die','Trúng độc'],['die','Khó sinh'],['pq','Ban chết',SRCT('jpq.js',/return pqDoom\(a,who,(`[^`]*`)\)/)],
 ['over','Tư thông bị phát giác',SRCT('j30.js',/over\("Tư thông bị phát giác",("[^"]*")/),'Ban chết: tư thông bại lộ'],['ds','Bị ban chết vì tư thông'],['kc','Bỏ trốn']];
async function boot(b,w,h,url,o={}){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:o.dpr||1,serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(0);
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof ser==='function',null,{timeout:0});await p.waitForTimeout(2500);return {ctx,p,errs}}
const LIFE=async(quietOn)=>{quiet=true;document.getElementById('title').hidden=true;const kl=document.getElementById('kload');if(kl)kl.remove();window.__nlInner=1;start();window.__nlInner=0;
 await new Promise(r=>{let n=0;const t=()=>{if((typeof S!=='undefined'&&S&&S.origin&&S.st)||++n>150)r();else setTimeout(t,100)};t()});await new Promise(r=>setTimeout(r,2500));
 try{kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove());Q.length=0;try{document.getElementById('modal').hidden=true}catch(e){}quiet=!!quietOn;try{OPT.fxon=true}catch(e){}};
(async()=>{const b=await chromium.launch();
 console.log(`over()/die()/kc*/succEnd call sites in dev/build: ${SITES.length} (every one ends in over() → jendrevw; list: --sites)`);if(AR.includes('--sites'))SITES.forEach(s=>console.log('SITE',s));
 /* ================= (A) coverage ================= */
 if(!AR.includes('--skip-a')){const {ctx,p,errs}=await boot(b,755,1000,NEW);await p.evaluate(LIFE,true);await p.evaluate(()=>{window.__base=JSON.stringify(ser())});
  const res=await p.evaluate(({CODE,SPEC,DEATHS})=>{const out=[];
   const NPC=(()=>{try{const v=liveRivals(true)[0];if(v&&v.name)return v.name}catch(e){}try{return empName()}catch(e){return S.name}})();
   const STUB=new Proxy(function(){},{get:(o,k)=>k===Symbol.toPrimitive?()=>NPC:k==='toString'||k==='valueOf'?()=>NPC:k==='length'?1:STUB,apply:()=>NPC});
   const SCOPE=new Proxy({},{has:(o,k)=>typeof k==='string'&&!(k in window),get:(o,k)=>k===Symbol.unscopables?undefined:STUB});
   const realT=x=>{x=String(x||'').trim();if(!x)return '';try{const v=new Function('__sc','with(__sc){return ('+x+')}')(SCOPE);if(typeof v==='string')return v}catch(e){}
    return x.replace(/^[`"]|[`"]$/g,'').replace(/\$\{[^{}]*(\{[^{}]*\}[^{}]*)*\}/g,NPC)};window.__realT=realT;window.__rv=[];const k0=window.kitEndReveal;window.kitEndReveal=o=>{window.__rv.push(o);return false};
   const reset=()=>{try{deser(JSON.parse(window.__base))}catch(e){}S.dead=false;['ecEp','lvEp','endDir','kesT','fate','kend'].forEach(k=>delete S[k]);S.ge=null;S.r97=[];Q.length=0;try{KIT_END.next=''}catch(e){}window.__rv=[]};
   const K=(BAL.endc.rev||{kick:{}}).kick,KV=Object.values(K);/* BEFORE build: no table → every ending FAILS (non-vacuous) */
   const run=(fam,id,go,o={})=>{reset();let e='';try{go()}catch(x){e=String(x).slice(0,120)}const rv=window.__rv.slice();const a=rv[0]||{};const bad=[];
    if(e)bad.push('ERR '+e);if(rv.length!==1)bad.push(`reveal called ${rv.length}×`);
    if(!BAL.endc.dir[a.dir])bad.push('dir not in BAL.endc.dir: '+a.dir);if(a.dir!==S.endDir)bad.push(`dir ${a.dir} ≠ S.endDir ${S.endDir}`);
    const T=String(a.title||''),cut=T.indexOf(' · '),kick=cut>0?T.slice(0,cut):'',nm=cut>0?T.slice(cut+3):'';
    if(!kick||!nm)bad.push('title not «kick · name»: '+T);if(!KV.includes(kick))bad.push('kick not in BAL.endc.rev.kick: '+kick);
    /* dead or alive = the game's own call: the end card prints «Mệnh tận» only on a death (j32); the kicker must say the same */
    const cm=Q.find(x=>x&&x.kend);const cardDead=!!(cm&&/Mệnh tận/.test(String(cm.h).replace(/<[^>]+>/g,'')));
    if(o.dead!=null&&o.dead!==cardDead)bad.push(`expected ${o.dead?'death':'alive'}, card says ${cardDead?'death':'alive'}`);
    if(cardDead&&kick!==K.dead)bad.push('death without «Mệnh tận»');if(!cardDead&&kick===K.dead)bad.push('alive ending says «Mệnh tận»');if(o.ge&&kick!==K.ge)bad.push('grand exit without «Đại kết cục»');
    const L=String(a.line||'');if(!L.trim())bad.push('empty line');if(L.split(/\s+/).filter(w=>/\p{L}{2,}/u.test(w)).length<2||(L.match(/\p{L}/gu)||[]).length<6)bad.push('line too thin: '+L);if(/[%<>{}]|undefined|null|NaN/.test(L+T))bad.push('bad chars: '+(L+T).slice(0,80));
    /* a second over() on the dead life: nothing more */
    window.__rv=[];try{over('Hồng nhan bạc mệnh','x','x')}catch(x){}if(window.__rv.length)bad.push('second over() on a dead life revealed again');
    out.push({fam,id,dir:a.dir,title:T,line:L,bad,plain:!!(o.stay||fam==='death')})};
   for(const bb in GE_CAT)GE_CAT[bb].e.forEach((e,i)=>{const ti=e[6];const exit=(BAL.ge.exitSum||[]).includes(e[5])||(BAL.ge.exitFork||[]).includes(e[3]);
    run('grand',`${bb}_${i+1}${exit?' exit':' stay'}`,()=>{S.ge={b:bb,st:['o','o','o','o'],res:{ok:1,i,sh:'t',ti,life:1}};
     if(exit){kitEndNext('grand');if(typeof lpvGe==='function')lpvGe(e,null);const de=GE_DATA[bb]&&GE_DATA[bb].e[i];over(`Đại kết cục · ${ti}`,geF(de?de.t:''),`Đại kết cục: ${ti}`,true)}else die('Bệnh nặng')},{dead:!exit,ge:exit,stay:!exit})});
   const R=RARE97.defs;for(const a in R){const d=R[a];if(!/^[a-z]/.test(a)||!d.tag)continue;
    run('rare',`${a}${d.exit?' exit':' stay'}`,()=>{S.r97=[{a,tag:d.tag,ti:d.ti,t:S.turn}];if(d.exit){kitEndNext('rare');over(d.exit[2],fill67(d.exit[3],{act:{},a}),d.exit[4],true)}else die('Bệnh nặng')},{dead:!d.exit,stay:!d.exit})}
   const kcLife=(o,two,gate)=>{S.origin=Object.assign({},ORIGINS.find(x=>x.k===o)||S.origin);S.kcPick='nha';S.kc=null;window.__bot=1;
    try{if(two)kc2Init(two);else kcInit()}catch(e){S.kc=S.kc||{kd:two||'',vil:'làng Hạ Trang',fam:[],suit:[],log:[],at:{}}}finally{delete window.__bot}
    S.kc.inPal=0;if(gate){S.kc.lv=1;S.kc.trv=1}else{S.kc.lv=0;S.kc.trv=0}Q.length=0;S.dead=false;window.__rv=[]};
   const seen=new Set();
   for(const c of CODE){const key=`${c.fn}|${c.h}|${c.fate}`;if(seen.has(key))continue;seen.add(key);
    const go=c.fn==='over'?()=>over(c.h,realT(c.tx),c.fate,c.alive):c.fn==='kc2End'?()=>{kcLife('cnv','dan');kc2End(c.h,realT(c.tx))}:c.fn==='kcEnd'?()=>{kcLife('tt',0);kcEnd(c.id)}:()=>{kcLife('tt',0);kcEndDo(c.h,realT(c.tx),c.fate)};
    if(c.fn==='over'&&c.h==='Hồng nhan bạc mệnh')continue;
    run(c.fn==='over'?'closure':'home',`${c.h} (${c.fn}${c.id?' '+c.id:''} · ${c.src})`,go,{})}
   if(typeof SUCC_END==='object')for(const k in SUCC_END){const h=SUCC_END[k].h;
    run('closure',`${h} (succEnd ${k})`,()=>{S.succ={p:k[0],ch:2,y0:S.year,dm:k==='a_dm'?1:0};succEnd(k)},{})}
   for(const [h,f,al] of SPEC){const c=CODE.find(x=>x.h===h&&x.tx);run('closure',`${h} (spec)`,()=>over(h,c?realT(c.tx):f,f,al),{})}
   for(const [k,f,tx,fa] of DEATHS)run('death',f,()=>k==='die'?die(f):k==='pq'?pqDoom(S,'emp',realT(tx)):k==='over'?over(f,realT(tx),fa):k==='ds'?(S.mercy=1,deathSentence(S,f)):(kcLife('tt',0),kcElope(false,false)),{dead:true});
   window.kitEndReveal=k0;
   /* the first picture of every direction: a real image that loads */
   const pics={};for(const d in BAL.endc.dir){const P=kitEndRevealPics(d);pics[d]={first:P[0]||'',c:BAL.endc.dir[d].next,cOn:(()=>{try{return KIT_CDNHAVE?KIT_CDNHAVE.has(BAL.endc.dir[d].next):null}catch(e){return null}})()}}
   return {out,pics}},{CODE,SPEC,DEATHS});
  const pl=await p.evaluate(async pics=>{const R={};for(const d in pics){const s=pics[d].first;const u=typeof cdnUrl==='function'?cdnUrl(s):s;
    R[d]=await new Promise(r=>{const i=new Image();i.onload=()=>r({u:i.src,w:i.naturalWidth});i.onerror=()=>r({u:i.src,w:0});i.src=(typeof IMG_BASE!=='undefined'&&IMG_BASE&&!/^https?:/.test(s)?IMG_BASE:'')+s;setTimeout(()=>r({u:i.src,w:-1}),20000)})}return R},res.pics);
  const fams={};const dist={};for(const r of res.out){const f=fams[r.fam]||(fams[r.fam]={n:0,ok:0,miss:[]});f.n++;if(!r.bad.length)f.ok++;else f.miss.push(`${r.id}: ${r.bad.join('; ')}`);dist[r.dir]=(dist[r.dir]||0)+1}
  console.log('\n(A) COVERAGE — every ending reaches the reveal once\n| family | endings | reveal ok |\n|---|---|---|');for(const f in fams)console.log(`| ${f} | ${fams[f].n} | ${fams[f].ok} |`);
  console.log('directions:',JSON.stringify(dist));
  /* E2-END-REVEAL-2 (RV-E2-84 FAIL 1, law 3): no epilogue line shared by ≥3 endings with different titles; allow-list = plain deaths only (die() / a stay that dies later) */
  const by={};for(const r of res.out){(by[r.line]=by[r.line]||[]).push(r)}const sh=Object.entries(by).filter(([l,v])=>new Set(v.map(r=>r.title)).size>=3);
  const shBad=sh.filter(([l,v])=>v.some(r=>!r.plain));
  console.log(`\n| shared epilogue lines (≥3 endings, different titles) | lines | rows |\n|---|---|---|\n| all | ${sh.length} | ${sh.reduce((n,[l,v])=>n+v.length,0)} |\n| outside the plain-death allow-list | ${shBad.length} | ${shBad.reduce((n,[l,v])=>n+v.filter(r=>!r.plain).length,0)} |`);
  console.log(`distinct lines: ${Object.keys(by).length} / ${res.out.length}`);
  for(const [l,v] of shBad.slice(0,12))log(false,`(A) line shared by ${v.length} endings (${new Set(v.map(r=>r.title)).size} titles)`,{line:l,ids:v.slice(0,6).map(r=>r.id)});
  log(shBad.length===0,'(A) every epilogue line belongs to its ending (none shared by ≥3 titles outside plain deaths)');
  {const sg=res.out.filter(r=>/(^|\s)[+\-−]\d/.test(r.line));log(sg.length===0,'(A) no epilogue line is a stat ledger (no signed number, RV-E2-85)',sg.slice(0,6).map(r=>r.id+': '+r.line))}
  for(const f in fams)for(const m of fams[f].miss.slice(0,15))log(false,`(A) ${f} ${m}`);
  if(AR.includes('--rows'))for(const r of res.out)console.log(`ROW | ${r.fam} | ${r.id} | ${r.dir} | ${r.title} | ${r.line}`);
  console.log('\n| dir | first picture | loads (px wide) | C END-DIR-ART on CDN |\n|---|---|---|---|');
  for(const d in res.pics){const x=res.pics[d],l=pl[d];console.log(`| ${d} | ${x.first} | ${l.w} | ${x.cOn?'yes':'no — waits for C ('+x.c+')'} |`);log(l.w>0,`(A) ${d} picture loads`,l)}
  log(errs.length===0,'(A) page errors 0',errs);await ctx.close()}
 /* ================= (B) real screen ================= */
 const CASES=[['giu',()=>over('Thái phi','Tiên đế băng hà, ngươi được tôn làm Thái phi.','Thành Thái phi',true)],
  ['quyen',()=>over('Tân đế đăng cơ','Con ngươi lên ngôi.','Tân đế đăng cơ',true)],
  ['roi',()=>over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true)],
  ['theo',()=>over('Được ban hôn','Hoàng thượng ban hôn cho ngươi.','Được ban hôn',true)],
  ['ht',()=>over('Cùng người du ngoạn thiên hạ','Hoàng thượng nhường ngôi.','Theo Hoàng thượng du ngoạn thiên hạ',true)],
  ['tu',()=>die('Bệnh nặng')],
  /* E2-END-REVEAL-2: the LONGEST own line of all endings (the grand exit whose payoff sentence is longest, picked in the page) must still fit above the button */
  ['long',()=>{let best=null;for(const b in GE_CAT)GE_CAT[b].e.forEach((e,i)=>{const exit=(BAL.ge.exitSum||[]).includes(e[5])||(BAL.ge.exitFork||[]).includes(e[3]);const d=GE_DATA[b]&&GE_DATA[b].e[i];
    if(!exit||!d)return;const t=geF(d.t),S0=String(t).replace(/<[^>]+>/g,'').replace(/([.!?…][”"»]?)\s+(?=[\p{Lu}“"«])/gu,'$1\n').split('\n'),z=S0[S0.length-1]||'';if(!best||z.length>best.n)best={b,i,ti:e[6],t,n:z.length}});
   S.ge={b:best.b,st:['o','o','o','o'],res:{ok:1,i:best.i,sh:'t',ti:best.ti,life:1}};kitEndNext('grand');over(`Đại kết cục · ${best.ti}`,best.t,`Đại kết cục: ${best.ti}`,true)}]];
 if(!AR.includes('--skip-b'))for(const [w,h] of SIZES){const tag=`${w}x${h}`;const {ctx,p,errs}=await boot(b,w,h,NEW,{dpr:SHOT?2:1});
  for(const [d,fn] of CASES){const T=`(B) ${tag} ${d}`;let inkTaps=0;await p.evaluate(LIFE,false);await p.evaluate(()=>{window.__base2=window.__base2||JSON.stringify(ser())});
   await p.evaluate(()=>{deser(JSON.parse(window.__base2));S.dead=false;Q.length=0;['ecEp','lvEp','endDir','kesT','fate','kend'].forEach(k=>delete S[k]);S.ge=null;S.r97=[]});
   const want=await p.evaluate(`(${fn.toString()})(),({dir:S.endDir,a:endRevArgs.length})`);
   /* a death plays the kit death ink first (KIT §91, j93 kitInk: a scene never closes by itself) — a real tap on its button, then the reveal */
   for(let i=0;i<20&&!(await p.$('.kmov.km-endrev'));i++){const ib=await p.$('.kmov.km-inkov .kmend');if(ib){if(SHOT&&!i)await p.screenshot({path:path.join(SHOT,`${tag}-${d}-0-ink.png`)});await ib.click();inkTaps++}await p.waitForTimeout(500)}
   await p.waitForSelector('.kmov.km-endrev',{timeout:15000}).catch(()=>{});
   await p.waitForFunction(()=>{const i=document.querySelector('.km-endrev .kfull-img');return i&&i.complete&&i.naturalWidth>0},null,{timeout:20000}).catch(()=>{});
   await p.waitForSelector('.km-endrev .kmend',{timeout:12000}).catch(()=>{});await p.waitForTimeout(800);
   const f=await p.evaluate(()=>{const ov=document.querySelector('.kmov.km-endrev:not(.km-out)');const md=document.getElementById('modal');const W=innerWidth,H=innerHeight;
    const mVis=md&&!md.hidden&&getComputedStyle(md).visibility!=='hidden';if(!ov)return{ov:0,mVis,ink:!!document.querySelector('.km-inkov')};
    const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width}};const im=ov.querySelector('.kfull-img'),ti=ov.querySelector('.kerv-ti'),ln=ov.querySelector('.kerv-line'),bt=ov.querySelector('.kmend');
    const ktb=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ktb'))||0;const ob=R(ov),pic=R(ov.querySelector('.kfull'));
    return{ov:1,mVis,W,H,ktb,ob,pic,src:im?im.currentSrc:'',nat:im?im.naturalWidth:0,ti:R(ti),tiClip:ti?ti.scrollWidth>ti.clientWidth+1:true,tiTxt:ti?ti.textContent:'',kick:(ov.querySelector('.kerv-kick')||{}).textContent||'',ln:R(ln),lnTxt:ln?ln.textContent:'',bt:R(bt),cls:ov.className}});
   if(!f.ov){log(false,`${T} reveal opens`,f);continue}
   log(!f.mVis,`${T} the end card waits hidden under the reveal${inkTaps?' (after the death ink, 1 tap)':''}`);
   log(f.cls.includes('kerv-d-'+want.dir),`${T} reveal direction = S.endDir (${want.dir})`,f.cls);
   const inside=r=>r&&r.l>=-1&&r.r<=f.W+1&&r.t>=-1&&r.b<=f.H+1&&r.w>0;
   const cov=f.pic&&f.nat>0&&f.pic.l<=f.ob.l+0.5&&f.pic.t<=f.ob.t+0.5&&f.pic.r>=f.ob.r-0.5&&f.pic.b>=f.ob.b-0.5&&Math.abs(f.ob.t-f.ktb)<=1&&f.ob.b>=f.H-0.5;
   log(cov,`${T} painting loaded + covers the screen under the top bar (${String(f.src).replace(/.*\//,'')})`,{src:f.src,nat:f.nat,pic:f.pic,ob:f.ob,ktb:f.ktb});
   log(!f.tiClip&&inside(f.ti)&&inside(f.ln)&&f.tiTxt&&f.kick&&f.lnTxt&&f.bt&&f.ti.b<=f.bt.t&&f.ln.b<=f.bt.t+1,`${T} gold title «${f.kick} · ${f.tiTxt}» + line whole, inside, above the button`,{ti:f.ti,ln:f.ln,bt:f.bt,clip:f.tiClip});
   if(SHOT)await p.screenshot({path:path.join(SHOT,`${tag}-${d}-1-reveal.png`)});
   const r=await p.evaluate(()=>{const e=document.querySelector('.km-endrev .kmend');if(!e)return null;const b=e.getBoundingClientRect();const x=b.left+b.width/2,y=b.top+b.height/2;const hit=document.elementFromPoint(x,y);return{x,y,hit:!!hit&&(hit===e||e.contains(hit))}});
   if(!r||!r.hit){log(false,`${T} real tap on the button`,r);continue}await p.mouse.click(r.x,r.y);await p.waitForTimeout(1200);
   const c=await p.evaluate(()=>{const md=document.getElementById('modal');return{ov:!!document.querySelector('.kmov.km-endrev:not(.km-out)'),vis:!md.hidden&&getComputedStyle(md).visibility!=='hidden',sum:/Một kiếp nhìn lại/.test(md.textContent),end:md.classList.contains('end')||md.classList.contains('kes')}});
   log(!c.ov&&c.vis&&c.sum,`${T} real tap → the summary card «Một kiếp nhìn lại»`,c);
   if(SHOT)await p.screenshot({path:path.join(SHOT,`${tag}-${d}-2-card.png`)});
   await p.evaluate(()=>{Q.length=0;const m=document.getElementById('modal');m.hidden=true;m.className='modal';try{kesClear(m)}catch(e){}try{kmReset()}catch(e){}document.querySelectorAll('.kmov').forEach(e=>e.remove())})}
  log(errs.length===0,`(B) ${tag} page errors 0`,errs);await ctx.close()}
 /* ================= (C) old saves ================= */
 if(LIVE){const L=await boot(b,755,1000,LIVE);await L.p.evaluate(LIFE,false);
  await L.p.evaluate(()=>{localStorage.setItem(SK(4),JSON.stringify(ser()));over('Xuất cung','Ngươi rời cung theo lệ.','Xuất cung',true);localStorage.setItem(SK(3),JSON.stringify(ser()))});
  /* same page, same file:// storage: the LIVE saves stay in localStorage */
  const ctx=L.ctx,p=L.p;const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto(NEW,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof ser==='function',null,{timeout:0});await p.waitForTimeout(2500);
  const load=s=>p.evaluate(s=>{const d=loadSlot(s);SLOT=s;document.getElementById('title').hidden=true;deser(d);['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});quiet=false;render();try{kmReset()}catch(e){}showModal()},s);
  await load(3);await p.waitForTimeout(2500);
  const a=await p.evaluate(()=>({dead:S.dead,rev:!!document.querySelector('.kmov.km-endrev'),card:/Chuyển kiếp/.test(document.getElementById('modal').textContent),hid:document.getElementById('modal').hidden}));
  log(a.dead&&!a.rev&&a.card&&!a.hid,'(C) LIVE save on an open end card reloads on its card, no reveal replay',a);
  await load(4);await p.waitForTimeout(1500);
  const c=await p.evaluate(async()=>{Q.length=0;S.dead=false;try{OPT.fxon=true}catch(e){}over('Thái phi','Tiên đế băng hà.','Thành Thái phi',true);await new Promise(r=>setTimeout(r,1500));
   return{rev:document.querySelectorAll('.kmov.km-endrev').length,cls:(document.querySelector('.kmov.km-endrev')||{}).className||'',dir:S.endDir}});
  log(c.rev===1&&c.cls.includes('kerv-d-giu'),'(C) LIVE in-play save → ends (Thái phi) → ONE reveal, giữ phận',c);
  log(errs.length===0,'(C) page errors 0',errs);await ctx.close()}
 await b.close();console.log(bad?`E2-END-REVEAL: ${bad} FAIL`:'E2-END-REVEAL: all pass');process.exit(bad?1:0)})();
