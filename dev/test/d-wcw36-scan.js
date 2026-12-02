/* d-wcw36-scan (D-WCW-36, law 11 + law 6b): every person on every place of a fresh life (Fold): does the witness door name the SAME real person the
   game would treat as the witness? For each person: covWitId (ledger identity), covWho(covPerson(id)) (the witness the deed logic uses) and the door
   button name (doorFold → covWitName, k61 name mask). Flags: (A) a person the game can make a witness (real guard) whose door prints a generic word
   («người ấy», a bare role) or another name; (B) a role-only NPC (no identity) that still gets a witness door.
   usage: node dev/test/d-wcw36-scan.js <index.html> [lives]   → prints rows + SUMMARY; exit 1 if (A) or (B) > 0 */
const {chromium}=require('playwright');const path=require('path');const A=process.argv[2]||path.join(__dirname,'..','index.html');const N=+process.argv[3]||3;
(async()=>{const b=await chromium.launch();let bad=0,tot=0,roleOnly=0;
 for(let life=0;life<N;life++){const p=await (await b.newContext({viewport:{width:755,height:1000}})).newPage();await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
  await p.goto('file://'+path.resolve(A),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&!!window.__ctmBuilt,null,{timeout:120000});
  const r=await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;start();Q.length=0;
   const sawOk=id=>!!(id&&id!=="emp"&&id!=="th"&&chWitP(id));covSaw=(a,id)=>sawOk(id)?["x"]:[];const out=[];
   let PL=[];try{PL=(places()||[]).map(x=>x.k)}catch(e){}
   for(const pl of ["home"].concat(PL)){try{goTo(pl)}catch(e){continue}try{render()}catch(e){}const P=curPeople()||[];
    for(let i=0;i<P.length;i++){const q=P[i];if(!q||q.kind==="emp"||q.kind==="th")continue;let id=null;try{id=covWitId(q)}catch(e){}
     let F=[];try{F=talkOpts(q)||[]}catch(e){}const d=F.find(x=>x&&x.door==="wit");const named=typeof k61Named!=="function"||!q.ref||k61Named(q.ref);
     const who=id&&sawOk(id)?covWho(covPerson(id)):null;out.push({pl,kind:q.kind,name:String(q.name||"").replace(/<[^>]+>/g,""),id,who,named,door:d?d.n:null})}}
   return out});
  for(const x of r){tot++;const last=x.who?String(x.who).split(" ").pop():"";
   const A1=x.who&&x.door&&x.named&&!x.door.includes(last);const A2=x.door&&/người ấy|^Đối phó nhân chứng (cung nữ|thái giám|cung nhân)$/i.test(x.door);const B1=!x.who&&x.door;
   if(!x.who)roleOnly++;if(A1||A2||B1){bad++;console.log('BAD',JSON.stringify(x))}}
  console.log(`life ${life+1}: ${r.length} people, witness-able ${r.filter(x=>x.who).length}, with door ${r.filter(x=>x.door).length}`);await p.context().close()}
 console.log(`SUMMARY people ${tot} · role-only (no identity, never a witness) ${roleOnly} · bad (generic / wrong name / door without identity) ${bad}`);await b.close();process.exit(bad?1:0)})();
