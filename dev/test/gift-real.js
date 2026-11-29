/* GIFT-REAL test + law-11 scan (owner 29/11 ~18:22Z «Rồi thấy báo ông hoàng thượng tới tặng trâm, mà không thấy rương vật phẩm vậy»; jgiftreal.js,
   report dev/handover/reports/gift-real.md).  usage: node dev/test/gift-real.js [--root <built dir>] [--json out.json] [--md out.md]
   (after dev/site/build_site.sh; --root = another built checkout, e.g. LIVE, for the BEFORE column — the measurement part runs on any build)
   PART 1 — PLAY (any build): every j68c comp whose object is not hers and whose trace names her, on the REAL path (e68Make → e68Push → showModal →
     chooseM, every option incl. the bạc twins): how many entries the choice put in S.inv, their names, the result line.
   PART 2 — CHECKS (this build only, needs jgiftreal):
     (a) the owner's road j68c-emp-033: every option → exactly ONE «Cây trâm vàng khắc phượng» in her chest + «đã cất vào rương» in the result;
     (b) every j68c comp × option: entries added == 1 when its stance leaves a chest-kind gift with her (GR_SEED), else 0 for that object; never 2 (no
         double copy through jitev); the item's name is the object's name;
     (c) every ARC67 story / road / rare-ending text that tells a gift to her (gift verbs) has a `gi` (an item that goes in the chest) or is in GR_ARC_NOT
         with its reason (a title, a person, a lent / lost / own thing, food, an unnamed reward…); every GR_ARC row matched at least one text;
     (d) E68 hand events: every variant that tells a gift to her is a STIP_EV item / a handled pet / or GR_E68_NOT with its reason;
     (e) bestow (Thánh thượng ban thưởng) and the Thái hậu ban card: the gift is in S.inv and the card says «đã cất vào rương»;
     (f) the gr_ items: name = the text's name, a picture (kitItemInfo src), the kind's wear slot / effect.
   0 page errors. Exit 1 on any FAIL. */
const {chromium}=require('./lib/dlgs-off').pw('off');const D=require('./lib/device');const fs=require('fs'),path=require('path');
const arg=(k,d)=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:d};const ROOT=arg('--root');const JSON_OUT=arg('--json');const MD_OUT=arg('--md');
/* gift texts that are NOT a chest item (reason per row) — ARC67 */
const GR_ARC_NOT=[[/tước hiệu|phong hiệu|ban cho ngươi chữ|hai chữ ‘Thục đức’|hai đạo sắc|ban ngươi hiệu/,'a title / an honour (title system), not an object'],
 [/một ma ma/,'a person (a servant), not an object'],[/tượng thần nhỏ bằng gỗ/,'her own thing from home (backstory), not a new gift'],
 [/cây cung sừng của mình: “Nàng giữ/,'lent for the hunt (handed back), the end «cung sừng của tiên đế» is the gift'],
 [/miếng mứt/,'food, eaten on the spot'],[/nếp nhà/,'a house outside the palace (property), not a chest item'],[/thưởng ngươi vì biết giữ phép|ngài ban thưởng cho ngươi\./,'unnamed reward: the option pays its stats'],
 [/lệnh bài ra vào một ngày/,'a one-day pass, used up the same day'],[/tờ chiếu nhận/,'an edict for another country, not to her'],[/chiếc quạt trắng/,'a fan to inscribe for Hoàng thượng (task object), not a gift'],
 [/cái hẹn/,'not an object'],[/trâm vàng nhỏ cô mẫu từng tặng ngươi biến mất|lệnh bài của Thái hậu ban cho ngươi dạo này/,'an earlier gift lost / named (no new gift)'],
 [/không phải ngài ban cho ngươi một mình|nhận chuỗi chính là món ngài ban|chuỗi do ngài ban/,'the chuỗi already hers (dispute), no new gift'],
 [/Trao cho ngươi, ngươi sẽ có cả Nội vụ phủ/,'the ledgers: her options decide (keep / burn, jitev)'],[/ban cho \{mis\}/,'a gift to her mistress (NPC), not to her'],
 [/đủ chứng để thấy ông biết mình có tội/,'evidence papers (proof count), not a chest item'],[/khăn gấm của \{mh\}|tấm khăn gấm \{mh\} dệt/,'her own khăn from home'],
 [/Lời thề cũ, trẫm cho/,'a vow honoured, no object'],[/lệnh ngài ban từ trước/,'an order, not a gift'],[/mặt trời mọc ở đông/,'text only'],[/Ngẩng nhìn trời biển rộng/,'text only']];
const GR_E68_NOT=[[/đầu bếp/,'a person (a cook), not an object'],[/ai câu được con lớn nhất được ngài ban thưởng/,'a contest prize not yet won'],
 [/bánh|danh sách ba thầy đồ|túi hương thêu chữ lạ/,'j68c comp: judged by its object (PART 2b)']];
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route(u=>!/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(srv.url+'/index.html?khost=0',{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&window.ievOf&&typeof J68SEEDS!=='undefined',null,{timeout:0});await p.waitForTimeout(1000);
 const R=await p.evaluate(async([ARCN,E68N])=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));const T=x=>{try{return typeof x==='function'?String(x.toString()):String(x==null?'':x)}catch(e){return ''}};const txt=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  document.getElementById('title').hidden=true;window.__bot=0;
  const fresh=async()=>{start();await wait(400);S.bac=Math.max(S.bac||0,5000);['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});S.sung=60;S.rank=Math.max(S.rank||0,3);Q.length=0;if(!S.maid)try{S.maid=newMaid(nmNew('maid'),50)}catch(e){}/* the rank's Nội vụ phủ issue comes now, not inside the first measured choice */try{render()}catch(e){}await wait(150);Q.length=0};
  const HAS=typeof grSeedOf==='function';const out={play:[],checks:[],has:HAS};const fail=(m)=>out.checks.push(['FAIL',m]),ok=m=>out.checks.push(['ok',m]);
  /* PART 1: candidates = comp objects not hers whose trace (default or a stance's) names her */
  const C=J68SEEDS.filter(sd=>sd.object&&sd.object.owner!=='me'&&[sd.object.trace].concat(Object.values(sd.stances||{}).map(s=>s.trace)).some(t=>/ngươi/.test(t||'')));
  for(const sd of C){const s=E68I['c:'+sd.id];if(!s){out.play.push({sid:sd.id,name:sd.object.name,skip:'not registered'});continue}
   let n=0,done=0;await fresh();for(let k=0;k<6;k++){Q.length=0;let d=null;for(let t=0;t<3&&!d;t++){try{d=e68Make(s)}catch(e){}}if(!d){if(k===0)out.play.push({sid:sd.id,name:sd.object.name,skip:'no cast in this world'});break}
    const m=e68Push(d,s,true);try{showModal()}catch(e){}if(!m.opts||!m.opts[k])break;const n0=S.inv.length;const on=txt(m.opts[k].n);let res='';
    const q0=Q[0]===m;let st='';try{const X=e68X(s,m.pp||{});st=(Object.entries(sd.stances||{}).map(([id,x])=>[id,txt(e68Fill(j68cO(x.text,sd),X))]).filter(([,t])=>t&&on.indexOf(t)===0).sort((a,b)=>b[1].length-a[1].length)[0]||[''])[0]}catch(e){}const ls0=S.logSeq||0;try{chooseM(k)}catch(e){res="ERR "+e.message}const add=S.inv.slice(n0).map(e=>({k:e.k,n:itm(e.k).n}));
    const ob=(e68c().ob||[]).slice(-1)[0]||{};const mb=txt((document.getElementById('mb')||{}).innerHTML)+' '+Q.map(x=>txt(x&&x.h)).join(' ')+' '+(S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-ls0)).map(txt).join(' ');
    out.play.push({sid:sd.id,name:sd.object.name,opt:k,on,add,res,q0,st,trace:ob.sid===sd.id?ob.trace:'',note:/đã cất vào rương/.test(mb)});done++}}
  if(!HAS)return out;
  /* PART 2a + 2b */
  const P=out.play.filter(r=>!r.skip);const own=P.filter(r=>r.sid==='j68c-emp-033');
  if(!own.length)fail('2a owner road j68c-emp-033 not played');own.forEach(r=>{const g=r.add.filter(a=>a.n==='Cây trâm vàng khắc phượng');(g.length===1&&r.note?ok:fail)(`2a emp-033 «${r.on}» → ${g.length} «Cây trâm vàng khắc phượng», note ${r.note}`)});
  for(const r of P){const sd=J68C_SEEDS[r.sid];const g=GR_SEED[r.sid];const sid=r.st;
   /* an option that is no stance of the comp (jstip «Pha trà mời khách» on a visit) never hands the comp's object */const want=!g||!sid?0:(g.st[sid]?1:0);r.extra=!sid;const got=g?r.add.filter(a=>a.k===g.key).length:0;r.want=want;r.key=g?g.key:'';r.kind=grKind(sd.object.name)||'';
   const mine=g?r.add.filter(a=>a.k===g.key||(IT[g.key]&&IT[g.key].grOf&&a.k===IT[g.key].grOf)):[];if(mine.length>1)fail(`2b ${r.sid} «${r.on}» added ${mine.length} copies ${JSON.stringify(r.add)}`);
   else if(got!==want)fail(`2b ${r.sid} «${r.on}» want ${want} got ${got} (${JSON.stringify(r.add)}; trace ${r.trace})`);
   if(want&&IT[g.key]&&itm(g.key).n.toLowerCase()!==String(sd.object.name).toLowerCase()&&!/\{/.test(sd.object.name))fail(`2b ${r.sid} item name «${itm(g.key).n}» ≠ «${sd.object.name}»`);
   if(want&&!r.note)fail(`2b ${r.sid} «${r.on}» no «đã cất vào rương» line`)}
  ok(`2b j68c: ${P.length} choices played over ${new Set(P.map(r=>r.sid)).size} comps; skipped ${out.play.filter(r=>r.skip).length}`);
  /* PART 2c ARC67 */
  const G=/(ban cho (cung )?ngươi|ban ngươi|thưởng ngươi|tặng (cho )?ngươi|trao cho ngươi|cài lên tóc ngươi|ban thêm cho ngươi|biếu ngươi|gửi tặng ngươi|đưa cho ngươi|ngài ban|Ngài ban)/;
  const rows=[];const hit=new Set();
  const chk=(w,id,bid,t,gi)=>{if(!G.test(t))return;const why=ARCN.find(([re])=>new RegExp(re).test(t));const row=GR_ARC.find(r=>r[0]===w&&r[1].test(t));if(row)hit.add(row);
   const st=gi?'gi':why?'not: '+why[1]:'UNCOVERED';rows.push({w,id,bid,st,t:t.slice(0,140),gi:gi?JSON.stringify(gi[0]):''});if(st==='UNCOVERED')fail(`2c ${w} ${id}.${bid} tells a gift without an item: ${t.slice(0,120)}`)};
  for(const id in ARC67){const a=ARC67[id];for(const bid in (a.B||{})){const B=a.B[bid];chk('b',id,bid,T(B.t),B.gi||((Array.isArray(B.o)?B.o:[]).find(o=>o&&o.gi)||{}).gi);(Array.isArray(B.o)?B.o:[]).forEach((o,i)=>chk('o',id,bid+'['+i+']',T(o.rt),o.gi))}
   for(const ek in (a.E||{}))chk('e',id,ek,T(a.E[ek].t),a.E[ek].gi)}
  GR_ARC.forEach(r=>{if(!hit.has(r))fail('2c GR_ARC row matched no story text: '+r[1])});out.arc=rows;ok(`2c ARC67: ${rows.length} gift texts, ${rows.filter(r=>r.st==='gi').length} with an item, ${rows.filter(r=>/^not/.test(r.st)).length} not an object`);
  /* PART 2d E68 */
  out.e68=[];for(const s of E68)(s.v||[]).forEach((v,vi)=>{if(!G.test(v)||/^c:/.test(s.id))return;let m=null;try{m=stipEvItem(s.id,{p:{vi},vi})}catch(e){}const why=E68N.find(([re])=>new RegExp(re).test(v));
   const st=m?'item '+m[2]:s.id==='empGiftOdd'&&vi===0?'pet vet (jgiftreal)':why?'not: '+why[1]:'UNCOVERED';out.e68.push({id:s.id,vi,st,t:String(v).slice(0,120)});if(st==='UNCOVERED')fail(`2d ${s.id}#${vi} tells a gift without an item: ${String(v).slice(0,100)}`)});
  /* vẹt really comes */
  await fresh();try{S.pets=[];Q.length=0;S.rank=Math.max(S.rank||0,3);const s=E68I.empGiftOdd;const d=e68Build(s,{a0:0,vi:0});const m={t:'x',h:d.t,opts:d.o,pid:'e68empGiftOdd',pp:{a0:0,vi:0}};Q.unshift(m);showModal();chooseM(1);((S.pets||[]).some(x=>x.t==='vet')?ok:fail)('2d empGiftOdd#0 «Tạ ơn» → Vẹt ngũ sắc among her pets')}catch(e){fail('2d vet '+e.message)}
  /* PART 2e notices */
  await fresh();const n0=S.inv.length;Q.length=0;bestow(S,'night');const add=S.inv.slice(n0);const card=Q.find(x=>/Thánh thượng ban thưởng|Ngự tứ/.test(x.t));
  ((add.length>=1&&card&&/đã cất vào rương/.test(card.h))?ok:fail)(`2e bestow night → ${add.map(e=>itm(e.k).n).join(', ')} · card «đã cất vào rương» ${!!(card&&/đã cất vào rương/.test(card.h))}`);
  /* PART 2f items */
  const nopic=[];for(const k of Object.keys(IT).filter(k=>/^gr_/.test(k))){const I=kitItemInfo(k);const it=IT[k];if(!I.src){if((kitItemInfo(it.grOf)||{}).src)fail(`2f ${k} has no picture`);else nopic.push(k+' (its kind '+it.grOf+' has none either: existing art gap)')}if(I.name!==it.n)fail(`2f ${k} card name ${I.name}`);if(it.grOf&&IT[it.grOf].sl!==it.sl)fail(`2f ${k} wear slot differs from ${it.grOf}`)}if(nopic.length)ok('2f no picture (kind without art): '+nopic.join(', '));
  ok(`2f ${Object.keys(IT).filter(k=>/^gr_/.test(k)).length} named gift items (gr_*), each with its kind's picture`);
  return out},[GR_ARC_NOT.map(([r,w])=>[r.source,w]),GR_E68_NOT.map(([r,w])=>[r.source,w])]);
 /* PART 2g RELOAD (RV-198 §14): every gr_ item saved in her chest reads its own name after a fresh page load (no «Vật cũ không rõ») */
 if(R.has){const keys=await p.evaluate(async()=>{const K=Object.keys(IT).filter(k=>/^gr_|^thuocmo$/.test(k));SLOT=3;window.quiet=0;S.inv=S.inv||[];K.forEach(k=>S.inv.push({k,from:'emp',d:S.turn}));save();return K.map(k=>[k,itm(k).n])});
  await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof loadSlot==='function'&&window.grSeedOf,null,{timeout:0});
  const back=await p.evaluate(K=>{const d=JSON.parse(slotGet(SK(3))||'null');const inv=(d&&(d.S||d).inv)||[];return K.map(([k,n])=>[k,n,itm(k).n,inv.some(e=>e&&e.k===k)])},keys);
  const bad=back.filter(([k,n,m,inv])=>n!==m||!inv);R.checks.push([bad.length||!back.length?'FAIL':'ok',`2g reload: ${back.length} gift keys saved + read back after a fresh load${bad.length?'; bad: '+JSON.stringify(bad.slice(0,5)):''}`])}
 if(errs.length)R.checks.push(['FAIL','page errors: '+errs.slice(0,5).join(' | ')]);
 if(JSON_OUT)fs.writeFileSync(JSON_OUT,JSON.stringify(R,null,1));
 let nf=0;for(const [s,m] of R.checks){if(s==='FAIL')nf++;if(s==='FAIL'||process.env.V)console.log((s==='FAIL'?'FAIL ':'ok   ')+m)}
 const pl=R.play.filter(r=>!r.skip);console.log(`played ${pl.length} choices; with a chest entry ${pl.filter(r=>r.add.length).length}; build has jgiftreal: ${R.has}`);
 if(MD_OUT){const L=['| comp | object | option | chest +entries | want |','|---|---|---|---|---|'];for(const r of pl)L.push(`| ${r.sid} | ${r.name} | ${r.on} | ${r.add.map(a=>a.n).join(', ')||'—'} | ${r.want==null?'':r.want} |`);
  if(R.arc){L.push('','| ARC67 | where | status | text |','|---|---|---|---|');for(const r of R.arc)L.push(`| ${r.id} | ${r.w} ${r.bid} | ${r.st}${r.gi?' '+r.gi:''} | ${r.t.replace(/\|/g,'/')} |`)}
  if(R.e68){L.push('','| E68 | status | text |','|---|---|---|');for(const r of R.e68)L.push(`| ${r.id}#${r.vi} | ${r.st} | ${r.t.replace(/\|/g,'/')} |`)}fs.writeFileSync(MD_OUT,L.join('\n')+'\n')}
 console.log(R.has?(nf?`FAIL ${nf}`:'PASS'):'(measure only: no jgiftreal in this build)');await b.close();srv.close();process.exit(nf?1:0)})();
