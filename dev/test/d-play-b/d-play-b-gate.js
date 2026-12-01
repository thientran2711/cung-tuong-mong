/* D-PLAY-B forced gate (C-PLAY-1 rows B16 B27 B28 B30 B48 B52 B53 B58 B62; laws 3, 4, 6b, 7, 11) — one cell per family, each FORCED (the state
   is built so the fault MUST show on LIVE), read on the real page (built root, HOST mode, Fold 755x1000 / iPad 1180x820).
   usage: DEV=fold|ipadAir node dev/test/d-play-b/d-play-b-gate.js [root]   → JSON rows + «D-PLAY-B GATE: PASS|FAIL n»; exit 1 on FAIL.
   CTM_ROOT=<LIVE built root> makes the LIVE run (must FAIL). MUTATE=1 turns the branch fixes off at run time (must FAIL).
   Static families (data / text files) run the family scans of this folder against the root's own dev/build. */
const {chromium}=require('playwright');const path=require('path');const {execFileSync}=require('child_process');
const D=require(path.join(__dirname,'../lib/device'));
const ROOT=path.resolve(process.env.CTM_ROOT||process.argv[2]||path.join(__dirname,'../../..'));const MUT=process.env.MUTATE==='1';
const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const dev=process.env.DEV||'fold';const rows=[];
 /* ---- static cells (the root's own build files) ---- */
 const scan=(f,args)=>{try{execFileSync('node',[path.join(__dirname,f)].concat(args||[]),{stdio:'pipe'});return true}catch(e){return false}};
 rows.push({cell:'B30 modern words (cô giáo / thầy giáo) in player text',ok:scan('modern-words-scan.js',[path.join(ROOT,'dev/build')])});
 rows.push({cell:'B62 row labels alike once upper-cased (Sổ trên máy / Sổ trên mây)',ok:scan('row-label-alike-scan.js',[path.join(ROOT,'dev/build')])});
 {const fs=require('fs');const s=fs.readFileSync(path.join(ROOT,'dev/build/jselxd.js'),'utf8');const T=JSON.parse(s.match(/const SELX_TESTS=(\[[\s\S]*?\]);(?=\s*(\n|const|$))/)[1]);
  let bad=0,ex='';for(const t of T)for(const o of t.options)if(/thần thiếp/i.test(o.text)||(t.asker==='T'&&/(^|[^\p{L}])Con(?![\p{L}])/u.test(o.text))){bad++;ex=ex||o.text}
  rows.push({cell:'B28 Điện tuyển answers: a tú nữ says «thần nữ» (no «Thần thiếp», no «Con» to Thái hậu)',ok:!bad,bad,ex})}
 {const fs=require('fs');const CH=/(phải|nên|cần|đành)\s+(nghĩ xem\s+(nên\s+)?)?chọn|chọn trong|chọn một (đường|lối|bên|cách)|chọn lấy|chọn đi|chọn ra sao|chọn thế nào/i,MENU=/\shay\s[^.!?…]*,\s*(mỗi (đường|cách|lối)|việc nào)/i;
  let bad=0,ex='';for(const l of fs.readFileSync(path.join(ROOT,'dev/build/jdlgsd.js'),'utf8').split('\n')){if(!l.startsWith('{"id"'))continue;const o=JSON.parse(l.replace(/,\s*$/,''));
   for(const x of o.dlg.lines)if(x.who==='me'&&(CH.test(x.text)||MENU.test(x.text))){bad++;ex=ex||o.id+': '+x.text}}
  rows.push({cell:'B48 her own line never reads the choice menu aloud (side-line scenes)',ok:!bad,bad,ex})}
 /* ---- runtime cells ---- */
 const srv=await D.serveRoot(ROOT);const b=await chromium.launch();const ctx=await D.newDeviceContext(b,dev);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.route(/ctm-img|workers\.dev/,r=>r.fulfill({status:404,body:''}));
 await p.addInitScript(()=>{let a=+(new URLSearchParams(location.search).get('seed')||20261201);Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:240000});await sleep(1500);
 const fresh=async origin=>g.evaluate(o=>{if(!document.getElementById('dpbst')){const st=document.createElement('style');st.id='dpbst';st.textContent='#kroul,#kload,#klife,.kmov,.kmfls,#kpodov,#dawn,.krbox{display:none!important}';document.head.appendChild(st)}window.__forceOrigin=o;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start();window.__forceOrigin=null;Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true},origin);
 /* MUTATE: put each LIVE fault back at run time (the cells must then FAIL) */
 if(MUT)await g.evaluate(()=>{window.grSelf=function(){return"Vi thần"};window.knowsMaid=function(){return true};window.unnamedAddr=function(){return""};window.k61ListChip=function(){return false};
  window.k61NameIn=function(){return true}});
 /* B27 + B28 runtime: a selection (tú nữ days) — two girls greet each other, she greets Hoàng thượng */
 await fresh('thd');
 rows.push(await g.evaluate(MUT=>{const R={cell:'B27/B28 tú nữ greeting register (peer «muội/ta … tỷ tỷ/muội muội», to Hoàng thượng «Thần nữ»)'};try{
  if(!S.selx2){S.selx={};S.selx2={v:SELX_V}}S.selx2.days=1;try{selxDay1()}catch(e){}const G=(S.selx2.girls||[]).filter(v=>v&&v!==S&&v.tuNu);
  if(G.length<2)return Object.assign(R,{ok:false,why:'no girls '+G.length+' stage '+rankStage(S)});
  const peer=MUT?'':grSay(G[0],G[1]),me=grSay(G[0],S),up=grSay(S,S.emp);R.peer=peer;R.toMe=me;R.toEmp=up;R.stage=rankStage(S);
  R.ok=!/Vi thần|tiểu chủ|Tần thiếp/.test(peer+me)&&/^“(Muội|Ta) ra mắt (tỷ tỷ|muội muội)\.”$/.test(me)&&/^“Thần nữ /.test(up)}catch(e){R.ok=false;R.err=String(e)}return R},MUT));
 /* D-PLAY-B-FIX (RV-D-29 FAIL 1): the ONE address core kAddr / kSay (every quote, jchat stage chatter) speaks the tú nữ register before the edict */
 rows.push(await g.evaluate(MUT=>{const R={cell:'B27/B28 core kAddr/kSay + jchat line: tú nữ «thần nữ» to the top three, peers «muội/ta · tỷ tỷ/muội muội», no hidden rank in {goi}/{ten}'};try{
  if(MUT){const k0=window.__kA0||(window.__kA0=window.kAddr);window.kAddr=function(){const a=k0.apply(this,arguments);return Object.assign({},a,{xung:"thần thiếp"})}}
  const G=(S.selx2.girls||[]).filter(v=>v&&v!==S&&v.tuNu);if(G.length<2)return Object.assign(R,{ok:false,why:'girls'});const RK=RANKS.map(r=>r.n);const hasRk=x=>RK.some(n=>new RegExp('(^|[^\\p{L}])'+n+'($|[^\\p{L}])','u').test(String(x)));
  const top=["emp","th","hh"].map(k=>kAddr(S,k).xung);R.top=top.join('/');R.say=kSay(S,"emp","{Xung} tạ ơn {goi}.");
  const ab=kAddr(S,G[0]),ba=kAddr(G[0],S),gg=kAddr(G[0],G[1]);R.meToG=ab.xung+'·'+ab.goi+'·'+ab.ten;R.gToMe=ba.xung+'·'+ba.goi+'·'+ba.ten;R.gToG=gg.xung+'·'+gg.goi;
  const em=kAddr("emp",S),th=kAddr("th",S),sv=kAddr({srv:"f"},S,{full:true}),sv2=kAddr({srv:"m"},G[0],{full:true});R.toMe=[em.goi,em.ten,th.goi,sv.goi,sv2.goi].join('/');
  const L=[];(function w(x){if(typeof x==="string"){if(/\{(Xung|xung)\}/.test(x)&&/\{(goi|Goi)\}/.test(x))L.push(x)}else if(x&&typeof x==="object")for(const k in x)w(x[k])})(typeof CHAT_L!=="undefined"?CHAT_L:{});
  const line=L[0]?kSay(G[0],G[1],L[0].replace(/^[AB]:\s*/,"")):"";R.chat=line.slice(0,160);
  const peerOk=x=>/^(muội|ta)$/.test(x.xung)&&/^(tỷ tỷ|muội muội)$/.test(x.goi);
  R.ok=top.every(x=>x==="thần nữ")&&R.say==="Thần nữ tạ ơn Hoàng thượng."&&peerOk(ab)&&peerOk(ba)&&peerOk(gg)&&ab.ten==="Tú nữ"&&ba.ten==="Tú nữ"
   &&!hasRk(R.toMe)&&!/nương nương|ái phi/.test(R.toMe)&&!!line&&!/thần thiếp|tần thiếp|bổn cung/i.test(line)&&!hasRk(line.replace(/\b/g,''))}catch(e){R.ok=false;R.err=String(e)}return R},MUT));
 /* B16: an evening drama of the selection whose words call the girl «một vị tú nữ» — the plate (who) must not get her name (stage stays 1) */
 rows.push(await g.evaluate(()=>{const R={cell:'B16 a drama that calls the speaker «một vị tú nữ» does not teach her name (plate «Tú nữ ???», not her name)'};try{
  const Z=S.selx2;selxDay(1);Q.length=0;Z.home=(Z.rooms[0]||{}).so;Z.at=Z.home;Z.kh=BAL.time.khac;const G=Z.girls.filter(v=>k61St(v)<1).slice(0,3);if(G.length<2)return Object.assign(R,{ok:false,why:'girls'});
  G.forEach(v=>k61Know(v,"",true,1));Q.length=0;selxDrama("dorm",G,()=>{});const m=Q[0];const w=m&&m.who&&m.who.__kp;showModal();const txt=String(m&&m.h||'');
  R.who=w&&w.name;R.st=w&&k61St(w);R.veiled=/một vị tú nữ/i.test(txt.replace(/<[^>]+>/g,' '));const M=document.getElementById('modal');R.plateHasName=!!(w&&M&&M.textContent.includes(w.name));
  R.ok=!!w&&R.st<2&&!R.plateHasName;Q.length=0;if(M)M.hidden=true}catch(e){R.ok=false;R.err=String(e)}return R}));
 /* B53 + B52 speech: a maid life — Hoàng thượng (never met her) and the Tổng quản (she does not know his name) */
 await fresh('cnv');
 rows.push(await g.evaluate(MUT=>{const R={cell:'B53 Hoàng thượng → a maid he never noticed: «ngươi», not her name; once noticed: her name'};try{
  R.srv=typeof isSrv==='function'&&isSrv();S.sung=0;if(S.srv)S.srv.fav=null;const a=kAddr(S.emp,S).goi;S.sung=5;const b=kAddr(S.emp,S).goi;S.sung=0;R.unseen=a;R.seen=b;
  R.line=kSay(S.emp,S,'Chỉ là {xung} thấy {goi} lạ mặt.');R.ok=R.srv&&a==='ngươi'&&b===S.name&&!R.line.includes(S.name)}catch(e){R.ok=false;R.err=String(e)}return R},MUT));
 rows.push(await g.evaluate(()=>{const R={cell:'B52 her speech to a man whose name she does not know: role word («công công»), never «… ???»'};try{
  const t=S.court&&S.court.tq;if(!t)return Object.assign(R,{ok:false,why:'no tq'});delete S.known[kOf61(t)];const goi=kAddr(S,t).goi;R.goi=goi;
  const el=document.createElement('p');el.textContent=`“${k61Cap(goi)}, nô tỳ xin nộp lệ.”`;document.body.appendChild(el);R.ok=goi==='công công'&&!/\?\?\?/.test(el.textContent)}catch(e){R.ok=false;R.err=String(e)}return R}));
 /* D-PLAY-B-FIX (RV-D-29 FAIL 2): every man of S.men she does not know is called by the ROLE she sees (k61Desc source), «công tử» only with no role */
 rows.push(await g.evaluate(MUT=>{const R={cell:'B52 her speech to an unknown man of S.men: role word per role (vương gia, thái y, thị vệ, sứ thần, họa sư, nhạc sư), never a blanket «công tử»'};try{
  S.men=S.men||[];const out={};let ok=true;for(const [role,w] of MROLES){let m=S.men.find(x=>x.role===role);if(!m){m={id:'m'+S.men.length,role,rw:w,name:role+' Thử '+S.men.length,age:30,alive:true,knowsMe:[]};S.men.push(m)}
   delete S.known[kOf61(m)];const goi=MUT?"công tử":kAddr(S,m).goi;out[role]=goi+' | '+k61Desc(m);if(goi!==w||!k61Desc(m).includes(w))ok=false}
  const n={id:'mx',role:'',rw:'',name:'Lạ Mặt',age:30,alive:true,knowsMe:[]};S.men.push(n);const g0=kAddr(S,n).goi;out.none=g0;if(g0!=="công tử")ok=false;S.men.pop();
  R.out=out;R.ok=ok}catch(e){R.ok=false;R.err=String(e)}return R},MUT));
 /* B52 BÁO list: stranger chips as list items inside a sentence → «một vị <tước>» once the page pass runs */
 await fresh('thd');
 rows.push(await g.evaluate(async()=>{const R={cell:'B52 BÁO list «Vào hầu: X, Y.» of strangers: no «???» in the sentence (plate keeps it)'};try{
  const U=rivals.filter(v=>v.alive&&!v.out&&!v.queen&&!k61Named(v)).slice(0,2);if(U.length<2)return Object.assign(R,{ok:false,why:'no strangers'});
  kitModal({kind:'notice',title:'Lễ Phật đản',sections:[{h:'',html:`<p>Vào hầu: ${kitName(U[0])}, ${kitName(U[1])}.</p><p>Lễ xong, ai nấy về cung.</p>`}],btn:'Đã hiểu'});
  let P=[];for(let i=0;i<20&&!P.length;i++){await new Promise(r=>setTimeout(r,300));P=[...document.querySelectorAll('p')].filter(e=>/^Vào hầu:/.test(e.textContent.trim()))}await new Promise(r=>setTimeout(r,600));R.q=Q.map(x=>x.t);const m=P.map(e=>e.textContent).join(' | ');R.text=m.slice(0,200);R.ok=P.length>0&&!/\?\?\?/.test(m);
  try{const c=document.querySelector('#modal .kbtn, #modal button');if(c)c.click()}catch(e){}}catch(e){R.ok=false;R.err=String(e)}return R}));
 /* B58: a festival line «<rival>: Sủng +1» must not land on «Hoàng thượng → ta» */
 await fresh('thd');
 rows.push(await g.evaluate(()=>{const R={cell:'B58 Tuần lục: «<rival>: Sủng +1» is the rival\'s number, not «Hoàng thượng → ta»'};try{
  const w=rivals.find(v=>v.alive&&!v.out);S.wkSnap=wkSnap();log(`Lễ Vu Lan: ${w.name} được Hoàng thượng để ý nhất. ${w.name}: Sủng +1.`);const D=wkBookData();
  const E=(D.persons||[]).find(x=>x.who===S.emp);R.emp=E?JSON.stringify(E.blocks).slice(0,200):'';const W=(D.persons||[]).find(x=>x.who===w);R.rival=W?JSON.stringify(W.blocks).slice(0,200):'';
  R.ok=!/để tâm đến ta|Sủng \+1/.test(R.emp)&&/Sủng \+1/.test(R.rival)&&!/"text":"[^"]*Ý\.?"/.test(R.rival)}catch(e){R.ok=false;R.err=String(e)}return R}));
 rows.push({cell:'page errors',ok:!errs.length,errs});
 await b.close();srv.close&&srv.close();
 const bad=rows.filter(r=>!r.ok);console.log(JSON.stringify(rows,null,1));console.log(`D-PLAY-B GATE (${dev}${MUT?' MUTATE':''}): ${bad.length?'FAIL '+bad.length:'PASS'}`);process.exit(bad.length?1:0)})();
