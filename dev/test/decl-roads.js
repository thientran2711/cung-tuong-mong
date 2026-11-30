/* review/event-cull (owner 30/11 ~02:50Z + RV-214 «Thôi» note, law 3, family law 11): a DRAWN decline road with no effect («Không dự», «Ngồi xem»,
   «Lễ Phật rồi về», «Không cược, chỉ xem» …) names under Được what she keeps (the other roads' Tốn) and under Mất what she gives up (their Được);
   the close-only «Thôi» stays the kit ✕ (not drawn, no line); a road that has its own line is untouched. node dev/test/decl-roads.js [dev/index.html] */
const {chromium}=require('./lib/dlgs-off').pw('tap');const path=require('path');const PAGE=process.argv[2]||'dev/index.html';let pass=0,fail=0;const ok=(c,m)=>{if(c){pass++;console.log('PASS '+m)}else{fail++;console.log('FAIL '+m)}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce'});const p=await ctx.newPage();p.setDefaultTimeout(120000);
 await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)(\?.*)?$/,r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto('file://'+path.resolve(PAGE),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof dilDecl==='function');await p.waitForTimeout(1500);
 const R=await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;start();Q.length=0;
  const m={t:"Hội Phượng",h:"<p>Thử.</p>",opts:[{n:"Đặt cược",fx:{bac:-20},x:"thành: Danh +2"},{n:"Dâng khúc múa",fx:{suc:-5},p:60,x:"thành: Sủng +1"},{n:"Ngồi xem",fx:{},go:()=>{}},{n:"Đi tiếp vào trong",fx:{},go:()=>{}},{n:"Thôi",fx:{},go:()=>{}}]};
  Q.push(m);showModal();const L=m.opts.map(c=>c.n+' = '+plain(dilLine(c)));const dom=[...document.querySelectorAll('#modal .opts button')].map(x=>x.innerText.replace(/\s+/g,' '));
  const own={t:"Lời mời",h:"<p>x</p>",opts:[{n:"Đến dự",fx:{danh:2}},{n:"Không dự",fx:{},x:"mất: lòng chủ tiệc"}]};Q.length=0;Q.push(own);showModal();const own2=own.opts[1].x;Q.length=0;document.getElementById('modal').hidden=true;
  return{L,x:m.opts[2].x,step:m.opts[3].x,thoi:m.opts[4].x,dom,own2}});
 ok(/^được: giữ .*20/.test(R.x)&&/kèm: không có .*Danh/.test(R.x),'«Ngồi xem» names what she keeps and gives up: '+R.x);
 ok(!R.step,'a step road (not a decline word) is untouched');ok(!R.thoi,'the close-only «Thôi» (kit ✕) gets no line');ok(R.own2==='mất: lòng chủ tiệc','a decline road with its own line is untouched');
 ok(R.L.some(t=>/^Ngồi xem = .*giữ/.test(t)),'the kit line of the road (dilLine, read by every option renderer) carries it: '+R.L.find(t=>/^Ngồi xem/.test(t)));ok(errs.length===0,'page errors: '+(errs[0]||0));
 await b.close();console.log(fail?`FAIL ${fail} / PASS ${pass}`:`ALL PASS ${pass}`);process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(2)});
