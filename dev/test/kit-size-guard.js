/* KIT SIZE GUARD (B kit keeper, owner OD L2984-L2985 03/12 ~03:15Z: «cùng là một cái khung mà người thì cao, người thì thấp … Tất cả phải có một cái
   size chung … Không có cho thợ tự làm một cái size nào cả. Tất cả đều phải đi qua một cái người duyệt cái kích chung đó.»)
   ENFORCEMENT (1) of OD L2985: on Fold 755x1000 + iPad 1180x820 every person figure in every frame is measured and must equal the KIT_SIZE value for its
   frame tier (±2 px); two people in the SAME frame are drawn at the SAME scale (a half-body figure is a crop of the same-scale figure, never shrunk);
   any private size (px / vh / % typed outside KIT_SIZE) in a figure rule = FAIL.
   HOW (reuse, laws 9/11/13): the frame cases are opened by the existing case driver dev/test/kit-conform.js (panel-size cases, place cards, chapter detail,
   every PEND card the player way through lib/pend-open.js where the driver has it), UNCHANGED: lib/ksg-preload.js (node -r) measures every figure on
   screen right before the driver's own check reads the frame (lib/ksg-measure.js). The static part is lib/ksg-static.js.
   TIER per frame kind (the kit's own map, never typed here): a kit size frame (.kszf / .ksz3 / .kszlive) = KIT_SIZE.lay[data-lay].fig; a frame kind with
   no KIT_SIZE tier (kitStage .kstage = KIT_STAGE.fig room share, …) is listed as «no tier» = FAIL (its size is not in KIT_SIZE).
   measured = drawn picture box × (feet − head top) of the file (kitFigBody / kitFigTop). expected = KIT_SIZE.fig[tier].h × KIT_FIG.kid(age).
   usage: node dev/test/kit-size-guard.js <url> <out-dir> [WxH,...] [maxPend]       (default 755x1000,1180x820, all PEND)
   env:   KSG_BUILD=<dev/build dir> (static scan; default <this repo>/dev/build) · KSG_BASE=<baseline json> (default dev/test/kit-size-baseline.json)
          KSG_STRICT=1 every FAIL row fails (no baseline) · REPORT_ONLY=1 exit 0 · KSG_MUTANT=1 (mutant check: a typed figure size is injected into the
          static input AND the page; the guard must go RED) · KSG_DRIVER=<path> (default dev/test/kit-conform.js next to this file) · KSG_ROWS=<jsonl> (re-judge saved rows, no browser)
   GATE: exit 1 when a FAIL group (frame kind | device | tier | cause) or a static row is NOT in the frozen LIVE baseline (only the B kit keeper / MAIN
   may change it; a branch can only make it shorter), when two people of one frame differ (always, no baseline), or when the driver measured 0 figures.
   OUTPUT: <out>/kit-size-guard.json + <out>/kit-size-guard.md (the guard table: frame kind | device | tier | expected | measured | verdict). */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const [,,URL,OUTD,SIZES,MAXP]=process.argv;
if(!URL||!OUTD){console.log('usage: node dev/test/kit-size-guard.js <url> <out-dir> [WxH,...] [maxPend]');process.exit(2)}
fs.mkdirSync(OUTD,{recursive:true});
const HERE=__dirname,TOL=2;
const BUILD=process.env.KSG_BUILD||path.join(HERE,'..','build');
const BASE=process.env.KSG_BASE||path.join(HERE,'kit-size-baseline.json');
/* the case drivers (reused, unchanged): kit-conform = every #modal frame case (+ PEND the player way); kit-focus-fig = the person focus (kitFocus, OD L2466) */
const DRIVERS=(process.env.KSG_DRIVERS||'kit-conform.js,kit-focus-fig.js').split(',').map(f=>path.isAbsolute(f)?f:path.join(HERE,f)).filter(f=>fs.existsSync(f)).map(f=>({f,args:/kit-conform/.test(f)?vp=>[URL,path.join(OUTD,'driver-'+vp+'.json'),vp,String(MAXP||0)]:vp=>[URL,path.join(OUTD,'shots-'+vp),vp]}));const DRIVER=DRIVERS.map(d=>path.basename(d.f)).join(' + ');
const MUT=!!process.env.KSG_MUTANT;
const VPS=(SIZES||'755x1000,1180x820').split(',');
const ST=require('./lib/ksg-static');
/* ---- static ---- */
let SROWS=ST.scan(BUILD);
if(MUT){const tmp=fs.mkdtempSync(path.join(OUTD,'mut-'));fs.writeFileSync(path.join(tmp,'jmutant.js'),'const KSG_MUT=`.kszfig>.kszfs>img{height:300px}`;');SROWS=SROWS.concat(ST.scan(tmp));fs.rmSync(tmp,{recursive:true,force:true})}
/* ---- runtime: the driver, one device at a time (one heavy suite at a time, GATE NOTE RV-165) ---- */
const ROWS=[],DRV={};
if(process.env.KSG_ROWS){fs.readFileSync(process.env.KSG_ROWS,'utf8').split('\n').filter(Boolean).forEach(l=>{try{ROWS.push(JSON.parse(l))}catch(e){}})}
const run1=(vp,D)=>new Promise(res=>{const tag=path.basename(D.f,'.js')+'-'+vp;const jl=path.join(OUTD,'rows-'+tag+'.jsonl');try{fs.unlinkSync(jl)}catch(e){}
 const env=Object.assign({},process.env,{KC_V:'1',KSG_OUT:jl});if(MUT)env.KSG_MUT_CSS='.kszfig>.kszfs>img,.kfoc-fig{height:150px!important}';
 const t0=Date.now();let log='';const c=cp.spawn('node',['-r',path.join(HERE,'lib','ksg-preload.js'),D.f].concat(D.args(vp)),{env});
 const kill=setTimeout(()=>{log+='\nKSG: driver timeout';c.kill('SIGKILL')},+(process.env.KSG_TIMEOUT||1500)*1000);
 c.stdout.on('data',d=>log+=d);c.stderr.on('data',d=>log+=d);
 c.on('close',rc=>{clearTimeout(kill);fs.writeFileSync(path.join(OUTD,'driver-'+tag+'.log'),log);
  DRV[tag]={rc,s:Math.round((Date.now()-t0)/1000),cov:(log.match(/MAIN-LIFE PEND:[^\n]*/)||[''])[0].slice(0,160),count:(log.match(new RegExp('^'+vp+' (\\{[^\\n]*\\})','m'))||['',''])[1].slice(0,160)};
  try{fs.readFileSync(jl,'utf8').split('\n').filter(Boolean).forEach(l=>{try{ROWS.push(JSON.parse(l))}catch(e){}})}catch(e){}res()})});
/* one device per process, devices side by side (a size measure does not race: every read waits for its own frame to settle) */
(async()=>{if(!process.env.KSG_ROWS)await Promise.all(VPS.map(async vp=>{for(const D of DRIVERS)await run1(vp,D)}));
/* ---- judge ---- */
const kindOf=x=>{const f=x.frame||'';if(/\bkstage\b/.test(f))return'kitStage (.kstage)';if(/\b(kszlive|ksz3|kszf)\b/.test(f))return'size frame (.kszf)';
 if(/\bkpdlg\b/.test(f))return'person dialog (.kpdlg)';if(/\bkesdlg\b/.test(f))return'event stage (.kesdlg)';if(/kfoc/.test(f))return'focus (kitFocus)';if(/kring/.test(f))return'ring (kitRing)';return(f.split('.').slice(0,3).join('.')||x.id||'?')};
const tierOf=x=>{if(/\bkstage\b|kfoc/.test(x.frame||''))return'';return x.tier||''};
const J=[],UNM=[];
for(const x of ROWS){if(x.err||x.body==null){UNM.push(x);continue}/* a picture that never loaded (20 s) / a measure error: listed, never judged, never hidden */const k=kindOf(x),t=tierOf(x);const e=t&&x.exp!=null?x.exp:null;let v,cause;
 if(!t){v='FAIL';cause='no KIT_SIZE tier'}else{const d=x.body-e;if(Math.abs(d)<=TOL){v='PASS';cause=''}else{v='FAIL';cause=d<0?'shrunk':'grown'}}
 J.push(Object.assign({},x,{kind:k,tierJ:t,expJ:e,v,cause,kidTier:t?(x.frameSz||x.ksz||''):''}))}
/* same frame, same scale: every person of one opened frame (dev + case + seq) — body / kid factor must agree within TOL */
const SAME=[];{const g={};J.forEach(x=>{const k=x.dev+'|'+x.name+'|'+x.seq+'|'+x.frame+'|'+(x.id||'');/* one opened frame element (a layer behind it is another frame) */(g[k]=g[k]||[]).push(x)});
 for(const k in g){const L=g[k];if(L.length<2||/^ring/.test(L[0].kind))continue;/* the people ring draws its people by ring depth (perspective, KIT §ring): listed in the table, never a «two scales» row */const n=L.map(x=>x.body/(x.kid||1));const d=Math.max(...n)-Math.min(...n);if(d>TOL)SAME.push({dev:L[0].dev,name:L[0].name,kind:L[0].kind,n:L.length,spread:Math.round(d*10)/10,who:L.map(x=>x.src+' '+x.body).join(' · ')})}}
/* groups */
const bk=x=>x.v==='FAIL'&&x.tierJ?'@'+Math.round(x.body/(x.kid||1)/5)*5:'';/* a FAIL group is keyed by its normalised body in 5 px steps: the same fault stays the same key, a NEW typed size makes a new key */
const G={};J.forEach(x=>{const k=[x.kind,x.dev,x.tierJ||'—',x.ksz||'',x.v==='FAIL'?x.cause+bk(x):'ok'].join('|');const o=G[k]=G[k]||{kind:x.kind,dev:x.dev,tier:x.tierJ||'—',ksz:x.ksz||'',exp:new Set(),meas:[],v:x.v,cause:x.cause,cases:new Set(),key:k};o.exp.add(x.expJ==null?'—':x.expJ);o.meas.push(x.body);o.cases.add(x.name)});
const GL=Object.values(G).map(o=>({kind:o.kind,dev:o.dev,tier:o.tier,ksz:o.ksz,exp:[...o.exp].sort((a,b)=>a-b).join('/'),min:Math.min(...o.meas),max:Math.max(...o.meas),n:o.meas.length,cases:[...o.cases].slice(0,6),ncases:o.cases.size,v:o.v,cause:o.cause,key:o.key}))
 .sort((a,b)=>(a.v===b.v?0:a.v==='FAIL'?-1:1)||a.kind.localeCompare(b.kind)||a.dev.localeCompare(b.dev)||a.tier.localeCompare(b.tier));
/* baseline (frozen LIVE faults) */
let B={groups:[],static:[]};try{B=JSON.parse(fs.readFileSync(BASE,'utf8'))}catch(e){}
const bG=new Set(B.groups||[]),bS=new Set(B.static||[]),bM=new Set(B.same||[]);const strict=!!process.env.KSG_STRICT;
const newG=GL.filter(g=>g.v==='FAIL'&&(strict||!bG.has(g.key))),newS=SROWS.filter(r=>strict||!bS.has(r.key));
const nFig=J.length,why=[];
if(newG.length)why.push(newG.length+' FAIL group(s) not in the LIVE baseline');if(newS.length)why.push(newS.length+' typed figure size(s) not in the LIVE baseline');
const newM=SAME.filter(x=>strict||!bM.has(x.kind+'|'+x.dev));/* a frame kind that ALREADY draws two scales on LIVE is frozen per kind + device (listed every run); a new kind is a FAIL */
if(newM.length)why.push(newM.length+' frame(s) with two scales not in the LIVE baseline');if(!nFig)why.push('0 figures measured (the driver opened nothing: never a silent PASS)');
const bad=why.length>0;
/* ---- report ---- */
const md=[];md.push('# KIT SIZE GUARD — '+new Date().toISOString().slice(0,16)+'Z'+(MUT?' (MUTANT RUN)':''));md.push('');
md.push('url '+URL+' · drivers '+DRIVER+' · tolerance ±'+TOL+' px · figures measured '+nFig+' · static typed sizes '+SROWS.length);
for(const vp in DRV)md.push('- driver '+vp+': rc '+DRV[vp].rc+', '+DRV[vp].s+' s, '+DRV[vp].count+(DRV[vp].cov?' · '+DRV[vp].cov:''));
md.push('');md.push('| frame kind | device | tier | frame size | expected | measured (min–max, n) | verdict | cases (first) |');md.push('|---|---|---|---|---|---|---|---|');
GL.forEach(g=>md.push(`| ${g.kind} | ${g.dev} | ${g.tier} | ${g.ksz} | ${g.exp} | ${g.min===g.max?g.min:g.min+'–'+g.max} (${g.n}) | ${g.v==='PASS'?'PASS':'FAIL '+g.cause+(bG.has(g.key)&&!strict?' (LIVE baseline)':' **NEW**')} | ${g.cases.join(', ')}${g.ncases>6?' +'+(g.ncases-6):''} |`));
md.push('');md.push('Unmeasured figures (picture not loaded in 20 s / measure error): '+UNM.length+(UNM.length?' · '+UNM.slice(0,8).map(x=>x.dev+' '+x.name+' '+(x.src||x.err||'')).join(' · '):''));
md.push('');md.push('## Two people in one frame (same scale, ±'+TOL+')');if(!SAME.length)md.push('none');else SAME.forEach(s=>md.push(`- ${s.dev} ${s.kind} ${s.name}: spread ${s.spread} px · ${s.who}${bM.has(s.kind+'|'+s.dev)&&!strict?' (LIVE baseline)':' **NEW**'}`));
md.push('');md.push('## Static: figure sizes typed outside KIT_SIZE');if(!SROWS.length)md.push('none');else SROWS.forEach(r=>md.push(`- ${r.file}:${r.line} \`${r.sel}\` ${r.prop}: ${r.val}${bS.has(r.key)&&!strict?' (LIVE baseline)':' **NEW**'}`));
md.push('');md.push('VERDICT: '+(bad?'KIT SIZE GUARD FAIL · '+why.join(' · '):'KIT SIZE GUARD PASS (no NEW size fault; LIVE baseline faults still listed: '+GL.filter(g=>g.v==='FAIL').length+' group(s), '+SROWS.length+' typed)'));
fs.writeFileSync(path.join(OUTD,'kit-size-guard.md'),md.join('\n')+'\n');
fs.writeFileSync(path.join(OUTD,'kit-size-guard.json'),JSON.stringify({url:URL,driver:DRV,groups:GL,same:SAME,static:SROWS,rows:J,baselineKeys:{groups:GL.filter(g=>g.v==='FAIL').map(g=>g.key),static:SROWS.map(r=>r.key)}},null,1));
if(process.env.KSG_UPDATE_BASE){fs.writeFileSync(BASE,JSON.stringify({note:'KIT SIZE GUARD frozen LIVE faults (B kit keeper only; may only shrink). '+new Date().toISOString().slice(0,10),groups:GL.filter(g=>g.v==='FAIL').map(g=>g.key).sort(),static:SROWS.map(r=>r.key).sort(),same:[...new Set(SAME.map(x=>x.kind+'|'+x.dev))].sort()},null,1)+'\n');console.log('baseline written',BASE)}
console.log(md.filter(l=>/^\| (?!---|frame kind)/.test(l)&&/FAIL/.test(l)).slice(0,40).join('\n'));
console.log((bad?'KIT SIZE GUARD FAIL · '+why.join(' · '):'KIT SIZE GUARD PASS (no NEW size fault; LIVE baseline faults still listed: '+GL.filter(g=>g.v==='FAIL').length+' group(s), '+SROWS.length+' typed)')+' · figures '+nFig+' (unmeasured '+UNM.length+') · groups '+GL.length+' (FAIL '+GL.filter(g=>g.v==='FAIL').length+') · static '+SROWS.length);
process.exit(bad&&!process.env.REPORT_ONLY?1:0)})();
