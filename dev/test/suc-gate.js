/* SUC-GATE (EV-FACE-NUM-2, law 3 «Tốn = what the tap takes» × RV-D-14 N2: j67 rd:rc-nc-o14 «Tốn Sức 20» while she holds 14, the tap took 14):
   a dialog option whose sure Sức cost (fx.suc) is above the Sức she holds is greyed like a bạc-short one (j3 optWeak + kit kitOff / kitWhySuc reason),
   chooseM refuses it, it opens again once she has the Sức, and a card where every road is Sức-short gets the jnolock «Lui» leave (no dead card).
   node dev/test/suc-gate.js [index.html] ; MUT=1 → expects FAIL (pass it the build without the gate). */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:{width:755,height:1000}});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:60000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;for(let i=0;i<8;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}
  Q.length=0;const out={};const btn=i=>document.querySelector(`#modal button[data-m="${i}"]`);
  const card=()=>({t:"Thử Sức",h:"Nhờ người dò la.",opts:[{n:"Tự đi dò la",fx:{suc:-20,danh:2}},{n:"Ngồi chờ tin",fx:{}}]});
  S.suc=14;S.bac=500;Q.unshift(card());showModal();const b0=btn(0);out.short={dis:!!(b0&&b0.disabled),why:b0?decodeURIComponent(b0.getAttribute('data-kneed')||'')+' '+(b0.getAttribute('title')||'')+' '+b0.innerText.replace(/\s+/g,' '):"",other:!!(btn(1)&&!btn(1).disabled)};
  const s0=S.suc,q0=Q[0];chooseM(0);out.refuse={suc:S.suc===s0,still:Q[0]===q0};
  S.suc=30;showModal();const b1=btn(0);out.enough={dis:!!(b1&&b1.disabled)};Q.length=0;
  S.suc=14;Q.unshift({t:"Thử Sức",h:"Chỉ một đường.",opts:[{n:"Tự đi dò la",fx:{suc:-20}}]});showModal();
  out.dead={lui:[...document.querySelectorAll('#modal button')].some(x=>x.offsetParent&&!x.disabled&&/Lui/.test(x.innerText))||Q[0].opts.some(c=>c&&c.__nlAdd)};Q.length=0;try{showModal()}catch(e){}
  return out});
 console.log(JSON.stringify(R));
 ok(R.short.dis,'Sức 14 < cost 20: the road is greyed');
 ok(/thiếu \d+ sức/i.test(R.short.why),'the greyed road names the Sức it lacks (kit kitWhySuc)');
 ok(R.short.other,'the other road stays open');
 ok(R.refuse.suc&&R.refuse.still,'chooseM refuses the Sức-short road (no Sức taken, card stays)');
 ok(!R.enough.dis,'Sức 30 ≥ 20: the road opens again');
 ok(R.dead.lui,'every road Sức-short: the jnolock «Lui» leave appears (no dead card)');
 ok(!perr.length,'0 page errors '+perr.slice(0,2).join(' | '));
 await b.close();srv.close();console.log(fail?`suc-gate: FAIL ${fail}`:'suc-gate: PASS');
 if(process.env.MUT)process.exit(fail?0:1);process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
