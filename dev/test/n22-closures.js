/* N22 (2) gentle closures (review/e2-n22-closures, report dev/handover/reports/e2-n22-closures.md):
   0. GAP SCAN (static, the LIVE GE_CAT + GE_DATA + BAL.ge): every road has a gentle alive closure (giữ phận / rời cung / theo người, ân or buông, no seat)
      that a lost chapter cannot lock — counted before (no exitEnd) and after (BAL.ge.exitEnd); bd_soi is the one flagged road.
   1. BAN HOA: a lost tuyển tú shows ONE card «Ban hoa» with Về quê (the life closes alive) · Xin ở lại làm cung nữ (the life goes on as a maid of a real consort).
   2. LÃNH CUNG: «Sống nốt đời nơi lãnh cung» (j14 coldActsOf) is offered after BAL.ag.par3.cold.lifeWk tuần inside, right after Xuất gia; tap = alive close; an NPC has it too (law 1).
   3. QUỐC TANG: the second card offers «Xin dời ra biệt cung» (pregnant: «Dưỡng thai nơi biệt cung») after «Theo lục cung để tang»; not when her son takes the throne.
   4. GRAND: a won BAL.ge.exitEnd ending offers «Sống tiếp» · «Khép kiếp này tại đây»; another stay ending keeps the one «Tạ ơn».
   Real taps on the dialog buttons, Fold 755x1000 + iPad 1180x820; shots to OUT (never in git).
   usage: node dev/test/n22-closures.js [outdir]   (exit 1 on FAIL) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..');const OUT=path.resolve(process.argv[2]||path.join(ROOT,'..','.tmp','n22c'));fs.mkdirSync(OUT,{recursive:true});
let fail=0;const ok=(c,m,x)=>{console.log((c?'ok   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,400):''));if(!c)fail++};
/* 0. gap scan */
{const B=path.join(ROOT,'build');const ctx={BAL:{},console};vm.createContext(ctx);
 for(const f of ['jgecat.js','jbalge.js','jgedata.js','jgedata_w1.js','jgedata_w2.js','jgedata_w3.js','jgedata_bd.js','jgedata_pt.js'])vm.runInContext(fs.readFileSync(path.join(B,f),'utf8').replace(/^const (\w+)=/mg,'var $1='),ctx);
 const C=ctx.GE_CAT,D=ctx.GE_DATA,G=ctx.BAL.ge;const DW=/chết|qua đời|tự vẫn|tuẫn táng|ban chết|xử tử/i;
 const scan=ex=>{const R={};for(const b in C){const E=C[b].e;const g=E.map((e,i)=>{const close=e[3]>=2||G.exitSum.includes(e[5])||ex.includes(b+'_'+(i+1));return close&&e[3]!==1&&e[4]!==1&&!G.seat.includes(e[5])});
  const any=g.some(x=>x),firm=g.some((x,i)=>x&&!(D[b].e[i].fo||[]).length);R[b]=firm?'firm':any?'lockable':'none'}return R};
 const before=scan([]),after=scan(G.exitEnd||[]);const cnt=R=>['firm','lockable','none'].map(k=>k+' '+Object.values(R).filter(v=>v===k).length).join(' · ');
 console.log('gap scan BEFORE: '+cnt(before)+' | none: '+Object.keys(before).filter(b=>before[b]==='none')+' | lockable: '+Object.keys(before).filter(b=>before[b]==='lockable'));
 console.log('gap scan AFTER : '+cnt(after)+' | lockable: '+Object.keys(after).filter(b=>after[b]==='lockable'));
 ok(Object.values(after).every(v=>v!=='none'),'AFTER: every road has a gentle alive closure');
 ok(Object.keys(after).filter(b=>after[b]!=='firm').sort().join()==='bd_hen,bd_soi','AFTER: only bd_hen + bd_soi keep a lockable-only gentle closure (their lose road keeps an alive uy closure; flagged in the report)');
 ok((G.exitEnd||[]).every(id=>{const [b,n]=[id.replace(/_\d$/,''),+id.slice(-1)];const e=C[b]&&C[b].e[n-1];return e&&e[3]===0&&e[4]===0&&!G.exitSum.includes(e[5])}),'BAL.ge.exitEnd = giữ phận · ân stay endings only');
 if(fs.existsSync(path.join(B,'jght.js')))/* RV-E2-68: unit (5) theo Hoàng thượng only where it is built (as the runtime part) */ok(ctx.GE_HT&&Object.keys(C).every(b=>ctx.GE_HT[b]&&ctx.GE_HT[b][0]),'theo Hoàng thượng: every road has its ending (GE_HT '+(ctx.GE_HT?Object.keys(ctx.GE_HT).length:0)+' / '+Object.keys(C).length+')');
 let dead=0;for(const b in C)C[b].e.forEach((e,i)=>{if((G.exitEnd||[]).includes(b+'_'+(i+1))&&(DW.test(D[b].e[i].t)||DW.test(D[b].e[i].a)))dead++});ok(dead===0,'the exitEnd epilogues speak of no death of hers',dead)}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.css':'text/css'};
(async()=>{const b=await chromium.launch();
 for(const [W,H,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,serviceWorkers:'block'});
  await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:MIME[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)})});
  const p=await ctx.newPage();p.setDefaultTimeout(600000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(/^DBG/.test(m.text()))console.log(m.text())});
  const boot=async()=>{await p.goto('http://localhost:8813/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof selxBanHoa==='function',null,{timeout:240000});
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;window.__n22Go=1;{const st=document.createElement('style');st.textContent='#kroulw,.kroul,#klife,#kload{display:none!important}';document.head.appendChild(st)}/* the synthetic start() of this test leaves the identity roulette up (a real life taps through it) */
   window.n22Life=()=>{const b0=window.__bot;window.__bot=1;for(let g=0;g<40;g++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&!(window.isSrv&&isSrv())&&S.origin.k!=='cnv'&&!(typeof selxHoaThan==='function'&&selxHoaThan(S.origin.k)))break}['kroul','kroulw','dawn','kload','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});Q.length=0;window.__bot=b0;try{closeModal()}catch(e){}return !!S};/* as notice-fix-w-shots: a bot start = a palace life with no new-life screens */
   window.n22Close=()=>{try{document.querySelectorAll('.kmov,#kprevov,#kg82,#kpodov,.kscn,#kload,#klife,[id^="kroul"],.kroul-ov').forEach(x=>x.remove());const d=document.getElementById('dawn');if(d)d.hidden=true;const ov=document.getElementById('ov');if(ov)ov.hidden=true;try{if(window.DF&&DF.F&&!DF.play)DF.F=null}catch(e){}}catch(e){}}});};/* E2-N22-CLOSURES-2: a FRESH page for the save round trip (RV-E2-68 FIX 4) */
  await boot();
  const shot=async n=>{await p.evaluate(()=>n22Close());await p.waitForTimeout(700);await p.screenshot({path:`${OUT}/${tag}-${n}.jpg`,type:'jpeg',quality:70})};
  const tap=async name=>{await p.evaluate(name=>{n22Close();try{const i=Q.findIndex(m=>m&&(m.opts||[]).some(o=>o&&String(o.n||'').includes(name)));if(i>0)Q.unshift(Q.splice(i,1)[0]);/* E2-N22-THEO-HT-2: the dialog holding that option in front (a queued card of an earlier step must not cover it) */if(Q.length&&!S.dead)showModal()}catch(e){}},name);for(let k=0;;k++){try{const L=p.locator('#modal .opt:visible, #modal #mclose:visible').filter({hasText:name}).first();await L.scrollIntoViewIfNeeded({timeout:8000});await L.click({timeout:8000});break}catch(e){if(k>=4){console.log('TAPDBG',name,JSON.stringify(await p.evaluate(()=>({q:Q.map(m=>m&&(m.pid||m.t)),hid:document.getElementById('modal').hidden,mt:(document.getElementById('mt')||{}).textContent,opts:[...document.querySelectorAll('#modal .opt')].map(e=>e.innerText.slice(0,25)),dead:!!S.dead}))));throw e}await p.waitForTimeout(900)}}/* E2-N22-CLOSURES-2: the dialog may repaint once after a fresh load (bounded retry) */await p.waitForTimeout(500);const ck=p.locator('#modal button:visible').filter({hasText:/^\s*✓\s*$/}).first();if(await ck.count()){await ck.click();await p.waitForTimeout(600)}};
  const opts1=()=>p.evaluate(()=>{n22Close();try{if(Q.length&&!S.dead)showModal()}catch(e){}if(window.__n22dbg)console.log('DBG',JSON.stringify({hid:document.getElementById('modal').hidden,act:(()=>{const a=typeof dqActEl==='function'&&dqActEl();return a?(a.id||'')+'.'+a.className:null})(),dawn:typeof dqDawn==='function'&&dqDawn(),q0:Q[0]&&Q[0].pid,bot:window.__bot}));const m=document.getElementById('modal');return m&&!m.hidden?[...m.querySelectorAll('.opt[data-m]')].map(x=>x.innerText.replace(/\s+/g,' ').trim()).filter(Boolean):[]});
  const opts=async()=>{let r=[];for(let k=0;k<5;k++){r=await opts1();if(r.length)return r;await p.waitForTimeout(900)}return r};/* an end screen of the step before may still be closing: look again (bounded) */
  /* 1. BAN HOA — walk real lives through the selection until she is not kept */
  await p.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:60000});
  const ban=await p.evaluate(()=>{window.__bot=1;let lives=0;
   for(let L=0;L<30;L++){for(let g=0;g<60;g++){try{store.set(NL_KEY,null)}catch(e){}start();if(!S||!S.origin||S.origin.k==='cnv'||selxHoaThan(S.origin.k))continue;S.kcPick='cung';nlAccept();n22Close();if(S.selx2&&S.selx2.days)break}
    if(!S||!S.selx2||!S.selx2.days)continue;lives++;
    for(let i=0;i<500&&Q.length&&!S.dead;i++){if(S.selx2.banAsk)break;const m=Q[0];if(m.pid==='kc2Sel'){Q.shift();S.selx.done=1;S.selx.art='';selxSelDo(entSkipRaw());n22Close();continue}if(m.opts){chooseM(m.pid==='selxD'?R(m.opts.length):0);n22Close();continue}closeModal();n22Close()}
    if(S.selx2.banAsk)return{lives,ban:1,q:Q.map(m=>m.pid||m.t).slice(0,6)}}return{lives,ban:0}});
  ok(ban.ban===1,`${tag} a real lost tuyển tú reaches the Ban hoa card`,ban);
  /* 1b. LAW 1 MIRROR (E2-N22-CLOSURES-2): a not-kept NPC tú nữ has the same two roads, weighed by her own needs (BAL.selx.stayCn.npc), one real roll;
     who stays is a REAL maid (a servant record with her name in a living low consort's household, or the Nội vụ phủ pool) and Z.out says where she went */
  let mr=await p.evaluate(()=>{const Z=S.selx2,O=(Z.out||[]);const walk={n:O.length,cn:O.filter(o=>o.cn).length,found:O.filter(o=>o.cn).every(o=>{const s=servById(o.sid)||(npool().maid||[]).find(x=>x.sid===o.sid);return s&&s.name===o.name})};
   const N=BAL.selx.stayCn.npc,keep=JSON.stringify(N);const mk=(r0,trait,sc)=>{const v=newRival(0);v.r0=r0;v.trait=trait;v.tuNu=1;return{v,sc,kept:false}};const K={v:{},sc:60,kept:true};
   const pLow=selxNpcStayP(mk(0,'Tham vọng',58),[K]),pHigh=selxNpcStayP(mk(1,'Kiêu ngạo',30),[K]);
   const rf0=window.roomFor,hi0=BAL.odds.hi;BAL.odds.hi=100;/* roll(100) is certain only with the odds ceiling lifted (LIVE BAL.odds.hi=85 → a «sure» stay would fail 15 % of the time and the seeded run order decides) */N.min=100;N.max=100;const x=mk(0,'Ân cần',50);window.roomFor=()=>true;/* a seat in the art pool (a full pool = she goes home, checked below) */const w=selxNpcStay(x,[K]);window.roomFor=()=>false;const full=selxNpcStay(mk(0,'Ân cần',50),[K]);window.roomFor=rf0;BAL.odds.hi=hi0;const sv=w&&(servById(w.sid)||(npool().maid||[]).find(s=>s.sid===w.sid));const m=sv&&ownerOf(sv);
   const where=w?selxOutWhere(Object.assign({cn:1},w)):'';N.min=0;N.max=0;const home=selxNpcStay(mk(0,'Tham vọng',58),[K]);Object.assign(N,JSON.parse(keep));
   return{walk,pLow,pHigh,w,name:sv&&sv.name,want:x.v.name,role:sv&&sv.role,mis:m?{name:m.name,rank:m.rank,alive:m.alive!==false,out:!!m.out}:null,pool:!!(w&&w.pool),where,home,full}});
  ok(mr.pLow>mr.pHigh&&mr.pLow<=100,`${tag} law 1: her stay chance comes from her own needs (low house + near miss + ambitious > high house + far + proud)`,{pLow:mr.pLow,pHigh:mr.pHigh});
  ok(mr.w&&mr.w.cn&&mr.name===mr.want&&mr.role==='maid'&&(mr.pool||(mr.mis&&mr.mis.alive&&!mr.mis.out&&mr.mis.rank<=3)),`${tag} law 1 + 6b: an NPC who stays is a REAL maid with her own name (a living low consort's household or the Nội vụ phủ pool)`,mr);
  ok(/ở lại làm cung nữ/.test(mr.where)&&mr.home===null&&mr.full===null,`${tag} where she went is named («${mr.where}»); a failed roll or no maid seat in the palace = she goes home`,{where:mr.where,home:mr.home,full:mr.full});
  ok(mr.walk.found,`${tag} the real selection: ${mr.walk.cn}/${mr.walk.n} ban hoa girls stayed as maids, each found by her servant id`,mr.walk);
  await p.evaluate(()=>{window.__bot=0;Q.sort((a,b)=>(b.pid==='selxBan')-(a.pid==='selxBan'));n22Close();showModal();render()});
  let o=await opts();ok(o.some(x=>/Về quê/.test(x))&&o.some(x=>/Xin ở lại làm cung nữ/.test(x)),`${tag} Ban hoa card: Về quê + Xin ở lại làm cung nữ`,o);await shot('1-banhoa-card');
  const snap=await p.evaluate(()=>JSON.stringify(ser()));
  await tap('Về quê');let r=await p.evaluate(()=>({dead:!!S.dead,fate:S.fate,live:S.live!==undefined?S.live:null}));ok(r.dead&&/ban hoa/i.test(r.fate||''),`${tag} Về quê → the life closes (ban hoa)`,r);await shot('1-banhoa-end');
  /* RV-E2-68 FIX 4: the round trip on a FRESH page (reload, then deser) — never over the open «Về quê» end screen */
  await boot();await p.evaluate(s=>{quiet=true;deser(JSON.parse(s));quiet=false;document.getElementById('title').hidden=true;n22Close();Q.sort((a,b)=>(b.pid==='selxBan')-(a.pid==='selxBan'));showModal();render()},snap);
  o=await opts();ok(o.some(x=>/Xin ở lại làm cung nữ/.test(x)),`${tag} the Ban hoa card comes back from the save`,o);
  await tap('Xin ở lại làm cung nữ');
  r=await p.evaluate(()=>{const m=srvM();return{dead:!!S.dead,srv:isSrv(),mis:m?m.name+' '+RANKS[m.rank].n:null,alive:m?m.alive!==false:null,q:Q.map(x=>x.t).slice(0,4),cons:Q.some(x=>x.t==='Nhập cung'),days:S.selx2.days,bac:S.bac}});
  ok(!r.dead&&r.srv&&r.mis&&r.alive&&!r.cons,`${tag} Xin ở lại làm cung nữ → a maid of a real living consort, no consort entry card`,r);await shot('1-cungnu-card');
  r=await p.evaluate(()=>{window.__bot=1;let n=0;for(let i=0;i<12&&!S.dead;i++){Q.length=0;try{nextBuoi()}catch(e){return{err:String(e)}}n++}window.__bot=0;Q.length=0;try{closeModal()}catch(e){}tab='act';render();return{n,dead:!!S.dead,srv:isSrv()}});
  ok(!r.err&&r.n>=6,`${tag} the cung nữ life runs on (12 buổi)`,r);await shot('1-cungnu-act');
  /* 2. LÃNH CUNG (j14 coldActsOf: her card list in lãnh cung AND every NPC's, law 1) */
  r=await p.evaluate(()=>{n22Life();S.rank=3;cold('Thử phạt',null,'nang');Q.length=0;try{closeModal()}catch(e){}
   const pick=()=>coldActsOf(S).map(a=>a.n);const a=pick();S.coldWk=punNow()-BAL.ag.par3.cold.lifeWk;const b2=pick();
   const v=liveRivals(false).find(x=>x!==S&&!x.out);let npc=null;if(v){v.out=true;v.coldWk=punNow()-BAL.ag.par3.cold.lifeWk;const c=coldActsOf(v).find(x=>x.n==='Sống nốt đời nơi lãnh cung');const t=c?c.go():'';npc={has:!!c,t,settle:v.lcSettle,again:coldActsOf(v).some(x=>x.n==='Sống nốt đời nơi lãnh cung'),alive:v.alive!==false,life:coldLife(v),title:outTitleN(v),stay:coldStayOk(v,false)};/* RV-E2-68 FIX 3: her own state, never the life sentence */
    v.coldFrom=3;npc.title2=outTitleN(v);npc.free=p3Free(v,'Ân xá');npc.freed=!v.out&&!v.lcSettle;v.out=false;v.lcSettle=0;v.coldLife=0}
   return{out:S.out,a,b:b2,npc}});
  ok(r.out&&!r.a.includes('Sống nốt đời nơi lãnh cung')&&r.b.includes('Sống nốt đời nơi lãnh cung')&&r.b.indexOf('Sống nốt đời nơi lãnh cung')===r.b.indexOf('Xuất gia')+1,`${tag} Sống nốt đời nơi lãnh cung: not before lifeWk tuần, offered after, right after Xuất gia`,r);
  ok(r.npc&&r.npc.has&&r.npc.settle&&!r.npc.again&&r.npc.alive,`${tag} law 1: an NPC in lãnh cung has the same card; taking it settles her for life (still alive, a real person)`,r.npc);
  ok(r.npc&&!r.npc.life&&r.npc.title2!=='Phế phi'&&r.npc.freed,`${tag} law 6 (FIX 3): a settled NPC is not sentenced for life — not «Phế phi», a pardon still frees her`,r.npc);
  await p.evaluate(()=>{n22Close();tab='act';deal();render()});
  {const H=p.locator('button[data-tab="act"]').first();if(await H.count()){await H.click();await p.waitForTimeout(1200)}}
  await p.evaluate(()=>{const c=[...document.querySelectorAll('#panel button.ka')].find(b=>/Sống nốt đời nơi lãnh cung/.test(b.innerText));if(c)c.scrollIntoView({block:'center'})});await shot('2-lanhcung-act');
  r=await p.evaluate(()=>{const c=coldActsOf(S).find(a=>a.n==='Sống nốt đời nơi lãnh cung');c.go();const T=(Q[0]&&Q[0].h)||'';return{dead:!!S.dead,fate:S.fate,kesT:S.kesT,phong:/Phòng được/.test(T)}});
  ok(r.kesT!=='exile'&&r.kesT!=='death'&&!r.phong,`${tag} RV-E2-68: the alive lãnh cung closure is no mourning end screen and has no «Phòng được» death advice`,r);ok(r.dead&&/lãnh cung/.test(r.fate),`${tag} the card closes the life alive in lãnh cung`,r);await shot('2-lanhcung-end');
  /* 3. QUỐC TANG */
  const qt=async(set,want,pickName)=>{await p.evaluate(s=>{try{closeModal()}catch(e){}n22Life();S.rank=3;S.kids=[];S.heir=null;S.preg=0;S.fake=0;eval(s);S.empSeq=null;empDieSeq('');showModal();render()},set);
   await tap('Quỳ nghe tin dữ');const o2=await opts();ok(want.every(w=>o2.some(x=>x.includes(w)))&&(want.length>1||!o2.some(x=>/biệt cung/.test(x))),`${tag} Quốc tang [${set}] options`,o2);
   if(pickName){await shot('3-quoctang-'+(set.includes('preg')?'preg':'card'));await tap(pickName);await p.waitForTimeout(500);const z=await p.evaluate(()=>({dead:!!S.dead,fate:S.fate}));ok(z.dead&&/biệt cung/.test(z.fate),`${tag} ${pickName} → alive close`,z);await shot('3-quoctang-end'+(set.includes('preg')?'-preg':''))}};
  /* RV-E2-68 FIX 2 (laws 3 + 7): «Theo lục cung để tang» names only her possible fates; a real tuẫn táng risk (warned) prints its odds word + the death after «hỏng» */
  {const W7=/Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững/;
   const tx=async set=>{await p.evaluate(s=>{try{closeModal()}catch(e){}n22Life();S.rank=3;S.kids=[];S.heir=null;S.preg=0;S.fake=0;eval(s);S.empSeq=null;empDieSeq('');showModal();render()},set);await tap('Quỳ nghe tin dữ');return (await opts()).find(x=>/Theo lục cung để tang/.test(x))||''};
   let t1=await tx("S.sung=BAL.mort.fate.tuanSung+5;S.duc=0;S.thDead=1;S.ttw=null");ok(/ni cô|Thái phi|về quê/.test(t1)&&!/tuẫn táng/.test(t1)&&!W7.test(t1),`${tag} Theo lục cung để tang, no warning: her fates only, no death line`,t1);
   t1=await tx("S.sung=BAL.mort.fate.tuanSung+5;S.duc=0;S.thDead=1;S.ttw={pz:0,last:(S.year||1)*12+(S.month||1),n:1}");ok(W7.test(t1)&&/(hỏng|Bại)[^·]*tuẫn táng/.test(t1)&&!/%|\d+ ?phần/.test(t1),`${tag} Theo lục cung để tang, warned childless favourite: odds word + «hỏng: … tuẫn táng»`,t1);await shot('3-quoctang-risk');
   t1=await tx("S.sung=0;rivals.forEach(v=>{v.kids=(v.kids||[]).filter(k=>k.sex!=='m')});S.ttw={pz:0,last:(S.year||1)*12+(S.month||1),n:1}");ok(!/tuẫn táng/.test(t1),`${tag} … warned but not a favourite and no other mother's son: no death line`,t1);
   /* RV-E2-79 (law 3/7): the young Emperor's mother rules as regent (j99succ succNpcClaims) → the mercy roll drops by BAL.succN.npcOd on the day; the card word follows it */
   t1=await tx("S.sung=0;S.duc=20;rivals.forEach(v=>{v.kids=(v.kids||[]).filter(k=>k.sex!=='m')});const v=rivals.find(x=>x.alive!==false&&!x.out);v.danh=60;v.tamco=50;v.rel=20;const k=mkKid('m',6);k.alive=true;v.kids=[k];S.heir={k,v};S.ttw={pz:0,last:(S.year||1)*12+(S.month||1),n:1}");
   {const w=await p.evaluate(()=>{const v=S.heir&&S.heir.v;return v&&succNpcClaims(v,S.heir.k)?word(oddsCl(od(j3SpareB(v)+ttwPz()-BAL.succN.npcOd))):null});ok(w&&t1.startsWith(w)&&/tuẫn táng/.test(t1),`${tag} … another mother's young son, she rules as regent: the card word = the day's roll (− BAL.succN.npcOd)`,{w,t1})}}
  await qt('1',['Theo lục cung để tang','Xin dời ra biệt cung'],'Xin dời ra biệt cung');
  await qt('S.preg=1',['Theo lục cung để tang','Dưỡng thai nơi biệt cung'],'Dưỡng thai nơi biệt cung');
  await qt("S.kids=[mkKid('m',12)];S.kids[0].alive=true",['Theo lục cung để tang'],null);
  /* 3b. the OTHER reign ends (jreignend nhường ngôi · phế · lật đổ — the usual end now): the same equal road, one card before the unchanged flow */
  const re=async(k,pick)=>{await p.evaluate(k=>{try{closeModal()}catch(e){}n22Life();S.rank=3;S.kids=[];S.heir=null;S.preg=0;S.fake=0;S.reAsk=null;S.re={a:0,F:{},seen:{},her:0,end:{k,c:"Tể tướng",hk:"Hoàng tử Thử",age:58,y:3,t:S.turn}};const r=empDieSeq('');window.__reR=r;showModal();render()},k);
   const o3=await opts();const ttl=await p.evaluate(()=>{const m=document.getElementById('mt');return m?m.textContent:''});
   ok(o3.some(x=>/Theo lục cung chờ chiếu/.test(x))&&o3.some(x=>/Xin dời ra biệt cung/.test(x))&&!/băng hà/.test(ttl),`${tag} reign end «${k}»: card «${ttl}» Theo lục cung chờ chiếu + Xin dời ra biệt cung`,o3.map(x=>x.slice(0,60)));
   if(pick){await shot('3b-reign-'+k);await tap(pick);await p.waitForTimeout(500);const z=await p.evaluate(()=>({dead:!!S.dead,fate:S.fate,done:!!(S.re&&S.re.end&&S.re.end.done)}));
    ok(z.dead&&(pick==='Xin dời ra biệt cung'?/biệt cung/.test(z.fate)&&z.done:true),`${tag} reign end «${k}» → ${pick}`,z);if(pick==='Xin dời ra biệt cung')await shot('3b-reign-end-'+k)}};
  await re('abd','Xin dời ra biệt cung');await re('phe','Theo lục cung chờ chiếu');await re('coup',null);
  await p.evaluate(()=>{S.reAsk=null;Q.length=0;try{showModal()}catch(e){}});/* the coup card was only looked at: leave nothing queued for the next step */
  r=await p.evaluate(()=>{try{closeModal()}catch(e){}n22Life();S.rank=3;S.kids=[mkKid('m',14)];S.kids[0].alive=true;S.heir={k:S.kids[0],v:null};S.reAsk=null;S.re={a:0,F:{},seen:{},her:0,end:{k:'abd',c:'',hk:S.kids[0].name,age:58,y:3,t:S.turn}};return{r:empDieSeq(''),ask:!!S.reAsk}});
  ok(r.r===false&&!r.ask,`${tag} reign end with HER son on the throne: no card, the flow runs as before`,r);
  /* 5. THEO HOÀNG THƯỢNG (jght; E2-N22-THEO-HT-2 = RV-E2-70 FAIL list): at an abdication end ONE companion rule for her and every consort (law 1):
     A she fits and wins → card «Cùng người du ngoạn thiên hạ» → alive close · A2 she refuses → he takes the next woman who fits · B an NPC mother fits →
     the NPC leaves (her OWN journey named, never the player's road title) · C a rival with more favour → he takes the rival, her named line ·
     D nobody fits → he leaves ALONE (aloneP), her line · title fallback for an origin without a road = the neutral title */
  if(await p.evaluate(()=>typeof htPick==='function')){
   const htSet=async o=>p.evaluate(o=>{try{closeModal()}catch(e){}n22Life();S.rank=5;S.sung=o.sung;S.year=6;S.emp.age=62;S.emp.ill=null;S.preg=0;S.reAsk=null;Q.length=0;
    const B=BAL.ge.ht;window.__ht0=window.__ht0||JSON.stringify(B);Object.assign(B,JSON.parse(window.__ht0),o.B||{});
    for(const v of liveRivals(true))v.sung=Math.min(v.sung||0,B.sung-1);/* nobody else fits unless the case says so */
    const k=mkKid('m',16);k.alive=true;let mom=null,riv=null;
    if(o.npcMom){mom=liveRivals(false).find(x=>x!==S&&!x.out);mom.rank=5;mom.sung=o.npcMom;mom.kids=(mom.kids||[]).concat(k);S.kids=[];S.heir={k,v:mom}}else{S.kids=[k];S.heir={k,v:null}}
    if(o.rival){riv=liveRivals(false).find(x=>x!==S&&!x.out&&x!==mom);riv.rank=6;riv.sung=o.rival}
    S.re={a:100,F:{},seen:{},her:0,end:{k:'abd',c:'',hk:k.name,age:62,y:5,t:S.turn}};const r=empDieSeq('');showModal();render();
    const news=Q.filter(m=>m.kind==='news').map(m=>(m.h||'').replace(/<[^>]+>/g,' ')).join(' | ')+' '+(S.logs||[]).slice(0,3).map(x=>String(x).replace(/<[^>]+>/g,' ')).join(' | ');
    const st=v=>v?{name:v.name,alive:v.alive!==false,left:!!v.htLeft}:null;
    return{r,ask:!!S.reAsk,pick:S.re.end.htP,me:htMe(),mom:st(mom),riv:st(riv),news,title:htTitle()}},o);
   const W=/du ngoạn/;
   let z=await htSet({sung:70});o=await opts();
   ok(z.r&&z.me&&o.some(x=>/Theo lục cung chờ chiếu/.test(x))&&o.some(x=>/Cùng người du ngoạn thiên hạ/.test(x))&&!o.some(x=>/biệt cung/.test(x)),`${tag} A: abdication, her son, she fits and wins: Theo lục cung chờ chiếu + Cùng người du ngoạn thiên hạ`,{z,o:o.map(x=>x.slice(0,60))});await shot('5-ht-card');
   const want=z.title;/* the title the card promised (htTitle: her road, her origin's road, or the neutral one) */await tap('Cùng người du ngoạn thiên hạ');await p.waitForTimeout(500);
   z=await p.evaluate(want=>({dead:!!S.dead,fate:S.fate,want}),want);
   ok(z.dead&&/Cùng Thái thượng hoàng du ngoạn/.test(z.fate)&&z.fate.includes(z.want),`${tag} A → alive close with the road's «theo Hoàng thượng» title (or the neutral one)`,z);await shot('5-ht-end');
   z=await htSet({sung:70,rival:68});await tap('Theo lục cung chờ chiếu');await p.waitForTimeout(600);
   z=Object.assign(z,await p.evaluate(()=>{const R=S.re&&S.re.end||{};const v=(rivals||[]).find(x=>x.htLeft);return{after:R.htP,no:R.htNo,left:v?v.name:null,dead:!!S.dead,logs:(S.logs||[]).slice(0,4).map(x=>String(x).replace(/<[^>]+>/g,' ')).join(' | ')}}));
   ok(z.pick==='me'&&z.no&&z.no.includes('me')&&z.left&&z.after!=='me'&&/không ở lại kinh thành/.test(z.logs),`${tag} A2: she refuses → he takes the next woman who fits (${z.left}), named in her log`,z);
   z=await htSet({sung:10,npcMom:80});o=await opts();
   ok(z.mom&&!z.mom.alive&&z.mom.left&&W.test(z.news)&&z.news.includes(z.mom.name)&&!z.news.includes('«'),`${tag} B: law 1, the NPC mother fits → she leaves with him; the news names HER journey (no player road title)`,{mom:z.mom,news:z.news.slice(0,260)});
   ok(!o.some(x=>/du ngoạn/.test(x)),`${tag} … and the player's own card has no «du ngoạn» road`,o.map(x=>x.slice(0,50)));
   z=await htSet({sung:70,rival:95});o=await opts();
   ok(z.pick!=='me'&&z.riv&&!z.riv.alive&&z.riv.left&&z.news.includes(z.riv.name)&&/không chọn ngươi/.test(z.news)&&!o.some(x=>/du ngoạn/.test(x)),`${tag} C: a rival holds more favour (95 > 70 + momW) → he takes the rival; her named line; no du ngoạn for her`,{pick:z.pick,riv:z.riv,news:z.news.slice(0,260)});await shot('5-ht-rival');
   z=await htSet({sung:20,B:{aloneP:100}});
   ok(z.pick==='alone'&&!z.ask&&/một mình rời cung/.test(z.news),`${tag} D: nobody fits → he leaves ALONE (aloneP), named in the news; no card`,{pick:z.pick,ask:z.ask,news:z.news.slice(0,200)});
   z=await htSet({sung:20,B:{aloneP:0}});ok(z.pick===null&&!z.ask&&!W.test(z.news),`${tag} D2: nobody fits, the roll says stay → the old flow (he stays as Thái thượng hoàng)`,{pick:z.pick,ask:z.ask});
   z=await p.evaluate(()=>{const g=S.ge,st=S.st&&S.st.f14,o0=S.origin.k;S.ge=null;if(S.st)S.st.f14=null;S.origin.k='cam';const t=htTitle();S.ge=g;if(S.st)S.st.f14=st;S.origin.k=o0;return t});
   ok(z==='Cùng người du ngoạn',`${tag} nit 3: an origin without a road gets the neutral title (no other road's title)`,z);
   await p.evaluate(()=>{Object.assign(BAL.ge.ht,JSON.parse(window.__ht0));S.reAsk=null;Q.length=0;try{showModal()}catch(e){}});}
  /* 4. GRAND */
  const ge=async(b0,i,want)=>p.evaluate(([b0,i,want])=>{try{closeModal()}catch(e){}n22Life();Q.length=0;const E=GE_CAT[b0].e[i];
   S.ge={b:b0,st:['o','o','o','o'],pull:[0,0,0,0],lt:0,d0:S.duc,done:1,res:{ok:1,i,sh:'t',ti:E[6],n:E[0],t:S.turn,life:1}};pushDil(mkP('geR',{}),'Hồi kết nhánh');showModal();render();return want},[b0,i,want]);
  await ge('pt_su',0);o=await opts();ok(o.some(x=>/Sống tiếp/.test(x))&&o.some(x=>/Khép kiếp này tại đây/.test(x)),`${tag} pt_su «Sứ giả hai trời»: Sống tiếp + Khép kiếp này tại đây`,o);await shot('4-grand-soft');
  await tap('Khép kiếp này tại đây');await p.waitForFunction(()=>!!S.dead,null,{timeout:8000}).catch(()=>{})/* RV-E2-68: the hand card applies after its flip (iPad flake) */;r=await p.evaluate(()=>({dead:!!S.dead,fate:S.fate}));ok(r.dead&&/Sứ giả hai trời/.test(r.fate),`${tag} Khép kiếp này → alive close with the grand title`,r);await shot('4-grand-end');
  await ge('pt_su',0);await tap('Sống tiếp');r=await p.evaluate(()=>!!S.dead);ok(!r,`${tag} Sống tiếp keeps the life`);
  await ge('pt_su',1);o=await opts();ok(o.some(x=>/Tạ ơn/.test(x))&&!o.some(x=>/Khép kiếp/.test(x)),`${tag} another stay ending keeps «Tạ ơn»`,o);
  await p.evaluate(()=>{try{closeModal()}catch(e){}});
  ok(!errs.length,`${tag} no page errors`,errs.slice(0,4));await ctx.close()}
 await b.close();console.log(fail?`FAIL ${fail}`:'ALL OK');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
