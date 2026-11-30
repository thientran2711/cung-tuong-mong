/* review/event-cull (owner 30/11 ~02:50Z, law 3 + 6c): «Con gái xin chọn cây trâm cưới» (j72c-fam-043) — every pick hands a REAL piece to the daughter.
   toA: a new piece lands in {A}'s chest and is named under Được; give: her own cheapest unworn free trâm (wsl tram) leaves her chest for {A}, named under Tốn,
   and the road is shut (named why) when she has none. Also: the 4 cut taste seeds and their dialogue rows are gone. node dev/test/j72c-realpin.js */
const {chromium}=require('./lib/dlgs-off').pw('off');const D=require('./lib/device');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const ctx=await D.newDeviceContext(b,'fold',{deviceScaleFactor:1,reducedMotion:'reduce'});
 await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const g=await D.openHost(p,'http://127.0.0.1:'+srv.address().port+'/',{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
 const R=await g.evaluate(()=>{window.__bot=1;window.quiet=1;window.__forceOrigin="thd";if(!window.S)start();const o={};
  o.cut=["j72c-court-040","j72c-craft-013","j72c-craft-036","j72c-fam-065"].filter(id=>J72SEEDS.some(s=>s.id===id)||T72I["c:"+id]||(typeof DLGS_DATA!=="undefined"&&DLGS_DATA.some(d=>d.id==="j72:"+id)));
  const T=T72I["c:j72c-fam-043"];o.reg=!!T;if(!T)return o;const st=T.s.find(s=>s.ch);const [a,m,h]=st.ch;o.keys=Object.keys(m).join()+" / "+st.ch.map(z=>z.n).join("; ");
  const kid={n:"Thử Nhi",inv:[]},X={A:kid,T};S.inv=[];
  S.place="home";o.shut=!m.t(X)&&/không còn/.test(m.tw(X));
  S.inv=[{k:"boodieu",from:"noivu",d:1},{k:"tramngoc",from:"noivu",d:1,w:1},{k:"tramphuong",from:"noivu",d:1}];
  o.open=!!m.t(X);o.cx=m.cx(X);/* unworn first, then the cheapest: boodieu (tramngoc is worn) */
  o.mTxt=m.fn(X,{},true);o.left=S.inv.map(e=>e.k).join();o.kidHas=kid.inv.map(e=>e.k).join();
  o.aX=a.x;o.aTxt=a.fn(X,{},true);o.kid2=kid.inv.map(e=>e.k).join();o.hX=h.x;o.none=a.fn(X,{},false)==="";
  try{o.line=plain(q72Line({st:T.s.indexOf(st)},X,st,m))}catch(e){o.line="ERR "+e.message}
  return o});
 ok(R.cut&&R.cut.length===0,'cut taste seeds gone from J72SEEDS / T72 / DLGS_DATA '+JSON.stringify(R.cut));ok(R.reg,"fam-043 registers "+R.keys);
 ok(R.shut,'«Trao cây trâm của chính mình» shut when she owns no free hair piece');ok(R.open,'… open when she has one');
 ok(/Bộ diêu vàng/.test(R.cx),'Tốn names the piece (unworn first): '+R.cx);
 ok(R.left==='tramngoc,tramphuong'&&R.kidHas==='boodieu','the piece really moves her chest → the daughter ('+R.left+' | '+R.kidHas+')');ok(/rời rương ngươi/.test(R.mTxt),'result names it: '+R.mTxt);
 ok(/Trâm ngọc bích về tay/.test(R.aX)&&/Bộ diêu vàng về tay/.test(R.hX),'Được names the new piece: '+R.aX+' / '+R.hX);
 ok(R.kid2==='boodieu,tramngoc'&&/Trâm ngọc bích/.test(R.aTxt),'bought piece lands in the daughter\'s chest: '+R.aTxt);ok(R.none,'no piece on a failed roll');
 ok(/tốn: [^·]*của ngươi/.test(R.line||''),'shown line before the tap: '+R.line);ok(errs.length===0,'0 page errors '+(errs[0]||''));
 console.log(fail?`J72C REALPIN: ${fail} FAIL`:'J72C REALPIN: ALL PASS');await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
