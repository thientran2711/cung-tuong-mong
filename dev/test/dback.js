/* review/d-back — «Đòi lại chứng cứ» (jdback.js): the three tiers on the real page, her side and the NPC side (law 1), the trace (law 6c),
   the card door (jdoor P15 / jone TIER), the Chứng cứ panel section, odds words only (law 7), every number from BAL.dback (law 4).
   usage: node dev/test/dback.js <url> [shotDir]. Exit 1 on a fail / page error. Shots (Fold 755x1000 + iPad 1180x820) go to shotDir (never git). */
const {chromium}=require('./lib/dlgs-off').pw('tap');const [,,URL,SHOT]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
async function run(vp,tag){const b=await chromium.launch();const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,300)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});await sleep(1200);
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);Q.length=0;const r0=Math.random;const B=BAL.dback;
  const L=liveRivals(true).filter(x=>!x.queen&&!sameHouse(S,x));const v=L[0],w=L[1];S.rank=Math.max(S.rank,2);try{k61Meet(v,"Gặp mặt",3)}catch(e){}/* j61: acts only on a person she can name */
  /* her real deeds so a holder can have real pieces (law 6a) */
  S.wrongs=[];S.dw=0;S.schemes=0;S.dws=0;S.evc={};deedAdd(S,"trip",v,1,"ngáng chân");deedAdd(S,"rumor",v,1,"tung tin đồn");deedAdd(S,"frame",w,2,"vu oan");
  v.evm=v.evm||{};v.evm.me=0;v.evc={};const put=(h,n)=>{evA(h,S,n,"nhe");return evG(h,S)}/* D-EVID-DOOR: pieces of her Nhẹ pool (3 pools, OD L2934) */;
  ok(put(v,3)===3,'v holds 3 real pieces on her: '+evG(v,S));
  /* ACT presence + kit door */
  ok(["dbdoi","dbmua","dbtrom"].every(k=>ACT[k]),'three ACTs');const r=DOOR.byK("P11");ok(r&&r.n==="Chứng cứ"&&(r.acts.a||[]).includes("dbdoi")&&(r.acts.a||[]).includes("dbmua")&&!DOOR.byK("P15")&&!DOOR.byK("P12")&&DOOR.ofKey("dbtrom").k==="P10",'D-EVID-DOOR: Đổi chác + Mua lại live in the ONE door «Chứng cứ» (P11, Giao dịch L2); P12 / P15 folded; the theft in «Lấy của» (P10)');
  ok(ONE.mode("P11")==="keep"&&typeof EVDOOR==="object",'door engine: P11 custom two-level rows (jevdoor)');ok(DOOR.ofKey("dbtrom")&&DOOR.ofKey("dbtrom").tier==="nặng",'two-way: NPC deed tier = nặng');
  const i=rivals.indexOf(v);const G=rvGroups(v,i);const html=JSON.stringify(G);ok(/Chứng cứ|Đổi chác|Mua lại/.test(html),'Hậu cung card shows the door');
  const M=DOOR.cardM(i,r).filter(m=>/^a:db/.test(m.id));ok(M.length===2,'door members on the card (P11): '+M.map(m=>m.id).join(","));
  ok(M.every(m=>/tốn:/.test(m.x)&&/thành:/.test(m.x)),'every member line has Tốn + Thành: '+M.map(m=>m.x).join(" | "));
  ok(!M.some(m=>/%|\d+\s*phần trăm/.test(m.x)),'no % (law 7)');ok(M.every(m=>KIT_ODDS.some(o=>m.x.includes(o))),'odds word on every member');
  /* hidden when the holder holds nothing */
  const iw=rivals.indexOf(w);w.evm=w.evm||{};w.evm.me=0;w.evc={};ok(!/Đổi chác|Mua lại/.test(JSON.stringify(rvGroups(w,iw))),'no get-back road on someone who holds nothing on her');
  /* in person (Dư đồ ring / pop-up, jamove amMore): trade + buy face to face, the theft at her palace (BAL.df) */
  {const sp=S.place;S.place=palaceOf(v);S.where=S.where||{};S.where[v.id]=palaceOf(v);let ro=null;try{const e=S.roster.P["v"+v.id];if(e){ro=e[j95kh()][0];e[j95kh()][0]=palaceOf(v)}}catch(e){}S.visit=S.visit||{k:palaceOf(v)};const pp={kind:"rival",ref:v,name:v.name};const Mi=DOOR.more(pp,r).map(m=>m.id);
   ok(together(S,v)&&Mi.includes("a:dbdoi")&&Mi.includes("a:dbmua"),'face to face (pop-up / ring door): Đổi chác + Mua lại: '+Mi.join(","));
   const Mp=DOOR.more({kind:"chest",ref:v,name:v.name},DOOR.byK("P10")).map(m=>m.id);ok(Mp.includes("a:dbtrom")&&!Mp.includes("a:dbdoi"),'her palace chest (she away or not): the theft row only: '+Mp.join(","));S.place=sp;S.visit=null;delete S.where[v.id];try{if(ro!=null)S.roster.P["v"+v.id][j95kh()][0]=ro}catch(e){}}
  /* panel section */
  const E=evidenceOf(v);ok(E.onMe===3&&E.back.some(a=>a.k==="dbtrom")&&E.acts.some(a=>a.k==="dbdoi")&&E.acts.some(a=>a.k==="dbmua"),'evidenceOf carries onMe; Đổi chác + Mua lại join the door rows, the theft stays below');
  Q.length=0;kitEvidencePanel(v);const m=Q[0];const ph=JSON.stringify(m||{});ok(/Nàng nắm chứng cứ về ngươi \(3\)/.test(ph)&&/Giao dịch · nhẹ/.test(ph)&&/data-kevact=\\"dbtrom\\"/.test(ph),'Chứng cứ panel: section + door rows (Giao dịch → Mua / Đổi)');Q.length=0;
  /* card chip opens the panel */try{k61Meet(v,"Gặp mặt",3)}catch(e){}
  ok(new RegExp(`kchipb" data-kev="${v.id}"[^>]*>(Nắm 3 chứng cứ của ngươi|Chứng cứ \\d+/\\d+|Đủ chứng cứ)`).test(rvCard(v,i)),'person card: the kit chip «Chứng cứ M/N ›» that opens the panel is there: '+((rvCard(v,i).match(/<div class="chips">.*?<\/div>/)||[""])[0]).replace(/<img[^>]*>/g,"").slice(0,400));
  /* NHẸ: trade with one of her pieces on v (success) */
  v.wrongs=[];v.dw=0;deedAdd(v,"rumor",S,1,"tung tin đồn");v.ev=0;S.evc[key(v)]={};evA(S,v,1);const her0=evG(S,v),on0=evG(v,S);
  Math.random=()=>0;ACTX={a:S,pen:0};let t=ACT.dbdoi.f(S,v);ACTX={a:null,pen:0};Math.random=r0;
  ok(evG(v,S)===on0-B.doi.n&&evG(S,v)===her0-1,`Đổi chác: her pieces on v ${her0}→${evG(S,v)}, v's on her ${on0}→${evG(v,S)} · ${t}`);
  ok(S.dbLog&&S.dbLog[0]&&S.dbLog[0].how==="đổi chác"&&S.dbLog[0].h===key(v),'trace S.dbLog (law 6c): '+JSON.stringify(S.dbLog&&S.dbLog[0]));
  /* NHẸ with no piece: she now owes a favour */
  const q=q72A("rv",v.id);const d0=q72Debt(q);Math.random=()=>0;ACTX={a:S,pen:0};t=ACT.dbdoi.f(S,v);ACTX={a:null,pen:0};Math.random=r0;ok(q72Debt(q)===d0-1,'Đổi chác with nothing to give: she owes v one ân ('+d0+'→'+q72Debt(q)+')');
  /* VỪA: refused → no bạc lost, v knows */
  put(v,3);const bac0=S.bac=Math.max(S.bac,200);Math.random=()=>0.999;ACTX={a:S,pen:0};t=ACT.dbmua.f(S,v);ACTX={a:null,pen:0};Math.random=r0;ok(S.bac===bac0&&v.dbKnow&&v.dbKnow.me!=null,'Mua lại refused: bạc kept, v knows · '+t);
  const n1=evG(v,S),pr=B.mua.bac*Math.min(B.mua.n,n1);const vb=v.bac||0;Math.random=()=>0;ACTX={a:S,pen:0};t=ACT.dbmua.f(S,v);ACTX={a:null,pen:0};Math.random=r0;
  ok(S.bac===bac0-pr&&(v.bac||0)===vb+pr,`Mua lại: bạc moves her→v (${pr}), real bạc (law 6c)`);ok(evG(v,S)<n1,'Mua lại: pieces back '+n1+'→'+evG(v,S));
  /* NẶNG: success burns the whole top charge; fail = maid caught + a NEW real piece */
  put(v,3);const n2=evG(v,S);Math.random=()=>0;ACTX={a:S,pen:0};t=ACT.dbtrom.f(S,v);ACTX={a:null,pen:0};Math.random=r0;ok(evG(v,S)<n2&&S.dbLog[0].how==="đốt",'Nặng success: burnt '+n2+'→'+evG(v,S)+' · '+t);
  const n3=evG(v,S),ly=S.maid.loyal,dw=(S.wrongs||[]).length;Math.random=()=>0.999;ACTX={a:S,pen:0};t=ACT.dbtrom.f(S,v);ACTX={a:null,pen:0};Math.random=r0;
  ok(S.maid.loyal<ly&&(S.wrongs||[]).length===dw+1&&S.wrongs[S.wrongs.length-1].k==="dbtrom",'Nặng fail: maid lòng down, a real deed written · '+t);ok(evG(v,S)===n3+B.trom.ev||evG(v,S)===n3,'Nặng fail: holder gains the new piece (cap-bound): '+n3+'→'+evG(v,S));
  /* law 1: NPC asks HER — her choice card; NPC → NPC roll; NPC mind offers the acts */
  v.wrongs.push({k:"rumor",t:"me",w:1,at:wk(),x:"tung tin đồn"});v.dw=(v.dw||0)+1;S.evc[key(v)]={};v.ev=0;evA(S,v,1);Q.length=0;
  ACTX={a:v,pen:0};t=ACT.dbmua.ok(v,S)?ACT.dbmua.f(v,S):(v.bac=500,ACT.dbmua.f(v,S));ACTX={a:null,pen:0};ok(Q.length&&Q[0].pid==="dbask",'NPC Mua lại on her: her choice card (PEND dbask) · '+t);
  if(Q[0]){const o=Q[0].opts;ok(o.length===2&&/Bán lại/.test(o[0].n)&&/Không bán/.test(o[1].n),'card: Bán lại / Không bán');const b1=S.bac;o[0].go();ok(S.bac>b1&&evG(S,v)===0,'she sold: bạc up, her pieces on v gone')}Q.length=0;
  const x=L[2]||w;x.evm=x.evm||{};x.evc={};deedAdd(w,"trip",x,1,"ngáng chân");x.evm[key(w)]=0;evA(x,w,1);const xw=evG(x,w);Math.random=()=>0;ACTX={a:w,pen:0};if(!dbMaidOk(w))w.maid=w.maid||{name:"Tiểu Lan",loyal:60};t=ACT.dbtrom.f(w,x);ACTX={a:null,pen:0};Math.random=r0;
  ok(evG(x,w)<xw,'NPC→NPC theft burns: '+xw+'→'+evG(x,w)+' · '+t);
  put(v,2);const mm=mindMenu(v,S).map(o=>o[0]);evA(S,v,1);const mm2=mindMenu(v,S).map(o=>o[0]);ok(mm2.some(k=>/^db/.test(k))||mm.some(k=>/^db/.test(k))||!bandVT(v,S),'NPC mind offers a dback act when she holds on it: '+mm2.join(","));
  return out;function dbMaidOk(p){return p&&p.maid&&p.maid.name}});
 let shots=[];if(SHOT){await p.evaluate(()=>{const v=liveRivals(true).filter(x=>!x.queen&&!sameHouse(S,x))[0];v.evm=v.evm||{};S.wrongs.push({k:"trip",t:key(v),w:1,at:wk(),x:"ngáng chân"});S.dw=(S.dw||0)+2;evA(v,S,2);Q.length=0;kitEvidencePanel(v);render()});await sleep(900);
  const f=`${SHOT}/dback-panel-${tag}.png`;await p.screenshot({path:f});shots.push(f);
  await p.evaluate(()=>{const el=[...document.querySelectorAll('.kpanel,.modal,.dlg,.mbox')].find(e=>/Đòi lại chứng cứ/.test(e.textContent));const s=el&&[...el.querySelectorAll('*')].find(e=>e.textContent.trim()==="Đòi lại chứng cứ");if(s)s.scrollIntoView({block:"start"})});await sleep(400);
  const f2=`${SHOT}/dback-panel2-${tag}.png`;await p.screenshot({path:f2});shots.push(f2);
  await p.evaluate(()=>{const el=[...document.querySelectorAll('button.ka,button.opt')].filter(e=>/Sai người lấy trộm/.test(e.textContent)).pop();if(el)el.scrollIntoView({block:"end"})});await sleep(400);
  const f3=`${SHOT}/dback-panel3-${tag}.png`;await p.screenshot({path:f3});shots.push(f3);
  await p.evaluate(()=>{Q.length=0;const v=liveRivals(true).filter(x=>!x.queen&&!sameHouse(S,x))[0];pushDil(mkP("door",{r:rivals.indexOf(v),k:"P11"}),"Chứng cứ");render()});await sleep(900);
  const f4=`${SHOT}/dback-door-${tag}.png`;await p.screenshot({path:f4});shots.push(f4)}
 const ox=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);await b.close();return {R,errs,ox,shots}}
(async()=>{let bad=0;for(const [vp,tag] of [[{width:755,height:1000},'fold'],[{width:1180,height:820},'ipad']]){const {R,errs,ox,shots}=await run(vp,tag);
  for(const [c,m] of R){console.log((c?'PASS ':'FAIL ')+tag+' '+m);if(!c)bad++}if(errs.length){bad++;console.log('PAGE ERRORS',tag,errs)}if(ox){bad++;console.log('FAIL horizontal overflow',tag)}if(shots.length)console.log('shots',shots.join(' '))}
 console.log(bad?`dback: ${bad} FAIL`:'dback: ALL PASS');process.exit(bad?1:0)})();
