/* talk-virtue-open-scan (B-KIT-PK-3, shown-odds family, law 4 «shown == rolled»): the Ngôn/Dung virtue wrapper (j85) adds odds to talk options;
   an option with `open` (it opens its own pick / servant screen, which reads and rolls ITS OWN odds: plantpick fz, servAct traO …) must NOT get
   that bonus on the card, else the card says more than the roll. Scan: every talk target of a booted life (rivals + their chests, maid, th, emp,
   servants), virtueBonus forced to +6 odds vs 0; FAIL = an `open` option whose card odds moved.
   usage: node dev/test/talk-virtue-open-scan.js [index.html]   (REPORT_ONLY=1 → exit 0)   exit 1 on a FAIL */
const {chromium}=require('./lib/boot-life').pw(require('playwright'));const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../../index.html'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https?:/,r=>r.abort());await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof talkOpts==='function',null,{timeout:120000});
 const R=await p.evaluate(()=>{document.getElementById('title').hidden=true;__lifeStart();Q.length=0;S.met=S.met||{};
  const T=[];for(const v of liveRivals(true)){S.met[v.id]=1;T.push({kind:'rival',ref:v,name:v.name});T.push({kind:'chest',ref:v,name:v.name})}
  T.push({kind:'maid'},{kind:'th'},{kind:'emp'});try{for(const s of (S.srv&&S.srv.list)||[])T.push({kind:'srv',ref:s})}catch(e){}
  const vb0=virtueBonus;const run=x=>{virtueBonus=(p,k)=>Object.assign({},vb0(p,k),{odds:x});const out=[];for(const t of T){let A=[];try{A=talkOpts(t)||[]}catch(e){}out.push(A.map(a=>({n:a.n,o:a.o,open:!!a.open})))}virtueBonus=vb0;return out};
  const a=run(0),z=run(6);let n=0,bad=[];a.forEach((A,i)=>A.forEach((o,j)=>{const y=(z[i]||[])[j];if(!o.open||o.o==null||o.o>=100||!y)return;n++;if(y.o!==o.o)bad.push(`${T[i].kind}:${o.n} ${o.o}→${y.o}`)}));
  return {targets:T.length,n,bad}});
 console.log(`TALK-VIRTUE-OPEN targets ${R.targets} · open options with odds ${R.n} · card odds moved by the virtue ${R.bad.length}`);R.bad.slice(0,10).forEach(x=>console.log('FAIL',x));
 if(errs.length)console.log('page errors',errs.slice(0,3));console.log(R.bad.length?`FAIL ${R.bad.length}`:'PASS');await b.close();process.exit(R.bad.length&&!process.env.REPORT_ONLY?1:0)})();
