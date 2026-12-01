/* NOTICE-FIX-W test (audit dev/handover/reports/notice-seq.md rows 2, 3, 4, 7, 9, 11, 12): every fixed notice thread, in time order, on Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/notice-fix-w.js [dev/index.html] [shot dir]   → one PASS/FAIL line per check + a summary; exit 1 on any FAIL or page error.
   Direct mode (dev/index.html, logic + the cards as drawn); window.__bot=1 for the setup only (no day-question UI), cleared before a card is painted. */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const HTML=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'));const SHOTS=process.argv[3]||'';if(SHOTS)fs.mkdirSync(SHOTS,{recursive:true});
const DEV=[['fold',755,1000],['ipad',1180,820]];let fails=0,errsAll=0;
(async()=>{const b=await chromium.launch();
for(const [dn,w,h] of DEV){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});await ctx.route(/^https?:\/\//,r=>r.abort());const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
 await p.goto('file://'+HTML+'?khost=0');await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt,null,{timeout:90000});
 const R=await p.evaluate(async()=>{const out=[];const ok=(n,c,d)=>out.push({n,ok:!!c,d:d==null?'':String(d).slice(0,300)});
  const txt=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();const W=z=>new Promise(r=>setTimeout(r,z));
  window.__bot=1;try{localStorage.clear()}catch(e){}SLOT=4;document.getElementById('title').hidden=true;window.__forceOrigin='dtq';
  for(let i=0;i<30;i++){if(i)try{store.set(NL_KEY,null)}catch(e){}start();if(!(window.isSrv&&isSrv()))break}
  ['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});
  const clear=()=>{Q.length=0;try{document.getElementById('modal').hidden=true}catch(e){}};
  /* put her in the palace as a consort (the selection days are not under test) */
  if(!S.inPal&&S.kc){try{S.kc.inPal=1}catch(e){}}S.rank=Math.max(S.rank||0,2);S.place='home';clear();S.dthNi=null;
  const live=()=>rivals.filter(v=>v&&v.alive&&!v.out&&v!==S);
  /* ---------- row 2: a consort dies on a silent path (jcover covKill, the probe's root) → death notice, then tang lễ, gossip after, once ---------- */
  dthNoteSweep();/* first sweep marks the old dead (init) */
  const v=live()[1]||live()[0];const nm=v.name;const s0=S.logSeq;
  const kr=covKill(live()[0]===v?live()[1]:live()[0],typeof ledgerId==='function'?ledgerId(v):String(v.id));
  ok('row2 covKill marks the death (dieK murder, cause = what the world saw)',v.alive===false&&v.dieK==='murder'&&v.dth&&/chưa rõ kẻ ra tay/.test(v.dth.c),JSON.stringify({dieK:v.dieK,dth:v.dth,kr}));
  dthNoteSweep();const L1=S.logs.slice(0,5).map(txt);const d1=L1.find(l=>/(qua đời|băng hà), hưởng (dương|thọ) \d+ tuổi\. Nguyên do: được (tìm thấy|phát hiện) chết/.test(l));
  ok('row2 step 1: death line in the Sổ with age + cause',!!d1&&/tuổi\. Nguyên do: /.test(d1),d1||L1.join(' | '));
  const nt=(window.NT&&NT.list||[]).find(x=>/^dth:/.test(x.id));ok('row2 step 1: the kit notice (jnotice) holds it',!!nt&&nt.line&&nt.line.includes(nm),nt&&nt.line);
  /* gossip about it: only after the death notice, once */
  dthNoteSweep();const L2=S.logs.slice(0,5).map(txt);const t2=L2.find(l=>/Tang lễ|tang lễ|không được làm tang lễ|tẩm liệm/.test(l));
  ok('row2 step 2 (next buổi): the tang lễ line',!!t2,L2.join(' | '));
  ok('row2 order: death line written before the tang lễ line',S.logs.findIndex(x=>/Nguyên do: được (tìm thấy|phát hiện) chết/.test(txt(x)))>S.logs.findIndex(x=>txt(x)===t2),'');
  /* the gossip filter: a mood line about a dead person passes once */
  ok('row2 gossip gate installed',typeof mckLeak==='function'&&String(mckLeak).includes('dthGos'),'');
  /* a death the site already wrote (jmort-like line) gets the notice but no second Sổ line */
  const v2=live()[0];v2.alive=false;dieMk(v2,'ill');dthStamp(v2,'lâm trọng bệnh qua đời','');log(`<span class="r">${v2.name} lâm trọng bệnh qua đời, ${v2.age} tuổi.</span>`);const n0=S.logs.length,q0=DTHN.stat.quiet;dthNoteSweep();
  ok('row2 no double line when the site already logged the death',DTHN.stat.quiet===q0+1&&S.logs.filter(x=>txt(x).includes(v2.name)&&/qua đời/.test(txt(x))).length===1,'quiet '+DTHN.stat.quiet);
  /* ---------- row 3: theft — the finding before the punishment, the item named ---------- */
  const [ta,tb]=live();const e3=DTHN.stat.theftNoCase||0;caseVerdict(tb,ta,'Trâm ngọc',`Cung Chính ti tìm thấy Trâm ngọc của ${ta.name} trong phòng ${tb.name}.`);
  const L3=S.logs.slice(0,4).map(txt);const iF=L3.findIndex(l=>/Cung Chính ti tìm thấy Trâm ngọc/.test(l)),iP=L3.findIndex(l=>/vì lấy trộm Trâm ngọc của/.test(l));
  ok('row3 finding line, then the punishment naming the item (Sổ newest first)',iF>=0&&iP>=0&&iP<iF,L3.join(' | '));
  ok('row3 no «theft without a case» on the case road',(DTHN.stat.theftNoCase||0)===e3,DTHN.stat.theftNoCase);
  punish(tb,'lấy trộm đồ',1);ok('row3 guard: a bare theft punishment is flagged',(DTHN.stat.theftNoCase||0)===e3+1,DTHN.stat.theftNoCase);
  /* the ngự khố case closes with a verdict */
  try{const w={k:'trom',x:{C:0,Cn:[]}};S.wwMe=S.wwMe||{};const r=WORLD_X.EVD.trom.end(w);ok('row3 ngự khố case end names a verdict',/Không tra ra kẻ gian|Không bắt được ai|Kẻ trộm/.test(r),r)}catch(e){ok('row3 ngự khố end',false,e.message)}
  try{const w={k:'trom',x:{C:1,Cn:['Lan Tâm (người hầu cung A)']}};const r=WORLD_X.EVD.trom.end(w);ok('row3 ngự khố end names the thief',/Kẻ trộm rương lụa và vàng của ngự khố: Lan Tâm/.test(r),r)}catch(e){ok('row3 ngự khố end 2',false,e.message)}
  /* ---------- row 4: Điện tuyển card ---------- */
  try{const K0=S.kc;S.kc=Object.assign({},K0||{},{soOk:1,tt:{sc:KC.cut[0]+6,p:40}});const t4=txt(kcTrialW());S.kc=K0;
   ok('row4 above the line + rolled out: no «mốc giữ thẻ bài», the real reason',!/mốc giữ thẻ bài là/.test(t4)&&/duyên chưa tới/.test(t4)&&/mốc tính cơ/.test(t4),t4)}catch(e){ok('row4',false,e.message)}
  try{const K0=S.kc;S.kc=Object.assign({},K0||{},{soOk:1,tt:{sc:5,p:0}});const t4=txt(kcTrialW());S.kc=K0;ok('row4 no chance: says there was no chance',/không có cơ giữ thẻ/.test(t4)&&!/duyên chưa tới/.test(t4),t4)}catch(e){ok('row4b',false,e.message)}
  /* ---------- row 7: one reason per missed visit ---------- */
  try{const a=live()[0];const d=mkP('rcvAsk',{k:'call',a:key(a)});const no=d&&d.o.find(o=>/Từ chối|cáo bận|Không tiếp/i.test(o.n))||d&&d.o[2];const n1=S.logs.length;PT.late=1;try{no.go()}finally{PT.late=0}
   ok('row7 a deadline «Từ chối» writes no second «cáo bận» line',S.logs.slice(0,3).every(x=>!/cáo bận/.test(txt(x))),S.logs.slice(0,2).map(txt).join(' | '));
   const n2=S.logSeq;no.go();ok('row7 her own «Từ chối» tap still writes its line',S.logSeq>n2,'')}catch(e){ok('row7',false,e.message)}
  try{const o0=S.out;S.out=1;const r=rcvAsk('call',live()[0],S);S.out=o0;ok('row7 no «ghé chơi» while she is in lãnh cung',r==='',r)}catch(e){ok('row7b',false,e.message)}
  ok('row7 a deadline line is never an act result sentence',KA_WXRX.test('<span class="r kpt">Ngươi để lời của X quá hạn không đáp: coi như từ chối.</span>'),'');
  /* ---------- row 11: illness sign → Thái y → cure; the result names the real outcome ---------- */
  clear();S.ill=null;delete S.illNew;S.out=0;S.confined=0;const s11=S.logSeq;const ev=catchIll(S,'matngu');
  ok('row11 the sign first, no illness name yet',/trằn trọc/.test(txt(ev))&&!/Chứng mất ngủ/i.test(txt(ev)),txt(ev));
  ok('row11 the Thái y step is armed (S.illNew)',S.illNew===1,'');
  try{window.__bot=0;deal();illOpen();await W(50);const m=document.getElementById('modal');const mt=m&&!m.hidden?m.innerText.replace(/\s+/g,' '):'';const qh=txt((Q[0]||{}).h||'');
   ok('row11 the card opens with the Thái y naming it',/bắt mạch xong, tâu: ngươi mắc chứng mất ngủ/i.test(mt+' '+qh),(mt||qh).slice(0,200))}catch(e){ok('row11 card',false,e.message)}
  window.__bot=1;clear();
  try{const c=illCards().find(x=>x.n==='Tĩnh dưỡng');const r0=Math.random;Math.random=()=>0.999;/* no cure, no step: «chưa thuyên giảm» */let r;try{r=runOpt(c)}finally{Math.random=r0}const O=window.__kaOpt||{};
   ok('row11 result: no odds line as a gain',!/chưa khỏi thì bệnh đỡ một bậc/.test(O.win||'')&&!/khỏi bệnh/.test(O.win||''),JSON.stringify(O));
   ok('row11 result names the real outcome',/chưa thuyên giảm|chưa khỏi/.test((O.lose||'')+(O.win||''))||/khỏi|đỡ một bậc/.test(O.win||''),JSON.stringify(O))}catch(e){ok('row11 result',false,e.message)}
  try{const c=illCards().find(x=>x.n==='Tĩnh dưỡng');S.ill={k:'matngu',st:2,known:true};const r0=Math.random;Math.random=()=>0.0;let r;try{r=runOpt(c)}finally{Math.random=r0}const O=window.__kaOpt||{};
   ok('row11 result on a cure: «khỏi chứng mất ngủ»',/khỏi chứng mất ngủ/.test(O.win||''),JSON.stringify(O))}catch(e){ok('row11 cure',false,e.message)}
  /* ---------- MAIN 213 add-on: TEXT-HYGIENE — every chip line ≤ BAL.noise.text.lineMax.tinbao, the whole text kept in the panel ---------- */
  try{const mx=BAL.noise.text.lineMax.tinbao;const long='Sang buổi trưa, ngươi vẫn ở Tân Giả khố. Nước giặt lạnh buốt, chậu gỗ chất cao. Hà cô cô của Đức Thọ cung cầm roi đứng canh.';
   const it=kitNotice({id:'hyg:1',line:long});const L=(NT.list.find(x=>x.id==='hyg:1')||{});ok('hyg the reported line: chip ≤ '+mx+', the panel keeps all',L.line&&L.line.length<=mx&&L.text&&L.text.includes('đứng canh'),JSON.stringify(L).slice(0,260));
   /* longest-name fixtures: every place name × the longest staff call × a long scene, and one-sentence overflows */
   const names=[];try{for(const p of places())names.push(accName(p.k));for(const v of rivals)if(v&&v.id!=null)names.push(accName('r'+v.id))}catch(e){}if(!names.length)names.push('Thượng thư phòng của các hoàng tử','Ngự hoa viên phía tây Dưỡng Hòa điện');
   let bad=0,n=0;for(const nm of names)for(const sc of ['Nước giặt lạnh buốt, chậu gỗ chất cao. Thái hoàng thái hậu cô cô Thượng Quan Uyển Nhi của Đức Thọ cung cầm roi đứng canh.','Một câu rất dài không có dấu chấm nào để tách ra nên phải cắt ở một chữ cho vừa với khung tin báo mà không mất nghĩa của câu chuyện đang kể']){n++;const id='hyg:'+n;kitNotice({id,line:`Sang buổi trưa, ngươi vẫn ở ${nm}. ${sc}`});const r=kitNotice.__last;const x=NT.list.find(y=>y.id===id);if(x&&x.line.length>mx){bad++;window.__hb=(window.__hb||[]).concat(x.line)}else if(!x){window.__hm=(window.__hm||0)+1}}
   ok('hyg longest-name fixtures: '+n+' lines, 0 over the limit',bad===0,'bad '+bad+' '+JSON.stringify(window.__hb||[]));out.push({n:'hyg info: not listed (merged / gated) '+(window.__hm||0),ok:true,d:''})}catch(e){ok('hyg',false,e.message)}
  /* ---------- row 12: text bugs ---------- */
  try{const x={name:'Lan Tâm'},y={name:'Đậu Bình Nhi'};x.alive=true;const t=slapGive(x,y,`bị ${y.name} đánh`,1);ok('row12 slap: no «vì bị X đánh» after «bị X tát»',!/vì bị/.test(t||''),t)}catch(e){ok('row12 slap',false,e.message)}
  ok('row12 the Thái hậu has a name in prose (NM)',NM(S.thO)==='Thái hậu'||!!(S.thO&&S.thO.name),NM(S.thO));
  /* ---------- row 9: the Emperor's death in steps ---------- */
  clear();S.mort=S.mort||{};S.mort.empWhy='Thích khách lẻn vào tẩm điện hành thích';S.empSeq=null;if(S.re)S.re.end=null;
  const okSeq=empDieSeq('');window.__bot=0;await W(30);const c1=Q[0]||{};ok('row9 card 1 = the news (who, age, cause), not the ending',okSeq&&/Tin dữ/.test(c1.t||'')&&/băng hà, thọ/.test(txt(c1.h))&&/Thích khách/.test(txt(c1.h))&&!S.dead,c1.t+' | '+txt(c1.h));
  window.__shot1=1;return {out,stage:1}});
 for(const r of R.out){console.log((r.ok?'PASS':'FAIL')+` [${dn}] ${r.n}${r.ok?'':' — '+r.d}`);if(!r.ok)fails++}
 /* the cards as drawn: card 1, card 2, then the ending */
 const shot=async n=>{if(SHOTS)await p.screenshot({path:path.join(SHOTS,`${dn}-${n}.png`)})};
 await p.evaluate(()=>{try{showModal();render()}catch(e){}});await p.waitForTimeout(400);await shot('emp1');
 const R2=await p.evaluate(async()=>{const out=[];const ok=(n,c,d)=>out.push({n,ok:!!c,d:d==null?'':String(d).slice(0,300)});const txt=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  /* save + load between the cards: the sequence resumes */
  const sv=ser();chooseM(0);const c2=Q[0]||{};ok('row9 card 2 = quốc tang + di chiếu',/Quốc tang/.test(c2.t||'')&&/quốc tang/.test(txt(c2.h))&&/(Di chiếu truyền ngôi|thân vương vào kế vị)/.test(txt(c2.h))&&!S.dead,c2.t+' | '+txt(c2.h));
  try{showModal();render()}catch(e){}return{out,sv:sv.length}});
 for(const r of R2.out){console.log((r.ok?'PASS':'FAIL')+` [${dn}] ${r.n}${r.ok?'':' — '+r.d}`);if(!r.ok)fails++}
 await p.waitForTimeout(400);await shot('emp2');
 const R3=await p.evaluate(async()=>{const out=[];const ok=(n,c,d)=>out.push({n,ok:!!c,d:d==null?'':String(d).slice(0,300)});
  chooseM(0);await new Promise(r=>setTimeout(r,80));ok('row9 card 3 = her fate (the life ends or the succession choice opens)',S.dead||(S.succ&&S.succ.on),JSON.stringify({dead:S.dead,fate:S.fate,succ:!!S.succ}));try{showModal();render()}catch(e){}return{out}});
 for(const r of R3.out){console.log((r.ok?'PASS':'FAIL')+` [${dn}] ${r.n}${r.ok?'':' — '+r.d}`);if(!r.ok)fails++}
 await p.waitForTimeout(500);await shot('emp3');
 console.log(`[${dn}] page errors: ${errs.length}${errs.length?' — '+errs.join(' || '):''}`);errsAll+=errs.length;await ctx.close()}
await b.close();console.log(`NOTICE-FIX-W: ${fails?'FAIL':'PASS'} — ${fails} failed check(s), ${errsAll} page error(s)`);process.exit(fails||errsAll?1:0)})();
