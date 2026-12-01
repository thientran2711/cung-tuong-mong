/* f-pfig (seat F-PFIG, C-PLAY-1 rows B8 / N; owner-bug fast lane) — node dev/test/f-pfig.js <index.html> [WxH,...]   exit 1 on FAIL
   N1  a mood seal never asks for a still that is not on the CDN (404 on img/kit/emo-hanghai.webp): emoBadge with no faceKeyFor answer walks feelArt
   N2  /hello answered 429 (or 5xx) is NOT asked again at every open / «online» (first-load console 429); a good answer clears the hold; a forced hello (typed name) ignores it
   N3  the built page head carries <link rel="icon"> (browsers asked /favicon.ico = 404 on every load)  [only checked when the argument is the built root index.html]
   B8  a person she KNOWS who stands on the stage as a ledger descriptor (another house's maid «mm:<consort>», a staff servant {kind:"npc",sid}) has her own figure (figNpcEnt → figFor),
       not the grey silhouette; the descriptor with no entity (a bare name) is untouched (still the silhouette)
   MUTATE: run on the LIVE 705128c6 index.html → N1, N2, B8 FAIL. Devices: Fold 755x1000 + iPad 1180x820. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const path=require('path'),fs=require('fs');
const SRC=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'));const SIZES=(process.argv[3]||'755x1000,1180x820').split(',');
const PROXY=process.env.HTTPS_PROXY||process.env.https_proxy||'';
(async()=>{const b=await chromium.launch(PROXY?{proxy:{server:PROXY}}:{});let fails=0;const chk=(n,ok,v)=>{console.log((ok?'ok  ':'FAIL')+' '+n+(v!==undefined?' '+JSON.stringify(v).slice(0,500):''));if(!ok)fails++};
 /* N3: static, on the built root page */
 try{const head=fs.readFileSync(SRC,'utf8').slice(0,4000);if(/rel="manifest"/.test(head))chk('N3 built head has <link rel="icon">',/<link rel="icon"[^>]*href="icons\/[^"]+\.png"/.test(head));else console.log('skip N3 (dev/index.html has no PWA head)')}catch(e){chk('N3 read',false,String(e))}
 for(const wh of SIZES){const [W,H]=wh.split('x').map(Number);const ctx=await b.newContext({viewport:{width:W,height:H},ignoreHTTPSErrors:true,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
  let helloN=0,helloSt=429;await ctx.route(/ctm-rank\.victoria-tntt\.workers\.dev/,r=>{const u=r.request().url();if(/\/hello/.test(u)){helloN++;return helloSt===200?r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({ok:true,me:{pid:'p1',pn:'Khách vô danh #1'}})}):r.fulfill({status:helloSt,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"ok":false,"why":"rate"}'})}return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"ok":true}'})});
  await p.goto('file://'+SRC,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof rkHello==='function'&&typeof emoBadge==='function',null,{timeout:240000});await p.waitForTimeout(2500);
  /* ---- N2 ---- */
  await p.evaluate(()=>{localStorage.removeItem('ctm-rank-id')});helloN=0;helloSt=429;
  const n2=await p.evaluate(async()=>{await rkHello();await rkHello();await rkHello();const d=rkIdGet();return{hbt:!!d.hbt,hws:d.hws}});const a1=helloN;
  chk(`${wh} N2 429: three hellos in a row = ONE request, hold written`,a1===1&&n2.hbt&&n2.hws>=3600000,{requests:a1,...n2});
  helloSt=200;const n2b=await p.evaluate(async()=>{const d=rkIdGet();rkIdSet({hbt:Date.now()-7*3600000});await rkHello();return{pn:rkIdGet().pn,hbt:rkIdGet().hbt}});
  chk(`${wh} N2 hold over → asked again, good answer clears the hold`,helloN===2&&!!n2b.pn&&!n2b.hbt,{requests:helloN,...n2b});
  helloSt=429;helloN=0;await p.evaluate(()=>{localStorage.removeItem('ctm-rank-id')});await p.evaluate(async()=>{await rkHello()});const c0=helloN;await p.evaluate(async()=>{await rkHello(true)});
  chk(`${wh} N2 a forced hello (typed name) ignores the hold`,c0===1&&helloN===2,{c0,n:helloN});
  /* ---- N1 ---- */
  await p.evaluate(()=>{if(typeof S==='undefined'||!S){localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0}});
  const n1=await p.evaluate(()=>{try{window.faceKeyFor=function(){return null};window.kitEmotion=function(){return{known:true,k:'hanghai',name:'Hân hoan',why:'x',causeKnown:true}};
   window.KIT_CDNHAVE=new Set(['img/kit/emo-vui.webp','img/kit/emo-binh.webp','img/kit/emo-lo.webp','img/kit/emo-buon.webp','img/kit/emo-an.webp']);
   const h=emoBadge((rivals&&rivals[0])||S.emp);const m=/ src="([^"]+)"/.exec(h);return{src:m?m[1].replace(/^.*\/img\//,'img/'):h.slice(0,200)}}catch(e){return{err:String(e)}}});
  chk(`${wh} N1 mood «hanghai» (no base-set still) is drawn from its nearest painted one, never the missing file`,!!n1.src&&!/emo-hanghai/.test(n1.src)&&/emo-vui\.webp$/.test(n1.src),n1);
  /* ---- B8 (a palace-maid life and a consort life: the two descriptors come from different branches of j95ledObj) ---- */
  const ALL={mm:[],sv:[],bare:null};
  for(const mode of ['srv','con']){
   await p.evaluate(m=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;for(let n=0;n<400;n++){localStorage.clear();window.__nlInner=1;try{nlNew()}catch(e){}start();window.__nlInner=0;if(m==='srv'?isSrv():!isSrv())break}Q.length=0;const md=document.getElementById('modal');if(md)md.hidden=true},mode);
   await p.waitForFunction(()=>typeof FIGS!=='undefined'&&FIGS.length>100,null,{timeout:60000});
   const b8=await p.evaluate(()=>{const o={mm:[],sv:[],bare:null};S.roster=S.roster||{};S.roster.who=S.roster.who||{};
    try{for(const rv of rivals||[]){if(!rv||!rv.maid||!rv.maid.name||!rv.alive||rv.out)continue;S.roster.who['mm:'+rv.id]=['x','Cung nữ thân tín'];const P=j95ledObj('mm:'+rv.id);if(!P||P.kind!=='npc')continue;const s=figFor(P)||'';o.mm.push({hasRef:!!P.ref,fig:s.replace(/^.*\//,''),ent:figWho(P)===rv.maid});if(o.mm.length>=4)break}}catch(e){o.mmErr=String(e)}
    try{const all=[S].concat(rivals||[]);let n=0;for(const q of all){for(const s of (q&&q.staff)||[]){if(!s||s.eid||!s.sid)continue;S.roster.who['s'+s.sid]=['x','Cung nữ'];const P=j95ledObj('s'+s.sid);if(!P||P.kind!=='npc')continue;const f=figFor(P)||'';o.sv.push({role:s.role,fig:f.replace(/^.*\//,''),ent:figWho(P)===s});if(++n>=4)break}if(n>=4)break}}catch(e){o.svErr=String(e)}
    try{const C=S.court||{};if(C.tq&&C.tq.name){S.roster.who['c:tq']=[C.tq.name,'Tổng quản'];const P=j95ledObj('c:tq');o.tq=P?{kind:P.kind,fig:(figFor(P)||'').replace(/^.*\//,''),ent:figWho(P)===C.tq}:null}
     if(C.ped){const P=j95ledObj('c:ped');o.ped=P?{kind:P.kind,fig:(figFor(P)||'').replace(/^.*\//,''),ent:figWho(P)===C.ped}:null}}catch(e){o.courtErr=String(e)}
    try{S.roster.who['c:zz']=['Thái giám Vô Danh','x'];const P=j95ledObj('c:zz');o.bare=P?{fig:(figFor(P)||'').replace(/^.*\//,''),ent:figWho(P)===P}:null}catch(e){o.bareErr=String(e)}
    return o});
   ALL.court=(ALL.court||[]).concat([b8.tq,b8.ped].filter(Boolean));ALL.mm.push(...b8.mm);ALL.sv.push(...b8.sv);ALL.bare=b8.bare;ALL.err=(ALL.err||'')+(b8.courtErr||'')+(b8.mmErr||'')+(b8.svErr||'')+(b8.bareErr||'')}
  chk(`${wh} B8 another house's maid «mm:» has HER figure (figNpcEnt → entity → figFor)`,ALL.mm.length>0&&ALL.mm.every(x=>x.ent&&/^fig-/.test(x.fig)),ALL.mm);
  chk(`${wh} B8 a staff servant {kind:"npc",sid} has her/his figure`,ALL.sv.length>0&&ALL.sv.every(x=>x.ent&&/^fig-/.test(x.fig)),ALL.sv);
  chk(`${wh} B8 the court officers Tổng quản «c:tq» + Nội vụ phủ peddler «c:ped» have their figure`,ALL.court.length>0&&ALL.court.every(x=>x.ent&&/^fig-/.test(x.fig)),ALL.court);
  chk(`${wh} B8 a bare ledger name (no entity) is left alone (silhouette, no crash)`,!ALL.err&&(!ALL.bare||(ALL.bare.ent&&ALL.bare.fig==='')),ALL);
  chk(`${wh} no page error`,errs.length===0,errs.slice(0,3));
  await ctx.close()}
 await b.close();console.log(fails?'FAIL '+fails:'ALL PASS');process.exit(fails?1:0)})();
