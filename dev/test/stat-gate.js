/* STAT-GATE (EV-FACE-NUM-3, law 3 «Tốn = what the tap takes», LUẬT SỬA CẢ NHÓM of suc-gate.js / RV-D-14 N2; FOREMAN D: gate Tai mắt / Sủng / Danh like Sức / Bạc):
   for EVERY stat the core clamps at 0 (j3 OPT_WEAK_K: Sức, Tai mắt, Sủng, Danh, Đức, Tâm cơ, Tài, Sắc) a dialog option whose sure cost (fx < 0) is above what she
   holds is greyed (kitOff) with the reason «thiếu n <stat> (cần n, có m)», chooseM refuses it (nothing taken), it opens again once she holds enough, and a card
   where every road is short gets the jnolock «Lui» leave (no soft-lock). Sủng is compared in its real size (sgReal, the number the Tốn row prints).
   node dev/test/stat-gate.js [index.html] ; MUT=1 → expects FAIL (pass it a build without the gate). */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:{width:755,height:1000}});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:60000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;for(let i=0;i<8;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}
  const btn=i=>document.querySelector(`#modal button[data-m="${i}"]`);const out={};
  const K=[["suc",20,"sức"],["mat",1,"tai mắt"],["sung",3,"sủng"],["danh",4,"danh"],["duc",3,"đức"],["tamco",2,"tâm cơ"],["tai",2,"tài"],["sac",2,"sắc"]];
  for(const [k,c,w] of K){Q.length=0;const need=k==="sung"?-sgReal(-c):c;const set=v=>{if(k==="mat"){window.__tmOff=1;/* stage a Tai mắt count (jagknow: the getter reads __matT while __tmOff) */S.mat=v}else S[k]=v};
   set(0);S.bac=500;if(k!=="suc")S.suc=60;Q.unshift({t:"Thử",h:"Thử giá.",opts:[{n:"Đường tốn",fx:{[k]:-c}},{n:"Ngồi chờ",fx:{}}]});showModal();const b0=btn(0);
   const r={need,held:+S[k]||0,dis:!!(b0&&b0.disabled),why:b0?decodeURIComponent(b0.getAttribute('data-kneed')||''):"",other:!!(btn(1)&&!btn(1).disabled)};
   const v0=JSON.stringify([S.suc,S.mat,S.sung,S.danh,S.duc,S.tamco,S.tai,S.sac]),q0=Q[0];chooseM(0);r.refuse=JSON.stringify([S.suc,S.mat,S.sung,S.danh,S.duc,S.tamco,S.tai,S.sac])===v0&&Q[0]===q0;
   set(need+5);showModal();const b1=btn(0);r.enough=!!(b1&&!b1.disabled);r.whyOk=new RegExp("thiếu "+need+" "+w+" \\(cần "+need+", có 0\\)","i").test(r.why);Q.length=0;
   set(0);Q.unshift({t:"Thử",h:"Chỉ một đường.",opts:[{n:"Đường tốn",fx:{[k]:-c}}]});showModal();
   r.lui=[...document.querySelectorAll('#modal button')].some(x=>x.offsetParent&&!x.disabled&&/Lui/.test(x.innerText))||Q[0].opts.some(o=>o&&o.__nlAdd);Q.length=0;try{showModal()}catch(e){}
   out[k]=r;window.__tmOff=0}
  return out});
 for(const k in R){const r=R[k];console.log(k,JSON.stringify(r));
  ok(r.dis,`${k}: held 0 < cost ${r.need}: the road is greyed`);ok(r.whyOk,`${k}: the reason names what she lacks «${r.why}»`);ok(r.other,`${k}: the other road stays open`);
  ok(r.refuse,`${k}: chooseM refuses it (nothing taken, card stays)`);ok(r.enough,`${k}: holding enough opens it again`);ok(r.lui,`${k}: every road short → «Lui» (no soft-lock)`)}
 ok(!perr.length,'0 page errors '+perr.slice(0,2).join(' | '));
 await b.close();srv.close();console.log(fail?`stat-gate: FAIL ${fail}`:'stat-gate: PASS');
 if(process.env.MUT)process.exit(fail?0:1);process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
