/* dev/test/kit-hint-road.js — K-HINT-ROAD family scan (FOREMAN D 01/12, d-chain-r2 RV-D-9 #2, law 3 «before = after», law 11).
   A plot face's Kèm piece «Bày mưu <route>: chuẩn bị N tuần chờ <thời cơ> …» names the ROAD that will run. The kit hint (kitHintPhrase, jk2b) must keep its words
   at EVERY hint level — never read it by keyword as HER stat («thuốc / bệnh / ốm» → «Thân thể −», «bạc» → «Bạc −») nor as her death («mất mạng»).
   Family = every route of every plot method (M70[*].R, j70) × three waits (a plain one, «chờ lúc nàng đang đau ốm», «– người ấy chịu nhận mới phải trả»)
   × hint level 0 / 1 / 2, plus the request's own pieces. PASS = the hint keeps the route words (≥ 60 %), has no «Thân thể», no «Bạc −», no «mất mạng».
   usage: node dev/test/kit-hint-road.js <dev/index.html>   exit 1 on FAIL. KMUT=1 = the build without the guard → must FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
let FILE=path.resolve(process.argv[2]);
if(process.env.KMUT==='1'){let s=fs.readFileSync(FILE,'utf8');const n0=s.length;s=s.replace(/ if\(KIT_HINT_ROAD\.test\(p\)\)return story\(\);/,' ');if(s.length===n0)throw new Error('KMUT anchor');FILE=FILE.replace(/\.html$/,'-kmut.html');fs.writeFileSync(FILE,s)}
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('file://'+FILE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof kitHintPhrase==='function'&&typeof M70==='object',null,{timeout:180000});
 const r=await p.evaluate(()=>{const W=t=>String(t).toLowerCase().replace(/<[^>]*>/g,'').replace(/[,.:;·()–—-]/g,' ').split(/\s+/).filter(w=>w.length>1);
  const P=["Bày mưu pha độc vào chung sâm: chuẩn bị 2 tuần chờ ngày hội đông người","Bày mưu thêm vị lạ vào thuốc ngậm trị ho: chuẩn bị 2 tuần chờ lúc nàng đang đau ốm","Bày mưu mua thạch tín ở thái y viện: chuẩn bị 2 tuần – người ấy chịu nhận mới phải trả bạc"];
  for(const k in M70)for(const x of M70[k].R){const n=String(x.n||'').toLowerCase();if(!n)continue;P.push(`Bày mưu ${n}: chuẩn bị 2 tuần chờ thời cơ`,`Bày mưu ${n}: chuẩn bị 2 tuần chờ lúc nàng đang đau ốm`,`Bày mưu ${n}: chuẩn bị 1 tuần – người ấy chịu nhận mới phải trả bạc`)}
  const bad=[];let n=0;for(const piece of P)for(const lv of [0,1,2]){n++;let h;try{h=kitHintPhrase(piece,-1,"",lv,"kèm")}catch(e){bad.push([piece,lv,'throw '+e.message]);continue}
   const t=h?(Array.isArray(h)?h[Math.min(lv,h.length-1)]:String(h)):'';const route=W(piece.split(':')[0]),got=W(t);const keep=route.filter(w=>got.includes(w)).length>=Math.ceil(route.length*.6);
   if(!keep||/thân thể/i.test(t)||/bạc\s*[−-]/i.test(t)||/mất mạng/i.test(t))bad.push([piece.slice(0,70),lv,t.slice(0,70)])}
  return {n,pieces:P.length,bad}});
 console.log(`pieces ${r.pieces} · checks ${r.n} · bad ${r.bad.length}`);for(const x of r.bad.slice(0,12))console.log('  BAD lv'+x[1]+' «'+x[0]+'» → «'+x[2]+'»');
 if(errs.length)console.log('page errors',errs.length,errs[0]);
 await b.close();if(process.env.KMUT==='1')try{fs.unlinkSync(FILE)}catch(e){}
 const fail=r.bad.length||errs.length;console.log(fail?`FAIL ${r.bad.length}`:'KIT-HINT-ROAD PASS');process.exit(fail?1:0)})();
