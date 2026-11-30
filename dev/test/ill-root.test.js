/* review/ill-root (OWNER BUG 29/11 ~23:05Z: «tới gặp Thái Y, bỏ tiền ... mà sao vẫn thấy bị cái chứng mất ngủ nhẹ mà không thấy hết?»).
   (A) law 3 scan, whole family: every illness × every stage × every cure road (hers: ty · self · rest · vien · cau; NPC consort; staff) — a treatment
       that misses must never give NOTHING: it eases one stage, or the next try is easier (i.tb), and the card says so in words.
   (B) the ROOT: a mood-born illness (lo âu → Chứng mất ngủ, buồn / ghen → Tâm bệnh, NPC versions) keeps i.root and her card names it + the roads that remove it.
   node dev/test/ill-root.test.js [outdir] [index.html]   (after dev/site/build_site.sh; shots go to outdir, never git).
   SCAN_ONLY=1 prints the (A) table only (used for the before/after table against LIVE). exit 1 on any FAIL */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../..');
const OUT=process.argv[2]||'/tmp/ill-root';const IDX=process.argv[3]||path.join(ROOT,'index.html');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const boot=async p=>{await p.route(u=>/^https?:/.test(u.href)&&!/cdn|r2.dev|workers.dev|pages.dev/.test(u.host),r=>r.abort());await p.goto('file://'+IDX);await p.waitForTimeout(2500);
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;try{$("modal").hidden=true}catch(e){}})};
const card=p=>p.evaluate(()=>{const m=document.querySelector('#modal');return m&&!m.hidden?m.innerText.replace(/\n+/g,' | '):''});
/* (A) every illness × stage × road, the roll forced to MISS: what did the paid road give? */
const scan=p=>p.evaluate(()=>{const R0=roll;const rows=[];const ways=["ty","self","rest","vien","cau"];
 const npc=(rivals||[]).find(v=>v.alive&&!v.out)||null;
 try{window.roll=roll=()=>false;
  for(const k of Object.keys(ILL))for(const st of [1,2,3])for(const who of ["me","npc"]){const P=who==="me"?S:npc;if(!P)continue;
   for(const w of (who==="me"?ways:["ty","vien","rest"])){P.ill={k,st,known:true};const msg=treat(P,w);const i=illOf(P);
    const gave=!i?"khỏi":i.st<st?"đỡ một bậc":(i.tb||0)>0?"lần sau dễ hơn":"NOTHING";rows.push({k,st,who,w,gave,msg:String(msg).replace(/<[^>]+>/g,"")})}}
  /* the old-age «mort» illness (jmort treat wrapper): a miss eases the pain (Sức) */
  for(const w of ["ty","vien"]){S.ill={k:"lao",st:2,known:true,mort:1};S.suc=20;const msg=treat(S,w);rows.push({k:"lao·mort",st:2,who:"me",w,gave:!illOf(S)?"khỏi":S.suc>20?"Sức +":"NOTHING",msg:String(msg)})}
  /* repeated misses at nhẹ end in a cure (the cap eases it) */
  S.ill={k:"matngu",st:1,known:true};let n=0;while(illOf(S)&&n<10){treat(S,"ty");n++}
  rows.push({k:"matngu",st:1,who:"me",w:"ty×",gave:illOf(S)?"NOTHING":`khỏi sau ${n} lần`,msg:""})}
 finally{window.roll=roll=R0;S.ill=null;if(npc)npc.ill=null}return rows});
(async()=>{const b=await chromium.launch();
 if(process.env.SCAN_ONLY){const p=await b.newPage({viewport:{width:755,height:1000}});await boot(p);const rows=await scan(p);
  const T={};for(const r of rows){const key=`${r.who}:${r.w}`;(T[key]=T[key]||{})[r.gave]=(T[key][r.gave]||0)+1}
  console.log(JSON.stringify(T));console.log('NOTHING',rows.filter(r=>r.gave==="NOTHING").length,'of',rows.length);await b.close();return}
 for(const [name,w,h] of [['fold',755,1000],['ipad',1180,820]]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await boot(p);
  /* (A) */
  const rows=await scan(p);const none=rows.filter(r=>r.gave==="NOTHING");
  ok(!none.length,`${name} (A) law 3: ${rows.length} paid/free cure misses, none gives nothing${none.length?': '+JSON.stringify(none.slice(0,4)):''}`);
  ok(rows.some(r=>r.w==="ty×"&&/khỏi sau [1-3] lần/.test(r.gave)),`${name} (A) nhẹ: repeated misses of «Truyền thái y» end in a cure within 3 tries: ${JSON.stringify(rows.find(r=>r.w==="ty×"))}`);
  const BALok=await p.evaluate(()=>!!(BAL.illCure.miss&&BAL.illCure.miss.up>0&&BAL.illCure.miss.max>=BAL.illCure.miss.up&&BAL.illCure.root&&BAL.illCure.root.sung>0));
  ok(BALok,`${name} law 4: BAL.illCure.miss {up,max} + BAL.illCure.root.sung present`);
  /* (B1) the owner's case: Chứng mất ngủ · nhẹ born of lo âu, her mood still Hoảng hốt → the card names the root, the relapse and the roads */
  await p.evaluate(()=>{emoSet(S,"so",95);for(let k=0;k<6;k++)mbAdd(-60,"lo sợ "+k,"t:lo"+k);emoSet(S,"so",95);
   S.ill=null;S.ea=S.ea||{};S.ea.xcd=0;S.ea.xn=0;S.ea.xk=null;for(let i=0;i<BAL.ea.ext.wk;i++){S.ea.wk=-99;eaWeek()}Q.length=0;
   S.bac=Math.max(S.bac,200);S.sung=Math.max(S.sung,20);render()});
  const ill=await p.evaluate(()=>({i:S.ill,n:illName(S)}));
  ok(ill.i&&ill.i.k==="matngu"&&ill.i.root==="so",`${name} (B) lo âu ${'≥'}${3} tuần → Chứng mất ngủ carries root «so»: ${JSON.stringify(ill)}`);
  await p.waitForTimeout(500);
  await p.evaluate(()=>{Q.length=0;try{$("modal").hidden=true}catch(e){}const b=document.querySelector('#hud2 [data-hx="ill"]')||document.querySelector('[data-k3="ill"]');b&&b.click()});await p.waitForTimeout(900);
  let t=await card(p);
  ok(/Gốc bệnh: lo âu kéo dài\./.test(t),`${name} (B) card names the root «Gốc bệnh: lo âu kéo dài»`);
  ok(new RegExp(`lo âu đến cực độ ${await p.evaluate(()=>BAL.ea.ext.wk)} tuần liền thì lại mắc`).test(t)&&/vẫn hoảng hốt: chữa khỏi rồi vẫn dễ tái phát/.test(t),`${name} (B) card says the relapse (BAL.ea.ext.wk) + her mood is still there`);
  ok(/Dứt gốc: giữ lòng bình thản/.test(t)&&/«Thức trắng đêm»/.test(t),`${name} (B) card names the roads that remove the root`);
  /* r2: every cure card's own kit line (optLine → kaBody, the full card): THÀNH = the cure, BẠI = what a miss gives; never «Tốn công», never a chanceW word for the main roll */
  const ol=await p.evaluate(()=>illCards().filter(a=>/^(Truyền thái y|Tự bốc thuốc|Tĩnh dưỡng|Sang Thái y viện xin thuốc|Cầu xin ngự y)$/.test(a.n)).map(a=>{const d=document.createElement('div');d.innerHTML=optLine(a);const r=k=>{const e=d.querySelector('.kr-'+k+' .krv');return e?e.textContent.trim():''};return{n:a.n,thanh:r('thanh'),bai:r('bai'),all:d.textContent}}));
  ok(ol.length>=4&&ol.every(c=>/khỏi bệnh/.test(c.thanh)&&/lần chữa sau dễ khỏi hơn/.test(c.bai)&&!/Tốn công|khả năng|đỡ một bậc/.test(c.all)),`${name} r2 law 3/7: every «nhẹ» cure card line: THÀNH khỏi bệnh · BẠI lần chữa sau dễ khỏi hơn: ${JSON.stringify(ol.map(c=>[c.n,c.thanh,c.bai]))}`);
  ok(!/\d+ ?%/.test(t),`${name} law 7: no % on the card`);
  /* RV-212 r1: the miss gain sits in BẠI (never «Tốn công»); the main roll's word only in the corner meter (no chanceW «khả năng» in the rows) */
  const cr=t.split('Chọn mức.')[1]||'';const cures=['Tĩnh dưỡng','Sang Thái y viện xin thuốc','Truyền thái y','Cầu xin ngự y'].filter(n=>cr.includes(n));
  ok(cures.length>=3&&!/Tốn công/.test(cr),`${name} r1 law 3: no cure row BẠI reads «Tốn công» (${cures.length} rows)`);
  ok(!/khả năng/.test(cr),`${name} r1 law 7: no chanceW word for the main roll in the rows`);
  const nang=await p.evaluate(()=>{const s=S.ill;S.ill={k:"lao",st:2,known:true};const a=treatX(S);S.ill={k:"lao",st:2,known:true,mort:1};const b=treatX(S);S.ill=s;return [a,b]});
  ok(/hỏng: bệnh đỡ một bậc: [^·]+, không đỡ thì lần chữa sau dễ khỏi hơn/.test(nang[0])&&/hỏng: thang thuốc giúp bớt đau, Sức \+\d+/.test(nang[1]),`${name} r1 BẠI text at nặng / mort: ${JSON.stringify(nang)}`);

  await p.waitForTimeout(2500);await p.evaluate(()=>{const v=document.getElementById('kveil');if(v)v.hidden=true});/* the picture-wait veil (jscrv): pictures are slow off the CDN here */
  await p.screenshot({path:`${OUT}/${name}-1-matngu-root.png`});
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#modal *')].find(e=>e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(b)b.scrollTop=b.scrollHeight});await p.waitForTimeout(400);
  await p.screenshot({path:`${OUT}/${name}-2-matngu-rows.png`});
  /* (B2) one miss of «Truyền thái y» at nhẹ (the owner's road): the log line + the card line after */
  const miss=await p.evaluate(()=>{Q.length=0;try{$("modal").hidden=true}catch(e){}const R0=roll;window.roll=roll=()=>false;let m;try{S.bac-=BAL.illCure.tyBac;m=treat(S,"ty")}finally{window.roll=roll=R0}return{m,tb:S.ill&&S.ill.tb}});
  ok(/lần chữa sau dễ khỏi hơn/.test(miss.m)&&miss.tb===await p.evaluate(()=>BAL.illCure.miss.up),`${name} (A) a missed «Truyền thái y» at nhẹ: «${miss.m}» tb=${miss.tb}`);
  /* (B3) calm mood → the card says it will not come back */
  await p.evaluate(()=>{for(let k=0;k<12;k++)mbAdd(60,"vui "+k,"t:vui"+k);emoSet(S,"vui",30);Q.length=0;try{$("modal").hidden=true}catch(e){};render()});
  const calm=await p.evaluate(()=>illRoot(S));
  ok(/đã dịu: khỏi rồi thì không tái phát vì lo âu/.test(calm),`${name} (B) calm mood: «${calm.slice(0,140)}…»`);
  /* (B4) the family: Tâm bệnh ← buồn / ghen / Sủng thấp / lãnh cung / tang con; NPC versions (eaExtNpc tags root; NPC line shows «do …») */
  const fam=await p.evaluate(()=>{const o={};for(const g of ["buon","ghen","sung","out","tang"]){S.ill={k:"tambenh",st:1,known:true,root:g};o[g]=illRoot(S).split(". ")[0]}
   const v=(rivals||[]).find(x=>x.alive&&!x.out);if(v){v.ill={k:"matngu",st:1,known:true,root:"so"};o.npc=illRootW(v);v.ill=null}S.ill=null;return o});
  ok(/buồn khổ/.test(fam.buon)&&/ghen tuông/.test(fam.ghen)&&/lạnh nhạt/.test(fam.sung)&&/lãnh cung/.test(fam.out)&&/tang con/.test(fam.tang)&&/do lo âu/.test(fam.npc),`${name} (B) every root has its words: ${JSON.stringify(fam)}`);
  /* NPC mood-born illness gets the root through the real path (eaExtNpc via eaIll / catchIll) */
  const npcR=await p.evaluate(()=>{const v=(rivals||[]).find(x=>x.alive&&!x.out&&!illOf(x));if(!v)return"no npc";const R0=roll;window.roll=roll=()=>true;let r;
   const M0=moodBar;try{window.moodBar=moodBar=x=>x===v?-100:M0(x);v.emo={k:"so",v:99,w:0,c:"sec"};v.eaX={k:"so",n:99,cd:-99};eaExtNpcT(v,"so");r={i:v.ill,w:illRootW(v)}}finally{window.roll=roll=R0;window.moodBar=moodBar=M0;v.ill=null}return r});
  ok(npcR&&npcR.i&&npcR.i.k==="matngu"&&npcR.i.root==="so"&&/do lo âu/.test(npcR.w),`${name} (B) NPC consort lo âu → Chứng mất ngủ through eaExtNpc carries the root: ${JSON.stringify(npcR)}`);
  const th=await p.evaluate(()=>{const th=S.thO;if(!th)return'no thO';const s0=S.thIll;S.thIll=null;try{eaExtNpcT(th,"so")}catch(e){}const M0=moodBar,R0=roll;let r;
   try{window.moodBar=moodBar=x=>x===th?-100:M0(x);window.roll=roll=()=>true;th.emo={k:"so",v:99,w:0,c:"sec"};th.eaX={k:"so",n:99,cd:-99};eaExtNpcT(th,"so");r=S.thIll&&{k:S.thIll.k,root:S.thIll.root}}finally{window.moodBar=moodBar=M0;window.roll=roll=R0;S.thIll=s0}return r});
  ok(th==='no thO'||th&&th.k==="matngu"&&th.root==="so",`${name} r1 note: Thái hậu (S.thIll) keeps the root: ${JSON.stringify(th)}`);
  ok(!errs.length,`${name} no page errors ${errs.slice(0,3).join(' | ')}`);
  await p.close()}
 await b.close();console.log(fails?`${fails} FAIL`:'ALL PASS');process.exit(fails?1:0)})();
