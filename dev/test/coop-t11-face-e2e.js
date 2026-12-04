/* T11 e2e (law 6b + law 11): co-op host + GUEST in a thin room (level 3, the guest NPC list is the lens). On the guest her Hành sự hand holds a
   card-act aimed at a rival, so cvCards builds the face stand-in (jcardv.js:318 Object.assign(Object.create(rival),{name:"nàng",__cvR})) through
   the lens, in render (world frame) and bare (implicit act frame). Checks: no «__cvR» / circular / «lens rows» / «lens ops» in the guest console;
   every rival keeps her real name on the guest AND the host (by id, one world); no raw row holds __cvR.
   Setup copied from coop-thin-c.js (same room / realize path).
   usage: python3 dev/build/assemble.py && node dev/test/coop-t11-face-e2e.js http://127.0.0.1:8787 [level=3] [swap=0]   (exit 0 = PASS) */
const {chromium}=require('./lib/dlgs-off').pw('tap');/* play bot: a side-line dialogue scene is tapped through like a player (lib/dlgs-off.js) */const {serve,BASE}=require('./coop-serve.js');const fs=require('fs'),path=require('path');
const WURL=process.argv[2]||'https://ctm-coop.victoria-tntt.workers.dev';const LVL=+(process.argv[3]||3);const SWAP=+(process.argv[4]||0);
const res=[];const ok=(c,m,x)=>{res.push([!!c,m]);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,c?300:2500):''))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const TRIPSRC=process.env.TRIP?fs.readFileSync(path.join(__dirname,'coop-thin-trip.js'),'utf8'):null;
const REALL=require('./lib/coop-real.js');async function mk(b,name,vp,want){const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]},deviceScaleFactor:process.env.SHOTS?2:1,reducedMotion:'reduce'});await serve(ctx);await REALL.origin(ctx,name==='host'?'a':'b');
  await ctx.addInitScript(([u,w])=>{window.COOP_URL=u;if(w)try{localStorage.setItem('ctm-thin',String(w))}catch(e){}
   window.__co=()=>{const c=window.COOP;if(!c)return{};return{code:c.code,seat:c.seat,world:typeof S!=='undefined'&&!!S&&!!(window.COOPW&&COOPW.on)}}},[WURL,want]);
  if(TRIPSRC&&name==='guest')await ctx.addInitScript(TRIPSRC);
  await require('./lib/kopts').install(ctx);/* coop-e2e clear() taps through __koptGo (coop-e2e.js:61 installs it; coop-thin-c lacks it) */
  const p=await ctx.newPage();p.setDefaultTimeout(90000);const o={name,ctx,p,errs:[]};
  p.on('pageerror',e=>o.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|favicon|fonts\.gstatic|CORS/.test(m.text()))o.errs.push('console: '+m.text().slice(0,300))});return o}
const tapText=async(o,re,ms=8000)=>{const t0=Date.now();while(Date.now()-t0<ms){const r=await o.p.evaluate(src=>{const R=new RegExp(src);
  const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent!==null&&!b.disabled&&R.test(b.textContent.trim()));if(b){b.click();return true}return false},re.source);if(r)return true;await sleep(250)}return false};
const clear=(()=>{const t=fs.readFileSync(path.join(__dirname,'coop-e2e.js'),'utf8');const i=t.indexOf('async function clear(');const j=t.indexOf("return'many'}",i)+13;return eval('('+t.slice(i,j)+')')})();
const until=async(o,fn,arg,ms=40000)=>{try{await o.p.waitForFunction(fn,arg,{timeout:ms});return true}catch(e){return false}};
const press1=o=>o.p.evaluate(()=>{const b=document.getElementById('next');if(!b||b.disabled)return false;b.click();return true});
async function press(o,ms=20000){const t0=Date.now();while(Date.now()-t0<ms){if(await press1(o))return true;await clear(o);await sleep(300)}return false}
async function week(A,B,tag){for(let i=0;i<3;i++){await clear(A);await clear(B)}const w0=await A.p.evaluate(()=>COOP.state.week);
 for(let g=0;g<12;g++){const a=await A.p.evaluate(()=>S.buoi||0),c=await B.p.evaluate(()=>S.buoi||0);await press(A);await press(B);
  const t0=Date.now();while(Date.now()-t0<30000){await clear(A);await clear(B);if(await A.p.evaluate(w=>COOP.state.week>w,w0)&&await B.p.evaluate(w=>COOP.state.week>w,w0))break;if(await A.p.evaluate(x=>(S.buoi||0)!==x,a)&&await B.p.evaluate(x=>(S.buoi||0)!==x,c))break;await sleep(400)}
  if(await A.p.evaluate(w=>COOP.state.week>w&&!COOPW.pend,w0)&&await B.p.evaluate(w=>COOP.state.week>w&&!COOPW.pend,w0))break}
 const okw=await A.p.evaluate(w=>COOP.state.week===w+1,w0)&&await B.p.evaluate(w=>COOP.state.week===w+1,w0);ok(okw,tag+': week merged once',okw?undefined:[await A.p.evaluate(()=>({w:COOP.state.week,b:S.buoi,pend:COOPW.pend,sent:COOPW.sent,Q:Q.map(q=>q.t).slice(0,3),dis:document.getElementById('next').disabled,nt:document.getElementById('next').textContent})),await B.p.evaluate(()=>({w:COOP.state.week,b:S.buoi,pend:COOPW.pend,sent:COOPW.sent,Q:Q.map(q=>q.t).slice(0,3),dis:document.getElementById('next').disabled,nt:document.getElementById('next').textContent,log:COOPW.thin.C.log.slice(-5),modal:(document.getElementById('modal')||{}).hidden,q0:Q[0]&&Object.keys(Q[0]).join(','),q0p:Q[0]&&(Q[0].pid||Q[0].ev||''),mg:!!S.mg,km:document.querySelectorAll('.kmov').length,fr:COOP.frozen,cy:COOPW.cyHold,dead:S.dead}))]);await sleep(1500);return okw}
(async()=>{const b=await chromium.launch(/127\.0\.0\.1|localhost/.test(WURL)?{args:['--disable-features=BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights,PrivateNetworkAccessRespectPreflightResults,LocalNetworkAccessChecks']}:{});
 const FOLD=process.env.SHOTS?[755,1000]:[686,880],IPAD=[1180,820];/* SHOTS=<dir outside git>: the owner's devices Fold 755x1000@2 + iPad 1180x820@2 */
 const H=await mk(b,'host',SWAP?IPAD:FOLD,LVL),G=await mk(b,'guest',SWAP?FOLD:IPAD,0);
 await H.p.goto(BASE);await H.p.waitForTimeout(3000);await tapText(H,/^(Chơi cùng bạn|Cùng hảo hữu)/);await H.p.waitForTimeout(500);await tapText(H,/^(Mời bạn|Mời hảo hữu)/);
 await until(H,()=>window.COOP&&COOP.code&&COOP.seat==='a');const code=await H.p.evaluate(()=>COOP.code);console.log('room',code,'level',LVL,'swap',SWAP);
 await G.p.goto(BASE+'?room='+code);await G.p.waitForTimeout(3000);await tapText(G,/^(Vào phòng|Tiếp tục)/,4000);
 ok(await until(G,()=>window.COOP&&COOP.seat==='b'&&!COOP.frozen,null,60000),'guest joined seat b');
 const inW=async()=>{const t0=Date.now();while(Date.now()-t0<150000){await clear(H);await clear(G);const a=await H.p.evaluate(()=>__co().world&&rivals.some(v=>v.coop)),c=await G.p.evaluate(()=>__co().world&&rivals.some(v=>v.coop));if(a&&c)return true;await sleep(500)}return false};
 await inW();await require('./lib/coop-real.js').lives(H,G,clear,ok);/* coop-reg9-route: no row on a life still being made (selection days / ban hoa rebirth) */
 for(const o of [H,G])await o.p.evaluate(()=>{try{if(BAL.coopTm)BAL.coopTm.buoiMs=600000}catch(e){}if(S.srv)S.srv.risen=1;if(S.kc)S.kc.inPal=1;S.rank=3;S.sung=Math.max(S.sung||0,40);S.kpWarn=1;render()});
 if(!(await until(H,()=>!!COOPW.friend(),null,20000)&&await until(G,()=>!!COOPW.friend(),null,20000)))await week(H,G,'setup');
 await REALL.realize(H,G,()=>week(H,G,'setup'),ok);
 const both=async f=>[await H.p.evaluate(f),await G.p.evaluate(f)];
 ok(await until(G,lv=>COOPW.thin.lvl>=lv&&COOPW.thin.C.isLens(rivals),LVL,40000),'the guest NPC list is the lens');
 const names=()=>{const C=COOPW.thin.C;return rivals.filter(v=>v&&!v.coop).map(v=>{const r=C.raw(v);return [v.id,v.name,Object.prototype.hasOwnProperty.call(r,'__cvR')]})};
 const [h0,g0]=await both(names);
 const face=await G.p.evaluate(async()=>{const out={ids:[],faces:0,hit:0};const d=cdOf(S);if(!d)return {nodeck:1};const wait=ms=>new Promise(r=>setTimeout(r,ms));
  for(const id of Object.keys(CV)){const C=CV[id];if(!C.tgt||C.self)continue;let x=null;try{x=cvTarget(S,C)}catch(e){}if(!x||!rivals.includes(x))continue;
   d.kho=d.kho.filter(t=>t.at!=="hand");const t=cdTok(S,id,{n:"thử"});t.at="hand";out.ids.push(id);
   try{tab="act";render()}catch(e){console.error("t11 render",e)}await wait(30);
   try{const A=cvCards();out.faces+=A.length;out.hit++}catch(e){console.error("t11 cvCards",e)}await wait(30)}
  d.kho=d.kho.filter(t=>t.at!=="hand"||t.n!=="thử");try{render()}catch(e){}return out});
 ok(face.hit>0&&face.faces>0,'guest built card-act faces aimed at a rival',face);
 await sleep(2500);try{await H.p.evaluate(()=>{try{COOPW.thin.flush()}catch(e){}})}catch(e){}await sleep(1500);
 const [h1,g1]=await both(names);
 const M=a=>new Map(a.map(z=>[z[0],z[1]]));const mh0=M(h0),mh1=M(h1),mg1=M(g1);
 ok(!g1.some(z=>z[1]==="nàng"||z[2])&&!h1.some(z=>z[1]==="nàng"||z[2]),'no rival renamed «nàng», no raw __cvR (guest + host)',{g:g1.filter(z=>z[1]==="nàng"||z[2]),h:h1.filter(z=>z[1]==="nàng"||z[2])});
 ok([...mh0].every(([id,n])=>!mh1.has(id)||mh1.get(id)===n),'host rival names unchanged by her faces',h1.filter(z=>mh0.has(z[0])&&mh0.get(z[0])!==z[1]));
 ok([...mg1].every(([id,n])=>!mh1.has(id)||mh1.get(id)===n),'guest and host agree on every rival name (one world)',g1.filter(z=>mh1.has(z[0])&&mh1.get(z[0])!==z[1]));
 const bad=G.errs.filter(e=>/__cvR|circular|lens rows|lens ops/i.test(e));
 ok(bad.length===0,'guest console: no «__cvR» / circular / lens rows / lens ops',bad.slice(0,3));
 ok(!H.errs.some(e=>/__cvR|circular/i.test(e)),'host console: no «__cvR» / circular',H.errs.filter(e=>/__cvR|circular/i.test(e)).slice(0,3));
 const n=res.filter(r=>r[0]).length;console.log(`T11 face e2e: ${n}/${res.length} PASS`);await b.close();process.exit(n===res.length?0:1)})().catch(e=>{console.error(e);process.exit(2)});
