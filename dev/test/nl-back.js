/* NL-BACK (RV-D-18 F1, LAW 11 «waiting card» family; FOREMAN D: keep the j3 optWeak cost gate, law 3): a card whose engine WAITS on its road
   (a «current step» marker set before the pick, cleared only by a taken road) must never freeze when every road is greyed and «Lui» / ✕ closes it:
   jnolock kitNlBack hands it back (NL_BACK[pid]) so it is offered again later and its deadline can still close it.
   Checks:
   S  static: every PEND validator in dev/build that refuses a card unless a state marker equals a pp field (A.cur!==p.b …) has a NL_BACK hand-back.
   P  pt_hai_10 s2 at Tâm cơ / Sủng / Danh 0 (RV-D-18 repro): all roads greyed, «Lui» live; a real mouse tap on «Lui» → A.cur null, A.nb s2,
      «Mệnh truyện» dealt again (storyActs67), the chapter deadline still closes the chapter (a67Month).
   R  robot at 0 stats over EVERY ARC67 arc (road 0 walk, like RV-D-18): each dead beat (only «Lui» live) is closed by a click on the drawn «Lui»;
      frozen = A.cur still set or no «Mệnh truyện» re-offer. Counts the rd road chapter openers (the DLGS rd cards) on their own.
   node dev/test/nl-back.js [index.html] ; MUT=1 → expects FAIL (pass it a build without the hand-back, e.g. 88db360c).
   VP=ipad → 1180x820 ; PONLY=1 → S + P + F only (no robot walk) ; SHOT=<dir> → shots of the pt_hai_10 card before / after Lui and of the returned «Mệnh truyện» card. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const VP=process.env.VP==='ipad'?{width:1180,height:820}:{width:755,height:1000};const SHOT=process.env.SHOT||'';
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
/* S: static family scan */
(function(){const D=path.join(ROOT,'dev/build');const src=fs.readdirSync(D).filter(f=>/\.js$/.test(f)&&f!=='all.js'/* the assembled build */).map(f=>[f,fs.readFileSync(path.join(D,f),'utf8')]);
 const all=src.map(x=>x[1]).join('\n');const wait=new Map();
 for(const [f,s] of src){const re=/PEND\.(\w+)\s*=\s*(?:function\s*\(\s*(\w+)\s*\)|\(?\s*(\w+)\s*\)?\s*=>)\s*\{([\s\S]{0,400})/g;let m;
  while((m=re.exec(s))){const pid=m[1],p=m[2]||m[3],body=m[4];if(new RegExp(`\\.(cur|step|wait)\\s*!==\\s*${p}\\.\\w+`).test(body))wait.set(pid,(wait.get(pid)||[]).concat(f))}}
 const miss=[...wait.keys()].filter(pid=>!new RegExp(`NL_BACK=window\\.NL_BACK\\|\\|\\{\\}\\)\\.${pid}\\s*=|NL_BACK\\.${pid}\\s*=`).test(all));
 console.log('S waiting PEND families:',[...wait].map(([k,v])=>k+'('+[...new Set(v)].join(',')+')').join(' '));
 ok(wait.size>0&&!miss.length,`S static: every waiting card family has a hand-back (missing: ${miss.join(',')||'none'})`)})();
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:VP});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:60000});
 await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;for(let i=0;i<8;i++){window.__nlInner=1;start();window.__nlInner=0;if(!isSrv())break}Q.length=0;document.getElementById('modal').hidden=true});
 await g.waitForFunction(()=>!/Sửa soạn nhập cung/.test(document.body.innerText),null,{timeout:90000}).catch(()=>{});await g.waitForTimeout(6000);
 /* the khuê các chest (kmbox) of a new life: open it and put it away (same as ilback-tap.js) */
 for(let i=0;i<12;i++){const v=await g.evaluate(()=>{const b=[...document.querySelectorAll('.kmbox')].find(e=>e.getBoundingClientRect().width>0);if(!b)return null;const t=[...document.querySelectorAll('button')].find(x=>x.getBoundingClientRect().width>0&&/^(Nhận|Cất|Xong|Cất vào rương|Nhận hết|Đóng)/.test(x.innerText.trim()));if(t){t.click();return 'btn'}const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});if(!v)break;if(Array.isArray(v))await g.mouse.click(v[0],v[1]);await g.waitForTimeout(1500)}
 await g.evaluate(()=>{
  window.__z=K=>{for(const k of K){if(k==="mat"){window.__tmOff=1;S.mat=0}else S[k]=0}};window.__hi=()=>{window.__tmOff=1;S.mat=99;for(const k of ["suc","sung","danh","duc","tamco","tai","sac"])S[k]=99;S.bac=9999};
  window.__lui=()=>[...document.querySelectorAll('#modal button')].find(x=>x.getClientRects().length&&!x.disabled&&/^\s*Lui\s*$/.test(x.innerText||x.getAttribute('aria-label')||''))||[...document.querySelectorAll('#modal button')].find(x=>x.getClientRects().length&&!x.disabled&&/Lui/.test((x.innerText||'')+(x.getAttribute('aria-label')||'')))});
 /* P: the RV-D-18 repro, real mouse tap */
 await g.evaluate(()=>{Q.length=0;const A=newThread67("pt_hai_10","m");if(!A)return;S.st.M=A;A.dl=S.turn+3;A.due=S.turn;A.i=1;A.nb="s2";window.__hi();window.__z(["tamco","sung","danh"]);fireBeat67(A);showModal()});
 const vis=async()=>{for(let i=0;i<8;i++){if(await g.evaluate(()=>!document.getElementById('modal').hidden&&!!document.querySelector('#modal .opts')))return true;await g.evaluate(()=>{const M=Q.filter(x=>x&&x.pid==='j67');Q.length=0;Q.push(...M);showModal()});await g.waitForTimeout(1500)}return false};
 ok(await vis(),'P the story card is on screen');
 const P0=await g.evaluate(()=>{const A=S.st.M;const m=Q[0];
  const B=[...document.querySelectorAll('#modal .opts button[data-m]')].filter(x=>x.getClientRects().length);
  return{pid:m&&m.pid,cur:A.cur,roads:B.length,dead:B.filter(x=>x.disabled).length,lui:!!window.__lui(),names:B.map(x=>x.innerText.split("\n")[0]+(x.disabled?" ✗":""))}});
 console.log('P before',JSON.stringify(P0));
 ok(P0.pid==="j67"&&P0.cur==="s2",'P pt_hai_10 s2 drawn (A.cur s2)');ok(P0.lui,'P every road greyed at Tâm cơ / Sủng / Danh 0 → «Lui» live');
 if(SHOT){await g.evaluate(()=>{try{render();showModal()}catch(e){}});await g.waitForTimeout(2500);await g.screenshot({path:path.join(SHOT,`nlb-${VP.width}-1-greyed.png`)})}
 const lb=await g.evaluateHandle(()=>window.__lui());if(lb&&lb.asElement())await lb.asElement().click({timeout:10000});await g.waitForTimeout(300);
 if(SHOT){await g.evaluate(()=>{try{render()}catch(e){}});await g.waitForTimeout(1500);await g.screenshot({path:path.join(SHOT,`nlb-${VP.width}-2-after-lui.png`)})}
 const P1=await g.evaluate(()=>{const A=S.st.M;return{cur:A.cur,nb:A.nb,q67:Q.some(m=>m&&m.pid==="j67"),acts:storyActs67().map(x=>x.n),hint:hint67(A)}});
 console.log('P after Lui',JSON.stringify(P1));
 ok(P1.cur==null&&P1.nb==="s2"&&!P1.q67,'P «Lui» hands the beat back (A.cur null, A.nb s2, no j67 card left)');ok(P1.acts.length>0,`P «Mệnh truyện» is dealt again: ${P1.acts[0]||"none"}`);
 /* the returned card comes back as the same beat once she can pay: open it through the deck card, she picks a road */
 await g.evaluate(()=>{window.__hi();try{render()}catch(e){}const c=storyActs67()[0];if(c)c.go()});await vis();
 const P2=await g.evaluate(()=>{const A=S.st.M;const m=Q[0];const B=[...document.querySelectorAll('#modal .opts button[data-m]')].filter(x=>x.getClientRects().length);
  return{cur:A.cur,pid:m&&m.pid,open:B.filter(x=>!x.disabled).length}});
 if(SHOT){await g.waitForTimeout(2500);await g.screenshot({path:path.join(SHOT,`nlb-${VP.width}-3-returned.png`)})}
 ok(P2.pid==="j67"&&P2.cur==="s2"&&P2.open>0,`P the same beat returns and opens once she holds enough (${P2.open} roads open)`);
 const P3=await g.evaluate(()=>{const A=S.st.M;window.__z(["tamco","sung","danh"]);showModal();const l=window.__lui();if(l)l.click();A.warn=1;S.turn=A.dl;a67Month();return{done:A.done,cur:A.cur,tag:A.tag}});
 console.log('P deadline',JSON.stringify(P3));ok(P3.done!==0&&P3.cur==null,'P the chapter deadline still closes the chapter after «Lui»');
 /* F: a folded bạc-twin button (EV-CHOICE3 ev3Fold) shows the variant she can pay when the other one is greyed by the cost gate */
 const F=await g.evaluate(()=>{if(typeof ev3Best!=="function")return{skip:1};const keep=[S.bac,S.danh,S.suc];S.bac=500;S.suc=60;S.danh=0;
  const a={n:"Lo lót",fx:{bac:-10,danh:-2},p:80},t={n:"Lo lót, không dùng bạc",fx:{suc:-3},p:60,twin:1};const r=ev3Best([a,t]);[S.bac,S.danh,S.suc]=keep;return{pick:r&&r.n}});
 console.log('F fold',JSON.stringify(F));if(!F.skip)ok(F.pick==="Lo lót, không dùng bạc",'F the bạc-twin fold shows the payable variant when the bạc road is greyed by Danh 0');
 /* R: robot at 0 stats over every arc */
 const R=process.env.PONLY?null:await g.evaluate(()=>{const K=["suc","mat","sung","danh","duc","tamco","tai","sac"],keepM=S.st.M;const out={arcs:0,beats:0,dead:0,frozen:0,rdDead:0,rdFrozen:0,ex:[],err:0};
  for(const id of Object.keys(ARC67)){let A=null;try{window.__hi();A=newThread67(id,"m")}catch(e){out.err++;continue}if(!A)continue;out.arcs++;S.st.M=A;A.dl=S.turn+50;A.due=S.turn;
   try{pickNext67(A)}catch(e){out.err++;continue}
   for(let step=0;step<12&&!A.done&&A.nb;step++){Q.length=0;A.due=S.turn;window.__z(K);const i0=A.i;let bid=A.nb;
    try{fireBeat67(A)}catch(e){out.err++;break}if(!A.cur){continue}bid=A.cur;out.beats++;const m=Q[0];if(!m||m.pid!=="j67"){Q.length=0;A.cur=null;continue}
    let dead=false;try{dead=m.opts.length>0&&m.opts.every(c=>c&&(optWeak(c)||kitLockWhy(c,m)))}catch(e){}
    if(dead){out.dead++;const rd=ARC67[id].o==="rd"&&i0===0;if(rd)out.rdDead++;
     try{showModal();const l=window.__lui();if(l){out.tap=(out.tap||0)+1;l.click()}else{const j=m.opts.findIndex(c=>c&&c.__nlAdd);if(j>=0)chooseM(j);else closeModal()}}catch(e){out.err++}
     let fr=!!A.cur||Q.some(q=>q&&q.pid==="j67");let re=0;try{re=storyActs67().length}catch(e){}if(!fr&&!re&&!isSrv67())fr=true;
     if(fr){out.frozen++;if(rd)out.rdFrozen++;if(out.ex.length<6)out.ex.push(id+"#"+bid)}}
    Q.length=0;window.__hi();if(A.cur!==bid){A.cur=null;A.nb=bid;try{fireBeat67(A)}catch(e){out.err++;break}Q.length=0}
    if(A.cur!==bid)break;try{res67("m",bid,0,100)}catch(e){out.err++;A.cur=null;break}Q.length=0}}
  S.st.M=keepM;window.__tmOff=0;Q.length=0;try{showModal()}catch(e){}return out});
 if(R){console.log('R robot at 0 stats',JSON.stringify(R));
 ok(R.dead>0,`R the zero-stat walk meets dead story beats (${R.dead} in ${R.beats} beats, ${R.arcs} arcs; rd openers ${R.rdDead})`);
 ok(R.frozen===0,`R no frozen chapter after «Lui» (frozen ${R.frozen}, rd ${R.rdFrozen}${R.ex.length?": "+R.ex.join(" "):""})`)}
 ok(!perr.length,'0 page errors '+perr.slice(0,2).join(' | '));
 await b.close();srv.close();console.log(fail?`nl-back: FAIL ${fail}`:'nl-back: PASS');
 if(process.env.MUT)process.exit(fail?0:1);process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
