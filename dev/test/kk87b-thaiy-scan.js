/* KK87b law 11 scan (owner 29/11 18:24Z at Thái y viện, tab «Y dược»: «Tới gặp thái y mà không biết tìm mua thuốc chưa dị ứng ở đâu luôn»).
   Every face / body condition × every curer: the Thái y at Thái y viện (talkOpts {kind:"ty"} = the «Y dược» tab), her thái y tâm phúc (S.doctor),
   Ngự dược phòng (no such place in the game: listed so the table is whole), her own Y thuật (the «Tự sắc …» road of the cure card), plus what the
   pulse cards say. A physician-curable condition (rash · trúng độc · hủy dung · bệnh) FAILS when the Thái y's tab has no card for it, or when a
   tab card is not the cure card's own option (same go, same cost: one code path, law 4), or when the pulse cards do not say they don't cure it.
     ROOT=<built checkout> DEV=ipadAir node dev/test/kk87b-thaiy-scan.js  → markdown table; exit 1 on a fail (only when the build has KIT_FCOND.docOpts) */
const {chromium}=require('playwright');const D=require('./lib/device');const R=require('./lib/roulette');
(async()=>{const srv=await D.serveRoot(process.env.ROOT||require('path').resolve(__dirname,'../..'));const b=await chromium.launch();
 const ctx=await D.newDeviceContext(b,process.env.DEV||'ipadAir');await R.autoDismissRoulette(ctx);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function',null,{timeout:60000});await p.waitForTimeout(1500);
 await g.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;window.__forceOrigin='tt';document.getElementById('title').hidden=true;start()});
 await g.waitForFunction(()=>typeof S!=='undefined'&&S&&S.name,null,{timeout:60000});await R.dismissRoulette(g);await p.waitForTimeout(3000);
 const out=await g.evaluate(()=>{const has=!!(window.KIT_FCOND&&KIT_FCOND.docOpts);const v=rivals.find(x=>x.alive!==false&&!x.queen)||rivals[0];
  const clear=()=>{for(const k of ["rash","slap","pz","pen","scar","lk","stain","ill"])S[k]=null;if(S.toilette)S.toilette.lk=null};
  const give={rash:()=>rashGive(S,2,"phấn hoa xuân"),doc:()=>pzGive(S,2,"độc trong điểm tâm",null,3),ill:()=>{S.ill={k:Object.keys(ILL)[0],st:1,t:S.turn}},tat:()=>slapGive(S,v,"vô lễ",2),
   phat:()=>penGive(S,"quy","cãi lại chủ"),scar:()=>scar70(S,2,null,"canh"),lkface:()=>lkGive(S,"bui",2,null,"gió bụi ngoài vườn")};
  const CURE=["rash","doc","scar","ill"];const rows=[];
  for(const id in give){for(const doctor of [0,1]){clear();S.doctor=doctor;S.place="tyv";S.out=false;S.arts=S.arts||{};S.arts.y=0;let ok=true;try{give[id]()}catch(e){ok=false}
   const T=talkOpts({kind:"ty",name:"Thái y"});const names=T.map(a=>a.n);
   const cure=T.filter(a=>a.fc||/^Xin chữa bệnh$/.test(a.n));
   const pulse=T.filter(a=>/bắt mạch$/.test(a.n)).map(a=>a.x||"");const pulseSays=pulse.length&&pulse.every(x=>/không chữa|nhận ra ngươi trúng độc/.test(x));
   /* same code path: each tab card's go is the cure card's own option go (build the card, compare by name → cost) */
   let same=true;try{const c=KIT_FCOND.list(S).find(x=>x.id===id);if(c&&c.card&&c.card!=="ill"){const d=mkP(c.card,{});for(const a of cure){const o=d.o.find(o=>JSON.stringify(o.fx||{})===JSON.stringify(a.c)&&(o.x||"")===a.x.replace(/^[^:]*: /,""));if(!o)same=false}}}catch(e){same=false}
   let self="—";try{const c=KIT_FCOND.list(S).find(x=>x.id===id);if(c&&c.card&&c.card!=="ill"){const d=mkP(c.card,{});const o=d.o.find(o=>/^Tự sắc/.test(o.n));if(o)self=o.n+" ("+(o.x||"").split(" · ")[0]+")"}else if(id==="ill"&&typeof illCards==="function"){self=(illCards().find(a=>/Tự bốc thuốc/.test(a.n))||{}).n||"—"}else self="—"}catch(e){}
   const tabs=cure.map(a=>typeof kitActCat==="function"?kitActCat(a.n):"y-duoc");const inYd=tabs.every(t=>t==="y-duoc");
   const need=CURE.includes(id);const fail=has&&ok&&(need?(!cure.length||!same||!inYd||(id!=="ill"&&!pulseSays)):cure.length>0);
   rows.push({id,doctor,given:ok,tab:cure.map(a=>`${a.n} [${Object.entries(a.c||{}).map(([k,v])=>k+v).join(",")}]`).join(" / ")||"—",pulse:(pulse[0]||"").split(" · kèm: ").slice(-1)[0].replace(/^.*thái y khó nói sai.*$/,"—")||"—",same,self,inYd,fail})}}
  clear();S.doctor=0;return{has,rows}});
 console.log(`dev ${process.env.DEV||'ipadAir'} · build has docOpts: ${out.has}`);
 console.log("\n| cond | tâm phúc | Thái y viện «Y dược» cards | pulse cards say | tab «Y dược» | same road as chip card | her Y thuật | Ngự dược phòng |\n|---|---|---|---|---|---|---|---|");
 let bad=0;for(const r of out.rows){if(r.fail)bad++;console.log(`| ${r.id} | ${r.doctor?"yes":"no"} | ${r.tab} | ${r.pulse} | ${r.tab==="—"?"n/a":r.inYd?"yes":"NO"} | ${r.tab==="—"?"n/a":r.same?"yes":"NO"} | ${r.self} | no place in game |${r.fail?" **FAIL**":""}`)}
 console.log(`\nerrors: ${errs.length} ${errs.slice(0,3).join(" | ")} · fails: ${bad}`);await b.close();srv.close();process.exit(out.has&&(bad||errs.length)?1:0)})().catch(e=>{console.error(e);process.exit(2)});
