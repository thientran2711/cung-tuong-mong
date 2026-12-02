/* KK87 law 11 scan: every face / body condition × every place her or an NPC's condition is shown.
   For each condition: is there a chip that says WHY (and weeks), does a tap open a card with the cure roads, does the HUD / card Sắc read the
   Sắc: HER bar = the Sắc she plays with (effSac: base + worn − every condition, F-PNUM one rule); an NPC's card = what she can SEE (base + worn − only the shown conditions; a hidden poison never moves it, F-RV11). Run on the old build (before) and the new one (after):
     ROOT=<built checkout> DEV=ipadAir node dev/test/kk87-fcond-scan.js   → JSON rows + a markdown table on stdout; exit 1 when the build has KIT_FCOND and a row fails */
const {chromium}=require('playwright');const D=require('./lib/device');const R=require('./lib/roulette');
(async()=>{const srv=await D.serveRoot(process.env.ROOT||require('path').resolve(__dirname,'../..'));const b=await chromium.launch();
 const ctx=await D.newDeviceContext(b,process.env.DEV||'ipadAir');await R.autoDismissRoulette(ctx);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 const g=await D.openHost(p,srv.url);await g.waitForFunction(()=>typeof start==='function',null,{timeout:60000});await p.waitForTimeout(1500);
 await g.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;window.__forceOrigin='tt';document.getElementById('title').hidden=true;start()});
 await g.waitForFunction(()=>typeof S!=='undefined'&&S&&S.name,null,{timeout:60000});await R.dismissRoulette(g);await p.waitForTimeout(3000);
 const rows=await g.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));const v=rivals.find(x=>x.alive!==false&&!x.queen)||rivals[0];S.met=S.met||{};S.met[v.id]=1;try{S.known[kOf61(v)]=3}catch(e){}
  const has=!!window.KIT_FCOND;const clear=q=>{for(const k of ["rash","slap","pz","pen","scar","lk","stain","ill","sick"])q[k]=null;if(q===S&&S.toilette)S.toilette.lk=null};
  const give={rash:q=>rashGive(q,2,"phấn hoa xuân"),doc:q=>{pzGive(q,2,"độc trong điểm tâm",null,3);q.pz.dx=1;q.pz.nt=1},tat:q=>slapGive(q,q===S?v:S,"vô lễ",2),phat:q=>penGive(q,"quy","cãi lại chủ"),
   scar:q=>scar70(q,2,null,"canh"),lkface:q=>lkGive(q,"bui",2,null,"gió bụi ngoài vườn"),dochid:q=>{pzGive(q,2,"độc trong điểm tâm",null,3);q.pz.dx=0;q.pz.nt=0}};
  const shownSac=q=>+String(typeof sacShow==="function"?sacShow(q):q.sac).split(" ")[0];
  const out=[];
  for(const id in give)for(const who of ["her","npc"]){if(id==="dochid"&&who==="her")continue;const q=who==="her"?S:v;clear(S);clear(v);Q.length=0;document.getElementById('modal').hidden=true;const pre=shownSac(q);let ok=true;try{give[id](q)}catch(e){ok=false}
   const lost=(()=>{try{return typeof effSac==="function"?0:0}catch(e){return 0}})();
   render();await wait(300);const r={cond:id,who,given:ok&&!!(id==="rash"?q.rash:id==="doc"?q.pz:id==="tat"?q.slap:id==="phat"?q.pen:id==="scar"?q.scar:true)};
   /* person card */
   let card="";try{card=q===S?(typeof selfCardHTML==="function"?selfCardHTML():""):pcard({name:q.name,f:kitFace(q)})}catch(e){card=""}
   const cm=/data-kcond="([^"]+)"[^>]*>([^<]*)/g;let m,chips=[];while((m=cm.exec(card)))chips.push(m[2]);
   const old=/class="chip[^"]*"[^>]*>([^<]*)/g;let o2=[];while((m=old.exec(card)))o2.push(m[1]);
   r.cardChip=chips.find(t=>/vì /.test(t))||o2.find(t=>/mẩn|độc|tím|dấu tay|quỳ|trượng|Hủy dung|bụi/i.test(t))||"";r.cardWhy=/vì /.test(r.cardChip);
   /* top bar (her only) */
   if(who==="her"){const tb=document.querySelector(`#k3tt [data-k3^="fc-"]`);r.topBar=tb?tb.textContent.trim():"";}
   /* tap → cure card / panel */
   r.tapCure="";if(has){try{const c=KIT_FCOND.list(q).find(x=>x.id===(id==="scar"?"scar":id));if(c){KIT_FCOND.open(q,c.id);await wait(400);const md=document.getElementById('modal');r.tapCure=md&&!md.hidden?(md.innerText.match(/(nhẹ|vừa|nặng|Cách chữa|CÁCH CHỮA)/g)||[]).length+" road words":"no card"}}catch(e){r.tapCure="err "+e.message}}
   Q.length=0;document.getElementById('modal').hidden=true;
   /* Sắc shown vs plays-with */
   const W=has&&KIT_FCOND.wear?KIT_FCOND.wear(q):0,seen=has?KIT_FCOND.list(q).reduce((a,c)=>a+(c.sac||0),0):0;const plays=q===S?Math.round(typeof effSac==="function"?effSac(S):(q.sac||0)):Math.max(0,Math.round((q.sac||0)+W)-seen);r.hidden=id==="dochid";r.npcShown=who==="npc"?shownSac(q):null;r.npcWant=who==="npc"?(id==="dochid"?pre:plays):null;r.plays=plays;const shown=q===S?((document.querySelector('#hud-sac .kstv')||{}).textContent||""):"";r.sacBase=Math.round(q.sac||0);r.sacLost=has?KIT_FCOND.lossAll(q):"(no part)";
   if(who==="her")r.hudSac=shown;out.push(r)}
  clear(S);clear(v);return out});
 const has=await g.evaluate(()=>!!window.KIT_FCOND);
 console.log(JSON.stringify({dev:process.env.DEV||'ipadAir',has,rows,errs}));
 console.log("\n| cond | who | person-card chip | why shown | top bar | tap → cure | Sắc shown (want) |\n|---|---|---|---|---|---|---|");
 let bad=0;for(const r of rows){const hudOk=!has||(r.who==="her"?String(r.hudSac)===String(r.plays):r.npcShown===r.npcWant);const fail=has&&(r.hidden?!hudOk:(!r.cardWhy||!/road/.test(r.tapCure)||(r.who==="her"&&!r.topBar)||!hudOk));if(fail)bad++;
  console.log(`| ${r.cond} | ${r.who} | ${r.cardChip||"—"} | ${r.cardWhy?"yes":"no"} | ${r.who==="her"?(r.topBar||"—"):"n/a"} | ${r.tapCure||"—"} | ${r.who==="her"?`${r.hudSac} (plays ${r.plays})`:`${r.npcShown} (seen ${r.npcWant})`}${fail?" **FAIL**":""} |`)}
 console.log(`\nerrors: ${errs.length} · fails: ${bad}`);await b.close();srv.close();process.exit(has&&(bad||errs.length)?1:0)})().catch(e=>{console.error(e);process.exit(2)});
