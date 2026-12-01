/* refusal-gain-scan (D-PLAY-A, C-PLAY-1 B32; law 3 «every choice's real result is clear»; law 11 whole family):
   a REFUSAL / CONDITION («Kiếp trước dở dang: kiếp này không được …», «chưa có …», «cần …», «thiếu …») must sit in the kit's Cần / Ghi chú rows
   (data-why / data-kneed → .kr-why), never in a gain row (.kr-duoc / .kr-thanh «ĐƯỢC» / «THÀNH», green).
   Renders every act surface (AA.surfaces) in 6 states (dau / cao / hau / thai / toi / poor: no bạc, no khắc), the identity card «Thân phận kiếp này»
   (Phúc duyên short + kiếp dở dang lock) and the servant life deck; reads every kit button's gain rows; a gain item that reads as a refusal = a hit.
   usage: node dev/test/refusal-gain-scan.js [index.html] [fold|ipad] → prints every hit, exit 1 on any (REPORT_ONLY=1: exit 0) */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');
const URL='file://'+path.resolve(process.argv[2]||path.join(ROOT,'dev/index.html'));const DEV=process.argv[3]||'fold';
const VP=DEV==='ipad'?{width:1180,height:820}:{width:755,height:1000};
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
const REFUSE=String.raw`^(?:[✗✓]\s*)?(?:kiếp trước|không được (?:đổi|làm|vào|dự|dùng)|không thể|chưa (?:có|đủ|tới|đến|được|làm|nắm|biết|gặp|quen)|cần \d|cần [A-ZĐÂ]|thiếu |hết khắc|đã (?:hết|làm|qua|dùng)|đang (?:cấm túc|bệnh|ở lãnh cung)|bị khóa|khóa:)`;
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 const ctx=await b.newContext({viewport:VP,hasTouch:true,isMobile:DEV==='fold',reducedMotion:'reduce',serviceWorkers:'block'});
 const hits=[];let seen=0;const perr=[];
 const page=async()=>{const p=await ctx.newPage();p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
  await p.route(/workers\.dev|ctm-img/,r=>r.fulfill({status:404,body:''}));/* D boxes: CDN 403 — stubbed, no art needed for words */
  await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:0});await p.waitForTimeout(2000);await p.evaluate(LIB);if(process.env.WIDE)await p.evaluate(()=>{window.__DWIDE=1});
  await p.evaluate(R=>{const RE=new RegExp(R,"i");const T=e=>String(e&&e.textContent||"").replace(/\s+/g," ").trim();
   window.__DRGS={read(where){const out=[];let n=0;document.querySelectorAll("button.ka").forEach(btn=>{n++;btn.querySelectorAll(".kr-duoc .krv > .ef, .kr-thanh .krv > .ef, .kr-duoc .krv > .kwhy, .kr-thanh .krv > .kwhy").forEach(e=>{const t=T(e);if(RE.test(t)||(window.__DWIDE&&btn.disabled))out.push({where,btn:T(btn.querySelector(".kan")).slice(0,60),dis:btn.disabled,t:t.slice(0,140)})})});return{out,n}}}},REFUSE);return p};
 /* A. act surfaces × states */
 {const p=await page();
  for(const st of ["dau","cao","hau","thai","toi","poor"]){const L=await p.evaluate(st=>{try{AA.scen(st==="poor"?"cao":st);if(st==="poor"){S.bac=0;used=BAL.time.khac}render();return AA.surfaces().map(x=>x.id)}catch(e){return{err:e.message}}},st);
   if(L.err){console.log('scen',st,L.err);continue}
   for(const id of L){const r=await p.evaluate(([id,st])=>{try{const sf=AA.surfaces().find(x=>x.id===id);if(!sf)return{out:[],n:0};AA.show(sf);if(st==="poor"){S.bac=0;used=BAL.time.khac;render()}
     const a=__DRGS.read(st+" · "+id);/* the dialogs a deck door opens (tier cards) */const D=[...document.querySelectorAll('#panel button[data-ddoor]')].slice(0,40);for(const d of D){try{Q.length=0;d.click();if(typeof showModal==="function")showModal();const x=__DRGS.read(st+" · "+id+" › "+d.dataset.ddoor);a.out.push(...x.out);a.n+=x.n}catch(e){}Q.length=0;try{hideModal&&hideModal()}catch(e){}}return a}catch(e){return{out:[],n:0,err:e.message}}},[id,st]);
    seen+=r.n;hits.push(...r.out)}}
  await p.close()}
 /* B. identity card: Phúc duyên short, then kiếp dở dang lock */
 for(const mode of ["poor","lock"]){const p=await page();const r=await p.evaluate(mode=>{try{document.getElementById("title").hidden=true;nlNew();start();if(mode==="lock"){pdSet(999);kpLock()}else pdSet(0);Q.length=0;nlCard();return __DRGS.read("Thân phận · "+mode)}catch(e){return{out:[],n:0,err:e.message}}},mode);
  if(r.err)console.log('nl',mode,r.err);seen+=r.n;hits.push(...r.out);await p.close()}
 /* C. servant life deck (+ its tier doors) */
 {const p=await page();const r=await p.evaluate(()=>{try{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;AA.reseed(11);let g=false;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(isSrv()){g=true;break}}if(!g)return{out:[],n:0,err:"no srv"};AA.hide();
   S.buoi=0;used=0;render();AA.show(AA.surfaces().find(x=>x.id==="act"));const a=__DRGS.read("cung nữ · act");for(const d of [...document.querySelectorAll('#panel button[data-ddoor]')]){Q.length=0;d.click();showModal();const x=__DRGS.read("cung nữ › "+d.dataset.ddoor);a.out.push(...x.out);a.n+=x.n}return a}catch(e){return{out:[],n:0,err:e.message}}});
  if(r.err)console.log('srv',r.err);seen+=r.n;hits.push(...r.out);await p.close()}
 const key=h=>h.btn+"|"+h.t;const U=[...new Map(hits.map(h=>[key(h),h])).values()];
 for(const h of U)console.log('HIT',JSON.stringify(h));
 console.log(`${DEV}: kit buttons read ${seen} · refusal under a gain row: ${U.length} (unique) · page errors ${perr.length}`);if(perr.length)console.log(perr.slice(0,5));
 await b.close();process.exit(U.length&&!process.env.REPORT_ONLY?1:0)})().catch(e=>{console.error(e);process.exit(1)});
