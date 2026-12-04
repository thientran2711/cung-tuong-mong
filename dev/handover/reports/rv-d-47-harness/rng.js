/* RV-D-47: Math.random draws inside one preview call (LIVE / base vs branch), her + NPC holding hau / danh / sung / tren titles + gear */
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{const root=path.resolve(process.argv[2]);const srv=http.createServer((q,r)=>{fs.readFile(path.join(root,q.url.split('?')[0]),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':'text/html'});r.end(d)})});
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1/.test(String(u)),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:0});await p.waitForTimeout(1500);
 const out=await p.evaluate((wk)=>{let s=7;const R0=()=>{s=(s*16807)%2147483647;return s/2147483647};let cnt=0;Math.random=()=>{cnt++;return R0()};const kl=document.getElementById('kload');if(kl)kl.remove();SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;start();quiet=true;
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const O=(q.opts||q.o||[]).filter(x=>x&&typeof x.go==="function"&&!x.dis);if(O.length)try{O[0].go()}catch(e){}}Q.length=0;if(S.mg)S.mg=null};
  for(let i=0;i<wk&&!S.dead;i++){try{rivalsBuoi()}catch(e){}ans();try{endTurn()}catch(e){}ans()}
  const flat=(o,p="",m={})=>{if(o&&typeof o==="object"){for(const k in o)flat(o[k],p+"."+k,m)}else m[p]=o;return m};
  const dif=(a,c)=>{const A=flat(JSON.parse(a)),C=flat(JSON.parse(c));const o=[];for(const k of new Set([...Object.keys(A),...Object.keys(C)]))if(A[k]!==C[k]&&!/\.at$/.test(k))o.push(k);return o.slice(0,5)};
  const setTi=(q,L)=>{q.dh=q.dh||{};for(const id of L)q.dh["rp_"+id]={i:0}};
  const V=liveRivals(true).filter(x=>x&&x!==S&&!x.coop);const v=V[0],w=V[1]||V[0];
  /* titles: her = hau (cankiem -10, phonghoa -8) + danh/sung/tren (tham? thatduc? hien, quocsac, niebann, maubang); NPC v = same set */
  const T=["cankiem","phonghoa","kieu","hien","quocsac","niebann","maubang","thatduc","tham","chuyensung","trungcan"];setTi(S,T);setTi(v,T);
  /* gear: gHau on her (w_hoa pick gHau i=2), gDanh on v */
  try{S.dh["w_hoa"]={i:2,pick:"gHau"};S.titleWorn="dh-w_hoa"}catch(e){}
  const res={gear:{herHau:(()=>{try{return dhB(S,"gHau")}catch(e){return "x"}})(),herDanhRep:(()=>{try{return dhB(S,"danh")}catch(e){return "x"}})()}};
  const C=(name,f)=>{const a=JSON.stringify(ser());const c0=cnt;let t;try{t=f()}catch(e){t="ERR "+e.message}const n=cnt-c0;const d=dif(a,JSON.stringify(ser()));res[name]=`rng ${n}${d.length?" SAVE "+d.join(","):""} :: ${String(t).replace(/<[^>]+>/g,"").slice(0,90)}`};
  const has=n=>typeof window[n]==="function"||(()=>{try{return typeof eval(n)==="function"}catch(e){return false}})();
  const F={
   affPreview:()=>affPreview(v,S,9),affSg:()=>affSg(v,S,9),affSg15:()=>affSg(v,S,15),pvQuy:()=>pvQuy(v,9),pvQuyAny:()=>pvQuyAny(9),
   spSeeRel:()=>spSee("rel",9,v),spSeeOan:()=>spSee("oan",9,v),spSeeSay:()=>spSeeSay(balSg,"rel",9,v),spPartRel:()=>spPart("thiện cảm","rel",9,v),
   affPreviewRun:()=>affPreviewRun(v,S,()=>affAdd(v,S,9)),affPreviewRunHH:()=>affPreviewRun(v,S,()=>{affAdd(v,S,9);if(typeof hhSet==="function")hhSet(S,S.hh+(typeof hhPace==="function"?hhPace(6):6))}),
   fmt:()=>fmt({danh:-10,sung:5,th:6,hh:6,bac:10,duc:3}),fmtUp:()=>fmt({danh:9,sung:12}),spPieceD:()=>spPiece("Danh","danh",-10),spPieceU:()=>spPiece("Danh","danh",9),spPieceS:()=>spPiece("Sủng","sung",12),
   spPart:()=>spPart("Danh","danh",9),spGainOr:()=>spGainOr("Danh","danh",9),sgStat:()=>sgStat(12),sgRange:()=>sgRange(5,12),sgSee:()=>sgSee(12,S),sgSeeV:()=>sgSee(12,v),hhSee:()=>hhSee(6),
   spSeeD:()=>spSee("danh",9),spSeeTh:()=>spSee("th",6),spSeeHh:()=>spSee("hh",6),htsDnP:()=>htsDnP(9),wkGainTxt:()=>wkGainTxt({fx:{sung:6,th:3,danh:4}}),
   spPieceOf:()=>spPieceOf(v,"Danh","danh",-10),spPieceOfU:()=>spPieceOf(v,"Danh","danh",9),spPieceOfS:()=>spPieceOf(v,"Sủng","sung",12),sgOf:()=>sgOf(v,12),fmtOf:()=>fmtOf(v,{danh:9,sung:6}),
   pvOan:()=>pvOan(v,9),pvOanAny:()=>pvOanAny(9),pvOanSet:()=>pvOanSet(v,[4,5]),aaSee:()=>{const r={a:3,b:9};aaSee("danh",r,null);return JSON.stringify(r)},aaSeeRel:()=>{const r={a:3,b:9};aaSee("rel",r,v);return JSON.stringify(r)},
   aaMulRange:()=>JSON.stringify(aaMulRange(v,"trust"))};
  for(const [n,f] of Object.entries(F))C(n,f);
  /* whole-card faces: every ACT.x / AOUT string getter + placeHarms */
  const c0=cnt;const a0=JSON.stringify(ser());let nf=0;try{for(const o of [window.ACT||{},window.AOUT||{}])for(const k of Object.keys(o)){const x=o[k];try{String(typeof x==="function"?"":x);nf++}catch(e){}}}catch(e){}
  res.actFaces=`rng ${cnt-c0} over ${nf} faces; save ${dif(a0,JSON.stringify(ser())).join(",")||"same"}`;
  res.week=S.wk||S.turn||"?";return res},+process.argv[3]||0);
 console.log(JSON.stringify(out,null,1));console.log("pageerrors",errs.length,errs.slice(0,3));await b.close();srv.close()})();
