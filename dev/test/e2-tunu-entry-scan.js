/* E2-TUNU-ENTRY (C-PLAY-1 rows B4 B10 B11 B15; laws 2, 3, 6b, 11): WHOLE-GROUP SCAN of the tú nữ / entry life (identity card «Vào cung ngay», Dưỡng Tú viện
   days 1–3: Đông / Tây / Bắc sở, Tiền sảnh, tuyển chọn). Plays fresh lives in page (bot taps = chooseM on the shown card, like selx-days.js) and counts:
   F1 «bước sau»  — an option card (not a §93.7 bare ceremony card, not a §6.2m nav card) whose printed Được reads «chọn rồi xem kết quả ở bước sau» / «bước sau»;
   F2 chain       — a door that opens a choice card which itself opens another choice card before anything happens (no khắc spent, no result) = depth ≥ 2;
   F3 absent      — a free card that names a person who is not on this part of the lodging (the ma ma speaking in a sở she is not in), or names more people
                    than its kit stage draws (m.stage / KIT §32.2 cap 2 → «crowd» rows = the KIT REQUEST, counted apart);
   F4 promise     — the identity card (every origin × both roads «Vào cung ngay» / «Ở nhà…», hòa thân included): header word before «Nhận thân phận» ≠ the word after;
                    the «Vào cung» row ≠ the truth (home road: «Chưa vào cung»); the «Vào cung ngay» card's promised ranks ∌ the rank the
                    edict gives (or ban hoa not told); Tốn «không» on an option that spends khắc.
   usage: node dev/test/e2-tunu-entry-scan.js [dev dir]   (run python3 dev/build/assemble.py first; serves <dev>/index.html)
   prints one line per fault + a total row «F1 F2 F3 F4 crowd»; exit 1 when F1..F4 > 0. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs'),path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'..'));
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
 await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
 const p=await ctx.newPage();p.setDefaultTimeout(600000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto('http://localhost:8813/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof selxDay==='function',null,{timeout:300000});
 await p.evaluate(()=>{SLOT=3;window.__bot=1;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:120000});
 const out=await p.evaluate(()=>{const F={F1:[],F2:[],F3:[],F4:[],crowd:[]};const plain=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  const close=()=>{try{document.querySelectorAll('.kmov,#kprevov,#kg82,#kpodov,.kpod').forEach(x=>x.remove())}catch(e){}};
  const life=og=>{for(let i=0;i<3000;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&S.origin.k===og)break}return S&&S.origin&&S.origin.k===og};
  const optTxt=()=>{try{showModal()}catch(e){}return [...document.querySelectorAll('#modal button[data-m]')].map(b=>({i:+b.dataset.m,t:b.innerText.replace(/\s+/g,' ').trim()}))};
  const OR=[...new Set(["muoi","tt","nc","bd","pf"].filter(k=>ORIGINS.some(o=>o.k===k)).concat(ORIGINS.map(o=>o.k).filter(k=>k!=="cnv"&&!selxHoaThan(k)&&(ORIGINS.find(o=>o.k===k).r||0)>=1).slice(0,1)))];
  const lives=[];
  /* E2-TUNU-ENTRY-2 (RV-E2-62 FAIL 1 + 2): the identity card of EVERY origin × BOTH roads (law 11): header before «Nhận thân phận» = header after (render + renderHUD,
     the two HUD writers), the «Vào cung» row = the truth (home road: BAL.rank.preN.home, she does not enter now; «Vào cung ngay»: = the header after, a cung nữ «Cung nữ …») */
  const hud=()=>{try{render();renderHUD()}catch(e){}return ((document.getElementById('me-r')||{}).textContent||"").trim()};
  /* RV-E2-69 (law 11): EVERY origin of ORIGINS (was a typed list without the Bắc Địch / Phù Tang princesses bd / pf) */for(const og of ORIGINS.map(o=>o.k))for(const road of ["cung","nha"]){if(road==="nha"&&!kcOk(og))continue;if(!life(og))continue;S.kcPick=road;close();
   try{nlCard()}catch(e){}const pre=hud();const card=plain(nlCardHTML());const row=(card.match(/Vào cung (.{0,40}?) Tuổi/)||[])[1]||"";nlAccept();close();const post=hud();
   const homeW=(BAL.rank&&BAL.rank.preN&&BAL.rank.preN.home)||"Chưa vào cung";lives.push({og,road,id:1,pre,row,post});
   if(pre!==post)F.F4.push(`${og} · ${road}: header before «Nhận thân phận» «${pre}» ≠ after «${post}»`);
   if(road==="nha"&&row!==homeW)F.F4.push(`${og} · ${road}: identity row «Vào cung ${row}» but she stays at home`);
   if(road==="cung"&&og!=="cnv"&&row!==post)F.F4.push(`${og} · ${road}: identity row «Vào cung ${row}» ≠ header after «${post}»`);
   /* MAIN 220 RULING 01/12 20:35Z: a hòa thân princess before the emperor decides = her origin title «Công chúa <nước>», never «Tần» / «Tú nữ» */
   if(road==="cung"&&selxHoaThan(og)&&(pre!==kc2L().title||post!==kc2L().title))F.F4.push(`${og} · cung: hòa thân header «${pre}» → «${post}», ruled «${kc2L().title}» until the emperor decides`)}
  for(const og of OR)for(const mode of ["keep","ban"]){if(mode==="ban"&&selxHoaThan(og))continue;if(!life(og))continue;S.kcPick="cung";close();
   const L={og,mode,r0:S.origin.r||0};
   /* F4 identity: header + card row + promised ranks, before the accept */
   try{nlCard();renderHUD();}catch(e){}const hudPre=(document.getElementById('me-r')||{}).textContent||"";const card=plain(nlCardHTML());const row=(card.match(/Vào cung (.{0,40}?) Tuổi/)||[])[1]||"";/* E2-TUNU-ENTRY-2: a title can be 4 words («Công chúa Cao Ly») */
   let road="";try{road=plain(kcPathHTML())}catch(e){}L.hudPre=hudPre;L.row=row;
   const prom=(road.match(/Vào cung ngay[^·]*thành: ([^·]*)/)||[])[1]||"";L.prom=prom.trim();
   const ranks=RANKS.map(x=>x.n).filter(n=>new RegExp(`(phong|hay) ${n}( |;|$)`).test(prom+" "));L.ranks=ranks;
   if(!selxHoaThan(og)&&!/ban hoa/.test(road))F.F4.push(`${og}: «Vào cung ngay» never tells the ban hoa risk`);
   nlAccept();close();const Z=S.selx2;const hudPost=(()=>{try{renderHUD()}catch(e){}return (document.getElementById('me-r')||{}).textContent||""})();L.hudPost=hudPost;
   if(hudPre.trim()!==hudPost.trim())F.F4.push(`${og}: header before «Nhận thân phận» «${hudPre}» ≠ after «${hudPost}»`);
   if(row!==hudPost.trim()&&!(row==="Tú nữ"&&/Tú nữ/.test(hudPost)))F.F4.push(`${og}: identity row «Vào cung ${row}» ≠ header after «${hudPost}»`);
   if(mode==="ban"){S.sac=0;S.duc=0;S.tai=0}else{S.sac=S.duc=S.tai=100}
   const seen=new Set();let lastFree=null,depth=0,door="",kh0=null;const doors={};
   const htSeen=new Set();
   for(let n=0;n<500&&Q.length&&!S.dead;n++){const m=Q[0];const Zc=S.selx2;
    /* MAIN 220 RULING: during her audience (rank not decided: rankStage "tunu") the hòa thân header reads her origin title, every card */
    if(selxHoaThan(og)&&rankStage(S)==="tunu"){let h="";try{renderHUD()}catch(e){}h=((document.getElementById('me-r')||{}).textContent||"").trim();if(h!==kc2L().title&&!htSeen.has(h)){htSeen.add(h);F.F4.push(`${og} audience «${m.t}»: header «${h}», ruled «${kc2L().title}»`)}}
    if(m.pid==="kc2Sel"){Q.shift();S.selx.done=1;S.selx.art="";selxSelDo(mode==="ban"?0:10);close();continue}
    if(m.pid==="selxD"&&m.opts){const T=optTxt();const key=m.t+"|"+m.opts.map(o=>o.n).join("/");
     if(!seen.has(key)){seen.add(key);
      m.opts.forEach((o,i)=>{const t=(T.find(x=>x.i===i)||{}).t||"";if(!o.bare&&!o.nav&&!o.selxMap&&/bước sau|chọn rồi xem/.test(t))F.F1.push(`${og} day ${Zc.days} «${m.t}» → «${o.n}»: ${t.slice(0,90)}`);
       if(!o.bare&&/^Tốn không|Tốn\s*không/.test(t)&&/chờ tới tối/.test(o.n)&&Zc.kh>BAL.time.khac)F.F4.push(`${og} day ${Zc.days} «${o.n}»: Tốn không but ${Zc.kh-BAL.time.khac} khắc pass`)});
      /* F3 the evening dorm drama: it plays in HER room (her roommates), so the card is titled with her own sở, never where she last stood */
      if(Zc.days!==3&&Zc.days!==2&&selxEvening()&&!m.opts.some(o=>/^Nghỉ|^Ngồi yên/.test(o.n))&&[...BAL.selx.lodge.so,BAL.selx.lodge.sanh].some(x=>x[1]===m.t)&&m.t!==selxSo(Zc.home))F.F3.push(`${og} day ${Zc.days} evening drama «${plain(m.h).slice(0,60)}» titled «${m.t}» but her room is ${selxSo(Zc.home)}`);
      /* F3 the free card: speaker present? named = drawn? */
      if(m.opts.some(o=>/^Nghỉ|^Ngồi yên/.test(o.n))&&Zc.days!==2){const here=selxHere();const sanh=Zc.at===BAL.selx.lodge.sanh[0];const ma=(()=>{try{return elderBy("gt")}catch(e){return null}})();
       const whoMa=m.who&&ma&&/ma ma/i.test(plain(document.querySelector('#modal')?document.querySelector('#modal').innerText:""))&&!!m.who;
       if(m.who&&!sanh)F.F3.push(`${og} day ${Zc.days} «${m.t}»: the Giáo tập ma ma speaks the card but stands at ${selxSo(BAL.selx.lodge.sanh[0])}, not here`);
       const named=here.length+(sanh?1:0);const drawn=document.querySelectorAll('#modal .kes > *').length;/* figures the kit really drew on the card (KIT §32.2 .kes) */
       if(named>0&&!Array.isArray(m.stage))F.F3.push(`${og} day ${Zc.days} «${m.t}»: names ${named} people, the card carries no stage (m.stage) for them`);
       else if(named>drawn)F.crowd.push(`${og} day ${Zc.days} «${m.t}»: ${named} here (m.stage ${m.stage.length}), the kit draws ${drawn} on this card (KIT REQUEST K-PLACE-CARD-STAGE)`)}}
     /* policy: try each door of the free card once (Dò hỏi, Làm quen, Trò chuyện, Nghỉ), else go on */
     const nm=m.opts.map(o=>o.n);let i=-1;const Zk=Zc.kh;
     if(m.t==="Thái hậu"||m.t==="Hoàng hậu"){const tok=m.t==="Thái hậu"?"th":(liveRivals(false).find(v=>v.queen)||"th");const e=SELX_TESTS.find(x=>x.id===Zc.tests[m.t==="Thái hậu"?"doidap":"hanhxu"].id);i=Math.max(0,e.options.findIndex(x=>mode==="ban"?selxReactR(x,tok)!=="+":selxReactR(x,tok)==="+"))}
     else if(depth>0){i=m.opts.findIndex(o=>!o.off&&!/^Thôi/.test(o.n));if(i<0)i=0}
     else{const fresh=nm.findIndex(s=>/^(Dò hỏi|Làm quen|Trò chuyện|Nghỉ|Sang Tiền sảnh)/.test(s)&&!doors[s.split(" ")[0]+Zc.days]&&!m.opts[nm.indexOf(s)].off);
      if(fresh>=0){i=fresh;doors[nm[fresh].split(" ")[0]+Zc.days]=1}else{if(nm.some(s=>/^Tập thật kỹ/.test(s)))i=0;else{const c=nm.findIndex(s=>/chờ tới tối|Theo|Cất đồ|Quỳ|Ngủ|Về|Nghe/.test(s));i=c>=0?c:0}}}
     const o=m.opts[i];if(depth===0){door=o.n;kh0=Zk}
     chooseM(i);close();const n2=Q[0];
     if(n2&&n2.pid==="selxD"&&n2.opts&&!o.nav&&!o.selxMap&&S.selx2&&S.selx2.kh===kh0&&!/^Thôi/.test(o.n)&&!n2.opts.some(x=>/^Nghỉ|^Ngồi yên/.test(x.n))&&n2!==m&&n2.opts.map(x=>x.n).join('/')!==m.opts.map(x=>x.n).join('/')){depth++;if(depth>=2)F.F2.push(`${og} day ${S.selx2.days} door «${door}»: ${depth + 1} choice steps (…→ «${n2.t}»: ${n2.opts.map(x=>x.n).join(" / ")})`)}
     else depth=0;continue}
    if(m.opts){chooseM(0);close();continue}closeModal();close()}
   L.rank=S.rank;L.kept=!!(S.selx&&S.selx.kept);L.dead=!!S.dead;L.done=!!(S.selx2&&S.selx2.done);
   if(mode==="keep"&&L.kept&&L.ranks.length&&!L.ranks.includes(RANKS[S.rank].n))F.F4.push(`${og}: card promised ${L.ranks.join("/")} but the edict gave ${RANKS[S.rank].n}`);
   if(mode==="keep"&&L.kept&&!L.ranks.length)F.F4.push(`${og}: card names no rank the selection can give («${L.prom}»)`);
   lives.push(L)}
  return {F,lives}});
 for(const L of out.lives)console.log('life',JSON.stringify(L).slice(0,400));
 let bad=0;for(const k of ["F1","F2","F3","F4","crowd"]){const A=[...new Set(out.F[k])];for(const x of A)console.log(k,x);if(k!=="crowd")bad+=A.length}
 console.log('TOTAL',["F1","F2","F3","F4","crowd"].map(k=>`${k}=${new Set(out.F[k]).size}`).join(' '),'errors',errs.length,errs.slice(0,3));
 await b.close();process.exit(bad||errs.length?1:0)})();
